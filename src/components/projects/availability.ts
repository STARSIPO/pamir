/**
 * Stock lines for catalogue rows, honest by construction: only projects whose
 * inventory is real (`demo: false`) get figures, marked `confirmed`, so
 * ProjectRow shows them. Demo stock (invented units and prices) stays inside
 * the selector, where every step carries the demo notice.
 *
 * Server-only by convention, like catalogueAvailability(): call it from
 * server components and pass the result down, so the inventory never ships
 * in a client bundle.
 */
import { catalogueAvailability } from '@/lib/inventory/availability';
import { listInventories } from '@/lib/inventory/repository';
import type { RowAvailability } from './ProjectRow';

export function confirmedAvailability(): Record<string, RowAvailability> {
  const real = new Set(
    listInventories()
      .filter((inv) => !inv.demo)
      .map((inv) => inv.projectSlug),
  );
  return Object.fromEntries(
    Object.entries(catalogueAvailability())
      .filter(([slug]) => real.has(slug))
      .map(([slug, a]) => [slug, { ...a, confirmed: true }]),
  );
}
