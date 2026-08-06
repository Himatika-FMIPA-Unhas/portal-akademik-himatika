import { PrismaPg } from '@prisma/adapter-pg';
import { config as loadEnv } from 'dotenv';
import { PrismaClient } from '../generated/prisma/client';
import {
  Bidang,
  Divisi,
  Jabatan,
  SystemRole,
  Prodi,
  MembershipStatus,
  OpportunityCategory,
  ParticipationStatus,
  PublicationStatus,
} from '../generated/prisma/enums';

// Dibutuhkan saat seed dijalankan langsung, di luar prisma db seed.
loadEnv({ path: '../../.env' });

// Id ditulis eksplisit supaya hasilnya identik tiap kali dijalankan.
// Nama, email, dan NIM fiktif.
const POLICY_VERSION = '2026-01';

const PERIODE = [
  { id: 'periode-2025', year: 2025, startsAt: '2025-02-01', endsAt: '2026-01-31' },
  { id: 'periode-2026', year: 2026, startsAt: '2026-02-01', endsAt: null },
] as const;

type Penugasan = {
  periodeId: string;
  bidang: Bidang;
  divisi: Divisi;
  jabatan: Jabatan;
};

type Anggota = {
  id: string;
  name: string;
  nim: string;
  prodi: Prodi;
  angkatan: number;
  status?: MembershipStatus;
  systemRole?: SystemRole;
  penugasan?: Penugasan[];
};

const BIDANG_AKADEMIK = Bidang.AKADEMIK_DAN_KEMAHASISWAAN;

function pengurusAkademik(divisi: Divisi, jabatan: Jabatan = Jabatan.ANGGOTA): Penugasan[] {
  return [{ periodeId: 'periode-2026', bidang: BIDANG_AKADEMIK, divisi, jabatan }];
}

const ANGGOTA: Anggota[] = [
  {
    id: 'user-admin',
    name: 'Administrator Portal',
    nim: 'H011240001',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    systemRole: SystemRole.SUPERADMIN,
    penugasan: pengurusAkademik(Divisi.PORTAL),
  },
  {
    id: 'user-ketua-umum',
    name: 'Ketua Umum',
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
    name: 'Koordinator Bidang Akademik',
    nim: 'H011240002',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.TANPA_DIVISI, Jabatan.KOORDINATOR),
  },
  {
    // Dua peran sekaligus, seperti di struktur asli.
    id: 'user-sekretaris-akademik',
    name: 'Sekretaris Bidang Akademik',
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
    name: 'Penanggung Jawab Akademik Adik Matematika',
    nim: 'H011240004',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.AKADEMIK_ADIK),
  },
  {
    id: 'user-lomba',
    name: 'Penanggung Jawab Lomba',
    nim: 'H071240005',
    prodi: Prodi.SISTEM_INFORMASI,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.LOMBA),
  },
  {
    id: 'user-beasiswa',
    name: 'Penanggung Jawab Beasiswa',
    nim: 'H071240006',
    prodi: Prodi.SISTEM_INFORMASI,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.BEASISWA),
  },
  {
    id: 'user-ukt',
    name: 'Penanggung Jawab UKT',
    nim: 'H051240007',
    prodi: Prodi.AKTUARIA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.UKT),
  },
  {
    id: 'user-wisuda',
    name: 'Penanggung Jawab Wisuda',
    nim: 'H051240008',
    prodi: Prodi.AKTUARIA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.WISUDA),
  },
  {
    id: 'user-penghubung',
    name: 'Penghubung Departemen',
    nim: 'H011240009',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.PENGHUBUNG),
  },
  {
    id: 'user-konten',
    name: 'Penanggung Jawab Konten',
    nim: 'H071240010',
    prodi: Prodi.SISTEM_INFORMASI,
    angkatan: 2024,
    penugasan: pengurusAkademik(Divisi.KONTEN),
  },
  {
    // Periodenya sudah ditutup, jadi penugasannya tidak aktif.
    id: 'user-demisioner',
    name: 'Pengurus Demisioner',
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
  {
    id: 'user-anggota-2025-a',
    name: 'Anggota Matematika 2025',
    nim: 'H011250012',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2025,
  },
  {
    id: 'user-anggota-2025-b',
    name: 'Anggota Sistem Informasi 2025',
    nim: 'H071250013',
    prodi: Prodi.SISTEM_INFORMASI,
    angkatan: 2025,
  },
  {
    id: 'user-anggota-2025-c',
    name: 'Anggota Aktuaria 2025',
    nim: 'H051250014',
    prodi: Prodi.AKTUARIA,
    angkatan: 2025,
  },
  {
    id: 'user-anggota-cuti',
    name: 'Anggota Sedang Cuti',
    nim: 'H011230015',
    prodi: Prodi.MATEMATIKA,
    angkatan: 2023,
    status: MembershipStatus.CUTI,
  },
  {
    id: 'user-alumni',
    name: 'Alumni Aktuaria',
    nim: 'H051210016',
    prodi: Prodi.AKTUARIA,
    angkatan: 2021,
    status: MembershipStatus.LULUS,
  },
];

