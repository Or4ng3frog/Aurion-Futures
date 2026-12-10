import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import Shell from '../components/Shell';
import { site } from '../lib/site';
import { tools } from '../lib/tools';

/* ==========================================================================
   About — who runs Aurion Future.
   DRAFT COPY: written from the facts on klahn-consulting.de. Edit freely;
   add a portrait at public/images/dennis.webp and a few personal details
   (background, how long you have built for the web) if you want.
   ========================================================================== */

export const metadata: Metadata = {
  title: 'About',
  description:
    'Aurion Future is run by Dennis Klahn, a web designer and consultant from Bremen. Who writes the reviews, how the site makes money, and how to get in touch.',
  alternates: { canonical: '/about' }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: `${site.url}/about`,
  mainEntity: {
    '@type': 'Person',
    name: 'Dennis Klahn',
    jobTitle: 'Founder, Klahn Consulting',
    address: { '@type': 'PostalAddress', addressLocality: 'Bremen', addressCountry: 'DE' },
    url: 'https://klahn-consulting.de/',
    worksFor: { '@type': 'Organization', name: 'Klahn Consulting', url: 'https://klahn-consulting.de/' }
  }
};

export default function AboutPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
        <p className="kicker text-amberInk">About</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-6xl">
          Who is behind Aurion Future
        </h1>

        <div className="mt-12 grid gap-12 border-t-2 border-ink pt-10 lg:grid-cols-12">
          <div className="space-y-6 text-[1.1rem] leading-8 text-ink2 lg:col-span-7">
            <p>
              Aurion Future is written by <strong className="font-semibold text-ink">Dennis Klahn</strong>.
              I run Klahn Consulting from Bremen and Nordenham and build websites, automations and AI
              workflows for local businesses. I also have a background in ERP systems, so I tend to
              judge software by how well it fits into real processes.
            </p>
            <p>
              The tools on this site are the ones I use for my own content and web projects. I started
              Aurion Future because most AI tool lists are either endless directories or thinly
              disguised ads. I wanted a short list with a clear verdict on each tool, including what
              it is bad at.
            </p>
            <p>
              A tool only goes on the list after I have used it in a real project. When a tool stops
              being useful, it comes off again.
            </p>
          </div>

          <aside className="space-y-8 lg:col-span-4 lg:col-start-9">
            <div className="border-t-2 border-ink bg-cream p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ink3">At a glance</h2>
              <dl className="mt-4 divide-y divide-line text-sm">
                <Row label="Based in" value="Bremen, Germany" />
                <Row label="Day job" value="Web design, automation and AI consulting" />
                <Row label="On the list" value={`${tools.length} tools`} />
              </dl>
            </div>
            <a
              href="https://klahn-consulting.de/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-ink pb-3 font-display text-xl text-ink"
            >
              <span className="link-draw">Klahn Consulting</span>
              <ArrowUpRight className="h-5 w-5 text-ink3 transition group-hover:text-ink" aria-hidden />
            </a>
          </aside>
        </div>

        <section className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink">How this site makes money</h2>
            <p className="mt-4 leading-8 text-ink2">
              Aurion Future earns commissions through affiliate links. If you buy a tool through one
              of them, I may get a share at no extra cost to you. Every page with affiliate links
              says so. Details are in the{' '}
              <a href="/affiliate-disclosure" className="font-semibold text-amberInk underline underline-offset-2 hover:text-ink">
                affiliate disclosure
              </a>
              .
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink">Get in touch</h2>
            <p className="mt-4 leading-8 text-ink2">
              Found a mistake in a review, or want to suggest a tool? Email{' '}
              <a href="mailto:info@aurionfuture.com" className="font-semibold text-amberInk underline underline-offset-2 hover:text-ink">
                info@aurionfuture.com
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </Shell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
      <dt className="text-ink3">{label}</dt>
      <dd className="font-semibold text-ink">{value}</dd>
    </div>
  );
}
