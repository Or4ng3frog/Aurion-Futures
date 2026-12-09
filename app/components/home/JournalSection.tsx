import Image from 'next/image';
import { socials } from '../../lib/home-content';
import { posts } from '../../lib/posts';
import { postCover } from '../../lib/media';

/* Homepage teaser for the Journal — reads the real, published posts from
   app/lib/posts.ts (newest first), so it can never promise content that
   does not exist yet. */
export default function JournalSection() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <section className="border-t border-line bg-paper2/60">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="kicker text-amberInk">04 — The journal</p>
            <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              Honest breakdowns, <em className="font-normal text-amberInk">from real use.</em>
            </h2>
          </div>
          <a href="/blog" className="shrink-0 text-sm font-semibold text-ink">
            <span className="link-draw">All articles</span> →
          </a>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {latest.map((post) => {
            const cover = postCover(post.slug);
            return (
              <article key={post.slug} className="group">
                <a href={`/blog/${post.slug}`} className="block">
                  {cover && (
                    <div className="img-zoom overflow-hidden bg-paper2">
                      <Image
                        src={cover.src}
                        width={cover.width}
                        height={cover.height}
                        alt={cover.alt}
                        sizes="(min-width: 768px) 360px, 100vw"
                        className="aspect-[3/2] h-auto w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="mt-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink3">
                    <span className="text-amberInk">{post.category}</span>
                    <span aria-hidden>·</span>
                    <time dateTime={post.date}>{post.dateLabel}</time>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-snug tracking-tight text-ink">
                    <span className="link-draw">{post.title}</span>
                  </h3>
                  <p className="mt-2 line-clamp-3 leading-7 text-ink2">{post.description}</p>
                  <p className="mt-3 text-sm text-ink3">{post.readingTime}</p>
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
          <span className="font-semibold text-ink2">Follow along:</span>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink">
              <span className="link-draw">{s.label}</span> ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
