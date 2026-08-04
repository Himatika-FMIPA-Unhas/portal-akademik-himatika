import { Controller, Get } from '@nestjs/common';
import type { Health } from '@himatika/contracts';

@Controller('health')
export class HealthController {
  @Get()
  check(): Health {
    return { status: 'ok', uptime: process.uptime() };
  }
}
