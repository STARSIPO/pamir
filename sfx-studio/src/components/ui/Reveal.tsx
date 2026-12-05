import { cn } from '@/lib/cn';

type Props = React.HTMLAttributes<HTMLDivElement> & { delay?: number };

/**
 * Fades & lifts its content in the first time it scrolls into view.
 * Zero JS per element: <MotionEngine/> flips `data-shown`, CSS does the rest
 * (see globals.css). Without JS, or with reduced motion, content is simply visible.
 */
export function Reveal({ delay = 0, className, style, children, ...rest }: Props) {
  return (
    <div
      data-reveal=""
      className={cn(className)}
      style={delay ? ({ ...style, '--reveal-delay': `${delay}s` } as React.CSSProperties) : style}
      {...rest}
    >
      {children}
    </div>
  );
}
