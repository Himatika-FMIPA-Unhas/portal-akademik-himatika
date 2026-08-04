import { PrismaPg } from '@prisma/adapter-pg';
import { config as muatEnv } from 'dotenv';
import { PrismaClient } from '../generated/prisma/client';
import { Bidang, Divisi, Jabatan, PeranSistem, Prodi, StatusKeanggotaan } from '../generated/prisma/enums';

// Diperlukan saat seed dijalankan langsung, di luar prisma db seed.
muatEnv({ path: '../../.env' });

// Semua id ditulis eksplisit supaya hasil seed identik setiap kali dijalankan.
// Nama, email, dan NIM di bawah ini fiktif, bukan data pengurus sungguhan.
const VERSI_KEBIJAKAN = '2026-01';

const PERIODE = [
  { id: 'periode-2025', tahun: 2025, mulai: '2025-02-01', selesai: '2026-01-31' },
  { id: 'periode-2026', tahun: 2026, mulai: '2026-02-01', selesai: null },
] as const;

type Penugasan = {
  periodeId: string;
  bidang: Bidang;
  divisi: Divisi;
  jabatan: Jabatan;
};

type Anggota = {
  id: string;
  nama: string;
  nim: string;
  prodi: Prodi;
  angkatan: number;
  status?: StatusKeanggotaan;
  peranSistem?: PeranSistem;
  penugasan?: Penugasan[];
};

const BIDANG_AKADEMIK = Bidang.AKADEMIK_DAN_KEMAHASISWAAN;

function pengurusAkademik(divisi: Divisi, jabatan: Jabatan = Jabatan.ANGGOTA): Penugasan[] {
  return [{ periodeId: 'periode-2026', bidang: BIDANG_AKADEMIK, divisi, jabatan }];
}

const ANGGOTA: Anggota[] = [
  {
    id: 'user-admin',
    nama: 'Administrator Portal',
    nim: 'H011240001',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    peranSistem: PeranSistem.SUPERADMIN,
    penugasan: pengurusAkademik(Divisi.PORTAL),
  },
  {
    id: 'user-ketua-umum',
    nama: 'Ketua Umum',
    nim: 'H011230001',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2023,
    penugasan: [
      {
        periodeId: 'periode-2026',
        bidang: Bidang.PENGURUS_INTI,
        divisi: Divisi.TANPA_DIVISI,
        jabatan: Jabatan.KETUA_UMUM,
      },
    ],
  },
  {
    id: 'user-koordinator-akademik',
    nama: 'Koordinator Bidang Akademik',
    nim: 'H011240002',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.TANPA_DIVISI, Jabatan.KOORDINATOR),
  },
  {
    // Satu orang bisa memegang dua peran sekaligus, sebagaimana struktur asli.
    id: 'user-sekretaris-akademik',
    nama: 'Sekretaris Bidang Akademik',
    nim: 'H011240003',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    penugasan: [
      ...pengurusAkademik(Divisi.TANPA_DIVISI, Jabatan.SEKRETARIS_BIDANG),
      ...pengurusAkademik(Divisi.AKADEMIK_KAKAK),
    ],
  },
  {
    id: 'user-akademik-adik-matematika',
    nama: 'Penanggung Jawab Akademik Adik Matematika',
    nim: 'H011240004',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.AKADEMIK_ADIK),
  },
  {
    id: 'user-lomba',
    nama: 'Penanggung Jawab Lomba',
    nim: 'H071240005',
    prodi: Prodi.SISTEM_INFORMASI,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.LOMBA),
  },
  {
    id: 'user-beasiswa',
    nama: 'Penanggung Jawab Beasiswa',
    nim: 'H071240006',
    prodi: Prodi.SISTEM_INFORMASI,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.BEASISWA),
  },
  {
    id: 'user-ukt',
    nama: 'Penanggung Jawab UKT',
    nim: 'H051240007',
    prodi: Prodi.AKTUARIA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.UKT),
  },
  {
    id: 'user-wisuda',
    nama: 'Penanggung Jawab Wisuda',
    nim: 'H051240008',
    prodi: Prodi.AKTUARIA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.WISUDA),
  },
  {
    id: 'user-penghubung',
    nama: 'Penghubung Departemen',
    nim: 'H011240009',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.PENGHUBUNG),
  },
  {
    id: 'user-konten',
    nama: 'Penanggung Jawab Konten',
    nim: 'H071240010',
    prodi: Prodi.SISTEM_INFORMASI,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.KONTEN),
  },
  {
    // Penugasannya berada di periode yang sudah ditutup, jadi tidak lagi aktif.
    id: 'user-demisioner',
    nama: 'Pengurus Demisioner',
    nim: 'H011220011',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2022,
    penugasan: [
      {
        periodeId: 'periode-2025',
        bidang: Bidang.EKSTERNAL,
        divisi: Divisi.TANPA_DIVISI,
        jabatan: Jabatan.KOORDINATOR,
      },
    ],
  },
  { id: 'user-anggota-2025-a', nama: 'Anggota Matematika 2025', nim: 'H011250012', prodi: Prodi.MATEMATIKA, angkatan: 2025 },
  { id: 'user-anggota-2025-b', nama: 'Anggota Sistem Informasi 2025', nim: 'H071250013', prodi: Prodi.SISTEM_INFORMASI, angkatan: 2025 },
  { id: 'user-anggota-2025-c', nama: 'Anggota Aktuaria 2025', nim: 'H051250014', prodi: Prodi.AKTUARIA, angkatan: 2025 },
  {
    id: 'user-anggota-cuti',
    nama: 'Anggota Sedang Cuti',
    nim: 'H011230015',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2023,
    status: StatusKeanggotaan.CUTI,
  },
  {
    id: 'user-alumni',
    nama: 'Alumni Aktuaria',
    nim: 'H051210016',
    prodi: Prodi.AKTUARIA,
    angkatan: 2021,
    status: StatusKeanggotaan.LULUS,
  },
];

