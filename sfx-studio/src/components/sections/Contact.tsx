'use client';

import { useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatePresence, m } from 'framer-motion';
import { Check, LoaderCircle, Mail, Paperclip, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { buttonClass, ButtonLabel } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { ACCEPT_ATTR, BUDGETS, PROJECT_TYPES, fileError, leadErrors, type LeadField } from '@/lib/lead';
import { site, telegramUrl, whatsappUrl, mailtoUrl } from '@/lib/site';
import { EASE_OUT_EXPO } from '@/lib/motion';
import { MotionProvider } from '@/components/ui/MotionProvider';
import { cn } from '@/lib/cn';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'rate';

const fieldBase =
  'w-full rounded-2xl border border-line bg-white/[0.03] px-5 py-4 text-base text-fg placeholder:text-fg-3 transition-[border-color,background-color,box-shadow] duration-300 hover:border-line-strong focus:border-accent focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgb(124_92_255/0.18)] focus:outline-none aria-[invalid=true]:border-red-400/70';

function Chip({
  type,
  name,
  value,
  checked,
  onChange,
  children,
}: {
  type: 'checkbox' | 'radio';
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        'relative inline-flex cursor-pointer select-none items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-all duration-300',
        'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-2',
        checked ? 'border-accent bg-accent/20 text-fg' : 'border-line text-fg-2 hover:border-line-strong hover:text-fg',
      )}
    >
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span
        className={cn('grid h-4 w-4 place-items-center rounded-full transition-all', checked ? 'bg-accent text-white' : 'border border-line-strong')}
        aria-hidden="true"
      >
        {checked && <Check className="h-3 w-3" strokeWidth={3} />}
      </span>
      {children}
    </label>
  );
}

