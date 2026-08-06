import {
  createParamDecorator,
  ForbiddenException,
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { can } from '@himatika/contracts';
import { ActorService, type CurrentActor } from './actor.service';

// user diisi lapisan autentikasi yang belum ada. Selama masih kosong, guard ini
// menolak semua permintaan, jadi endpoint pengurus tertutup dan bukan terbuka.
export type RequestWithActor = {
  user?: { id: string };
  actor?: CurrentActor;
};

@Injectable()
export class ManageGuard implements CanActivate {
  constructor(private readonly actors: ActorService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithActor>();
    const userId = request.user?.id;

    if (userId === undefined) {
      throw new ForbiddenException('Tidak ada sesi yang dikenali.');
    }

    const actor = await this.actors.resolve(userId);

    // Gerbang kasar: boleh membuka panel pengurus sama sekali atau tidak.
    // Kategori mana yang boleh disentuh diperiksa lagi di service, karena di
    // sanalah baris yang bersangkutan sudah di tangan.
    if (actor === null || !can(actor, 'manage')) {
      throw new ForbiddenException('Tidak berwenang mengelola peluang.');
    }

    request.actor = actor;

    return true;
  }
}

export const CurrentActorParam = createParamDecorator(
  (_data: unknown, context: ExecutionContext): CurrentActor => {
    const request = context.switchToHttp().getRequest<RequestWithActor>();

    if (request.actor === undefined) {
      // Hanya terjadi kalau dipakai di rute tanpa ManageGuard.
      throw new ForbiddenException('Tidak ada sesi yang dikenali.');
    }

    return request.actor;
  },
);
