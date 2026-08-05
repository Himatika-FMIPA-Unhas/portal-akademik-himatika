import { isPeriodeActive, periodeSchema, type Periode } from './identity';

const berjalan: Periode = {
  id: 'periode-2026',
  year: 2026,
  startsAt: new Date('2026-02-01'),
  endsAt: null,
};

describe('isPeriodeActive', () => {
  it('periode tanpa tanggal selesai masih berjalan', () => {
    expect(isPeriodeActive(berjalan, new Date('2026-08-04'))).toBe(true);
  });

  it('periode yang belum dimulai belum berjalan', () => {
    expect(isPeriodeActive(berjalan, new Date('2026-01-31'))).toBe(false);
  });

  it('periode yang sudah ditutup tidak lagi berjalan', () => {
    const selesai = { ...berjalan, endsAt: new Date('2027-01-31') };

    expect(isPeriodeActive(selesai, new Date('2027-02-01'))).toBe(false);
    expect(isPeriodeActive(selesai, new Date('2026-08-04'))).toBe(true);
  });
});

describe('periodeSchema', () => {
  it('menerima tanggal dalam bentuk string ISO dari JSON', () => {
    const parsed = periodeSchema.parse({
      id: 'periode-2026',
      year: 2026,
      startsAt: '2026-02-01T00:00:00.000Z',
      endsAt: null,
    });

    expect(parsed.startsAt).toBeInstanceOf(Date);
  });
});
