'use client';

import { Link, usePathname } from '@/i18n/navigation';

/**
 * Link to a section of the home page. On the home page it scrolls smoothly;
 * elsewhere it navigates to `/#section`.
 */
export function SectionLink({
  section,
  children,
  className,
  onNavigate,
  ...rest
}: {
  section: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const pathname = usePathname();
  return (
    <Link
      href={`/#${section}`}
      // On the home page these links only scroll: don't prefetch the page itself.
      prefetch={pathname === '/' ? false : undefined}
      className={className}
      onClick={(e) => {
        onNavigate?.();
        if (pathname === '/') {
          e.preventDefault();
          // Let an overlay menu close before measuring.
          requestAnimationFrame(() => {
            import('@/lib/scroll').then(({ scrollToId }) => scrollToId(section));
          });
        }
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
