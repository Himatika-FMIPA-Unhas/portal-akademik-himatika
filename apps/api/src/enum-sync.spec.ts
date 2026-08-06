import {
  Bidang,
  Divisi,
  Jabatan,
  MembershipStatus,
  OpportunityCategory,
  ParticipationStatus,
  Prodi,
  PublicationStatus,
  SystemRole,
} from '@himatika/contracts';
import * as prisma from '../generated/prisma/enums';

// contracts tidak boleh mengimpor dari apps/api, jadi enum ditulis di dua tempat.
// Test ini yang menahan keduanya tetap sama.

const pairs: Array<[string, readonly string[], Record<string, string>]> = [
  ['Prodi', Prodi.options, prisma.Prodi],
  ['MembershipStatus', MembershipStatus.options, prisma.MembershipStatus],
  ['SystemRole', SystemRole.options, prisma.SystemRole],
  ['Bidang', Bidang.options, prisma.Bidang],
  ['Divisi', Divisi.options, prisma.Divisi],
  ['Jabatan', Jabatan.options, prisma.Jabatan],
  ['OpportunityCategory', OpportunityCategory.options, prisma.OpportunityCategory],
  ['PublicationStatus', PublicationStatus.options, prisma.PublicationStatus],
  ['ParticipationStatus', ParticipationStatus.options, prisma.ParticipationStatus],
];

describe('enum contracts dan schema.prisma', () => {
  for (const [name, fromContracts, fromPrisma] of pairs) {
    it(`${name} sama di kedua tempat`, () => {
      expect([...fromContracts].sort()).toEqual(Object.values(fromPrisma).sort());
    });
  }
});
