'use client';

import { useId, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { projects } from '@/content/projects';
import { contact } from '@/content/site';
import { routes } from '@/i18n/routing';
import { LEADS_OFFLINE, formatMoldovaPhone, isMoldovaPhone } from '@/lib/validation';
import { useLeadCalculation } from '@/lib/pricing/lead-calculation';
import { track } from '@/lib/analytics';
import { cn, telHref } from '@/lib/utils';
import { NBSP, typo } from '@/lib/text';
import { getLenis } from '@/lib/smooth-scroll';
import { Button } from '@/components/ui/Button';

type Variant = 'lead' | 'contact';
type Tone = 'light' | 'dark';
type Field = 'phone' | 'email' | 'consent';

/** Validated controls, in DOM order — the first failing one takes focus. */
const FIELDS: Field[] = ['phone', 'email', 'consent'];

const validEmail = (v: string) => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

const noopSubscribe = () => () => {};
/**
 * Whether this build can deliver a request. The static export cannot
 * (`LEADS_OFFLINE`). In development only, `?leads=offline` previews that
 * branch on the dev server; the check is compiled out of production builds.
 * Read through useSyncExternalStore so the server render and hydration agree.
 */
function useLeadsOffline(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () =>
      LEADS_OFFLINE ||
      (process.env.NODE_ENV === 'development' &&
        new URLSearchParams(window.location.search).get('leads') === 'offline'),
    () => LEADS_OFFLINE,
  );
}

/**
 * Field pairs (phone/name, email/subject) sit side by side only when the FORM
 * is wide enough for two readable fields — measured on the form itself (it is
 * an inline-size container), not on the viewport, because the same form lives
 * in a full-width band, a 6-of-12 column and a narrow card.
 */
const pairCls =
  'grid gap-8 [@container_(min-width:28rem)]:grid-cols-2 [@container_(min-width:28rem)]:gap-x-gutter';

/**
 * Bring a control the user has to fix into view: focus it without the
 * browser's jump, then glide it to a third of the viewport (clear of the
 * compact header, label above and error below in view). Skipped when it is
 * already comfortably on screen.
 */
function revealControl(el: HTMLElement) {
  el.focus({ preventScroll: true });
  const rect = el.getBoundingClientRect();
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h-compact')) || 68;
  const margin = 72;
  if (rect.top >= header + margin && rect.bottom <= window.innerHeight - margin) return;
  const offset = -Math.max(header + margin, Math.round(window.innerHeight * 0.3));
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el, { offset });
    return;
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: window.scrollY + rect.top + offset, behavior: reduce ? 'auto' : 'smooth' });
}

/**
 * Split the consent sentence so its closing privacy-policy phrase can be the
 * link ("…в соответствии с политикой конфиденциальности" / "…conform
 * politicii de confidențialitate"). The phrase is found by the stem of the
 * policy's own title, so no language-specific text lives here. Null → render
 * the sentence whole and link the policy title after it.
 */
function splitConsent(consent: string, policyTitle: string): [string, string] | null {
  const stem = policyTitle.trim().split(/\s+/)[0]?.slice(0, 5).toLowerCase();
  if (!stem) return null;
  const at = consent.toLowerCase().lastIndexOf(stem);
  if (at <= 0) return null;
  return [consent.slice(0, at), consent.slice(at)];
}