export function Contact() {
  const t = useTranslations('contact');
  const f = useTranslations('contact.form');
  const locale = useLocale();
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [types, setTypes] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>('');
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<LeadField, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');

  const toggleType = (v: string) => setTypes((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));

  const pickFile = (next: File | null) => {
    const err = fileError(next);
    setErrors((e) => ({ ...e, fileSize: err === 'fileSize', fileType: err === 'fileType' }));
    setFile(err ? null : next);
    if (err && fileRef.current) fileRef.current.value = '';
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get('name') ?? ''),
      contact: String(data.get('contact') ?? ''),
      types,
      message: String(data.get('message') ?? ''),
    };
    const invalid = leadErrors(values);

    if (invalid.length) {
      setErrors(Object.fromEntries(invalid.map((k) => [k, true])));
      // Focus the first invalid control after the error state renders.
      requestAnimationFrame(() => {
        form.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] input')?.focus();
      });
      return;
    }
    setErrors({});
    setStatus('sending');

    const body = new FormData();
    body.set('name', values.name.trim());
    body.set('contact', values.contact.trim());
    types.forEach((ty) => body.append('types', ty));
    if (budget) body.set('budget', budget);
    body.set('message', values.message.trim());
    body.set('locale', locale);
    body.set('website', String(data.get('website') ?? ''));
    if (file) body.set('file', file);

    try {
      const res = await fetch('/api/lead', { method: 'POST', body });
      if (res.status === 429) return setStatus('rate');
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      form.reset();
      setTypes([]);
      setBudget('');
      setFile(null);
    } catch {
      setStatus('error');
    }
  }

  const err = (k: LeadField) => (errors[k] ? `err-${k}` : undefined);

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-x-clip py-24 md:py-36 cv-auto [--cis:2250px] md:[--cis:1970px] xl:[--cis:1310px]">
      <div className="glow pointer-events-none absolute -right-[383px] top-[42px] h-[1000px] w-[1000px] [--glow:rgb(112_80_255/0.18)]" aria-hidden="true" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="contact-title" index="08" eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} align="stack" />

            <div className="mt-12">
              <p className="eyebrow mb-5">{t('direct')}</p>
              <ul className="space-y-3">
                <li>
                  <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-line-strong">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#229ED9] text-white">
                      <BrandIcon name="telegram" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-medium">Telegram</span>
                      <span className="text-sm text-fg-2">@{site.telegram}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-line-strong">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#1FAF54] text-white">
                      <BrandIcon name="whatsapp" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-medium">WhatsApp</span>
                      <span className="text-sm text-fg-2">{site.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={mailtoUrl} className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-line-strong">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-medium">Email</span>
                      <span className="text-sm text-fg-2">{site.email}</span>
                    </span>
                  </a>
                </li>
              </ul>
              <p className="mt-6 flex items-center gap-3 text-sm text-fg-2">
                <span className="h-2 w-2 animate-pulse-dot rounded-full bg-success" aria-hidden="true" />
                {t('response')}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="glass relative overflow-hidden rounded-[2rem] p-6 md:p-10">
            <MotionProvider>
              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' ? (
                  <m.div
                    key="ok"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                    className="flex min-h-[560px] flex-col items-start justify-center"
                    role="status"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white shadow-[0_0_40px_rgb(124_92_255/0.7)]">
                      <Check className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <h3 className="display-md mt-8 max-w-md">{f('successTitle')}</h3>
                    <p className="mt-4 max-w-md text-fg-2">{f('successText')}</p>
                    <button type="button" onClick={() => setStatus('idle')} className={cn(buttonClass('ghost', 'md'), 'mt-10')}>
                      {f('again')}
                    </button>
                  </m.div>
                ) : (
                  <m.form
                    key="form"
                    ref={formRef}
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-8"
                    aria-describedby={status === 'error' || status === 'rate' ? 'form-status' : undefined}
                  >
                    {/* Honeypot: hidden from people and AT, bots fill it */}
                    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                      <label>
                        Website
                        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                      </label>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <label htmlFor="lead-name" className="mb-3 block text-sm font-medium text-fg-2">
                          {f('name')} <span className="text-accent-2" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="lead-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          aria-required="true"
                          placeholder={f('namePlaceholder')}
                          aria-invalid={errors.name || undefined}
                          aria-describedby={err('name')}
                          onChange={() => errors.name && setErrors((e) => ({ ...e, name: false }))}
                          className={fieldBase}
                        />
                        {errors.name && <p id="err-name" className="mt-2 text-sm text-red-300">{f('errors.name')}</p>}
                      </div>
                      <div>
                        <label htmlFor="lead-contact" className="mb-3 block text-sm font-medium text-fg-2">
                          {f('contact')} <span className="text-accent-2" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="lead-contact"
                          name="contact"
                          type="text"
                          inputMode="email"
                          autoComplete="email"
                          autoCapitalize="off"
                          spellCheck={false}
                          required
                          aria-required="true"
                          placeholder={f('contactPlaceholder')}
                          aria-invalid={errors.contact || undefined}
                          aria-describedby={err('contact')}
                          onChange={() => errors.contact && setErrors((e) => ({ ...e, contact: false }))}
                          className={fieldBase}
                        />
                        {errors.contact && <p id="err-contact" className="mt-2 text-sm text-red-300">{f('errors.contact')}</p>}
                      </div>
                    </div>

                    <fieldset data-invalid={errors.type || undefined} aria-describedby={err('type')}>
                      <legend className="mb-4 text-sm font-medium text-fg-2">
                        {f('type')} <span className="text-accent-2" aria-hidden="true">*</span>
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {PROJECT_TYPES.map((v) => (
                          <Chip
                            key={v}
                            type="checkbox"
                            name="types"
                            value={v}
                            checked={types.includes(v)}
                            onChange={() => {
                              toggleType(v);
                              if (errors.type) setErrors((e) => ({ ...e, type: false }));
                            }}
                          >
                            {f(`types.${v}`)}
                          </Chip>
                        ))}
                      </div>
                      {errors.type && <p id="err-type" className="mt-3 text-sm text-red-300">{f('errors.type')}</p>}
                    </fieldset>

                    <fieldset>
                      <legend className="mb-4 text-sm font-medium text-fg-2">{f('budget')}</legend>
                      <div className="flex flex-wrap gap-2">
                        {BUDGETS.map((v) => (
                          <Chip key={v} type="radio" name="budget" value={v} checked={budget === v} onChange={() => setBudget(v)}>
                            {f(`budgets.${v}`)}
                          </Chip>
                        ))}
                      </div>
                    </fieldset>

                    <div>
                      <label htmlFor="lead-message" className="mb-3 block text-sm font-medium text-fg-2">
                        {f('message')} <span className="text-accent-2" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="lead-message"
                        name="message"
                        rows={5}
                        required
                        aria-required="true"
                        placeholder={f('messagePlaceholder')}
                        aria-invalid={errors.message || undefined}
                        aria-describedby={err('message')}
                        onChange={() => errors.message && setErrors((e) => ({ ...e, message: false }))}
                        className={cn(fieldBase, 'min-h-36 resize-y')}
                        data-lenis-prevent
                      />
                      {errors.message && <p id="err-message" className="mt-2 text-sm text-red-300">{f('errors.message')}</p>}
                    </div>

                    <div>
                      <span id="lead-file-label" className="mb-3 block text-sm font-medium text-fg-2">
                        {f('file')}
                      </span>
                      {file ? (
                        <div className="flex items-center justify-between gap-4 rounded-2xl border border-accent/50 bg-accent/10 px-5 py-4">
                          <span className="flex min-w-0 items-center gap-3">
                            <Paperclip className="h-5 w-5 shrink-0 text-accent-2" aria-hidden="true" />
                            <span className="truncate text-sm">{file.name}</span>
                            <span className="shrink-0 text-xs text-fg-3">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setFile(null);
                              if (fileRef.current) fileRef.current.value = '';
                            }}
                            aria-label={f('fileRemove')}
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-white/10"
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <label
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDragOver(true);
                          }}
                          onDragLeave={() => setDragOver(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setDragOver(false);
                            pickFile(e.dataTransfer.files?.[0] ?? null);
                          }}
                          className={cn(
                            'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-5 py-8 text-center transition-colors',
                            'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-2',
                            dragOver ? 'border-accent bg-accent/10' : 'border-line-strong hover:border-fg-3 hover:bg-white/[0.02]',
                          )}
                        >
                          <input
                            ref={fileRef}
                            type="file"
                            name="file"
                            accept={ACCEPT_ATTR}
                            className="sr-only"
                            aria-labelledby="lead-file-label"
                            aria-describedby={errors.fileSize ? 'err-fileSize' : errors.fileType ? 'err-fileType' : 'lead-file-hint'}
                            onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                          />
                          <Paperclip className="h-5 w-5 text-accent-2" aria-hidden="true" />
                          <span className="text-sm text-fg">{f('file')}</span>
                          <span id="lead-file-hint" className="text-xs text-fg-3">{f('fileHint')}</span>
                        </label>
                      )}
                      {errors.fileSize && <p id="err-fileSize" className="mt-2 text-sm text-red-300">{f('errors.fileSize')}</p>}
                      {errors.fileType && <p id="err-fileType" className="mt-2 text-sm text-red-300">{f('errors.fileType')}</p>}
                    </div>

                    <div className="flex flex-col-reverse gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
                      <p className="max-w-xs text-xs leading-relaxed text-fg-3">
                        {f('consent')}{' '}
                        <Link href="/privacy" prefetch={false} className="text-fg-2 underline decoration-line-strong underline-offset-4 hover:text-fg">
                          {f('privacy')}
                        </Link>
                        .
                      </p>
                      <Magnetic>
                        <button type="submit" disabled={status === 'sending'} className={buttonClass('primary', 'lg')} aria-busy={status === 'sending'}>
                          {status === 'sending' ? (
                            <>
                              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                              {f('sending')}
                            </>
                          ) : (
                            <ButtonLabel>{f('submit')}</ButtonLabel>
                          )}
                        </button>
                      </Magnetic>
                    </div>

                    <div id="form-status" role="alert" aria-live="assertive">
                      {(status === 'error' || status === 'rate') && (
                        <p className="rounded-2xl border border-red-400/30 bg-red-400/10 px-5 py-4 text-sm text-red-200">
                          {status === 'rate' ? f('rateLimited') : f('error')}{' '}
                          <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                            Telegram
                          </a>
                        </p>
                      )}
                    </div>
                  </m.form>
                )}
              </AnimatePresence>
            </MotionProvider>
          </div>
        </div>
      </div>
    </section>
  );
}