const adapter = new PrismaPg({ connectionString: process.env['DATABASE_URL'] });
const prisma = new PrismaClient({ adapter });

async function main() {
  for (const periode of PERIODE) {
    const data = {
      tahun: periode.tahun,
      mulai: new Date(periode.mulai),
      selesai: periode.selesai === null ? null : new Date(periode.selesai),
    };

    await prisma.periode.upsert({
      where: { id: periode.id },
      update: data,
      create: { id: periode.id, ...data },
    });
  }

  for (const anggota of ANGGOTA) {
    const email = `${anggota.id.replace('user-', '')}@himatika.test`;
    const status = anggota.status ?? StatusKeanggotaan.AKTIF;
    const peranSistem = anggota.peranSistem ?? PeranSistem.USER;

    await prisma.user.upsert({
      where: { id: anggota.id },
      update: { email, nama: anggota.nama, peranSistem },
      create: { id: anggota.id, email, nama: anggota.nama, peranSistem },
    });

    const keanggotaan = {
      nim: anggota.nim,
      prodi: anggota.prodi,
      angkatan: anggota.angkatan,
      status,
    };

    await prisma.membership.upsert({
      where: { userId: anggota.id },
      update: keanggotaan,
      create: { id: `membership-${anggota.id}`, userId: anggota.id, ...keanggotaan },
    });

    await prisma.consentRecord.upsert({
      where: { id: `consent-${anggota.id}` },
      update: { versiKebijakan: VERSI_KEBIJAKAN },
      create: {
        id: `consent-${anggota.id}`,
        userId: anggota.id,
        versiKebijakan: VERSI_KEBIJAKAN,
        disetujuiPada: new Date('2026-02-01'),
      },
    });

    for (const [urutan, penugasan] of (anggota.penugasan ?? []).entries()) {
      await prisma.roleAssignment.upsert({
        where: {
          userId_periodeId_bidang_divisi_jabatan: {
            userId: anggota.id,
            periodeId: penugasan.periodeId,
            bidang: penugasan.bidang,
            divisi: penugasan.divisi,
            jabatan: penugasan.jabatan,
          },
        },
        update: {},
        create: { id: `peran-${anggota.id}-${urutan}`, userId: anggota.id, ...penugasan },
      });
    }
  }

  const jumlah = {
    periode: await prisma.periode.count(),
    user: await prisma.user.count(),
    keanggotaan: await prisma.membership.count(),
    penugasan: await prisma.roleAssignment.count(),
    persetujuan: await prisma.consentRecord.count(),
  };

  console.log('Seed selesai:', jumlah);
}

main()
  .catch((galat: unknown) => {
    console.error(galat);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
