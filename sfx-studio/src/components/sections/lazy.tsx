'use client';

import dynamic from 'next/dynamic';

/*
 * Below-the-fold sections that bring Framer Motion with them. They are still
 * rendered on the server, in place, but their code loads as separate chunks:
 * the browser downloads it early and compiles it after the first paint, so
 * the start-up bundle stays small.
 *
 * No <Suspense> around them on purpose: React streams a large Suspense
 * boundary that comes after the first 12.8 KB of HTML into a hidden <div> at
 * the end of the document and moves it into place with a script, so without
 * JavaScript these sections would not be shown at all. Hydration runs as a
 * transition and simply waits for a chunk if it is still on its way.
 */
export const Testimonials = dynamic(() => import('./Testimonials').then((mod) => mod.Testimonials));
export const Contact = dynamic(() => import('./Contact').then((mod) => mod.Contact));
