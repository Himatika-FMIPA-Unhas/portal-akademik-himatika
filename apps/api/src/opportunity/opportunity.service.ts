import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  can,
  isPeriodeActive,
  OpportunityCategory,
  publicOpportunitySchema,
  type CreateOpportunity,
  type OpportunityFilter,
  type PublicOpportunity,
  type UpdateOpportunity,
} from '@himatika/contracts';
import type { Opportunity } from '../../generated/prisma/client';
import type { CurrentActor } from '../authorization/actor.service';
import { OpportunityRepository, type OpportunityPage } from './opportunity.repository';

const MAX_SLUG_ATTEMPTS = 50;

export type PublicOpportunityPage = {
  rows: PublicOpportunity[];
  total: number;
};

// NFKD memisahkan huruf beraksen jadi huruf dasar dan tanda diakritik, sehingga
// tandanya ikut tersapu bersama karakter lain dan hurufnya tetap tinggal.
// Tanpa itu, "Café" jadi "caf", bukan "cafe".
export function slugify(title: string): string {
  return title
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Injectable()
export class OpportunityService {
  constructor(private readonly repository: OpportunityRepository) {}

  async create(input: CreateOpportunity, actor: CurrentActor): Promise<Opportunity> {
    this.requireCategory(actor, input.category);

    const periode = await this.repository.findOngoingPeriode();

    if (periode === null || !isPeriodeActive(periode)) {
      throw new ConflictException('Belum ada periode kepengurusan yang berjalan.');
    }

    return this.repository.create({
      title: input.title,
      slug: await this.reserveSlug(input.title),
      category: input.category,
      organizer: input.organizer,
      description: input.description,
      deadline: input.deadline,
      registrationUrl: input.registrationUrl ?? null,
      posterUrl: input.posterUrl ?? null,
      periodeId: periode.id,
      createdById: actor.id,
    });
  }

  // input diteruskan apa adanya: undefined berarti tidak disentuh, null berarti
  // dikosongkan. Membedakan keduanya itulah alasan kontraknya memakai nullish.
  //
  // slug tidak ikut berubah saat judul diperbaiki, karena tautan yang sudah
  // tersebar di grup dan media sosial harus tetap hidup.
  async update(id: string, input: UpdateOpportunity, actor: CurrentActor): Promise<Opportunity> {
    const existing = await this.requireById(id);

    this.requireCategory(actor, existing.category);

    // Memindahkan lomba jadi beasiswa sama dengan menyerahkannya ke divisi lain,
    // jadi kategori tujuan harus ada dalam wewenang yang sama.
    if (input.category !== undefined) {
      this.requireCategory(actor, input.category);
    }

    return this.repository.update(id, input);
  }

  // Panel pengurus hanya menampilkan kategori yang memang jadi urusan divisinya.
  // Penyaringan dilakukan di kueri, bukan setelah baris diambil, supaya nomor
  // halaman dan totalnya tetap benar.
  list(filter: OpportunityFilter, actor: CurrentActor): Promise<OpportunityPage> {
    const wewenang = OpportunityCategory.options.filter((category) =>
      can(actor, 'manage', { category }),
    );
    const diminta =
      filter.category === undefined
        ? wewenang
        : wewenang.filter((category) => category === filter.category);

    return this.repository.list(filter, diminta);
  }

  // status dari klien sengaja ditimpa, bukan divalidasi. Endpoint publik tidak
  // boleh bisa dibujuk menampilkan draf lewat query string.
  async listPublic(filter: OpportunityFilter): Promise<PublicOpportunityPage> {
    const page = await this.repository.list({ ...filter, status: 'TERBIT' });

    return { rows: page.rows.map((row) => publicOpportunitySchema.parse(row)), total: page.total };
  }

  // Draf dan arsip dijawab 404, bukan 403. Beda pesan berarti keberadaan draf
  // bisa ditebak dari luar.
  async findPublishedBySlug(slug: string): Promise<PublicOpportunity> {
    const row = await this.repository.findBySlug(slug);

    if (row === null || row.status !== 'TERBIT') {
      throw new NotFoundException('Peluang tidak ditemukan.');
    }

    return publicOpportunitySchema.parse(row);
  }

  async requireById(id: string): Promise<Opportunity> {
    const row = await this.repository.findById(id);

    if (row === null) {
      throw new NotFoundException('Peluang tidak ditemukan.');
    }

    return row;
  }

  private requireCategory(actor: CurrentActor, category: OpportunityCategory): void {
    if (!can(actor, 'manage', { category })) {
      throw new ForbiddenException('Divisi Anda tidak mengelola kategori ini.');
    }
  }

  private async reserveSlug(title: string): Promise<string> {
    const base = slugify(title);

    if (base === '') {
      throw new BadRequestException('Judul harus memuat sedikitnya satu huruf atau angka.');
    }

    // ponytail: cek lalu sisip, dua permintaan bersamaan masih bisa berebut slug yang
    // sama. Indeks unik pada kolom slug yang jadi penjaga terakhir. Pindah ke retry
    // atas pelanggaran unik kalau benturannya sampai terlihat di produksi.
    for (let attempt = 1; attempt <= MAX_SLUG_ATTEMPTS; attempt += 1) {
      const candidate = attempt === 1 ? base : `${base}-${attempt}`;

      if (!(await this.repository.slugTaken(candidate))) {
        return candidate;
      }
    }

    throw new ConflictException('Terlalu banyak peluang dengan judul serupa.');
  }
}
