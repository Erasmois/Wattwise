import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import axios, { AxiosError } from 'axios';
import * as crypto from 'crypto';
import { Repository } from 'typeorm';
import { User } from '../auth/entities/user.entity';
import { DiscoService } from '../disco/disco.service';
import { BuyElectricityDto } from './dto/buy-electricity.dto';
import { Transaction, TransactionStatus } from './entities/transaction.entity';

@Injectable()
export class ElectricityService {
  private readonly logger = new Logger(ElectricityService.name);

  constructor(
    @InjectRepository(Transaction)
    private readonly txRepo: Repository<Transaction>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly config: ConfigService,
    private readonly discoService: DiscoService,
  ) {}

  async buyToken(userId: string, dto: BuyElectricityDto) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new BadRequestException('User not found');

    // Resolve DISCO from cached Interswitch list
    const disco = await this.discoService.getDiscoByCode(user.discoCode);

    if (!disco) {
      throw new BadRequestException(
        `DISCO "${user.discoCode}" not found. Please re-onboard with a valid DISCO code.`,
      );
    }

    if (!disco.paymentCode) {
      throw new BadRequestException(
        `DISCO "${disco.name}" does not support online token purchase via Interswitch.`,
      );
    }

    const requestReference = this.generateReference();
    const amountInKobo = Math.round(dto.amount * 100);

    // Persist pending transaction first (so we have a record even if payment fails)
    const tx = await this.txRepo.save(
      this.txRepo.create({
        userId,
        meterNumber: user.meterNumber,
        discoCode: user.discoCode,
        amount: dto.amount,
        requestReference,
        paymentCode: disco.paymentCode,
        status: TransactionStatus.PENDING,
      }),
    );

    // ── Step 1: Validate meter number with Interswitch ──────────────────────
    let validationResult: any;
    try {
      validationResult = await this.discoService.validateCustomer(
        disco.paymentCode,
        user.meterNumber,
      );
    } catch (err) {
      await this.fail(tx.id, 'Customer validation request failed');
      throw new BadRequestException(
        'Could not validate meter number with Interswitch.',
      );
    }

    const customer = validationResult?.Customers?.[0];
    if (!customer || customer.ResponseCode !== '90000') {
      const reason = customer?.ResponseCode ?? 'Unknown';
      await this.fail(tx.id, `Validation failed: ${reason}`);
      throw new BadRequestException(
        `Meter number validation failed (code: ${reason}). Please check your meter number.`,
      );
    }

    // ── Step 2: Submit bill payment to Interswitch ──────────────────────────
    const token = await this.discoService.getAccessToken();
    const baseUrl = this.config.get<string>(
      'INTERSWITCH_BASE_URL',
      'https://qa.interswitchng.com',
    );
    const terminalId = this.config.get<string>(
      'INTERSWITCH_TERMINAL_ID',
      '3PBL0001',
    );

    let payData: any;
    try {
      const payResponse = await axios.post(
        `${baseUrl}/quicktellerservice/api/v5/Transactions`,
        {
          paymentCode: disco.paymentCode,
          customerId: user.meterNumber,
          customerMobile: dto.phone || user.phone || '',
          customerEmail: dto.email || user.email || '',
          amount: amountInKobo.toString(),
          requestReference,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            TerminalID: terminalId,
            'Content-Type': 'application/json',
          },
        },
      );
      payData = payResponse.data;
    } catch (err) {
      const axiosErr = err as AxiosError<any>;
      const errBody = axiosErr.response?.data;
      this.logger.error(
        'Interswitch payment error',
        errBody ?? axiosErr.message,
      );
      await this.fail(tx.id, axiosErr.message);
      throw new BadRequestException(
        errBody?.ResponseDescription ??
          errBody?.message ??
          'Payment request to Interswitch failed. Please try again.',
      );
    }

    // ── Step 3: Handle response ─────────────────────────────────────────────
    if (payData.ResponseCode === '90000') {
      // Token may come back in AdditionalInfo or TransactionRef depending on DISCO
      const electricityToken =
        payData.AdditionalInfo?.token ||
        payData.AdditionalInfo?.Token ||
        payData.AdditionalInfo?.PIN ||
        null;

      await this.txRepo.update(tx.id, {
        status: TransactionStatus.SUCCESS,
        transactionRef: payData.TransactionRef,
        token: electricityToken,
        interswitchResponseCode: payData.ResponseCode,
        interswitchResponseDescription: payData.ResponseDescription,
      });

      return {
        success: true,
        message: 'Electricity token purchased successfully',
        token: electricityToken,
        transactionRef: payData.TransactionRef,
        requestReference,
        amount: dto.amount,
        meterNumber: user.meterNumber,
        disco: disco.name,
      };
    }

    // Non-success response code
    await this.txRepo.update(tx.id, {
      status: TransactionStatus.FAILED,
      interswitchResponseCode: payData.ResponseCode,
      interswitchResponseDescription: payData.ResponseDescription,
    });

    throw new BadRequestException(
      payData.ResponseDescription ??
        `Payment failed with code ${payData.ResponseCode}`,
    );
  }

  async getTransactionHistory(userId: string) {
    return this.txRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      take: 20,
    });
  }

  async getTransaction(userId: string, id: string) {
    return this.txRepo.findOne({ where: { id, userId } });
  }

  // ── Helpers ─────────────────────────────────────────────────────────────────

  private async fail(txId: string, reason: string) {
    await this.txRepo.update(txId, {
      status: TransactionStatus.FAILED,
      interswitchResponseDescription: reason,
    });
  }

  private generateReference(): string {
    return `WW${Date.now()}${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  }
}
