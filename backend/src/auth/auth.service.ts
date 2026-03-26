import {
    Injectable,
    NotFoundException
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as crypto from 'crypto';
import { Repository } from 'typeorm';
import { OnboardDto } from './dto/onboard.dto';
import { User } from './entities/user.entity';

// Static DISCO list (also fetched from Interswitch in DiscoService)
const DISCO_MAP: Record<string, string> = {
  AEDC: 'Abuja DISCO (AEDC)',
  BEDC: 'Benin DISCO (BEDC)',
  EKEDC: 'Eko DISCO (EKEDC)',
  EEDC: 'Enugu DISCO (EEDC)',
  IBEDC: 'Ibadan DISCO (IBEDC)',
  IKEDC: 'Ikeja DISCO (IKEDC)',
  JEDC: 'Jos DISCO (JEDC)',
  KAEDCO: 'Kaduna DISCO (KAEDCO)',
  KEDCO: 'Kano DISCO (KEDCO)',
  PHEDC: 'Port Harcourt DISCO (PHEDC)',
  YEDC: 'Yola DISCO (YEDC)',
};

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly config: ConfigService,
  ) {}

  async onboard(dto: OnboardDto) {
    const discoName = DISCO_MAP[dto.discoCode] || dto.discoCode;

    // Check if meter already registered — return existing user (re-login)
    let user = await this.userRepo.findOne({
      where: { meterNumber: dto.meterNumber },
    });

    if (user) {
      // Update disco if changed
      user.discoCode = dto.discoCode;
      user.discoName = discoName;
      if (dto.name) user.name = dto.name;
      if (dto.phone) user.phone = dto.phone;
      if (dto.email) user.email = dto.email;
      user = await this.userRepo.save(user);
    } else {
      user = await this.userRepo.save(
        this.userRepo.create({
          meterNumber: dto.meterNumber,
          discoCode: dto.discoCode,
          discoName,
          name: dto.name,
          phone: dto.phone,
          email: dto.email,
          unitBalance: 0,
        }),
      );
    }

    const token = this.generateToken(user.id);

    return {
      token,
      user: {
        id: user.id,
        meterNumber: user.meterNumber,
        discoCode: user.discoCode,
        discoName: user.discoName,
        name: user.name,
        phone: user.phone,
        email: user.email,
        unitBalance: user.unitBalance,
        isActive: user.isActive,
      },
    };
  }

  async getProfile(userId: string) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateProfile(userId: string, updates: Partial<User>) {
    await this.userRepo.update(userId, updates);
    return this.getProfile(userId);
  }

  // Simple token: base64(userId + secret + timestamp) — replace with JWT in production
  private generateToken(userId: string): string {
    const secret = this.config.get('JWT_SECRET', 'wattwise-secret');
    const payload = `${userId}:${Date.now()}`;
    const sig = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');
    return Buffer.from(`${payload}:${sig}`).toString('base64');
  }

  verifyToken(token: string): string | null {
    try {
      const decoded = Buffer.from(token, 'base64').toString('utf8');
      const parts = decoded.split(':');
      if (parts.length < 3) return null;
      const userId = parts[0];
      const timestamp = parts[1];
      const sig = parts[2];
      const secret = this.config.get('JWT_SECRET', 'wattwise-secret');
      const expectedSig = crypto
        .createHmac('sha256', secret)
        .update(`${userId}:${timestamp}`)
        .digest('hex');
      if (sig !== expectedSig) return null;
      return userId;
    } catch {
      return null;
    }
  }
}
