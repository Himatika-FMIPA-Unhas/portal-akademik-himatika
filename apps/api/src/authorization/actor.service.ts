import { Injectable } from '@nestjs/common';
import { isPeriodeActive, type Actor } from '@himatika/contracts';
import { PrismaService } from '../prisma/prisma.service';

// Actor di contracts sengaja tidak punya id, karena ia soal kewenangan, bukan
// identitas. Lapisan HTTP tetap butuh tahu siapa penulis barisnya.
export type CurrentActor = Actor & { id: string };

@Injectable()
export class ActorService {
  constructor(private readonly prisma: PrismaService) {}

  async resolve(userId: string): Promise<CurrentActor | null> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, systemRole: true },
    });

    if (user === null) {
      return null;
    }

    // Peran dibaca dari database tiap permintaan, bukan dititipkan di token.
    // Pencabutan jabatan harus langsung berlaku, bukan menunggu token kedaluwarsa.
    const rows = await this.prisma.roleAssignment.findMany({
      where: { userId, periode: { endsAt: null } },
      include: { periode: true },
    });

    return {
      id: user.id,
      systemRole: user.systemRole,
      // Saringan endsAt di kueri hanya penyaring kasar. Yang menentukan tetap
      // isPeriodeActive, supaya aturan periode berjalan hidup di satu tempat.
      roleAssignments: rows
        .filter((row) => isPeriodeActive(row.periode))
        .map((row) => ({
          id: row.id,
          userId: row.userId,
          periodeId: row.periodeId,
          bidang: row.bidang,
          divisi: row.divisi,
          jabatan: row.jabatan,
        })),
    };
  }
}
