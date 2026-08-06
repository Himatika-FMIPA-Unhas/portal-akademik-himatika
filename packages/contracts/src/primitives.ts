import { z } from 'zod';

// Bukan z.uuid(): seed memakai id yang mudah dibaca.
export const id = z.string().min(1);

// Terima Date maupun string ISO, supaya skema yang sama dipakai sebelum dan sesudah JSON.
export const timestamp = z.coerce.date();
