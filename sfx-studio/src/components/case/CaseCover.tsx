import { getImageProps } from 'next/image';
import type { Case } from '@/data/cases';
import { cn } from '@/lib/cn';
import { Mock } from './Mock';
import { LazyMock } from './LazyMock';

/**
 * Generated cover artwork for a case: a tinted gradient scene with an
 * abstract UI mock-up. Purely decorative (aria-hidden). If the case has a real
 * `image`, that is rendered instead.
 *
 * `lazy`: the mock-up (the heavy part of the markup) is rendered in the
 * browser once the cover approaches the viewport — keeps the home page's HTML
 * and hydration small. The gradient scene itself is always server-rendered.
 *
 * A real image is a plain <img> with the props next/image would give it
 * (responsive srcset through the image optimizer): <Image> is a client
 * component and would add its code to every page that shows a cover.
 */
export function CaseCover({
  item,
  className,
  priority = false,
  lazy = false,
  sizes = '(min-width: 1280px) 50vw, 100vw',
}: {
  item: Pick<Case, 'hue' | 'cover' | 'image'>;
  className?: string;
  priority?: boolean;
  lazy?: boolean;
  sizes?: string;
}) {
  if (item.image) {
    const { props } = getImageProps({
      src: item.image,
      alt: '',
      fill: true,
      sizes,
      className: 'object-cover',
      ...(priority ? { loading: 'eager', fetchPriority: 'high' } : {}),
    });
    return (
      <div className={cn('relative overflow-hidden', className)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- server-rendered next/image props, see above */}
        <img {...props} alt="" />
      </div>
    );
  }

  return (
    <div
      className={cn('relative isolate overflow-hidden bg-[hsl(var(--h)_40%_7%)]', className)}
      style={{ '--h': item.hue } as React.CSSProperties}
      aria-hidden="true"
    >
      {/* Light (radial gradients — far cheaper to paint than blurred shapes) & grid */}
      <div className="absolute -right-1/4 -top-1/3 h-[110%] w-[90%] bg-[radial-gradient(closest-side,hsl(var(--h)_95%_62%/0.45)_30%,transparent)]" />
      <div className="absolute -bottom-1/3 -left-1/4 h-[80%] w-[70%] bg-[radial-gradient(closest-side,hsl(calc(var(--h)+40)_90%_55%/0.22)_30%,transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />

      {lazy ? (
        <LazyMock kind={item.cover} />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-[7%]">
          <Mock kind={item.cover} />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
    </div>
  );
}
