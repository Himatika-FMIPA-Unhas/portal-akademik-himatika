import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health.controller';
import { validateEnv } from './config/env';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // Satu .env untuk seluruh monorepo, di root repo.
      envFilePath: '../../.env',
      validate: validateEnv,
    }),
  ],
  controllers: [HealthController],
})
export class AppModule {}
