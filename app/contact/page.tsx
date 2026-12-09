import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import Shell from '../components/Shell';
import { socials } from '../lib/home-content';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Aurion Future — suggest a tool, explore a collaboration, or ask a question.',
  alternates: { canonical: '/contact' }
};

export default function ContactPage() {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
        <p className="kicker text-amberInk">Contact</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-ink md:text-7xl">
          Let’s <em className="font-normal text-amberInk">talk.</em>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink2">
          Want to suggest a tool, explore a collaboration, or ask a question? Write to us — we
          read everything.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <a
            href="mailto:info@aurionfuture.com"
            className="group flex flex-col border-t-2 border-ink bg-cream p-7 md:p-9"
          >
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-ink3">Email</span>
            <span className="mt-4 font-display text-3xl font-medium tracking-tight text-ink">
              <span className="link-draw">info@aurionfuture.com</span>
            </span>
            <span className="mt-4 leading-7 text-ink2">
              Tool suggestions, corrections and collaboration requests.
            </span>
          </a>

          <div className="flex flex-col border-t-2 border-ink bg-cream p-7 md:p-9">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-ink3">Social</span>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-3.5 font-display text-2xl text-ink"
                  >
                    <span className="link-draw">{s.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-ink3 transition group-hover:text-ink" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Shell>
  );
}
