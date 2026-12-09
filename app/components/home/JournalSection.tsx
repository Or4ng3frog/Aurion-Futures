'use client';

import { ArrowUpRight, Clock } from 'lucide-react';
import { socials } from '../../lib/home-content';
import { posts } from '../../lib/posts';
import { Reveal, StaggerGroup, StaggerItem } from './motion';

/* Homepage teaser for the Journal — reads the real, published posts from
   app/lib/posts.ts (newest first), so it can never promise content that
   does not exist yet. */
export default function JournalSection() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <section className="relative border-y border-white/[0.06] bg-white/[0.012]">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.28em] text-glow">The Journal</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl">
                Honest breakdowns,{' '}
                <span className="text-gradient-cool">from real use.</span>
              </h2>
              <p className="mt-4 max-w-xl leading-8 text-slate-400">
                Guides, comparisons and workflows built from the tools we actually run —
                what we kept, what we dropped, and why.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.06]"
                >
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {latest.map((post, i) => (
            <StaggerItem key={post.slug}>
              <a
                href={`/blog/${post.slug}`}
                className="glass border-glow group flex h-full flex-col rounded-2xl p-6 transition hover:bg-white/[0.05]"
              >
                <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-4">
                  <span className="font-display text-3xl font-semibold leading-none tracking-tight text-white/15 transition group-hover:text-gold/40">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <time dateTime={post.date} className="text-xs font-medium text-slate-400">
                    {post.dateLabel}
                  </time>
                </div>

                <div className="mt-5 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  <span className="text-iris">{post.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readingTime}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug tracking-tight text-slate-50 transition group-hover:text-gold">
                  {post.title}
                </h3>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-slate-400">
                  {post.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                  Read the article
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal>
          <div className="mt-8 flex justify-center">
            <a
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-gold"
            >
              All articles
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
