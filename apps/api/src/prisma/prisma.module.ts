import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// Satu modul, satu instance. Kalau tiap modul membuat PrismaClient sendiri,
// setiap satu akan membawa connection pool sendiri ke Postgres yang sama.
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
