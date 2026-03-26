import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { User } from '../auth/entities/user.entity';
import { Transaction } from '../electricity/entities/transaction.entity';
import { MeterController } from './meter.controller';
import { MeterService } from './meter.service';

@Module({
  imports: [TypeOrmModule.forFeature([User, Transaction]), AuthModule],
  controllers: [MeterController],
  providers: [MeterService],
})
export class MeterModule {}
