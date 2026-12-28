import Image from 'next/image';
import { ArrowUpRight, Star } from 'lucide-react';
import { affiliateLink, hasAffiliateLink, type Tool } from '../../lib/tools';
import { toolCover } from '../../lib/media';
import ToolLogo from '../ToolLogo';

export default function ToolCard({ tool, featured = false }: { tool: Tool; featured?: boolean }) {
  const cover = toolCover(tool.slug);

  return (
    <article
      className={[
        'group relative flex h-full flex-col border-t-2 border-ink bg-cream',
        featured ? 'lg:col-span-2' : ''
      ].join(' ')}
    >
      <a href={`/tools/${tool.slug}`} className="img-zoom relative block overflow-hidden bg-paper2" tabIndex={-1} aria-hidden>
        <Image
          src={cover.src}
          width={cover.width}
          height={cover.height}
          alt=""
          sizes={featured ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw'}
          className={`aspect-[3/2] h-auto w-full object-cover ${featured ? 'lg:aspect-[2/1]' : ''}`}
        />
        {tool.tag && (
          <span className="absolute left-4 top-4 bg-ink px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-paper">
            {tool.tag}
          </span>
        )}
      </a>

      <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:grid lg:grid-cols-2 lg:gap-x-10 lg:p-8' : ''}`}>
        <div className="flex flex-col">
        <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink3">
          <span>{tool.category}</span>
          {tool.rating === null ? (
            <span className="normal-case tracking-normal">Not yet rated</span>
          ) : (
            <span className="inline-flex items-center gap-1 normal-case tracking-normal text-ink">
              <Star className="h-3.5 w-3.5 fill-amber text-amber" aria-hidden />
              <span className="font-bold">{tool.rating.toFixed(1)}</span>
              <span className="text-ink3">/ 5</span>
            </span>
          )}
        </div>

        <h3 className="mt-3 flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-ink">
          <ToolLogo slug={tool.slug} name={tool.name} className="h-5 w-5" />
          <a href={`/tools/${tool.slug}`} className="link-draw">
            {tool.name}
          </a>
        </h3>
        <p className={`mt-2 leading-7 text-ink2 ${featured ? 'text-lg' : ''}`}>{tool.blurb}</p>
        </div>

        <div className="flex flex-1 flex-col">
        <dl className={`mt-5 flex-1 divide-y divide-line border-y border-line text-sm ${featured ? 'lg:mt-0' : ''}`}>
          <Signal label="Best for" value={tool.bestFor} className="hidden sm:grid" />
          <Signal label="Why we use it" value={tool.whyWeUse} accent />
          <Signal label="Watch out" value={tool.watchOut} />
        </dl>

        <div className="mt-5 flex items-center justify-between gap-3">
          <a href={`/tools/${tool.slug}`} className="text-sm font-semibold text-ink">
            <span className="link-draw">{tool.rating === null ? 'Read our first look' : 'Read the review'}</span> →
          </a>
          <a
            href={affiliateLink(tool)}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink px-4 py-2 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper"
          >
            Visit <span className="sr-only">{tool.name}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <p className="mt-2 text-right text-[0.7rem] text-ink3">{tool.pricingFrom} · {hasAffiliateLink(tool) ? 'affiliate link' : 'official website'}</p>
        </div>
      </div>
    </article>
  );
}

function Signal({ label, value, accent = false, className = 'grid' }: { label: string; value: string; accent?: boolean; className?: string }) {
  return (
    <div className={`${className} grid-cols-[6.5rem_1fr] gap-3 py-3`}>
      <dt className={`pt-0.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] ${accent ? 'text-amberInk' : 'text-ink3'}`}>
        {label}
      </dt>
      <dd className="leading-6 text-ink2">{value}</dd>
    </div>
  );
}
