import type { CoverKind } from '@/data/cases';
import { cn } from '@/lib/cn';

/**
 * Abstract UI mock-ups drawn inside generated case covers (see CaseCover).
 * No client APIs: rendered on the server on case pages, and loaded lazily in
 * the browser for the home-page grid.
 */

const panel = 'rounded-[10px] border border-white/10 bg-white/[0.06]';
const bar = (w: string, o = 0.18) => (
  <div className="h-[7px] rounded-full" style={{ width: w, background: `rgb(255 255 255 / ${o})` }} />
);

function Browser({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-[14px] border border-white/15 bg-[hsl(var(--h)_30%_9%/0.82)] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.7)]',
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-3 h-3.5 w-1/3 rounded-full bg-white/[0.07]" />
      </div>
      {children}
    </div>
  );
}

function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative aspect-[9/19] w-auto shrink-0 overflow-hidden rounded-[clamp(14px,2vw,26px)] border border-white/20 bg-[hsl(var(--h)_30%_8%/0.9)] p-[clamp(5px,0.8vw,10px)] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.75)]',
        className,
      )}
    >
      <div className="mx-auto mb-2 h-3 w-1/3 rounded-full bg-black/60" />
      {children}
    </div>
  );
}

export function Mock({ kind }: { kind: CoverKind }) {
  switch (kind) {
    case 'dashboard':
      return (
        <Browser className="max-w-[560px]">
          <div className="grid grid-cols-[22%_1fr] gap-3 p-3">
            <div className="space-y-2.5 pt-1">
              <div className="mb-4 h-4 w-4 rounded-md bg-[hsl(var(--h)_90%_65%)]" />
              {bar('80%', 0.22)}
              {bar('60%')}
              {bar('70%')}
              {bar('50%')}
              {bar('65%')}
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {['€40.2M', '+18.4%', '3,214'].map((v) => (
                  <div key={v} className={cn(panel, 'p-2.5')}>
                    {bar('50%', 0.15)}
                    <div className="mt-2 text-[clamp(9px,1.3vw,15px)] font-semibold tracking-tight text-white">{v}</div>
                  </div>
                ))}
              </div>
              <div className={cn(panel, 'p-3')}>
                <svg viewBox="0 0 300 100" className="h-auto w-full">
                  <defs>
                    <linearGradient id="dash-a" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="hsl(var(--h) 95% 70%)" stopOpacity="0.55" />
                      <stop offset="1" stopColor="hsl(var(--h) 95% 70%)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 80 C30 70 50 76 75 58 S120 40 150 46 S200 20 230 26 S280 8 300 12 V100 H0 Z" fill="url(#dash-a)" />
                  <path d="M0 80 C30 70 50 76 75 58 S120 40 150 46 S200 20 230 26 S280 8 300 12" fill="none" stroke="hsl(var(--h) 95% 75%)" strokeWidth="2" />
                  <path d="M0 90 C40 86 70 88 100 78 S170 70 200 64 S260 56 300 50" fill="none" stroke="rgb(255 255 255 / 0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
                </svg>
              </div>
              <div className="space-y-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className={cn(panel, 'flex items-center justify-between px-3 py-2')}>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[hsl(var(--h)_80%_70%/0.6)]" />
                      {bar('70px', 0.2)}
                    </div>
                    <span className="h-[7px] w-10 rounded-full bg-emerald-400/60" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Browser>
      );

    case 'mobile':
      return (
        <div className="flex h-[96%] w-full items-center justify-center gap-[4%]">
          <Phone className="h-[88%] translate-y-[6%] rotate-[-6deg]">
            <div className="space-y-2 px-1">
              <div className="text-[clamp(8px,1.1vw,13px)] font-semibold text-white">Today</div>
              <div className="relative mx-auto my-3 aspect-square w-[78%] rounded-full border-[6px] border-white/10">
                <div className="absolute inset-[-6px] rounded-full border-[6px] border-[hsl(var(--h)_85%_60%)] [clip-path:polygon(50%_50%,50%_0,100%_0,100%_100%,0_100%,0_60%)]" />
                <div className="absolute inset-0 grid place-items-center text-[clamp(9px,1.4vw,16px)] font-semibold text-white">72%</div>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className={cn(panel, 'flex items-center gap-2 p-2')}>
                  <span className="h-5 w-5 rounded-md bg-[hsl(var(--h)_80%_60%/0.5)]" />
                  <div className="flex-1 space-y-1">{bar('80%', 0.25)}{bar('50%', 0.12)}</div>
                </div>
              ))}
            </div>
          </Phone>
          <Phone className="h-full rotate-[4deg]">
            <div className="space-y-2 px-1">
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-[hsl(var(--h)_80%_55%)] to-[hsl(calc(var(--h)+60)_80%_45%)]" />
              {bar('70%', 0.3)}
              {bar('45%', 0.15)}
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className={cn(panel, 'aspect-square')} />
                ))}
              </div>
              <div className="mt-2 rounded-full bg-[hsl(var(--h)_85%_60%)] py-2 text-center text-[clamp(7px,0.9vw,11px)] font-semibold text-black">
                Start workout
              </div>
            </div>
          </Phone>
        </div>
      );

    case 'telegram':
      return (
        <div className="flex h-[96%] w-full items-center justify-center gap-[5%]">
          <Phone className="h-full">
            <div className="flex items-center gap-2 border-b border-white/10 px-1 pb-2">
              <span className="h-6 w-6 rounded-full bg-[hsl(var(--h)_85%_55%)]" />
              <div className="space-y-1">{bar('60px', 0.3)}{bar('36px', 0.12)}</div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 px-1 pt-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={cn(panel, 'p-1.5')}>
                  <div
                    className="aspect-square rounded-md"
                    style={{ background: `linear-gradient(135deg, hsl(calc(var(--h) + ${i * 30}) 80% 60% / 0.7), hsl(calc(var(--h) + ${i * 30 + 40}) 70% 40% / 0.5))` }}
                  />
                  <div className="mt-1.5 space-y-1">{bar('80%', 0.22)}{bar('40%', 0.35)}</div>
                </div>
              ))}
            </div>
            <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-[hsl(var(--h)_85%_55%)] py-2.5 text-center text-[clamp(7px,0.95vw,11px)] font-semibold text-white">
              View order · $24.90
            </div>
          </Phone>
          <div className="w-[38%] max-w-[220px] space-y-2.5">
            {[
              ['🛵', 'Courier is on the way'],
              ['✅', 'Order #4821 confirmed'],
              ['🎁', '−15% on your next order'],
            ].map(([e, text], i) => (
              <div key={text} className={cn(panel, 'flex items-center gap-2 p-2.5 shadow-lg')} style={{ transform: `translateX(${i * 8}%)` }}>
                <span className="text-[clamp(10px,1.2vw,14px)]">{e}</span>
                <span className="text-[clamp(7px,0.9vw,11px)] leading-tight text-white/80">{text}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'commerce':
      return (
        <Browser className="max-w-[560px]">
          <div className="grid grid-cols-[1.1fr_1fr] gap-4 p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-gradient-to-b from-[hsl(var(--h)_45%_30%)] to-[hsl(var(--h)_40%_12%)]">
              <div className="absolute bottom-0 left-1/2 h-[82%] w-[56%] -translate-x-1/2 rounded-t-[999px] bg-gradient-to-b from-[hsl(var(--h)_30%_80%/0.9)] to-[hsl(var(--h)_40%_45%/0.6)]" />
              <div className="absolute left-1/2 top-[8%] h-[16%] w-[22%] -translate-x-1/2 rounded-full bg-[hsl(var(--h)_30%_85%/0.9)]" />
            </div>
            <div className="flex flex-col justify-center gap-3">
              <div className="font-serif text-[clamp(10px,1.6vw,20px)] italic leading-tight text-white">Manteau Nuit</div>
              {bar('40%', 0.3)}
              <div className="flex gap-1.5 pt-1">
                {['XS', 'S', 'M', 'L'].map((s) => (
                  <span key={s} className={cn('grid h-6 w-6 place-items-center rounded-md border text-[clamp(6px,0.8vw,9px)] text-white/80', s === 'M' ? 'border-white/70' : 'border-white/15')}>
                    {s}
                  </span>
                ))}
              </div>
              {bar('90%', 0.12)}
              {bar('75%', 0.12)}
              <div className="mt-2 rounded-full bg-white py-2 text-center text-[clamp(7px,0.9vw,11px)] font-semibold text-black">Add to bag — €690</div>
            </div>
          </div>
        </Browser>
      );

    case 'booking':
      return (
        <Browser className="max-w-[540px]">
          <div className="grid grid-cols-[1fr_38%] gap-3 p-4">
            <div>
              <div className="mb-3 flex items-center justify-between">
                {bar('35%', 0.3)}
                {bar('15%', 0.15)}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 28 }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      'aspect-square rounded-[5px]',
                      i === 17 ? 'bg-[hsl(var(--h)_80%_50%)]' : [3, 9, 12, 22].includes(i) ? 'bg-[hsl(var(--h)_80%_60%/0.25)]' : 'bg-white/[0.05]',
                    )}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              {['09:00', '10:30', '12:00', '15:30'].map((t, i) => (
                <div
                  key={t}
                  className={cn(
                    'rounded-md border px-2 py-1.5 text-center text-[clamp(7px,0.9vw,11px)] font-medium',
                    i === 1 ? 'border-transparent bg-[hsl(var(--h)_80%_50%)] text-black' : 'border-white/15 text-white/75',
                  )}
                >
                  {t}
                </div>
              ))}
              <div className={cn(panel, 'mt-3 flex items-center gap-2 p-2')}>
                <span className="h-6 w-6 rounded-full bg-gradient-to-br from-[hsl(var(--h)_60%_70%)] to-[hsl(var(--h)_60%_40%)]" />
                <div className="flex-1 space-y-1">{bar('80%', 0.25)}{bar('50%', 0.12)}</div>
              </div>
            </div>
          </div>
        </Browser>
      );

    case 'analytics':
      return (
        <Browser className="max-w-[560px]">
          <div className="relative aspect-[16/9]">
            <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full">
              <g stroke="rgb(255 255 255 / 0.07)" fill="none">
                <path d="M0 40 Q80 20 160 50 T320 40" />
                <path d="M0 100 Q90 80 170 110 T320 100" />
                <path d="M60 0 Q80 90 50 180" />
                <path d="M220 0 Q200 90 240 180" />
              </g>
              <path d="M40 140 C90 120 110 60 160 70 S240 40 280 50" fill="none" stroke="hsl(var(--h) 90% 65%)" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M40 140 C80 150 150 150 200 120 S270 100 290 120" fill="none" stroke="rgb(255 255 255 / 0.4)" strokeWidth="1.5" strokeDasharray="3 5" />
              {[
                [40, 140],
                [160, 70],
                [280, 50],
                [290, 120],
              ].map(([x, y]) => (
                <g key={`${x}-${y}`}>
                  <circle cx={x} cy={y} r="9" fill="hsl(var(--h) 90% 65% / 0.2)" />
                  <circle cx={x} cy={y} r="3.5" fill="#fff" />
                </g>
              ))}
            </svg>
            <div className={cn(panel, 'absolute bottom-3 left-3 w-[38%] space-y-1.5 p-2.5')}>
              <div className="text-[clamp(8px,1.1vw,13px)] font-semibold text-white">−17% empty km</div>
              {bar('80%', 0.15)}
              <div className="flex h-8 items-end gap-1 pt-1">
                {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
                  <span key={i} className="flex-1 rounded-sm bg-[hsl(var(--h)_85%_65%/0.75)]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className={cn(panel, 'absolute right-3 top-3 flex items-center gap-2 p-2')}>
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-[clamp(7px,0.9vw,11px)] text-white/80">812 trucks online</span>
            </div>
          </div>
        </Browser>
      );
  }
}
