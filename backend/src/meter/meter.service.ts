import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../auth/entities/user.entity';
import {
    Transaction,
    TransactionStatus,
} from '../electricity/entities/transaction.entity';
import { RechargeDto } from './dto/recharge.dto';

@Injectable()
export class MeterService {
  private readonly logger = new Logger(MeterService.name);

  // In-memory store of used tokens (prevents double-recharge in demo)
  private readonly usedTokens = new Set<string>();

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(Transaction)
    private readonly txRepo: Repository<Transaction>,
  ) {}

  /**
   * Mock remote meter recharge.
   * In production, this would call the DISCO's API or a smart meter gateway.
   * For the hackathon demo, we simulate the recharge and update the unit balance.
   */
  async recharge(userId: string, dto: RechargeDto) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new BadRequestException('User not found');

    const token = dto.token.replace(/\s/g, '');

    if (this.usedTokens.has(token)) {
      throw new BadRequestException('This token has already been used');
    }

    // Check if token matches a successful transaction
    const tx = await this.txRepo.findOne({
      where: { token, userId, status: TransactionStatus.SUCCESS },
    });

    // Simulate units calculation: ₦225/kWh, so amount/225 = kWh
    let unitsAdded: number;
    let source: string;

    if (tx) {
      unitsAdded = parseFloat((Number(tx.amount) / 225).toFixed(2));
      source = 'transaction';
    } else {
      // Accept any valid 20-digit token in demo mode (simulate external token)
      if (!/^\d{20}$/.test(token)) {
        throw new BadRequestException(
          'Invalid token format. Must be 20 digits.',
        );
      }
      // Mock: derive units from token checksum for demo consistency
      const checksum = token.split('').reduce((sum, d) => sum + parseInt(d), 0);
      unitsAdded = parseFloat(((checksum % 50) + 10).toFixed(2)); // 10-59 kWh range
      source = 'external';
    }

    // Mark token as used
    this.usedTokens.add(token);

    // Update user balance
    const newBalance = parseFloat(
      (Number(user.unitBalance) + unitsAdded).toFixed(2),
    );
    await this.userRepo.update(userId, { unitBalance: newBalance });

    this.logger.log(
      `Meter recharged: user=${userId}, meter=${user.meterNumber}, units=${unitsAdded} kWh, newBalance=${newBalance}`,
    );

    return {
      success: true,
      message: `Meter recharged successfully`,
      meterNumber: user.meterNumber,
      unitsAdded,
      newBalance,
      token,
      source,
      note:
        source === 'external'
          ? 'Remote recharge simulated (demo mode). In production, this would communicate with the smart meter.'
          : 'Token matched to a WattWise transaction.',
    };
  }

  async getBalance(userId: string) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new BadRequestException('User not found');

    return {
      meterNumber: user.meterNumber,
      disco: user.discoName,
      unitBalance: user.unitBalance,
      isActive: user.isActive,
    };
  }
}
