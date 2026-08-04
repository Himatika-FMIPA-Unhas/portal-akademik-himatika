import { config as loadEnv } from 'dotenv';
import { defineConfig } from 'prisma/config';

// .env ada di root repo, satu untuk seluruh monorepo.
loadEnv({ path: '../../.env' });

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
