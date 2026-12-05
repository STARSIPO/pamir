import 'server-only';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

/**
 * Open Graph cards (1200×630), rendered at build time with the site's own
 * fonts: static WOFF copies built by scripts/build-fonts.py, because the image
 * renderer can't read WOFF2.
 */
export const OG_SIZE = { width: 1200, height: 630 };

let fonts: ReturnType<typeof loadFonts> | undefined;
function loadFonts() {
  const dir = join(process.cwd(), 'src/lib/og-fonts');
  return Promise.all([readFile(join(dir, 'unbounded-500.woff')), readFile(join(dir, 'inter-tight-400.woff'))]).then(
    ([display, sans]) => [
      { name: 'Unbounded', data: display, weight: 500 as const, style: 'normal' as const },
      { name: 'Inter Tight', data: sans, weight: 400 as const, style: 'normal' as const },
    ],
  );
}

/** hsl → rgba() string (the renderer's colour parsing is limited). */
function hsla(h: number, s: number, l: number, a = 1) {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const f = (n: number) => l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const c = (n: number) => Math.round(f(n) * 255);
  return `rgba(${c(0)}, ${c(8)}, ${c(4)}, ${a})`;
}

export async function ogCard({
  hue = 252,
  eyebrow,
  title,
  text,
  badge,
  metrics = [],
}: {
  hue?: number;
  eyebrow?: string;
  title: string;
  text?: string;
  badge?: string;
  metrics?: { value: string; label: string }[];
}) {
  fonts ??= loadFonts();
  const titleSize = title.length > 70 ? 54 : title.length > 44 ? 62 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#0a0a0a',
          backgroundImage: [
            `radial-gradient(ellipse 60% 75% at 88% 0%, ${hsla(hue, 92, 62, 0.5)}, rgba(10,10,10,0) 70%)`,
            `radial-gradient(ellipse 45% 55% at 0% 100%, ${hsla(hue + 40, 90, 55, 0.22)}, rgba(10,10,10,0) 70%)`,
          ].join(', '),
          color: '#f5f5f7',
          fontFamily: 'Inter Tight',
        }}
      >
        {/* Brand row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 15,
                backgroundImage: 'linear-gradient(135deg, #a28bff, #5b3df5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Unbounded',
                fontSize: 22,
                letterSpacing: -1,
              }}
            >
              Sx
            </div>
            <div style={{ fontFamily: 'Unbounded', fontSize: 28, letterSpacing: -1 }}>SFX Studio</div>
          </div>
          {badge ? (
            <div
              style={{
                display: 'flex',
                padding: '10px 22px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.18)',
                backgroundColor: 'rgba(255,255,255,0.06)',
                fontSize: 22,
                color: '#d8d8de',
              }}
            >
              {badge}
            </div>
          ) : null}
        </div>

        {/* Headline */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {eyebrow ? (
            <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', color: '#a28bff', marginBottom: 22 }}>
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              display: 'flex',
              fontFamily: 'Unbounded',
              fontSize: titleSize,
              lineHeight: 1.06,
              letterSpacing: -titleSize * 0.04,
              maxWidth: 1050,
            }}
          >
            {title}
          </div>
          {text ? <div style={{ display: 'flex', marginTop: 26, fontSize: 28, color: '#b4b4bb', maxWidth: 1000 }}>{text}</div> : null}
        </div>

        {/* Metrics */}
        {metrics.length > 0 ? (
          <div style={{ display: 'flex', gap: 56, borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 28 }}>
            {metrics.map((m) => (
              <div key={m.label} style={{ display: 'flex', flexDirection: 'column', maxWidth: 300 }}>
                <div style={{ display: 'flex', fontFamily: 'Unbounded', fontSize: 44, letterSpacing: -2, color: '#ffffff' }}>{m.value}</div>
                <div style={{ display: 'flex', marginTop: 6, fontSize: 21, color: '#b4b4bb' }}>{m.label}</div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex' }} />
        )}
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts },
  );
}
