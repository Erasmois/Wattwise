import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { ApplianceController } from './appliance.controller';
import { ApplianceService } from './appliance.service';
import { Appliance } from './entities/appliance.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Appliance]), AuthModule],
  controllers: [ApplianceController],
  providers: [ApplianceService],
  exports: [ApplianceService],
})
export class ApplianceModule {}
