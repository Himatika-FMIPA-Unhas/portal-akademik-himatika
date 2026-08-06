import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ActorService } from './actor.service';
import { ManageGuard } from './manage.guard';

@Module({
  imports: [PrismaModule],
  providers: [ActorService, ManageGuard],
  exports: [ActorService, ManageGuard],
})
export class AuthorizationModule {}
