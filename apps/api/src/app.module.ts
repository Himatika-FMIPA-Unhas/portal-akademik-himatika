import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health.controller';
import { OpportunityModule } from './opportunity/opportunity.module';
import { validateEnv } from './config/env';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // Satu .env untuk seluruh monorepo, di root repo.
      envFilePath: '../../.env',
      validate: validateEnv,
    }),
    OpportunityModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
