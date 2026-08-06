import { execFileSync } from 'node:child_process';
import { PostgreSqlContainer, type StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';
import type { Env } from './../src/config/env';

// Alur peluang dari ujung ke ujung: pengurus membuat draf, draf belum terlihat
// publik, pengurus menerbitkan, barulah publik bisa membukanya. Ditambah kasus
// tolakan, karena aturan divisi baru benar-benar terbukti lewat HTTP.

jest.setTimeout(180_000);

type PermintaanUji = {
  headers: Record<string, string | string[] | undefined>;
  user?: { id: string };
};

const SEBAGAI = 'x-uji-user';

describe('Peluang lewat HTTP', () => {
  let container: StartedPostgreSqlContainer;
  let app: INestApplication<App>;
  let slugBaru: string;
  let idBaru: string;

  beforeAll(async () => {
    container = await new PostgreSqlContainer('postgres:16-alpine').start();

    const url = container.getConnectionUri();
    const env = { ...process.env, DATABASE_URL: url };

    execFileSync('pnpm', ['exec', 'prisma', 'migrate', 'deploy'], {
      env,
      stdio: 'inherit',
      shell: true,
    });
    execFileSync('pnpm', ['exec', 'prisma', 'db', 'seed'], { env, stdio: 'inherit', shell: true });

    // PrismaService disuntik langsung, bukan lewat process.env. ConfigModule
    // memuat .env di root repo dan nilainya menang, jadi menyetel process.env di
    // sini akan membuat test menulis ke database pengembangan.
    const fixture = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(new PrismaService({ get: () => url } as unknown as ConfigService<Env, true>))
      .compile();

    app = fixture.createNestApplication();

    // Berdiri di tempat modul autentikasi yang belum ada. Guard tetap yang asli,
    // termasuk pembacaan RoleAssignment periode berjalan dari database.
    app.use((permintaan: PermintaanUji, _tanggapan: unknown, lanjut: () => void) => {
      const id = permintaan.headers[SEBAGAI];

      if (typeof id === 'string') {
        permintaan.user = { id };
      }

      lanjut();
    });

    await app.init();
  });

  afterAll(async () => {
    await app?.close();
    await container?.stop();
  });

  describe('alur pengurus sampai terlihat publik', () => {
    it('pengurus lomba membuat draf', async () => {
      const tanggapan = await request(app.getHttpServer())
        .post('/admin/opportunities')
        .set(SEBAGAI, 'user-lomba')
        .send({
          title: 'Kontes Pemrograman Antar Prodi',
          category: 'LOMBA',
          organizer: 'Himatika FMIPA Unhas',
          description: 'Babak penyisihan daring, final luring di gedung FMIPA.',
          deadline: '2026-12-01T00:00:00.000Z',
        })
        .expect(201);

      expect(tanggapan.body.status).toBe('DRAFT');
      expect(tanggapan.body.slug).toBe('kontes-pemrograman-antar-prodi');
      expect(tanggapan.body.createdById).toBe('user-lomba');
      // periode tidak dikirim klien, server yang menentukannya.
      expect(tanggapan.body.periodeId).toBe('periode-2026');

      slugBaru = tanggapan.body.slug;
      idBaru = tanggapan.body.id;
    });

    it('draf belum bisa dibuka publik', async () => {
      await request(app.getHttpServer()).get(`/opportunities/${slugBaru}`).expect(404);
    });

    it('pengurus lomba menerbitkannya', async () => {
      const tanggapan = await request(app.getHttpServer())
        .patch(`/admin/opportunities/${idBaru}`)
        .set(SEBAGAI, 'user-lomba')
        .send({ status: 'TERBIT' })
        .expect(200);

      expect(tanggapan.body.status).toBe('TERBIT');
    });

    it('publik bisa membukanya, tanpa jejak penulis dan periode', async () => {
      const tanggapan = await request(app.getHttpServer())
        .get(`/opportunities/${slugBaru}`)
        .expect(200);

      expect(tanggapan.body.title).toBe('Kontes Pemrograman Antar Prodi');
      expect(tanggapan.body).not.toHaveProperty('createdById');
      expect(tanggapan.body).not.toHaveProperty('periodeId');
      expect(tanggapan.body).not.toHaveProperty('status');
    });

    it('daftar publik hanya memuat yang berstatus terbit', async () => {
      const tanggapan = await request(app.getHttpServer()).get('/opportunities').expect(200);

      // Tiga bawaan seed yang terbit, ditambah satu yang baru saja diterbitkan.
      expect(tanggapan.body.total).toBe(4);
      expect(
        tanggapan.body.rows.every((baris: { status?: string }) => baris.status === undefined),
      ).toBe(true);
    });
  });

  describe('penolakan', () => {
    it('tanpa sesi ditolak', async () => {
      await request(app.getHttpServer()).get('/admin/opportunities').expect(403);
    });

    it('pengurus bidang lain ditolak', async () => {
      await request(app.getHttpServer())
        .get('/admin/opportunities')
        .set(SEBAGAI, 'user-ketua-umum')
        .expect(403);
    });

    it('divisi di bidang akademik yang tidak mengurus peluang ditolak', async () => {
      await request(app.getHttpServer())
        .get('/admin/opportunities')
        .set(SEBAGAI, 'user-ukt')
        .expect(403);
    });

    it('divisi lomba tidak bisa membuat beasiswa', async () => {
      await request(app.getHttpServer())
        .post('/admin/opportunities')
        .set(SEBAGAI, 'user-lomba')
        .send({
          title: 'Beasiswa Titipan',
          category: 'BEASISWA',
          organizer: 'Entah',
          description: 'Seharusnya ditolak.',
          deadline: '2026-12-01T00:00:00.000Z',
        })
        .expect(403);
    });

    it('divisi beasiswa tidak bisa menyunting baris lomba', async () => {
      await request(app.getHttpServer())
        .patch(`/admin/opportunities/${idBaru}`)
        .set(SEBAGAI, 'user-beasiswa')
        .send({ status: 'ARSIP' })
        .expect(403);
    });

    it('masukan yang tidak sesuai skema dijawab 400', async () => {
      await request(app.getHttpServer())
        .post('/admin/opportunities')
        .set(SEBAGAI, 'user-lomba')
        .send({ title: 'Tanpa sisanya' })
        .expect(400);
    });
  });

  describe('daftar panel per divisi', () => {
    it('pengurus lomba hanya melihat lomba', async () => {
      const tanggapan = await request(app.getHttpServer())
        .get('/admin/opportunities')
        .set(SEBAGAI, 'user-lomba')
        .expect(200);

      expect(
        tanggapan.body.rows.every((baris: { category: string }) => baris.category === 'LOMBA'),
      ).toBe(true);
    });

    it('pengurus beasiswa hanya melihat beasiswa, termasuk yang masih draf', async () => {
      const tanggapan = await request(app.getHttpServer())
        .get('/admin/opportunities')
        .set(SEBAGAI, 'user-beasiswa')
        .expect(200);

      expect(
        tanggapan.body.rows.every((baris: { category: string }) => baris.category === 'BEASISWA'),
      ).toBe(true);
      expect(
        tanggapan.body.rows.some((baris: { status: string }) => baris.status === 'DRAFT'),
      ).toBe(true);
    });

    it('koordinator bidang melihat kedua kategori', async () => {
      const tanggapan = await request(app.getHttpServer())
        .get('/admin/opportunities')
        .set(SEBAGAI, 'user-koordinator-akademik')
        .expect(200);

      const kategori = new Set(
        tanggapan.body.rows.map((baris: { category: string }) => baris.category),
      );

      expect(kategori).toEqual(new Set(['LOMBA', 'BEASISWA']));
    });
  });
});
