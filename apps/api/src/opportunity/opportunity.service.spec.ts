import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import type { CreateOpportunity, Divisi, Jabatan } from '@himatika/contracts';
import type { Opportunity, Periode } from '../../generated/prisma/client';
import type { CurrentActor } from '../authorization/actor.service';
import type { OpportunityRepository } from './opportunity.repository';
import { OpportunityService, slugify } from './opportunity.service';

const periodeBerjalan: Periode = {
  id: 'periode-2026',
  year: 2026,
  startsAt: new Date('2026-02-01'),
  endsAt: null,
};

const baris: Opportunity = {
  id: 'opportunity-gemastik',
  title: 'Gemastik XIX',
  slug: 'gemastik-xix',
  category: 'LOMBA',
  organizer: 'Puspresnas',
  description: 'Kompetisi mahasiswa bidang teknologi informasi.',
  deadline: new Date('2026-09-01'),
  registrationUrl: null,
  posterUrl: null,
  status: 'TERBIT',
  periodeId: 'periode-2026',
  createdById: 'user-lomba',
  createdAt: new Date('2026-08-01'),
  updatedAt: new Date('2026-08-01'),
};

function pengurus(id: string, divisi: Divisi, jabatan: Jabatan = 'ANGGOTA'): CurrentActor {
  return {
    id,
    systemRole: 'USER',
    roleAssignments: [
      {
        id: `peran-${id}`,
        userId: id,
        periodeId: 'periode-2026',
        bidang: 'AKADEMIK_DAN_KEMAHASISWAAN',
        divisi,
        jabatan,
      },
    ],
  };
}

const pengurusLomba = pengurus('user-lomba', 'LOMBA');
const pengurusBeasiswa = pengurus('user-beasiswa', 'BEASISWA');
const koordinatorBidang = pengurus('user-koordinator', 'TANPA_DIVISI', 'KOORDINATOR');

const masukan: CreateOpportunity = {
  title: 'Gemastik XIX',
  category: 'LOMBA',
  organizer: 'Puspresnas',
  description: 'Kompetisi mahasiswa bidang teknologi informasi.',
  deadline: new Date('2026-09-01'),
};

function buat(overrides: Record<string, unknown> = {}) {
  const repository = {
    findOngoingPeriode: jest.fn().mockResolvedValue(periodeBerjalan),
    slugTaken: jest.fn().mockResolvedValue(false),
    create: jest.fn((data: object) => Promise.resolve({ ...baris, ...data })),
    update: jest.fn((_id: string, data: object) => Promise.resolve({ ...baris, ...data })),
    findById: jest.fn().mockResolvedValue(baris),
    findBySlug: jest.fn().mockResolvedValue(baris),
    list: jest.fn().mockResolvedValue({ rows: [baris], total: 1 }),
    ...overrides,
  };

  return {
    repository,
    service: new OpportunityService(repository as unknown as OpportunityRepository),
  };
}

describe('slugify', () => {
  it('menyisakan huruf dasar dari judul beraksen', () => {
    expect(slugify('Beasiswa Café Nasional')).toBe('beasiswa-cafe-nasional');
  });

  it('meringkas tanda baca dan spasi jadi satu tanda hubung', () => {
    expect(slugify('  Lomba:  Data // Mining 2026!  ')).toBe('lomba-data-mining-2026');
  });

  it('mengembalikan kosong saat judul tidak punya huruf atau angka', () => {
    expect(slugify('!!! ???')).toBe('');
  });
});

