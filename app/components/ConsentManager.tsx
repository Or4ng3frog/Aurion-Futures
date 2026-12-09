'use client';

/* ==========================================================================
   Cookie consent + GDPR-compliant GA4 loading.
   - Nothing from Google is requested before the visitor actively accepts.
   - "Accept" and "Reject" are equally prominent (no dark patterns).
   - The choice is stored in localStorage; bump CONSENT_VERSION to re-ask.
   - Visitors can change their mind any time via openConsentSettings()
     (used by the "Cookie settings" link in the footer). Withdrawing deletes
     the _ga cookies and reloads so gtag is no longer running.
   ========================================================================== */
import { useCallback, useEffect, useState } from 'react';
import Script from 'next/script';

export const GA_ID = 'G-0WD6TJD30W';
const STORAGE_KEY = 'af-consent';
const CONSENT_VERSION = 1;
const OPEN_EVENT = 'af:open-consent';

type Choice = 'granted' | 'denied';

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { v: number; choice: Choice };
    return parsed.v === CONSENT_VERSION ? parsed.choice : null;
  } catch {
    return null;
  }
}

function storeChoice(choice: Choice) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: CONSENT_VERSION, choice, at: new Date().toISOString() })
    );
  } catch {
    /* storage unavailable — banner simply shows again next visit */
  }
}

function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_') || name === '_gid')
    .forEach((name) => {
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
      });
    });
}

export default function ConsentManager() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readChoice();
    setChoice(stored);
    if (!stored) setOpen(true);

    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const decide = useCallback(
    (next: Choice) => {
      const wasGranted = choice === 'granted';
      storeChoice(next);
      setChoice(next);
      setOpen(false);
      if (next === 'denied' && wasGranted) {
        // gtag is already running in this page — clean up and reload without it.
        clearAnalyticsCookies();
        window.location.reload();
      }
    },
    [choice]
  );

  return (
    <>
      {choice === 'granted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
          aria-describedby="consent-text"
          className="fixed inset-x-3 bottom-3 z-[100] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-md"
        >
          <div className="rounded-2xl border border-white/10 bg-night-700/95 p-5 text-slate-300 shadow-glass-lift backdrop-blur-xl sm:p-6">
            <p
              id="consent-title"
              className="font-display text-lg font-semibold tracking-tight text-white"
            >
              Your privacy, your call
            </p>
            <p id="consent-text" className="mt-2 text-sm leading-6 text-slate-400">
              We&rsquo;d like to use Google Analytics to understand which reviews are
              useful. It only loads if you accept &mdash; you can change your choice any
              time via &ldquo;Cookie settings&rdquo; in the footer. Details in our{' '}
              <a
                href="/privacy-policy#analytics"
                className="font-medium text-gold underline-offset-4 hover:underline"
              >
                Privacy Policy
              </a>
              .
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => decide('denied')}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-white/30 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => decide('granted')}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-white/30 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie settings
    </button>
  );
}
