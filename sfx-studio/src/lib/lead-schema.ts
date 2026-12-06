import 'server-only';
import { z } from 'zod';
import { BUDGETS, LIMITS, LOCALES, PROJECT_TYPES, isValidContact } from './lead';

/** Authoritative server-side validation of a lead (API route). */
export const leadSchema = z.object({
  name: z.string().trim().min(LIMITS.name[0], 'name').max(LIMITS.name[1], 'name'),
  contact: z.string().trim().min(LIMITS.contact[0], 'contact').max(LIMITS.contact[1], 'contact').refine(isValidContact, 'contact'),
  types: z.array(z.enum(PROJECT_TYPES), 'type').min(1, 'type').max(PROJECT_TYPES.length, 'type'),
  budget: z.enum(BUDGETS).optional(),
  message: z.string().trim().min(LIMITS.message[0], 'message').max(LIMITS.message[1], 'message'),
  locale: z.enum(LOCALES).default('en'),
});