describe('OpportunityService.create', () => {
  it('menolak saat tidak ada periode berjalan', async () => {
    const { service } = buat({ findOngoingPeriode: jest.fn().mockResolvedValue(null) });

    await expect(service.create(masukan, pengurusLomba)).rejects.toBeInstanceOf(ConflictException);
  });

  it('menolak periode yang tanggal mulainya belum tiba', async () => {
    const belumMulai = { ...periodeBerjalan, startsAt: new Date('2099-01-01') };
    const { service } = buat({ findOngoingPeriode: jest.fn().mockResolvedValue(belumMulai) });

    await expect(service.create(masukan, pengurusLomba)).rejects.toBeInstanceOf(ConflictException);
  });

  it('menolak judul yang tidak menghasilkan slug', async () => {
    const { service } = buat();

    await expect(
      service.create({ ...masukan, title: '!!!' }, pengurusLomba),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('menambah akhiran angka saat slug sudah terpakai', async () => {
    const { repository, service } = buat({
      slugTaken: jest.fn((slug: string) => Promise.resolve(slug === 'gemastik-xix')),
    });

    await service.create(masukan, pengurusLomba);

    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining({ slug: 'gemastik-xix-2' }),
    );
  });

  it('mengambil periode dari server, bukan dari masukan', async () => {
    const { repository, service } = buat();

    await service.create(masukan, pengurusLomba);

    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining({ periodeId: 'periode-2026', createdById: 'user-lomba' }),
    );
  });
});

describe('OpportunityService, batas kategori per divisi', () => {
  it('divisi lomba tidak bisa membuat beasiswa', async () => {
    const { repository, service } = buat();

    await expect(
      service.create({ ...masukan, category: 'BEASISWA' }, pengurusLomba),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('divisi beasiswa tidak bisa menyunting baris lomba', async () => {
    const { repository, service } = buat();

    await expect(
      service.update('opportunity-gemastik', { status: 'TERBIT' }, pengurusBeasiswa),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('divisi lomba tidak bisa memindahkan barisnya jadi beasiswa', async () => {
    const { repository, service } = buat();

    await expect(
      service.update('opportunity-gemastik', { category: 'BEASISWA' }, pengurusLomba),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('peran tingkat bidang menyentuh kedua kategori', async () => {
    const { repository, service } = buat();

    await service.create({ ...masukan, category: 'BEASISWA' }, koordinatorBidang);

    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining({ category: 'BEASISWA' }),
    );
  });

  it('daftar panel dibatasi ke kategori divisinya', async () => {
    const { repository, service } = buat();

    await service.list({ page: 1, perPage: 20 }, pengurusLomba);

    expect(repository.list).toHaveBeenCalledWith(expect.anything(), ['LOMBA']);
  });

  it('meminta kategori di luar wewenang menghasilkan daftar kosong', async () => {
    const { repository, service } = buat();

    await service.list({ category: 'BEASISWA', page: 1, perPage: 20 }, pengurusLomba);

    expect(repository.list).toHaveBeenCalledWith(expect.anything(), []);
  });
});

describe('OpportunityService.listPublic', () => {
  it('menimpa status yang diminta klien jadi TERBIT', async () => {
    const { repository, service } = buat();

    await service.listPublic({ status: 'DRAFT', page: 1, perPage: 20 });

    expect(repository.list).toHaveBeenCalledWith(expect.objectContaining({ status: 'TERBIT' }));
  });

  it('membuang penulis dan periode dari setiap baris', async () => {
    const { service } = buat();

    const halaman = await service.listPublic({ page: 1, perPage: 20 });

    expect(halaman.rows[0]).not.toHaveProperty('createdById');
    expect(halaman.rows[0]).not.toHaveProperty('status');
    expect(halaman.total).toBe(1);
  });
});

describe('OpportunityService.findPublishedBySlug', () => {
  it('menjawab tidak ditemukan untuk draf', async () => {
    const { service } = buat({
      findBySlug: jest.fn().mockResolvedValue({ ...baris, status: 'DRAFT' }),
    });

    await expect(service.findPublishedBySlug('gemastik-xix')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});

describe('OpportunityService.update', () => {
  it('menolak id yang tidak dikenal sebelum menyentuh baris', async () => {
    const { repository, service } = buat({ findById: jest.fn().mockResolvedValue(null) });

    await expect(
      service.update('entah', { status: 'TERBIT' }, pengurusLomba),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('meneruskan null apa adanya supaya poster bisa dikosongkan', async () => {
    const { repository, service } = buat();

    await service.update('opportunity-gemastik', { posterUrl: null }, pengurusLomba);

    expect(repository.update).toHaveBeenCalledWith('opportunity-gemastik', { posterUrl: null });
  });
});
