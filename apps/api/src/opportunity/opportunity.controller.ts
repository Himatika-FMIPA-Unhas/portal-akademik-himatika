import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import {
  createOpportunitySchema,
  opportunityFilterSchema,
  updateOpportunitySchema,
  type CreateOpportunity,
  type OpportunityFilter,
  type UpdateOpportunity,
} from '@himatika/contracts';
import { CurrentActorParam, ManageGuard } from '../authorization/manage.guard';
import type { CurrentActor } from '../authorization/actor.service';
import { ZodPipe } from '../common/zod.pipe';
import { OpportunityService } from './opportunity.service';

// Terbuka tanpa sesi. Hanya peluang berstatus terbit yang bisa sampai ke sini.
@Controller('opportunities')
export class OpportunityController {
  constructor(private readonly service: OpportunityService) {}

  @Get()
  list(@Query(new ZodPipe(opportunityFilterSchema)) filter: OpportunityFilter) {
    return this.service.listPublic(filter);
  }

  // Dicari lewat slug, bukan id, karena inilah tautan yang tersebar ke luar.
  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.service.findPublishedBySlug(slug);
  }
}

@Controller('admin/opportunities')
@UseGuards(ManageGuard)
export class OpportunityAdminController {
  constructor(private readonly service: OpportunityService) {}

  @Get()
  list(
    @CurrentActorParam() actor: CurrentActor,
    @Query(new ZodPipe(opportunityFilterSchema)) filter: OpportunityFilter,
  ) {
    return this.service.list(filter, actor);
  }

  @Post()
  create(
    @CurrentActorParam() actor: CurrentActor,
    @Body(new ZodPipe(createOpportunitySchema)) input: CreateOpportunity,
  ) {
    return this.service.create(input, actor);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @CurrentActorParam() actor: CurrentActor,
    @Body(new ZodPipe(updateOpportunitySchema)) input: UpdateOpportunity,
  ) {
    return this.service.update(id, input, actor);
  }
}
