import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Shell from '../../components/Shell';
import { posts, getPost } from '../../lib/posts';
import { site } from '../../lib/site';
import { postCover } from '../../lib/media';
import NewsletterSignup from '../../components/NewsletterSignup';
import { newsletterReady } from '../../lib/newsletter';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Article not found' };
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description
    }
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Person', name: 'Dennis Klahn' },
    publisher: { '@type': 'Organization', name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`
  };

  const cover = postCover(post.slug);

  return (
    <Shell>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="mx-auto max-w-4xl px-5 pt-10 text-center lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.18em] text-ink3">
            <a href="/" className="hover:text-ink">Home</a>
            <span className="px-2">/</span>
            <a href="/blog" className="hover:text-ink">Journal</a>
          </nav>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink3">
            <span className="text-amberInk">{post.category}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span aria-hidden>·</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="mt-5 font-display text-5xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-6xl">
            {post.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-ink2">{post.description}</p>
          <p className="mt-6 text-sm text-ink3">By Dennis Klahn</p>
        </header>

        {cover && (
          <figure className="mx-auto mt-12 max-w-6xl px-5 lg:px-8">
            <div className="overflow-hidden bg-paper2">
              <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} priority
                sizes="(min-width: 1152px) 1088px, 100vw" className="aspect-[2/1] h-auto w-full object-cover" />
            </div>
          </figure>
        )}

        <div className="mx-auto max-w-2xl px-5 py-14 lg:px-0">
          {post.body.map((block, i) => {
            if (block.type === 'h2')
              return <h2 key={i} className="mt-12 font-display text-3xl font-semibold tracking-tight text-ink">{block.text}</h2>;
            if (block.type === 'p')
              return (
                <p key={i} className={`mt-6 text-[1.12rem] leading-[1.85] text-ink2 ${i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[4rem] first-letter:leading-[0.85] first-letter:text-ink' : ''}`}>
                  {block.text}
                </p>
              );
            if (block.type === 'quote')
              return (
                <blockquote key={i} className="my-12 border-y border-ink py-8">
                  <p className="font-display text-3xl italic leading-snug text-ink">
                    <span className="text-amber" aria-hidden>“</span>{block.text}
                  </p>
                </blockquote>
              );
            if (block.type === 'ul')
              return (
                <ul key={i} className="mt-6 divide-y divide-line border-y border-line">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex gap-3 py-3 text-[1.05rem] leading-7 text-ink2">
                      <span className="text-amberInk" aria-hidden>—</span>{item}
                    </li>
                  ))}
                </ul>
              );
            return null;
          })}

          <aside className="mt-14 border-t-2 border-ink bg-cream p-6 text-sm leading-relaxed text-ink2">
            This article mentions tools we recommend and may contain affiliate links. We may earn a
            commission at no extra cost to you. See our{' '}
            <a href="/affiliate-disclosure" className="font-semibold text-amberInk underline underline-offset-2 hover:text-ink">Affiliate Disclosure</a>
            {' '}or browse <a href="/#stack" className="font-semibold text-amberInk underline underline-offset-2 hover:text-ink">the full shortlist</a>.
          </aside>

          <div className="mt-8">
            {newsletterReady && <NewsletterSignup variant="inline" />}
          </div>
        </div>

        <section className="mx-auto max-w-6xl border-t border-ink px-5 py-14 lg:px-8">
          <h2 className="font-display text-3xl font-medium tracking-tight text-ink">Keep reading</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {more.map((p) => {
              const c = postCover(p.slug);
              return (
                <a key={p.slug} href={`/blog/${p.slug}`} className="group block">
                  {c && (
                    <div className="img-zoom overflow-hidden bg-paper2">
                      <Image src={c.src} width={c.width} height={c.height} alt="" sizes="(min-width: 640px) 540px, 100vw"
                        className="aspect-[3/2] h-auto w-full object-cover" />
                    </div>
                  )}
                  <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.14em] text-amberInk">{p.category}</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
                    <span className="link-draw">{p.title}</span>
                  </h3>
                </a>
              );
            })}
          </div>
        </section>
      </article>
    </Shell>
  );
}
