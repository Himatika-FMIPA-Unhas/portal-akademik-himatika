import {
  createOpportunitySchema,
  opportunityFilterSchema,
  opportunitySchema,
  publicOpportunitySchema,
} from './opportunity';

const baris = {
  id: 'opportunity-gemastik',
  title: 'Gemastik XIX Divisi Data Mining',
  slug: 'gemastik-xix-divisi-data-mining',
  category: 'LOMBA',
  organizer: 'Puspresnas',
  description: 'Kompetisi mahasiswa bidang teknologi informasi.',
  deadline: '2026-09-01T00:00:00.000Z',
  registrationUrl: 'https://example.test/gemastik',
  posterUrl: null,
  status: 'TERBIT',
  periodeId: 'periode-2026',
  createdById: 'user-lomba',
  createdAt: '2026-08-01T00:00:00.000Z',
  updatedAt: '2026-08-01T00:00:00.000Z',
};

describe('opportunitySchema', () => {
  it('menerima tanggal dalam bentuk string ISO dari JSON', () => {
    expect(opportunitySchema.parse(baris).deadline).toBeInstanceOf(Date);
  });

  it('menolak slug yang mengandung huruf besar atau spasi', () => {
    expect(opportunitySchema.safeParse({ ...baris, slug: 'Gemastik XIX' }).success).toBe(false);
  });
});

describe('publicOpportunitySchema', () => {
  it('membuang status, periode, dan penulis dari baris utuh', () => {
    const parsed = publicOpportunitySchema.parse(baris);

    expect(parsed).not.toHaveProperty('status');
    expect(parsed).not.toHaveProperty('periodeId');
    expect(parsed).not.toHaveProperty('createdById');
    expect(parsed.slug).toBe('gemastik-xix-divisi-data-mining');
  });
});

describe('createOpportunitySchema', () => {
  const masukan = {
    title: 'Olimpiade Statistika',
    category: 'LOMBA',
    organizer: 'Forum Statistika Indonesia Timur',
    description: 'Babak penyisihan daring.',
    deadline: '2026-10-01T00:00:00.000Z',
  };

  it('mengabaikan slug, status, dan periode yang dikirim klien', () => {
    const parsed = createOpportunitySchema.parse({
      ...masukan,
      slug: 'slug-pilihan-klien',
      status: 'TERBIT',
      periodeId: 'periode-2020',
    });

    expect(parsed).not.toHaveProperty('slug');
    expect(parsed).not.toHaveProperty('status');
    expect(parsed).not.toHaveProperty('periodeId');
  });

  it('menolak tautan pendaftaran yang bukan URL', () => {
    expect(
      createOpportunitySchema.safeParse({ ...masukan, registrationUrl: 'bukan-url' }).success,
    ).toBe(false);
  });
});

describe('opportunityFilterSchema', () => {
  it('memberi halaman pertama saat query kosong', () => {
    expect(opportunityFilterSchema.parse({})).toEqual({ page: 1, perPage: 20 });
  });

  it('mengubah angka berbentuk string dari query string', () => {
    expect(opportunityFilterSchema.parse({ page: '3', perPage: '50' })).toMatchObject({
      page: 3,
      perPage: 50,
    });
  });

  it('menolak perPage di atas batas', () => {
    expect(opportunityFilterSchema.safeParse({ perPage: '500' }).success).toBe(false);
  });
});
