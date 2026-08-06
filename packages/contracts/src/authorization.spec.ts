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

const superadmin: Actor = { systemRole: 'SUPERADMIN', roleAssignments: [] };
const pengurusLomba: Actor = {
  systemRole: 'USER',
  roleAssignments: [penugasan('AKADEMIK_DAN_KEMAHASISWAAN', 'LOMBA')],
};
const pengurusBeasiswa: Actor = {
  systemRole: 'USER',
  roleAssignments: [penugasan('AKADEMIK_DAN_KEMAHASISWAAN', 'BEASISWA')],
};
const koordinatorBidang: Actor = {
  systemRole: 'USER',
  roleAssignments: [penugasan('AKADEMIK_DAN_KEMAHASISWAAN', 'TANPA_DIVISI', 'KOORDINATOR')],
};
const pengurusUkt: Actor = {
  systemRole: 'USER',
  roleAssignments: [penugasan('AKADEMIK_DAN_KEMAHASISWAAN', 'UKT')],
};
const pengurusPortal: Actor = {
  systemRole: 'USER',
  roleAssignments: [penugasan('AKADEMIK_DAN_KEMAHASISWAAN', 'PORTAL')],
};

const lomba = { category: 'LOMBA' } as const;
const beasiswa = { category: 'BEASISWA' } as const;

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
    expect(can(superadmin, 'manage')).toBe(true);
  });
});

// Lapis kedua. Bidang menentukan siapa yang boleh masuk panel pengurus, divisi
// menentukan menu mana yang terbuka di dalamnya.
describe('can atas peluang, per kategori', () => {
  it('divisi lomba hanya menyentuh peluang lomba', () => {
    expect(can(pengurusLomba, 'manage', lomba)).toBe(true);
    expect(can(pengurusLomba, 'manage', beasiswa)).toBe(false);
  });

  it('divisi beasiswa hanya menyentuh peluang beasiswa', () => {
    expect(can(pengurusBeasiswa, 'manage', beasiswa)).toBe(true);
    expect(can(pengurusBeasiswa, 'manage', lomba)).toBe(false);
  });

  it('peran tingkat bidang menyentuh kedua kategori', () => {
    expect(can(koordinatorBidang, 'manage', lomba)).toBe(true);
    expect(can(koordinatorBidang, 'manage', beasiswa)).toBe(true);
  });

  it('divisi lain di bidang yang sama tidak menyentuh peluang', () => {
    expect(can(pengurusUkt, 'manage', lomba)).toBe(false);
    expect(can(pengurusUkt, 'manage', beasiswa)).toBe(false);
  });

  // Pengelola portal yang perlu membetulkan data memakai jalur superadmin,
  // supaya daftar orang yang bisa menerbitkan info beasiswa tetap pendek.
  it('divisi portal tidak menyentuh peluang', () => {
    expect(can(pengurusPortal, 'manage', lomba)).toBe(false);
    expect(can(pengurusPortal, 'manage', beasiswa)).toBe(false);
  });

  it('bidang lain tetap ditolak walau kategorinya cocok', () => {
    expect(can(pengurusBidangLain, 'manage', lomba)).toBe(false);
    expect(can(anggotaBiasa, 'manage', beasiswa)).toBe(false);
  });

  it('superadmin lolos tanpa memandang kategori', () => {
    expect(can(superadmin, 'manage', lomba)).toBe(true);
    expect(can(superadmin, 'manage', beasiswa)).toBe(true);
  });

  it('membaca tetap terbuka untuk semua anggota', () => {
    expect(can(anggotaBiasa, 'read', lomba)).toBe(true);
    expect(can(pengurusBidangLain, 'read', beasiswa)).toBe(true);
  });
});
