import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'ghost' | 'light';
type Size = 'md' | 'lg';

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium whitespace-nowrap',
    'transition-[background-color,border-color,color,box-shadow] duration-300 ease-[var(--ease-out-expo)]',
    'disabled:pointer-events-none disabled:opacity-60',
    size === 'lg' ? 'h-14 px-8 text-[15px]' : 'h-11 px-6 text-sm',
    variant === 'primary' &&
      'bg-accent text-white shadow-[0_0_0_1px_rgb(162_139_255/0.4),0_10px_40px_-10px_rgb(124_92_255/0.8)] hover:bg-accent-3 hover:shadow-[0_0_0_1px_rgb(162_139_255/0.6),0_14px_50px_-8px_rgb(124_92_255/0.95)]',
    variant === 'ghost' && 'glass text-fg hover:border-line-strong hover:bg-white/10 lg:backdrop-blur-lg lg:backdrop-saturate-150',
    variant === 'light' && 'bg-fg text-ink hover:bg-white',
    className,
  );
}

/** Label + arrow that slides on hover. */
export function ButtonLabel({ children, arrow = true }: { children: React.ReactNode; arrow?: boolean }) {
  return (
    <>
      <span className="relative">{children}</span>
      {arrow && (
        <span className="relative -mr-1 grid h-5 w-5 place-items-center overflow-hidden" aria-hidden="true">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-5 group-hover:translate-x-5" />
          <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );
}
