import { Reveal } from './Reveal';
import { cn } from '@/lib/cn';

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  id,
  className,
  align = 'split',
}: {
  index?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
  className?: string;
  align?: 'split' | 'stack';
}) {
  return (
    <div
      className={cn(
        'grid gap-8',
        align === 'split' && 'lg:grid-cols-12 lg:items-end',
        className,
      )}
    >
      <Reveal className={cn(align === 'split' && 'lg:col-span-8')}>
        <p className="eyebrow mb-6 flex items-center gap-3">
          {index && <span className="text-accent-2">{index}</span>}
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 id={id} className="display-lg text-balance">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.1} className={cn(align === 'split' && 'lg:col-span-4 lg:pb-2')}>
          <p className="max-w-md text-base leading-relaxed text-fg-2 md:text-lg">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
