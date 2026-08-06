import { z } from 'zod';
import { OpportunityCategory, PublicationStatus } from './enums';
import { id, timestamp } from './primitives';

// Dipakai di URL publik, jadi bentuknya dikunci di sini dan bukan hanya di generator.
const slug = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug hanya boleh huruf kecil, angka, dan tanda hubung');

// Baris utuh seperti tersimpan di database. Ini juga bentuk yang dilihat pengurus.
export const opportunitySchema = z.object({
  id,
  title: z.string().min(1).max(200),
  slug,
  category: OpportunityCategory,
  organizer: z.string().min(1).max(200),
  description: z.string().min(1),
  deadline: timestamp,
  registrationUrl: z.url().nullable(),
  posterUrl: z.url().nullable(),
  status: PublicationStatus,
  periodeId: id,
  createdById: id,
  createdAt: timestamp,
  updatedAt: timestamp,
});
export type Opportunity = z.infer<typeof opportunitySchema>;

// Publik tidak perlu tahu siapa penulisnya, periode mana, dan status publikasinya.
// Zod membuang field yang tidak terdaftar, jadi parse baris utuh sudah cukup.
export const publicOpportunitySchema = opportunitySchema.pick({
  id: true,
  title: true,
  slug: true,
  category: true,
  organizer: true,
  description: true,
  deadline: true,
  registrationUrl: true,
  posterUrl: true,
});
export type PublicOpportunity = z.infer<typeof publicOpportunitySchema>;

// slug diturunkan dari title, periodeId dari periode berjalan, status selalu DRAFT.
// Ketiganya sengaja tidak diterima dari klien supaya tidak bisa disetel sembarangan.
export const createOpportunitySchema = z.object({
  title: z.string().min(1).max(200),
  category: OpportunityCategory,
  organizer: z.string().min(1).max(200),
  description: z.string().min(1),
  deadline: timestamp,
  // nullish, bukan optional: null dipakai untuk mengosongkan lagi lewat update.
  registrationUrl: z.url().nullish(),
  posterUrl: z.url().nullish(),
});
export type CreateOpportunity = z.infer<typeof createOpportunitySchema>;

export const updateOpportunitySchema = createOpportunitySchema.partial().extend({
  status: PublicationStatus.optional(),
});
export type UpdateOpportunity = z.infer<typeof updateOpportunitySchema>;

// status hanya berguna untuk pengurus. Endpoint publik mengabaikannya dan
// selalu menyaring ke TERBIT sendiri.
export const opportunityFilterSchema = z.object({
  category: OpportunityCategory.optional(),
  status: PublicationStatus.optional(),
  search: z.string().min(1).max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  // Dibatasi supaya satu permintaan tidak bisa menarik seluruh tabel.
  perPage: z.coerce.number().int().min(1).max(100).default(20),
});
export type OpportunityFilter = z.infer<typeof opportunityFilterSchema>;
