'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { nav } from '../../lib/home-content';
import Logo from '../Logo';

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      {/* Advertising / affiliate disclosure (UWG) — on every page */}
      <div className="border-b border-line bg-paper2/70">
        <p className="mx-auto max-w-6xl px-5 py-2 text-center text-[0.75rem] leading-relaxed text-ink2 lg:px-8">
          <span className="font-bold text-ink">Advertising / Affiliate.</span> Some links on this
          site are affiliate links — we may earn a commission at no extra cost to you.{' '}
          <a href="/affiliate-disclosure" className="font-semibold text-amberInk underline underline-offset-2 hover:text-ink">
            Full disclosure
          </a>
        </p>
      </div>

      <header
        className={[
          'sticky top-0 z-50 border-b transition-colors duration-300',
          scrolled || open ? 'border-line bg-paper/95 backdrop-blur-md' : 'border-transparent bg-paper'
        ].join(' ')}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="/" className="flex items-center py-1" aria-label="Aurion Future home">
            <Logo markClass="h-9 w-9" wordClass="text-lg sm:text-xl" />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-9 text-sm md:flex">
            {nav.map((l) => (
              <a key={l.label} className="nav-link" href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/#stack"
              className="group hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-amberInk sm:inline-flex"
            >
              Browse the stack
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
              {nav.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-4 font-display text-2xl text-ink last:border-0"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/#stack"
                onClick={() => setOpen(false)}
                className="mb-2 mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-paper"
              >
                Browse the stack
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
