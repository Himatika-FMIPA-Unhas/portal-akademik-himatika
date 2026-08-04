import { z } from 'zod';
import { Bidang, Divisi, Jabatan, MembershipStatus, Prodi, SystemRole } from './enums';

// Bukan z.uuid(): seed memakai id yang mudah dibaca.
const id = z.string().min(1);

// Terima Date maupun string ISO, supaya skema yang sama dipakai sebelum dan sesudah JSON.
const timestamp = z.coerce.date();

export const userSchema = z.object({
  id,
  email: z.email(),
  name: z.string().min(1),
  systemRole: SystemRole,
  createdAt: timestamp,
  updatedAt: timestamp,
});
export type User = z.infer<typeof userSchema>;

export const membershipSchema = z.object({
  id,
  userId: id,
  nim: z.string().min(1),
  prodi: Prodi,
  angkatan: z.int().min(1900),
  status: MembershipStatus,
});
export type Membership = z.infer<typeof membershipSchema>;

export const periodeSchema = z.object({
  id,
  year: z.int().min(1900),
  startsAt: timestamp,
  // Kosong sampai pengurus berikutnya dilantik.
  endsAt: timestamp.nullable(),
});
export type Periode = z.infer<typeof periodeSchema>;

export const roleAssignmentSchema = z.object({
  id,
  userId: id,
  periodeId: id,
  bidang: Bidang,
  divisi: Divisi,
  jabatan: Jabatan,
});
export type RoleAssignment = z.infer<typeof roleAssignmentSchema>;

export const consentRecordSchema = z.object({
  id,
  userId: id,
  policyVersion: z.string().min(1),
  consentedAt: timestamp,
  revokedAt: timestamp.nullable(),
});
export type ConsentRecord = z.infer<typeof consentRecordSchema>;

export function isPeriodeActive(periode: Periode, now: Date = new Date()): boolean {
  if (periode.startsAt > now) {
    return false;
  }

  return periode.endsAt === null || periode.endsAt > now;
}
