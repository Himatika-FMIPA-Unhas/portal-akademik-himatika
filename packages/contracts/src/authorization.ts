import type { SystemRole } from './enums';
import type { RoleAssignment } from './identity';

export type Action = 'read' | 'manage';

// roleAssignments hanya berisi penugasan periode berjalan. Pemanggil yang menyaringnya,
// karena contracts tidak menyentuh database.
export type Actor = {
  systemRole: SystemRole;
  roleAssignments: RoleAssignment[];
};

// target belum dipakai. Ada sejak awal supaya aturan per objek bisa masuk tanpa
// menyentuh setiap pemanggil.
export function can(actor: Actor, action: Action, target?: unknown): boolean {
  void target;

  if (actor.systemRole === 'SUPERADMIN') {
    return true;
  }

  // Portal terbuka untuk seluruh anggota, termasuk yang tidak memegang jabatan.
  if (action === 'read') {
    return true;
  }

  return actor.roleAssignments.some(
    (assignment) => assignment.bidang === 'AKADEMIK_DAN_KEMAHASISWAAN',
  );
}
