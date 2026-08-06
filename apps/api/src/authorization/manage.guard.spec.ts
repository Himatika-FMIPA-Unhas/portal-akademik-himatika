import { ForbiddenException, type ExecutionContext } from '@nestjs/common';
import type { ActorService, CurrentActor } from './actor.service';
import { ManageGuard, type RequestWithActor } from './manage.guard';

function konteks(request: RequestWithActor): ExecutionContext {
  return {
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
}

function guard(resolved: CurrentActor | null): ManageGuard {
  const actors = { resolve: jest.fn().mockResolvedValue(resolved) };

  return new ManageGuard(actors as unknown as ActorService);
}

const pengurusLomba: CurrentActor = {
  id: 'user-lomba',
  systemRole: 'USER',
  roleAssignments: [
    {
      id: 'peran-1',
      userId: 'user-lomba',
      periodeId: 'periode-2026',
      bidang: 'AKADEMIK_DAN_KEMAHASISWAAN',
      divisi: 'LOMBA',
      jabatan: 'ANGGOTA',
    },
  ],
};

const pengurusBidangLain: CurrentActor = {
  ...pengurusLomba,
  roleAssignments: [{ ...pengurusLomba.roleAssignments[0]!, bidang: 'PENGADERAN' }],
};

describe('ManageGuard', () => {
  // Selama modul autentikasi belum ada, tidak ada yang mengisi request.user.
  // Test ini yang menjamin keadaan itu berarti tertutup, bukan terbuka.
  it('menolak permintaan tanpa sesi', async () => {
    await expect(guard(pengurusLomba).canActivate(konteks({}))).rejects.toBeInstanceOf(
      ForbiddenException,
    );
  });

  it('menolak pengguna yang tidak dikenal', async () => {
    await expect(
      guard(null).canActivate(konteks({ user: { id: 'entah' } })),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('menolak pengurus dari bidang lain', async () => {
    await expect(
      guard(pengurusBidangLain).canActivate(konteks({ user: { id: 'user-lomba' } })),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('meloloskan pengurus peluang dan menitipkan actor ke request', async () => {
    const request: RequestWithActor = { user: { id: 'user-lomba' } };

    await expect(guard(pengurusLomba).canActivate(konteks(request))).resolves.toBe(true);
    expect(request.actor).toBe(pengurusLomba);
  });
});
