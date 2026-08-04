import { z } from 'zod';

const skemaEnv = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3001),
  DATABASE_URL: z.url(),
  REDIS_URL: z.url(),
});

export type Env = z.infer<typeof skemaEnv>;

export function validasiEnv(config: Record<string, unknown>): Env {
  const hasil = skemaEnv.safeParse(config);

  if (!hasil.success) {
    const rincian = hasil.error.issues
      .map((masalah) => `  ${masalah.path.join('.')}: ${masalah.message}`)
      .join('\n');

    throw new Error(`Konfigurasi environment tidak valid:\n${rincian}`);
  }

  return hasil.data;
}
