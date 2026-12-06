/**
 * Lead form rules shared by the browser and the API route.
 * Dependency-free on purpose: the client bundle must stay small
 * (the server additionally validates with zod — see lead-schema.ts).
 */
export const PROJECT_TYPES = ['website', 'webapp', 'mobile', 'telegram', 'design', 'other'] as const;
export const BUDGETS = ['lt5', '5to15', '15to40', '40plus', 'unsure'] as const;
export const LOCALES = ['en', 'ru'] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type Budget = (typeof BUDGETS)[number];

/** Vercel functions accept request bodies up to 4.5 MB — keep a margin. */
export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const ALLOWED_EXT = ['pdf', 'doc', 'docx', 'txt', 'rtf', 'odt', 'png', 'jpg', 'jpeg', 'zip'] as const;
export const ACCEPT_ATTR = ALLOWED_EXT.map((e) => `.${e}`).join(',');

export const LIMITS = { name: [2, 100], contact: [3, 200], message: [10, 5000] } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEGRAM = /^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/;
const TELEGRAM_LINK = /^(https?:\/\/)?t\.me\/[a-zA-Z][a-zA-Z0-9_]{4,31}\/?$/;

export function isValidContact(v: string) {
  const s = v.trim();
  return EMAIL.test(s) || TELEGRAM.test(s) || TELEGRAM_LINK.test(s);
}

export type LeadField = 'name' | 'contact' | 'type' | 'message' | 'fileSize' | 'fileType';

export type Lead = {
  name: string;
  contact: string;
  types: ProjectType[];
  budget?: Budget;
  message: string;
  locale: (typeof LOCALES)[number];
};

const within = (s: string, [min, max]: readonly [number, number]) => s.length >= min && s.length <= max;

/** Client-side validation; returns the invalid fields (empty = valid). */
export function leadErrors(input: { name: string; contact: string; types: string[]; message: string }): LeadField[] {
  const errors: LeadField[] = [];
  if (!within(input.name.trim(), LIMITS.name)) errors.push('name');
  if (!within(input.contact.trim(), LIMITS.contact) || !isValidContact(input.contact)) errors.push('contact');
  if (input.types.length === 0 || input.types.some((t) => !(PROJECT_TYPES as readonly string[]).includes(t))) errors.push('type');
  if (!within(input.message.trim(), LIMITS.message)) errors.push('message');
  return errors;
}

export function fileError(file: File | null | undefined): LeadField | null {
  if (!file || file.size === 0) return null;
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (!(ALLOWED_EXT as readonly string[]).includes(ext)) return 'fileType';
  if (file.size > MAX_FILE_BYTES) return 'fileSize';
  return null;
}
