'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';

/*
 * Below-the-fold sections that bring Framer Motion with them. They are still
 * rendered on the server, but their code loads as separate chunks: the
 * browser downloads it early and compiles it after the first paint, so the
 * start-up bundle stays small. Each <Suspense> lets the rest of the page
 * hydrate while a chunk is on its way; the server HTML stays in place.
 */
const TestimonialsChunk = dynamic(() => import('./Testimonials').then((mod) => mod.Testimonials));
const ContactChunk = dynamic(() => import('./Contact').then((mod) => mod.Contact));

export function Testimonials() {
  return (
    <Suspense>
      <TestimonialsChunk />
    </Suspense>
  );
}

export function Contact() {
  return (
    <Suspense>
      <ContactChunk />
    </Suspense>
  );
}
