import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Shell from '../../components/Shell';
import { tools, getTool, affiliateLink, hasAffiliateLink } from '../../lib/tools';
import ToolLogo from '../../components/ToolLogo';
import { toolCover, toolScreen } from '../../lib/media';

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return { title: 'Tool not found' };
  const title = tool.rating === null ? `${tool.name} First Look` : `${tool.name} Review (${tool.rating.toFixed(1)}/5)`;
  const url = `/tools/${tool.slug}`;
  return {
    title,
    description: tool.verdict,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: `${title} — Aurion Future`,
      description: tool.verdict
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — Aurion Future`,
      description: tool.verdict
    }
  };
}

function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Star({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="m12 2.5 2.9 6.3 6.9.7-5.1 4.7 1.5 6.8L12 17.5l-6.2 3.5 1.5-6.8L2.2 9.5l6.9-.7L12 2.5Z"
        fill="currentColor" />
    </svg>
  );
}
function StarRow({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < Math.round(rating) ? 'opacity-100' : 'opacity-25'}`} />
      ))}
    </span>
  );
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const related = tools.filter((t) => t.slug !== tool.slug).slice(0, 3);

  const jsonLd = tool.rating === null ? {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    url: tool.url,
    applicationCategory: 'BusinessApplication',
    description: tool.blurb
  } : {
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'SoftwareApplication',
      name: tool.name,
      applicationCategory: 'BusinessApplication',
      url: tool.url
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: tool.rating,
      bestRating: 5,
      worstRating: 1
    },
    author: { '@type': 'Person', name: 'Dennis Klahn' },
    publisher: { '@type': 'Organization', name: 'Aurion Future' },
    reviewBody: tool.verdict
  };

  const cover = toolCover(tool.slug);
  const screen = toolScreen(tool.slug);

  return (
    <Shell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-6xl px-5 lg:px-8">
        <nav aria-label="Breadcrumb" className="pt-10 text-xs font-semibold uppercase tracking-[0.18em] text-ink3">
          <a href="/" className="hover:text-ink">Home</a>
          <span className="px-2">/</span>
          <a href="/#stack" className="hover:text-ink">The stack</a>
          <span className="px-2">/</span>
          <span className="text-ink">{tool.name}</span>
        </nav>

        {/* header */}
        <header className="grid gap-10 border-b border-ink py-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="kicker text-amberInk">{tool.category} · {tool.rating === null ? 'First look' : 'Reviewed'}</p>
            <h1 className="mt-4 flex items-center gap-4 font-display text-6xl font-medium tracking-[-0.035em] text-ink md:text-7xl">
              <ToolLogo slug={tool.slug} name={tool.name} className="h-10 w-10 md:h-12 md:w-12" />
              {tool.name}
            </h1>
            <p className="mt-5 max-w-2xl font-display text-2xl italic leading-snug text-ink2">{tool.tagline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {tool.rating === null ? (
                <span className="text-ink3">Not yet rated · Hands-on testing in progress</span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <StarRow rating={tool.rating} />
                  <span className="font-bold text-ink">{tool.rating.toFixed(1)}</span>
                  <span className="text-ink3">/ 5</span>
                  <a href="/#how-we-rate" className="ml-1 text-ink3 underline underline-offset-2 hover:text-ink">How we rate</a>
                </span>
              )}
              <span className="text-line" aria-hidden>|</span>
              <span className="font-semibold text-ink2">{tool.pricingFrom}</span>
              <span className="text-line" aria-hidden>|</span>
              <span className="text-ink3">{tool.domain}</span>
            </div>
          </div>

          <aside className="border-t-2 border-ink bg-cream p-6 lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink3">Try it yourself</p>
            <a href={affiliateLink(tool)} target="_blank" rel="sponsored noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-paper transition hover:bg-amberInk">
              Visit {tool.name}
              <Arrow className="h-4 w-4" />
            </a>
            <p className="mt-3 text-xs leading-relaxed text-ink3">
              {hasAffiliateLink(tool) ? 'Affiliate link. We may earn a commission at no cost to you.' : 'Direct link to the official website.'}
            </p>
          </aside>
        </header>

        <figure className="py-10">
          <div className="overflow-hidden bg-paper2">
            <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} priority
              sizes="(min-width: 1152px) 1088px, 100vw" className="aspect-[2/1] h-auto w-full object-cover" />
          </div>
        </figure>

        {/* verdict as pull quote */}
        <section className="grid gap-6 pb-12 lg:grid-cols-12">
          <p className="kicker self-start text-amberInk lg:col-span-3 lg:pt-4">Our verdict</p>
          <blockquote className="lg:col-span-9">
            <p className="font-display text-3xl font-medium leading-[1.25] tracking-[-0.015em] text-ink md:text-[2.4rem]">
              <span className="mr-1 text-amber" aria-hidden>“</span>{tool.verdict}
            </p>
          </blockquote>
        </section>

        {/* three signals */}
        <section className="grid border-y border-ink md:grid-cols-3">
          {[
            { label: 'Best for', body: tool.bestFor, accent: false },
            { label: 'Why we use it', body: tool.whyWeUse, accent: true },
            { label: 'Watch out', body: tool.watchOut, accent: false }
          ].map((s, i) => (
            <div key={s.label} className={`py-6 md:px-6 ${i > 0 ? 'border-t border-line md:border-l md:border-t-0' : 'md:pl-0'}`}>
              <p className={`text-xs font-bold uppercase tracking-[0.16em] ${s.accent ? 'text-amberInk' : 'text-ink3'}`}>{s.label}</p>
              <p className="mt-2 leading-7 text-ink2">{s.body}</p>
            </div>
          ))}
        </section>

        {/* product screenshot */}
        {screen && (
          <section className="pt-14">
            <h2 className="font-display text-4xl font-medium tracking-tight text-ink">Inside {tool.name}</h2>
            <figure className="mt-6">
              <a href={screen.src} target="_blank" rel="noopener" aria-label={`Open the ${tool.name} screenshot in full size`}
                className="block overflow-hidden border border-line bg-paper2">
                <Image src={screen.src} width={screen.width} height={screen.height} alt={screen.alt}
                  sizes="(min-width: 1152px) 1088px, 100vw" className="h-auto w-full" />
              </a>
              <figcaption className="mt-4 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-10">
                <span className="max-w-2xl leading-7 text-ink2">{screen.caption}</span>
                <span className="text-xs leading-5 text-ink3 md:shrink-0">
                  Screenshot: {tool.name}, via{' '}
                  <a href={screen.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2 hover:text-ink">{screen.source}</a>
                  , December 2026
                </span>
              </figcaption>
            </figure>
          </section>
        )}

        {/* body */}
        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <h2 className="font-display text-4xl font-medium tracking-tight text-ink">{tool.rating === null ? 'Our first look' : 'The full review'}</h2>
            <div className="mt-6 space-y-6">
              {tool.review.map((para, i) => (
                <p key={i} className="text-[1.1rem] leading-8 text-ink2">
                  {para}
                </p>
              ))}
            </div>
          </section>

          <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="border-b border-ink pb-2 font-display text-xl font-semibold text-ink">What we like</h2>
              <ul className="divide-y divide-line">
                {tool.pros.map((p) => (
                  <li key={p} className="flex gap-3 py-3 leading-6 text-ink2">
                    <span className="font-bold text-amberInk" aria-hidden>+</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="border-b border-ink pb-2 font-display text-xl font-semibold text-ink">What to consider</h2>
              <ul className="divide-y divide-line">
                {tool.cons.map((c) => (
                  <li key={c} className="flex gap-3 py-3 leading-6 text-ink2">
                    <span className="font-bold text-ink3" aria-hidden>−</span>{c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="border-b border-ink pb-2 font-display text-xl font-semibold text-ink">Great for</h2>
              <ul className="divide-y divide-line">
                {tool.useCases.map((u) => (
                  <li key={u} className="py-3 leading-6 text-ink2">{u}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* bottom CTA */}
        <section className="flex flex-col items-start justify-between gap-6 bg-forest p-8 text-cream sm:flex-row sm:items-center md:p-10">
          <div>
            <p className="font-display text-3xl font-medium tracking-tight">Ready to try {tool.name}?</p>
            <p className="mt-1 text-[#D9D2C4]">{tool.pricingFrom} · See if it fits your workflow.</p>
          </div>
          <a href={affiliateLink(tool)} target="_blank" rel="sponsored noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-paper2">
            Visit {tool.name} <Arrow className="h-4 w-4" />
          </a>
        </section>

        {/* related */}
        <section className="py-16">
          <h2 className="border-b border-ink pb-3 font-display text-3xl font-medium tracking-tight text-ink">More from the stack</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {related.map((r) => {
              const rc = toolCover(r.slug);
              return (
                <a key={r.slug} href={`/tools/${r.slug}`} className="group block">
                  <div className="img-zoom overflow-hidden bg-paper2">
                    <Image src={rc.src} width={rc.width} height={rc.height} alt="" sizes="(min-width: 640px) 340px, 100vw"
                      className="aspect-[3/2] h-auto w-full object-cover" />
                  </div>
                  <p className="mt-4 flex items-center gap-2 font-display text-2xl font-semibold text-ink">
                    <ToolLogo slug={r.slug} name={r.name} className="h-5 w-5" />
                    <span className="link-draw">{r.name}</span>
                  </p>
                  <p className="mt-2 leading-7 text-ink2">{r.blurb}</p>
                </a>
              );
            })}
          </div>
        </section>
      </article>
    </Shell>
  );
}
