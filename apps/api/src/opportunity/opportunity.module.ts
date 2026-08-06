import { Module } from '@nestjs/common';
import { AuthorizationModule } from '../authorization/authorization.module';
import { PrismaModule } from '../prisma/prisma.module';
import { OpportunityAdminController, OpportunityController } from './opportunity.controller';
import { OpportunityRepository } from './opportunity.repository';
import { OpportunityService } from './opportunity.service';

@Module({
  imports: [PrismaModule, AuthorizationModule],
  controllers: [OpportunityController, OpportunityAdminController],
  providers: [OpportunityRepository, OpportunityService],
  exports: [OpportunityService],
})
export class OpportunityModule {}