// Tenggat dihitung relatif terhadap hari seed dijalankan, supaya data pengembangan
// tetap punya campuran yang masih berlaku dan yang sudah lewat.
function inDays(days: number): Date {
  const date = new Date();
  date.setUTCHours(23, 59, 0, 0);
  date.setUTCDate(date.getUTCDate() + days);
  return date;
}

type Peserta = {
  membershipId: string;
  status: ParticipationStatus;
  note?: string;
};

type Peluang = {
  id: string;
  title: string;
  slug: string;
  category: OpportunityCategory;
  organizer: string;
  description: string;
  deadlineInDays: number;
  registrationUrl?: string;
  status: PublicationStatus;
  createdById: string;
  peserta?: Peserta[];
};

const PELUANG: Peluang[] = [
  {
    id: 'opportunity-gemastik',
    title: 'Gemastik XIX Divisi Data Mining',
    slug: 'gemastik-xix-divisi-data-mining',
    category: OpportunityCategory.LOMBA,
    organizer: 'Puspresnas',
    description:
      'Kompetisi mahasiswa bidang teknologi informasi. Pendaftaran tim maksimal tiga orang dengan satu dosen pembimbing.',
    deadlineInDays: 21,
    registrationUrl: 'https://example.test/gemastik',
    status: PublicationStatus.TERBIT,
    createdById: 'user-lomba',
    peserta: [
      { membershipId: 'membership-user-anggota-2025-a', status: ParticipationStatus.MENDAFTAR },
      {
        membershipId: 'membership-user-anggota-2025-b',
        status: ParticipationStatus.LOLOS_SELEKSI,
        note: 'Lolos tahap penyisihan wilayah.',
      },
    ],
  },
  {
    id: 'opportunity-lomba-statistika',
    title: 'Olimpiade Statistika Tingkat Wilayah Timur',
    slug: 'olimpiade-statistika-tingkat-wilayah-timur',
    category: OpportunityCategory.LOMBA,
    organizer: 'Forum Statistika Indonesia Timur',
    description: 'Babak penyisihan daring, babak final luring di Makassar.',
    // Sudah lewat, tetapi masih berstatus terbit. Dipakai menguji aturan arsip di tampilan publik.
    deadlineInDays: -14,
    registrationUrl: 'https://example.test/olimpiade-statistika',
    status: PublicationStatus.TERBIT,
    createdById: 'user-lomba',
    peserta: [
      {
        membershipId: 'membership-user-anggota-2025-c',
        status: ParticipationStatus.JUARA,
        note: 'Juara 2 kategori perorangan.',
      },
      { membershipId: 'membership-user-anggota-2025-a', status: ParticipationStatus.TIDAK_LOLOS },
    ],
  },
  {
    id: 'opportunity-beasiswa-unggulan',
    title: 'Beasiswa Unggulan Kemendikbud 2026',
    slug: 'beasiswa-unggulan-kemendikbud-2026',
    category: OpportunityCategory.BEASISWA,
    organizer: 'Kemendikbudristek',
    description:
      'Beasiswa penuh untuk mahasiswa berprestasi. Wajib melampirkan transkrip dan esai.',
    deadlineInDays: 45,
    registrationUrl: 'https://example.test/beasiswa-unggulan',
    status: PublicationStatus.TERBIT,
    createdById: 'user-beasiswa',
  },
  {
    id: 'opportunity-beasiswa-internal',
    title: 'Bantuan Pendidikan Alumni Himatika',
    slug: 'bantuan-pendidikan-alumni-himatika',
    category: OpportunityCategory.BEASISWA,
    organizer: 'Ikatan Alumni Himatika FMIPA Unhas',
    description: 'Bantuan sekali cair untuk anggota aktif yang sedang mengalami kendala biaya.',
    deadlineInDays: 3,
    status: PublicationStatus.DRAFT,
    createdById: 'user-beasiswa',
  },
  {
    id: 'opportunity-lomba-arsip',
    title: 'Kompetisi Aktuaria Musim Panas 2025',
    slug: 'kompetisi-aktuaria-musim-panas-2025',
    category: OpportunityCategory.LOMBA,
    organizer: 'Perusahaan Asuransi Fiktif',
    description:
      'Angkatan lalu. Disimpan sebagai arsip agar riwayat peluang tetap bisa ditelusuri.',
    deadlineInDays: -180,
    status: PublicationStatus.ARSIP,
    createdById: 'user-beasiswa',
  },
];

