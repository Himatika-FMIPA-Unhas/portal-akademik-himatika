import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { OpportunityRepository } from './opportunity.repository';
import { OpportunityService } from './opportunity.service';

// Belum punya controller. HTTP masuk bersama guard di langkah berikutnya.
@Module({
  imports: [PrismaModule],
  providers: [OpportunityRepository, OpportunityService],
  exports: [OpportunityService],
})
export class OpportunityModule {}