/**
 * Lead / contact form.
 *
 * Fields are single rules (no boxes) under small sentence-case labels; focus
 * draws the rule at full ink and doubles its weight. Only the phone and the
 * consent are required — every optional field says so in its label.
 *
 *   lead     Телефон · Имя (необязательно) · Проект (необязательно) · consent
 *   contact  Телефон · Имя · Email · Тема · Сообщение (all but the phone optional) · consent
 *
 * A failed submit moves focus to the first field to fix (scrolling it into
 * view) and announces every error in a polite live region; each error clears
 * as soon as its field becomes valid.
 *
 * Honest submission. The Node build posts to /api/lead; success opens the
 * thank-you page (lead) or shows the confirmation in place (contact), and a
 * failure shows the server-error line. The static export has no backend
 * (`LEADS_OFFLINE`): a note under the button says so before anyone types,
 * and a valid submit only turns that note into a status message with the
 * sales number. It never shows a success, never opens the thank-you page and
 * never reports `lead_submit`.
 *
 * `tone="dark"` (default) — ink tokens, for every canvas / canvas-alt /
 * surface ground: dark green, or light inside `.surface-light`, which
 * re-points the same tokens (one set of classes is right on both).
 * `tone="light"` — on the contrast band: band-fg tokens, the inverse button.
 *
 * `projectName` preselects the project (project and apartment pages).
 * `apartment` — the unit the request is about, as one readable line
 * ("Квартира №34, Блок 3, этаж 7"), shown above the fields and posted with
 * the request. A calculator on the page hands its line over the same way
 * (lib/pricing/lead-calculation.ts) and it is posted as the comment.
 * `submitLabel` — the button's name for a specific request («Отправить
 * заявку», «Узнать о снятии брони»); defaults to the variant's.
 */
