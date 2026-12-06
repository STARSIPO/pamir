import { cn } from '@/lib/utils';
import type { ProjectStatus } from '@/content/types';

/**
 * Project status as a quiet label with a small square — not a pill.
 *
 *   ■ В строительстве     filled square in the accent
 *   □ Сдан                hollow square in the text colour
 *
 * The words carry the status and the two marks differ in shape, so colour is
 * never the only signal. Text follows `currentColor` and the accent follows
 * the ground (light green on the dark canvas and photos, brand green on
 * light sections), so the badge reads on every surface without a variant.
 */
export function StatusBadge({
  status,
  label,
  className,
}: {
  status: ProjectStatus;
  label: string;
  className?: string;
}) {
  const building = status === 'construction';
  return (
    <span className={cn('label inline-flex items-center gap-2', className)}>
      <span
        aria-hidden="true"
        className={cn('h-2 w-2 shrink-0', building ? 'bg-accent' : 'border border-current opacity-80')}
      />
      {label}
    </span>
  );
}
