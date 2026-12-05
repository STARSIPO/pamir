/**
 * Lists in messages/*.json are stored as arrays (`items.0.q`, `items.1.q`, …).
 * Messages are precompiled at build time (see next.config.ts), so they can't
 * be read with `t.raw` — these helpers read lists entry by entry instead.
 */
type Translator = {
  (key: string): string;
  has(key: string): boolean;
};

/** `["a", "b"]` → `['a', 'b']` */
export function listOf(t: Translator, prefix: string): string[] {
  const out: string[] = [];
  for (let i = 0; t.has(`${prefix}.${i}`); i++) out.push(t(`${prefix}.${i}`));
  return out;
}

/** `[{ "q": "…", "a": "…" }]` → `[{ q, a }]` */
export function recordsOf<K extends string>(t: Translator, prefix: string, fields: readonly K[]): Record<K, string>[] {
  const out: Record<K, string>[] = [];
  for (let i = 0; t.has(`${prefix}.${i}.${fields[0]}`); i++) {
    out.push(Object.fromEntries(fields.map((f) => [f, t(`${prefix}.${i}.${f}`)])) as Record<K, string>);
  }
  return out;
}
