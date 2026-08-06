import { z } from 'zod';

// Harus sama persis dengan enum di apps/api/prisma/schema.prisma.
// Dijaga enum-sync.spec.ts.

export const Prodi = z.enum(['MATEMATIKA', 'SISTEM_INFORMASI', 'AKTUARIA']);
export type Prodi = z.infer<typeof Prodi>;

export const MembershipStatus = z.enum(['AKTIF', 'CUTI', 'LULUS', 'NONAKTIF']);
export type MembershipStatus = z.infer<typeof MembershipStatus>;

// Kewenangan platform. Bukan dasar otorisasi modul bisnis, pakai RoleAssignment.
export const SystemRole = z.enum(['SUPERADMIN', 'USER']);
export type SystemRole = z.infer<typeof SystemRole>;

// PENGURUS_INTI untuk ketua, sekretaris, dan bendahara umum.
export const Bidang = z.enum([
  'PENGURUS_INTI',
  'PENGADERAN',
  'MINAT_DAN_BAKAT',
  'KEROHANIAN_ISLAM',
  'AKADEMIK_DAN_KEMAHASISWAAN',
  'EKSTERNAL',
  'KESEKRETARIATAN',
]);
export type Bidang = z.infer<typeof Bidang>;

// TANPA_DIVISI dipakai peran tingkat bidang, supaya kolomnya tidak pernah null.
export const Divisi = z.enum([
  'TANPA_DIVISI',
  'AKADEMIK_ADIK',
  'AKADEMIK_KAKAK',
  'LOMBA',
  'BEASISWA',
  'UKT',
  'WISUDA',
  'PENGHUBUNG',
  'KONTEN',
  'PORTAL',
]);
export type Divisi = z.infer<typeof Divisi>;

export const Jabatan = z.enum([
  'KETUA_UMUM',
  'SEKRETARIS_UMUM',
  'BENDAHARA_UMUM',
  'KOORDINATOR',
  'SEKRETARIS_BIDANG',
  'ANGGOTA',
]);
export type Jabatan = z.infer<typeof Jabatan>;

export const OpportunityCategory = z.enum(['LOMBA', 'BEASISWA']);
export type OpportunityCategory = z.infer<typeof OpportunityCategory>;

// Dipakai lintas modul, bukan hanya Opportunity.
export const PublicationStatus = z.enum(['DRAFT', 'TERBIT', 'ARSIP']);
export type PublicationStatus = z.infer<typeof PublicationStatus>;

export const ParticipationStatus = z.enum(['MENDAFTAR', 'LOLOS_SELEKSI', 'JUARA', 'TIDAK_LOLOS']);
export type ParticipationStatus = z.infer<typeof ParticipationStatus>;
