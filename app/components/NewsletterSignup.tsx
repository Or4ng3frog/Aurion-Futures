'use client';

import { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'invalid' | 'unavailable';

const MESSAGES: Record<Exclude<Status, 'idle' | 'sending'>, string> = {
  sent: 'Almost done. Check your inbox and click the confirmation link.',
  invalid: 'That email address does not look right.',
  unavailable: 'The newsletter is not open yet. Please try again soon.',
  error: 'Something went wrong. Please try again in a moment.'
};

/* Newsletter form (double opt-in via /api/newsletter → Brevo).
   variant "band": full-width section for the homepage.
   variant "inline": compact box for article pages. */
export default function NewsletterSignup({ variant = 'band' }: { variant?: 'band' | 'inline' }) {
  const [status, setStatus] = useState<Status>('idle');
  const id = useId();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus('sending');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), website: form.get('website') })
      });
      if (res.ok) return setStatus('sent');
      if (res.status === 400) return setStatus('invalid');
      if (res.status === 503) return setStatus('unavailable');
      setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  const sent = status === 'sent';

  const form = (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          disabled={sent || status === 'sending'}
          className="min-w-0 flex-1 rounded-full border border-ink bg-cream px-5 py-3.5 text-ink placeholder:text-ink3 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber disabled:opacity-60"
        />
        {/* honeypot */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={sent || status === 'sending'}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition hover:bg-amberInk disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Subscribe'}
          {status !== 'sending' && <ArrowRight className="h-4 w-4" aria-hidden />}
        </button>
      </div>

      <p role="status" aria-live="polite" className={`mt-3 min-h-[1.5rem] text-sm font-semibold ${sent ? 'text-forest' : 'text-amberInk'}`}>
        {status !== 'idle' && status !== 'sending' ? MESSAGES[status] : ''}
      </p>

      <p className="text-xs leading-relaxed text-ink3">
        By subscribing you agree to receive the newsletter by email, including statistics on opens
        and link clicks. We send it with Brevo and you confirm your address once by email (double
        opt-in). You can unsubscribe at any time with
        the link in every email. Details in the{' '}
        <a href="/privacy-policy#newsletter" className="underline underline-offset-2 hover:text-ink">
          privacy policy
        </a>
        .
      </p>
    </form>
  );

  if (variant === 'inline') {
    return (
      <aside className="border-t-2 border-ink bg-cream p-6 md:p-8">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">Get new reviews by email</h2>
        <p className="mt-2 mb-5 leading-7 text-ink2">
          New reviews and guides, plus a note when a verdict changes.
        </p>
        {form}
      </aside>
    );
  }

  return (
    <section id="newsletter" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-12 lg:items-start lg:px-8 lg:py-20">
        <div className="lg:col-span-5">
          <p className="kicker text-amberInk">Newsletter</p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-ink">
            Get new reviews by email
          </h2>
          <p className="mt-4 leading-8 text-ink2">
            New reviews and guides, plus a note when we change a verdict or take a tool off the
            list.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">{form}</div>
      </div>
    </section>
  );
}
