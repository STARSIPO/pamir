/**
 * Vertical parallax drift of `amount`px while the element crosses the
 * viewport. Driven by <MotionEngine/> (one shared scroll listener).
 */
export function Parallax({ children, amount = 40, className }: { children: React.ReactNode; amount?: number; className?: string }) {
  return (
    <div data-parallax={amount} className={className}>
      <div data-parallax-inner="" className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
