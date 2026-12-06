import { z } from 'zod';

/** Keep only leading + and digits. */
export function normalizePhone(input: string): string {
  const digits = input.replace(/[^\d]/g, '');
  return '+' + digits;
}

/** Format Moldovan numbers as +373 XX XXX XXX while typing. */
export function formatMoldovaPhone(input: string): string {
  let digits = input.replace(/[^\d]/g, '');
  if (digits.startsWith('00373')) digits = digits.slice(2);
  if (!digits.startsWith('373')) {
    // Assume local entry — prefix country code.
    digits = '373' + digits.replace(/^0+/, '');
  }
  digits = digits.slice(0, 11); // 373 + 8
  const rest = digits.slice(3);
  const parts = [rest.slice(0, 2), rest.slice(2, 5), rest.slice(5, 8)].filter(Boolean);
  return '+373' + (parts.length ? ' ' + parts.join(' ') : '');
}

const MOLDOVA_PHONE = /^\+373\d{8}$/;

/** A complete Moldovan number (+373 and eight digits), however it is spaced. Shared by the form and the API. */
export function isMoldovaPhone(input: string): boolean {
  return MOLDOVA_PHONE.test(normalizePhone(input));
}

/**
 * The static export (GitHub Pages, NEXT_PUBLIC_STATIC=1) ships no /api/lead:
 * nothing typed into a form can reach the sales team. The form then says so
 * and gives the sales number instead of confirming a request, and the
 * thank-you page never claims one was received.
 */
export const LEADS_OFFLINE = process.env.NEXT_PUBLIC_STATIC === '1';

const phoneField = z
  .string()
  .transform((v) => normalizePhone(v))
  .refine((v) => MOLDOVA_PHONE.test(v), { message: 'phone' });

/**
 * One schema for both forms. Only the phone and the consent are required;
 * the name is optional everywhere (the lead form asks for phone, name and
 * project; the contacts form adds email, subject and message).
 */
export const leadSchema = z.object({
  name: z.string().trim().max(80).optional().default(''),
  phone: phoneField,
  project: z.string().max(120).optional().default(''),
  /** Apartment context from the selector ("Квартира №34, Блок 3, этаж 7"). */
  apartment: z.string().trim().max(160).optional().default(''),
  subject: z.string().max(160).optional().default(''),
  /** The contacts form's message, or the calculator's line handed to the lead form. */
  comment: z.string().max(2000).optional().default(''),
  email: z.union([z.string().email(), z.literal('')]).optional().default(''),
  consent: z.literal(true),
  locale: z.enum(['ru', 'ro']).default('ru'),
  page: z.string().max(300).optional().default(''),
  variant: z.enum(['lead', 'contact']).default('lead'),
  // Honeypot — bots fill it, humans never see it. Accepted here so the route
  // can answer a filled one with a quiet success and drop it (a validation
  // error would only tell the bot which field gave it away).
  company: z.string().max(500).optional().default(''),
});

export type LeadInput = z.input<typeof leadSchema>;
export type LeadData = z.output<typeof leadSchema>;
