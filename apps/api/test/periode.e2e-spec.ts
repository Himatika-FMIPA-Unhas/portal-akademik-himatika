import { execFileSync } from 'node:child_process';
import { PostgreSqlContainer, type StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

// Batas satu periode berjalan hidup di indeks unik parsial, bukan di schema.prisma,
// jadi hanya bisa dibuktikan terhadap database sungguhan.
// Runtime Prisma memakai dynamic import, karena itu skrip test:e2e menjalankan jest
// dengan --experimental-vm-modules.

jest.setTimeout(180_000);

describe('indeks parsial Periode', () => {
  let container: StartedPostgreSqlContainer;
  let prisma: PrismaClient;

  beforeAll(async () => {
    container = await new PostgreSqlContainer('postgres:16-alpine').start();

    const url = container.getConnectionUri();

    execFileSync('pnpm', ['exec', 'prisma', 'migrate', 'deploy'], {
      env: { ...process.env, DATABASE_URL: url },
      stdio: 'inherit',
      shell: true,
    });

    prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
  });

  afterAll(async () => {
    await prisma?.$disconnect();
    await container?.stop();
  });

  it('menolak periode berjalan kedua', async () => {
    await prisma.periode.create({
      data: { id: 'periode-2026', year: 2026, startsAt: new Date('2026-02-01'), endsAt: null },
    });

    await expect(
      prisma.periode.create({
        data: { id: 'periode-2027', year: 2027, startsAt: new Date('2027-02-01'), endsAt: null },
      }),
    ).rejects.toThrow();
  });

  it('menerima periode baru setelah yang lama ditutup', async () => {
    await prisma.periode.update({
      where: { id: 'periode-2026' },
      data: { endsAt: new Date('2027-01-31') },
    });

    const berikutnya = await prisma.periode.create({
      data: { id: 'periode-2027', year: 2027, startsAt: new Date('2027-02-01'), endsAt: null },
    });

    expect(berikutnya.endsAt).toBeNull();
  });
});
