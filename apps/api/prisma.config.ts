import { config as muatEnv } from 'dotenv';
import { defineConfig } from 'prisma/config';

// Satu berkas .env untuk seluruh monorepo, letaknya di root repo.
muatEnv({ path: '../../.env' });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    url: process.env['DATABASE_URL'],
  },
});
