import type { Divisi, OpportunityCategory, SystemRole } from './enums';
import type { RoleAssignment } from './identity';

export type Action = 'read' | 'manage';

// roleAssignments hanya berisi penugasan periode berjalan. Pemanggil yang menyaringnya,
// karena contracts tidak menyentuh database.
export type Actor = {
  systemRole: SystemRole;
  roleAssignments: RoleAssignment[];
};

export type OpportunityTarget = {
  category: OpportunityCategory;
};

// Lapis kedua otorisasi. Bidang menentukan siapa boleh masuk panel pengurus,
// divisi menentukan menu mana yang terbuka di dalamnya.
//
// TANPA_DIVISI mewakili peran tingkat bidang seperti koordinator dan sekretaris
// bidang. Mereka mengawasi seluruh divisi, jadi kedua kategori terbuka. Tanpa ini
// peran tingkat bidang tidak akan punya menu apa pun.
//
// Divisi yang tidak terdaftar di sini, termasuk PORTAL, tidak menyentuh peluang.
// Pengelola portal yang perlu membetulkan data memakai jalur SUPERADMIN, supaya
// daftar orang yang bisa menerbitkan info beasiswa tetap pendek.
const KATEGORI_PER_DIVISI: Partial<Record<Divisi, readonly OpportunityCategory[]>> = {
  TANPA_DIVISI: ['LOMBA', 'BEASISWA'],
  LOMBA: ['LOMBA'],
  BEASISWA: ['BEASISWA'],
};

// target kosong berarti pertanyaannya "boleh membuka menu peluang sama sekali?".
// Dengan target, pertanyaannya menyempit ke satu kategori.
export function can(actor: Actor, action: Action, target?: OpportunityTarget): boolean {
  if (actor.systemRole === 'SUPERADMIN') {
    return true;
  }

  // Portal terbuka untuk seluruh anggota, termasuk yang tidak memegang jabatan.
  if (action === 'read') {
    return true;
  }

  return actor.roleAssignments.some((assignment) => {
    if (assignment.bidang !== 'AKADEMIK_DAN_KEMAHASISWAAN') {
      return false;
    }

    const kategori = KATEGORI_PER_DIVISI[assignment.divisi];

    if (kategori === undefined) {
      return false;
    }

    return target === undefined || kategori.includes(target.category);
  });
}
