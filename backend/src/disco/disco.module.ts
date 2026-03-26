import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { DiscoController } from './disco.controller';
import { DiscoService } from './disco.service';

@Module({
  imports: [
    CacheModule.register({
      ttl: 60 * 60 * 1000, // default 1 hour (ms for cache-manager v5)
      max: 100,
    }),
  ],
  controllers: [DiscoController],
  providers: [DiscoService],
  exports: [DiscoService],
})
export class DiscoModule {}
