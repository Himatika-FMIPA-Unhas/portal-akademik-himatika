import { can, type Actor } from './authorization';
import type { Bidang, Divisi, Jabatan } from './enums';

function penugasan(bidang: Bidang, divisi: Divisi = 'TANPA_DIVISI', jabatan: Jabatan = 'ANGGOTA') {
  return { id: 'peran-1', userId: 'user-1', periodeId: 'periode-2026', bidang, divisi, jabatan };
}

const anggotaBiasa: Actor = { systemRole: 'USER', roleAssignments: [] };
const pengurusAkademik: Actor = {
  systemRole: 'USER',
  roleAssignments: [penugasan('AKADEMIK_DAN_KEMAHASISWAAN', 'BEASISWA')],
};
const pengurusBidangLain: Actor = {
  systemRole: 'USER',
  roleAssignments: [penugasan('PENGADERAN')],
};

describe('can', () => {
  it('semua anggota boleh membaca, termasuk yang tidak memegang jabatan', () => {
    expect(can(anggotaBiasa, 'read')).toBe(true);
    expect(can(pengurusBidangLain, 'read')).toBe(true);
  });

  it('hanya pengurus bidang akademik yang boleh mengelola', () => {
    expect(can(pengurusAkademik, 'manage')).toBe(true);
    expect(can(pengurusBidangLain, 'manage')).toBe(false);
    expect(can(anggotaBiasa, 'manage')).toBe(false);
  });

  it('superadmin lolos semua aksi', () => {
    expect(can({ systemRole: 'SUPERADMIN', roleAssignments: [] }, 'manage')).toBe(true);
  });
});
