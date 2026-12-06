import { cn } from '@/lib/cn';
import { MarqueeClone } from './MarqueeClone';

/** CSS infinite marquee. The copy for a seamless loop is added in the browser (MarqueeClone). */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'marquee relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]',
        className,
      )}
    >
      <div
        className={cn(
          'marquee-track flex w-max shrink-0',
          reverse ? 'data-[cloned]:animate-marquee-reverse' : 'data-[cloned]:animate-marquee',
        )}
        style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <MarqueeClone />
      </div>
    </div>
  );
}
