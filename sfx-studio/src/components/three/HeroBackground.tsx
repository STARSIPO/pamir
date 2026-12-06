'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/motion';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

/**
 * True only for hardware-accelerated WebGL. `failIfMajorPerformanceCaveat`
 * makes the browser refuse software rasterizers (SwiftShader, llvmpipe…),
 * where a full-screen shader would burn the CPU.
 */
function hasFastWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true })) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

const WAKE_EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown'] as const;

/**
 * Progressive enhancement:
 * 1. A static CSS gradient paints instantly (zero JS) — this is what the
 *    page is judged on while loading.
 * 2. On the visitor's first interaction (mouse move, touch, scroll, key)
 *    the WebGL scene (three.js + R3F, ~150 KB gz) is fetched during idle
 *    time and cross-fades in.
 * It is skipped for prefers-reduced-motion and for software-rendered WebGL,
 * and stops rendering whenever the hero is off-screen.
 */
export function HeroBackground() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (reduced) return;
    let idle: number | undefined;
    const wake = () => {
      WAKE_EVENTS.forEach((e) => window.removeEventListener(e, wake));
      if (!hasFastWebGL()) return;
      const go = () => setReady(true);
      const ric = (window as { requestIdleCallback?: Window['requestIdleCallback'] }).requestIdleCallback;
      idle = ric ? ric.call(window, go, { timeout: 800 }) : window.setTimeout(go, 150);
    };
    WAKE_EVENTS.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    return () => {
      WAKE_EVENTS.forEach((e) => window.removeEventListener(e, wake));
      if (idle !== undefined) {
        (window as { cancelIdleCallback?: Window['cancelIdleCallback'] }).cancelIdleCallback?.call(window, idle);
        window.clearTimeout(idle);
      }
    };
  }, [reduced]);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* CSS first paint (and the permanent fallback) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_72%_22%,rgb(124_92_255/0.38),transparent_60%),radial-gradient(ellipse_50%_40%_at_20%_80%,rgb(64_120_255/0.14),transparent_70%)]" />
      {ready && (
        <div className="absolute inset-0 transition-opacity duration-[1600ms] ease-out" style={{ opacity: shown ? 1 : 0 }}>
          <HeroScene paused={!inView || reduced} onReady={() => setShown(true)} />
        </div>
      )}
      <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000,transparent_75%)] md:block" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
    </div>
  );
}