const adapter = new PrismaPg({ connectionString: process.env['DATABASE_URL'] });
const prisma = new PrismaClient({ adapter });

async function main() {
  for (const periode of PERIODE) {
    const data = {
      year: periode.year,
      startsAt: new Date(periode.startsAt),
      endsAt: periode.endsAt === null ? null : new Date(periode.endsAt),
    };

    await prisma.periode.upsert({
      where: { id: periode.id },
      update: data,
      create: { id: periode.id, ...data },
    });
  }

  for (const anggota of ANGGOTA) {
    const email = `${anggota.id.replace('user-', '')}@himatika.test`;
    const status = anggota.status ?? MembershipStatus.AKTIF;
    const systemRole = anggota.systemRole ?? SystemRole.USER;

    await prisma.user.upsert({
      where: { id: anggota.id },
      update: { email, name: anggota.name, systemRole },
      create: { id: anggota.id, email, name: anggota.name, systemRole },
    });

    const membership = {
      nim: anggota.nim,
      prodi: anggota.prodi,
      angkatan: anggota.angkatan,
      status,
    };

    await prisma.membership.upsert({
      where: { userId: anggota.id },
      update: membership,
      create: { id: `membership-${anggota.id}`, userId: anggota.id, ...membership },
    });

    await prisma.consentRecord.upsert({
      where: { id: `consent-${anggota.id}` },
      update: { policyVersion: POLICY_VERSION },
      create: {
        id: `consent-${anggota.id}`,
        userId: anggota.id,
        policyVersion: POLICY_VERSION,
        consentedAt: new Date('2026-02-01'),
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

  for (const peluang of PELUANG) {
    const { id, peserta, deadlineInDays, ...kolom } = peluang;
    const data = { ...kolom, deadline: inDays(deadlineInDays), periodeId: 'periode-2026' };

    await prisma.opportunity.upsert({
      where: { id },
      update: data,
      create: { id, ...data },
    });

    for (const orang of peserta ?? []) {
      await prisma.opportunityParticipation.upsert({
        where: {
          opportunityId_membershipId: { opportunityId: id, membershipId: orang.membershipId },
        },
        update: { status: orang.status, note: orang.note ?? null },
        create: {
          id: `participation-${id}-${orang.membershipId}`,
          opportunityId: id,
          membershipId: orang.membershipId,
          status: orang.status,
          note: orang.note ?? null,
        },
      });
    }
  }

  const jumlah = {
    periode: await prisma.periode.count(),
    user: await prisma.user.count(),
    membership: await prisma.membership.count(),
    roleAssignments: await prisma.roleAssignment.count(),
    consents: await prisma.consentRecord.count(),
    opportunities: await prisma.opportunity.count(),
    participations: await prisma.opportunityParticipation.count(),
  };

  console.log('Seed selesai:', jumlah);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
