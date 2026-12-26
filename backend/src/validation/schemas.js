import { z } from 'zod';

const text = (label, min, max) =>
  z
    .string({ error: `${label}: obavezno polje` })
    .trim()
    .min(min, `${label}: najmanje ${min} znaka`)
    .max(max, `${label}: najviše ${max} znakova`);

const optionalText = (label, max) =>
  z
    .string({ error: `${label}: mora biti tekst` })
    .trim()
    .max(max, `${label}: najviše ${max} znakova`)
    .default('');

const optionalDate = z.iso
  .date({ error: 'Datum mora biti u obliku GGGG-MM-DD' })
  .nullable()
  .default(null);

const email = z
  .string({ error: 'Email: obavezno polje' })
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: 'Email nije ispravan' }));

const status = z.enum(['todo', 'doing', 'done'], {
  error: 'Status može biti todo, doing ili done',
});

export const registerBody = z.object({
  full_name: text('Ime', 2, 60),
  email,
  password: z
    .string({ error: 'Lozinka: obavezno polje' })
    .min(8, 'Lozinka: najmanje 8 znakova')
    .refine((value) => Buffer.byteLength(value) <= 72, 'Lozinka je predugačka'),
});

export const loginBody = z.object({
  email,
  password: z.string({ error: 'Lozinka: obavezno polje' }).min(1, 'Lozinka: obavezno polje'),
});

export const profileBody = z.object({ full_name: text('Ime', 2, 60) });

export const projectBody = z.object({
  title: text('Naziv', 3, 80),
  description: optionalText('Opis', 1000),
  deadline: optionalDate,
});

export const joinBody = z.object({
  code: z
    .string({ error: 'Kod: obavezno polje' })
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{6}$/, 'Kod ima tačno 6 slova i brojeva'),
});

export const taskBody = z.object({
  title: text('Naslov', 3, 120),
  details: optionalText('Detalji', 2000),
  status: status.default('todo'),
  priority: z
    .number({ error: 'Prioritet mora biti broj' })
    .int('Prioritet mora biti ceo broj')
    .min(1, 'Prioritet je od 1 do 3')
    .max(3, 'Prioritet je od 1 do 3')
    .default(2),
  due_date: optionalDate,
  assignee_id: z.uuid({ error: 'Neispravan ID člana' }).nullable().default(null),
});

export const taskStatusBody = z.object({ status });

export const taskFilter = z.object({ status: status.optional() });

export const commentBody = z.object({ body: text('Komentar', 1, 500) });

export const idParam = z.uuid();
