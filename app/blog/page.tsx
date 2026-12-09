import type { Metadata } from 'next';
import Image from 'next/image';
import Shell from '../components/Shell';
import { posts } from '../lib/posts';
import { postCover } from '../lib/media';

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Honest reviews, comparisons and practical guides for AI tools, automation and digital growth.',
  alternates: { canonical: '/blog' }
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;
  const fc = postCover(featured.slug);

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <section className="border-b border-ink py-14 lg:py-20">
          <p className="kicker text-amberInk">The journal</p>
          <h1 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-ink md:text-7xl">
            Notes from <em className="font-normal text-amberInk">the stack.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink2">
            Guides, comparisons and workflows for building with AI — written from real use, not
            press releases.
          </p>
        </section>

        {/* featured */}
        <article className="group grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:items-center">
          {fc && (
            <a href={`/blog/${featured.slug}`} className="img-zoom block overflow-hidden bg-paper2 lg:col-span-7" tabIndex={-1} aria-hidden>
              <Image src={fc.src} width={fc.width} height={fc.height} alt="" priority
                sizes="(min-width: 1024px) 640px, 100vw" className="aspect-[3/2] h-auto w-full object-cover" />
            </a>
          )}
          <div className="lg:col-span-5">
            <Meta category={featured.category} date={featured.date} dateLabel={featured.dateLabel} readingTime={featured.readingTime} />
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ink">
              <a href={`/blog/${featured.slug}`} className="link-draw">{featured.title}</a>
            </h2>
            <p className="mt-4 text-lg leading-8 text-ink2">{featured.description}</p>
            <a href={`/blog/${featured.slug}`} className="mt-6 inline-block text-sm font-semibold text-ink">
              <span className="link-draw">Read the article</span> →
            </a>
          </div>
        </article>

        <section className="grid gap-x-6 gap-y-12 py-12 md:grid-cols-2">
          {rest.map((post) => {
            const c = postCover(post.slug);
            return (
              <article key={post.slug} className="group">
                <a href={`/blog/${post.slug}`} className="block">
                  {c && (
                    <div className="img-zoom overflow-hidden bg-paper2">
                      <Image src={c.src} width={c.width} height={c.height} alt={c.alt}
                        sizes="(min-width: 768px) 540px, 100vw" className="aspect-[3/2] h-auto w-full object-cover" />
                    </div>
                  )}
                  <div className="mt-5">
                    <Meta category={post.category} date={post.date} dateLabel={post.dateLabel} readingTime={post.readingTime} />
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-snug tracking-tight text-ink">
                    <span className="link-draw">{post.title}</span>
                  </h2>
                  <p className="mt-3 leading-7 text-ink2">{post.description}</p>
                </a>
              </article>
            );
          })}
        </section>
      </div>
    </Shell>
  );
}

function Meta({ category, date, dateLabel, readingTime }: { category: string; date: string; dateLabel: string; readingTime: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink3">
      <span className="text-amberInk">{category}</span>
      <span aria-hidden>·</span>
      <time dateTime={date}>{dateLabel}</time>
      <span aria-hidden>·</span>
      <span>{readingTime}</span>
    </div>
  );
}
