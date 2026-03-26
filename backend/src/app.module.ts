import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplianceModule } from './appliance/appliance.module';
import { Appliance } from './appliance/entities/appliance.entity';
import { AuthModule } from './auth/auth.module';
import { User } from './auth/entities/user.entity';
import { DiscoModule } from './disco/disco.module';
import { ElectricityModule } from './electricity/electricity.module';
import { Transaction } from './electricity/entities/transaction.entity';
import { MeterModule } from './meter/meter.module';
import { UsageLog } from './usage/entities/usage-log.entity';
import { UsageModule } from './usage/usage.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        type: 'better-sqlite3',
        database: config.get('DB_PATH', 'wattwise.sqlite'),
        entities: [User, Appliance, UsageLog, Transaction],
        // synchronize auto-creates/updates tables — perfect for hackathon, no migrations needed
        synchronize: true,
        logging: config.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    DiscoModule,
    ApplianceModule,
    UsageModule,
    ElectricityModule,
    MeterModule,
  ],
})
export class AppModule {}
