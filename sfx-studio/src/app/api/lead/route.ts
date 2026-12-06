import { NextResponse } from 'next/server';
import { fileError, PROJECT_TYPES, BUDGETS } from '@/lib/lead';
import { leadSchema } from '@/lib/lead-schema';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* ── Very small in-memory rate limiter (per serverless instance) ── */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const TYPE_LABELS: Record<(typeof PROJECT_TYPES)[number], string> = {
  website: 'Website',
  webapp: 'Web app',
  mobile: 'Mobile app',
  telegram: 'Telegram bot / Mini App',
  design: 'UI/UX design',
  other: 'Other',
};
const BUDGET_LABELS: Record<(typeof BUDGETS)[number], string> = {
  lt5: '< $5k',
  '5to15': '$5k–15k',
  '15to40': '$15k–40k',
  '40plus': '$40k+',
  unsure: 'Not sure yet',
};

function contactLink(contact: string) {
  const c = contact.trim();
  if (c.includes('@') && c.includes('.') && !c.startsWith('@')) return esc(c);
  const user = c.replace(/^(https?:\/\/)?t\.me\//, '').replace(/^@/, '').replace(/\/$/, '');
  return `<a href="https://t.me/${esc(user)}">@${esc(user)}</a>`;
}

async function telegram(method: string, token: string, body: FormData | Record<string, unknown>) {
  const isForm = body instanceof FormData;
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: isForm ? undefined : { 'Content-Type': 'application/json' },
    body: isForm ? body : JSON.stringify(body),
    cache: 'no-store',
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Telegram ${method} failed: ${res.status} ${text.slice(0, 200)}`);
  }
}

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry.
  if (String(form.get('website') ?? '').trim()) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse({
    name: form.get('name'),
    contact: form.get('contact'),
    types: form.getAll('types'),
    budget: form.get('budget') || undefined,
    message: form.get('message'),
    locale: form.get('locale') || 'en',
  });
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'validation', fields: [...new Set(parsed.error.issues.map((i) => i.message))] },
      { status: 422 },
    );
  }

  const fileEntry = form.get('file');
  const file = fileEntry instanceof File && fileEntry.size > 0 ? fileEntry : null;
  const fErr = fileError(file);
  if (fErr) return NextResponse.json({ ok: false, error: 'validation', fields: [fErr] }, { status: 422 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  const lead = parsed.data;
  const text = [
    '<b>🚀 New project request — SFX Studio</b>',
    '',
    `<b>Name:</b> ${esc(lead.name)}`,
    `<b>Contact:</b> ${contactLink(lead.contact)}`,
    `<b>Project:</b> ${lead.types.map((t) => TYPE_LABELS[t]).join(', ')}`,
    `<b>Budget:</b> ${lead.budget ? BUDGET_LABELS[lead.budget] : '—'}`,
    `<b>Language:</b> ${lead.locale.toUpperCase()}`,
    '',
    `<b>Message:</b>`,
    esc(lead.message),
    file ? `\n📎 Brief attached: ${esc(file.name)}` : '',
  ]
    .join('\n')
    .slice(0, 4000);

  if (!token || !chatId) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[lead] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not set — lead logged instead:\n' + text);
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error('[lead] Telegram is not configured');
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  try {
    await telegram('sendMessage', token, {
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      link_preview_options: { is_disabled: true },
    });
    if (file) {
      const doc = new FormData();
      doc.set('chat_id', chatId);
      doc.set('caption', `📎 ${lead.name} — brief`.slice(0, 1000));
      doc.set('document', file, file.name);
      await telegram('sendDocument', token, doc);
    }
  } catch (error) {
    console.error('[lead]', error);
    return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}

export function GET() {
  return NextResponse.json({ ok: false, error: 'method_not_allowed' }, { status: 405 });
}