export function LeadForm({
  locale,
  dict,
  variant = 'lead',
  tone = 'dark',
  projectName = '',
  apartment = '',
  submitLabel,
  className,
}: {
  locale: Locale;
  dict: Dictionary;
  variant?: Variant;
  tone?: Tone;
  projectName?: string;
  /** Apartment the lead is about ("Квартира №34, Блок 3, этаж 7"); shown and sent with the request. */
  apartment?: string;
  /** Submit button label; defaults to «Перезвоните мне» / «Отправить сообщение». */
  submitLabel?: string;
  className?: string;
}) {
  const router = useRouter();
  const uid = useId();
  const offline = useLeadsOffline();
  const calculation = useLeadCalculation();
  const [phone, setPhone] = useState('+373 ');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  // Error summary for the live region, re-keyed on every failed attempt so a
  // repeated failure is announced again.
  const [announce, setAnnounce] = useState({ attempt: 0, text: '' });
  const [serverError, setServerError] = useState(false);
  // Static build: valid submits that could not be sent (re-keys the status).
  const [offlineAttempts, setOfflineAttempts] = useState(0);
  const [done, setDone] = useState(false);

  const isLead = variant === 'lead';
  const calcLine = isLead ? (calculation?.summary ?? '') : '';
  const onBand = tone === 'light';
  const fid = (name: string) => `${uid}-${name}`;
  const clearError = (key: Field) => setErrors((prev) => (prev[key] ? { ...prev, [key]: false } : prev));

  const fg = onBand ? 'text-band-fg' : 'text-ink';
  const muted = onBand ? 'text-band-muted' : 'text-muted';
  const hairline = onBand ? 'border-band-fg/15' : 'border-line/15';
  const labelCls = cn('label block', muted);
  // Resting rules and placeholders hold ≥3:1 on their ground; hover darkens
  // the rule, focus draws it at full strength and 2px.
  const fieldCls = cn(
    'block w-full rounded-none border-0 border-b bg-transparent px-0 py-3.5 text-base outline-none',
    'transition-[border-color,box-shadow] duration-300 ease-premium focus-visible:outline-none',
    onBand
      ? 'border-band-fg/45 text-band-fg placeholder:text-band-muted hover:border-band-fg/75 focus:border-band-fg focus:shadow-[0_1px_0_0_rgb(var(--band-fg))]'
      : 'border-line/50 text-ink placeholder:text-muted hover:border-line/80 focus:border-ink focus:shadow-[0_1px_0_0_rgb(var(--ink))]',
  );
  // Errors use the theme's danger tokens: `danger` is tuned to each ground
  // (dark green, light sections), `danger-band` to the band.
  const errField = onBand
    ? 'border-danger-band hover:border-danger-band focus:border-danger-band focus:shadow-[0_1px_0_0_rgb(var(--danger-on-band))]'
    : 'border-danger hover:border-danger focus:border-danger focus:shadow-[0_1px_0_0_rgb(var(--danger))]';
  const errText = onBand ? 'text-danger-band' : 'text-danger';
  const optionCls = onBand ? 'bg-band text-band-fg' : 'bg-surface text-ink';
  const errorMessages: Record<Field, string> = {
    phone: dict.form.errors.phone,
    email: dict.form.errors.email,
    consent: dict.form.errors.consent,
  };

  // The project list, with the page's own project kept even if it is not in it.
  const projectNames = projects.map((p) => p.name[locale]);
  if (projectName && !projectNames.includes(projectName)) projectNames.unshift(projectName);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(false);
    const fd = new FormData(e.currentTarget);

    const payload = {
      name: String(fd.get('name') ?? '').trim(),
      phone,
      email: String(fd.get('email') ?? '').trim(),
      project: String(fd.get('project') ?? ''),
      apartment: String(fd.get('apartment') ?? ''),
      subject: String(fd.get('subject') ?? ''),
      comment: isLead ? calcLine : String(fd.get('message') ?? ''),
      consent,
      locale,
      variant,
      page: typeof window !== 'undefined' ? window.location.pathname : '',
      company: String(fd.get('company') ?? ''), // honeypot
    };

    // Lightweight client checks (the server re-validates with leadSchema).
    const nextErrors: Partial<Record<Field, boolean>> = {};
    if (!isMoldovaPhone(payload.phone)) nextErrors.phone = true;
    if (!isLead && !validEmail(payload.email)) nextErrors.email = true;
    if (!consent) nextErrors.consent = true;
    const failed = FIELDS.filter((k) => nextErrors[k]);

    // Commit synchronously so aria-invalid / aria-describedby are in the DOM
    // before focus lands: the screen reader then reads the field's error.
    flushSync(() => {
      setErrors(nextErrors);
      setAnnounce((prev) => ({
        attempt: failed.length ? prev.attempt + 1 : prev.attempt,
        text: failed.length ? `${failed.map((k) => errorMessages[k]).join('. ')}.` : '',
      }));
    });
    if (failed.length) {
      const first = document.getElementById(fid(failed[0]));
      if (first) revealControl(first);
      return;
    }

    // Static build: nothing can be delivered. Say so (the status below the
    // button) — no success, no thank-you page, no lead_submit event.
    if (offline) {
      setOfflineAttempts((n) => n + 1);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('failed');
      // What was asked about, never who asked: no name or phone in analytics.
      track('lead_submit', {
        variant,
        locale,
        project: payload.project || undefined,
        apartment: payload.apartment || undefined,
      });
      if (isLead) router.push(routes.thankyou(locale));
      else setDone(true);
    } catch {
      setServerError(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div role="status" className={cn('border-t pt-8', hairline, className)}>
        <span
          aria-hidden="true"
          className={cn(
            'flex h-11 w-11 items-center justify-center border',
            onBand ? 'border-band-fg text-band-fg' : 'border-accent text-accent',
          )}
        >
          <svg viewBox="0 0 16 12" fill="none" className="h-3 w-4">
            <path d="M1 6.5 5.5 11 15 1" stroke="currentColor" strokeWidth="1.25" />
          </svg>
        </span>
        <h3 className={cn('mt-8 font-display text-display-sm font-normal text-balance', fg)}>{typo(dict.form.successTitle)}</h3>
        <p className={cn('mt-4 max-w-md text-pretty text-base leading-relaxed', muted)}>{typo(dict.form.success)}</p>
      </div>
    );
  }

  const error = (key: Field, message: string) =>
    errors[key] ? (
      <p id={fid(`${key}-error`)} className={cn('mt-3 flex items-start gap-2.5 text-sm leading-snug', errText)}>
        <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 bg-current" />
        {typo(message)}
      </p>
    ) : null;

  const textLink = (href: string, text: string, extra?: string) => (
    <a
      href={href}
      className={cn(
        'underline decoration-1 underline-offset-4 transition-colors duration-300',
        // Hover in accent-strong, not the accent: this is small text.
        onBand ? 'hover:text-band-muted focus-visible:outline-band-fg' : 'hover:text-accent-strong',
        fg,
        extra,
      )}
    >
      {text}
    </a>
  );

  const consentParts = splitConsent(dict.form.consent, dict.footer.privacy);
  const policyLink = (text: string) => (
    <Link
      href={routes.privacy(locale)}
      className={cn(
        'underline decoration-1 underline-offset-4 transition-colors duration-300',
        onBand ? 'hover:text-band-muted focus-visible:outline-band-fg' : 'hover:text-accent-strong',
        fg,
      )}
    >
      {text}
    </Link>
  );

  const salesLink = textLink(telHref(contact.primaryPhone), contact.primaryPhone, 'tabular whitespace-nowrap');
  const blocked = offline && offlineAttempts > 0;

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('flex flex-col gap-8 [container-type:inline-size]', className)}
      noValidate
    >
      {/* What this request is about — the apartment and/or the calculator's
          line: a caption and one line between two hairlines, set like the
          fields' own labels. Context, not a control. */}
      {(apartment || calcLine) && (
        <div className={cn('flex flex-col gap-4 border-y py-5', hairline)}>
          {apartment && (
            <div>
              <p className={cn('label flex items-center gap-2.5', muted)}>
                <span aria-hidden="true" className={cn('h-1.5 w-1.5 shrink-0', onBand ? 'bg-band-fg' : 'bg-accent')} />
                {dict.inventory.common.leadContext}
              </p>
              <p className={cn('mt-2 text-pretty text-base leading-snug', fg)}>{typo(apartment)}</p>
              <input type="hidden" name="apartment" value={apartment} />
            </div>
          )}
          {calcLine && (
            <div>
              <p className={cn('label', muted)}>{dict.inventory.calculator.lead.caption}</p>
              <p className={cn('mt-2 text-pretty text-sm leading-relaxed', fg)}>{typo(calcLine)}</p>
            </div>
          )}
        </div>
      )}

      <div className={pairCls}>
        <div>
          <label htmlFor={fid('phone')} className={labelCls}>
            {dict.form.phone}
          </label>
          <input
            id={fid('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              const next = formatMoldovaPhone(e.target.value);
              setPhone(next);
              if (isMoldovaPhone(next)) clearError('phone');
            }}
            placeholder={dict.form.phonePlaceholder}
            className={cn(fieldCls, 'tabular', errors.phone && errField)}
            aria-required="true"
            aria-invalid={errors.phone || undefined}
            aria-describedby={errors.phone ? fid('phone-error') : undefined}
          />
          {error('phone', dict.form.errors.phone)}
        </div>
        <div>
          <label htmlFor={fid('name')} className={labelCls}>
            {dict.form.nameOptional}
          </label>
          <input
            id={fid('name')}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            placeholder={dict.form.namePlaceholder}
            className={fieldCls}
          />
        </div>
      </div>

      {isLead ? (
        <div>
          <label htmlFor={fid('project')} className={labelCls}>
            {dict.form.project}
          </label>
          <div className="relative">
            <select
              id={fid('project')}
              name="project"
              defaultValue={projectName}
              className={cn(fieldCls, 'cursor-pointer appearance-none pr-10')}
            >
              <option value="" className={optionCls}>
                {dict.form.projectAny}
              </option>
              {projectNames.map((name) => (
                <option key={name} value={name} className={optionCls}>
                  {name}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 14 8"
              fill="none"
              aria-hidden="true"
              className={cn('pointer-events-none absolute right-0 top-1/2 h-2 w-3.5 -translate-y-1/2', muted)}
            >
              <path d="M1 1l6 6 6-6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </div>
        </div>
      ) : (
        <>
          <div className={pairCls}>
            <div>
              <label htmlFor={fid('email')} className={labelCls}>
                {dict.form.emailOptional}
              </label>
              <input
                id={fid('email')}
                name="email"
                type="email"
                autoComplete="email"
                onChange={(e) => validEmail(e.target.value) && clearError('email')}
                className={cn(fieldCls, errors.email && errField)}
                aria-invalid={errors.email || undefined}
                aria-describedby={errors.email ? fid('email-error') : undefined}
              />
              {error('email', dict.form.errors.email)}
            </div>
            <div>
              <label htmlFor={fid('subject')} className={labelCls}>
                {dict.form.subject}
              </label>
              <input id={fid('subject')} name="subject" type="text" maxLength={160} className={fieldCls} />
            </div>
          </div>
          <div>
            <label htmlFor={fid('message')} className={labelCls}>
              {dict.form.message}
            </label>
            <textarea
              id={fid('message')}
              name="message"
              rows={4}
              maxLength={2000}
              placeholder={dict.form.commentPlaceholder}
              className={cn(fieldCls, 'resize-none leading-relaxed')}
            />
          </div>
        </>
      )}

      {/* Honeypot (hidden from users & AT) */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div>
        <label className={cn('flex cursor-pointer items-start gap-4 text-sm leading-relaxed', muted)}>
          <span className="relative mt-px flex h-5 w-5 shrink-0">
            <input
              id={fid('consent')}
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (e.target.checked) clearError('consent');
              }}
              className={cn(
                'peer h-5 w-5 cursor-pointer appearance-none rounded-none border bg-transparent',
                'transition-[background-color,border-color] duration-300 ease-premium focus-visible:outline-offset-2',
                onBand
                  ? 'checked:border-band-fg checked:bg-band-fg focus-visible:outline-band-fg'
                  : 'checked:border-accent checked:bg-accent',
                errors.consent
                  ? onBand
                    ? 'border-danger-band'
                    : 'border-danger'
                  : onBand
                    ? 'border-band-fg/60 hover:border-band-fg'
                    : 'border-line/60 hover:border-ink',
              )}
              aria-required="true"
              aria-invalid={errors.consent || undefined}
              aria-describedby={errors.consent ? fid('consent-error') : undefined}
            />
            <svg
              viewBox="0 0 16 12"
              fill="none"
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-0 m-auto h-2.5 w-3 opacity-0 transition-opacity duration-200 peer-checked:opacity-100',
                onBand ? 'text-band' : 'text-on-accent',
              )}
            >
              <path d="M1 6.5 5.5 11 15 1" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </span>
          <span className="text-pretty">
            {/* The word before the link travels with it, so the sentence
                never ends a line on "с" / "conform" with the policy below. */}
            {consentParts ? (
              <>
                {typo(consentParts[0]).replace(/\s+$/, NBSP)}
                {policyLink(typo(consentParts[1]))}
              </>
            ) : (
              <>
                {typo(dict.form.consent)} {policyLink(typo(dict.footer.privacy))}
              </>
            )}
          </span>
        </label>
        {error('consent', dict.form.errors.consent)}
      </div>

      {/* What went wrong, for screen readers; focus is already on the first
          field to fix. */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announce.text && <p key={announce.attempt}>{announce.text}</p>}
      </div>

      {serverError && (
        <p role="alert" className={cn('flex items-start gap-2.5 text-sm leading-relaxed', errText)}>
          <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 bg-current" />
          {typo(dict.form.error)}
        </p>
      )}

      <div className="flex flex-col gap-4">
        <Button
          type="submit"
          variant={onBand ? 'inverse' : 'primary'}
          size="lg"
          arrow={!submitting}
          disabled={submitting}
          aria-busy={submitting || undefined}
          aria-describedby={offline ? fid('offline') : undefined}
          className="w-full"
        >
          {submitting ? dict.form.submitting : (submitLabel ?? (isLead ? dict.form.submit : dict.form.submitContact))}
        </Button>

        {/* Static build only. Before any attempt: a quiet note, so nobody is
            misled before typing. After a valid submit: the same live region
            states that nothing was sent (re-keyed, so a repeat is announced
            again) and gives the number to call instead. */}
        {offline && (
          <div id={fid('offline')} role="status" aria-atomic="true">
            {blocked ? (
              <p key={offlineAttempts} className={cn('flex items-start gap-2.5 text-base leading-relaxed', fg)}>
                <span
                  aria-hidden="true"
                  className={cn('mt-[0.55em] h-1.5 w-1.5 shrink-0', onBand ? 'bg-band-fg' : 'bg-accent')}
                />
                <span className="text-pretty">
                  {typo(dict.form.offlineStatus)} {salesLink}.
                </span>
              </p>
            ) : (
              <p className={cn('text-pretty text-sm leading-relaxed', muted)}>
                {typo(dict.form.offlineNote)} {salesLink}.
              </p>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
