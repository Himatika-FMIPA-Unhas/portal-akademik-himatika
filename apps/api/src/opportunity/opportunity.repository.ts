import { Injectable } from '@nestjs/common';
import type { OpportunityCategory, OpportunityFilter } from '@himatika/contracts';
import type { Opportunity, Periode } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

export type CreateOpportunityRow = Pick<
  Opportunity,
  | 'title'
  | 'slug'
  | 'category'
  | 'organizer'
  | 'description'
  | 'deadline'
  | 'registrationUrl'
  | 'posterUrl'
  | 'periodeId'
  | 'createdById'
>;

// periodeId dan createdById tidak ikut: keduanya jejak asal usul baris, bukan isi
// yang boleh disunting ulang.
export type UpdateOpportunityRow = Partial<
  Omit<CreateOpportunityRow, 'periodeId' | 'createdById'> & Pick<Opportunity, 'status'>
>;

export type OpportunityPage = {
  rows: Opportunity[];
  total: number;
};

// Hanya kueri, tanpa aturan bisnis. Yang memutuskan status mana yang boleh dilihat
// siapa adalah service, bukan berkas ini.
@Injectable()
export class OpportunityRepository {
  constructor(private readonly prisma: PrismaService) {}

  // categories adalah batas yang ditambahkan pemanggil, bukan permintaan pengguna.
  // Daftar kosong berarti tidak ada kategori yang boleh dilihat, dan hasilnya nihil.
  async list(
    filter: OpportunityFilter,
    categories?: readonly OpportunityCategory[],
  ): Promise<OpportunityPage> {
    const where = {
      category: categories === undefined ? filter.category : { in: [...categories] },
      status: filter.status,
      ...(filter.search === undefined
        ? {}
        : { title: { contains: filter.search, mode: 'insensitive' as const } }),
    };

    // Satu transaksi supaya total tidak dihitung dari kondisi database yang sudah bergeser.
    const [rows, total] = await this.prisma.$transaction([
      this.prisma.opportunity.findMany({
        where,
        orderBy: { deadline: 'asc' },
        skip: (filter.page - 1) * filter.perPage,
        take: filter.perPage,
      }),
      this.prisma.opportunity.count({ where }),
    ]);

    return { rows, total };
  }

  findById(id: string): Promise<Opportunity | null> {
    return this.prisma.opportunity.findUnique({ where: { id } });
  }

  findBySlug(slug: string): Promise<Opportunity | null> {
    return this.prisma.opportunity.findUnique({ where: { slug } });
  }

  async slugTaken(slug: string): Promise<boolean> {
    return (await this.prisma.opportunity.count({ where: { slug } })) > 0;
  }

  create(data: CreateOpportunityRow): Promise<Opportunity> {
    return this.prisma.opportunity.create({ data });
  }

  update(id: string, data: UpdateOpportunityRow): Promise<Opportunity> {
    return this.prisma.opportunity.update({ where: { id }, data });
  }

  // Indeks unik parsial menjamin paling banyak satu baris tanpa tanggal selesai.
  // Tinggal di sini sampai ada modul kedua yang membutuhkannya.
  findOngoingPeriode(): Promise<Periode | null> {
    return this.prisma.periode.findFirst({ where: { endsAt: null } });
  }
}
