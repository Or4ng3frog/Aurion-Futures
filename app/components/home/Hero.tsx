import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { heroMetrics } from '../../lib/home-content';
import { heroImage } from '../../lib/media';

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-8 lg:px-8 lg:pt-12">
      <div className="flex items-center justify-between border-b border-ink pb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ink2">
        <span>Independent AI tool reviews</span>
        <span className="hidden sm:inline">For creators · traders · founders</span>
      </div>

      <div className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
        <div className="rise flex flex-col justify-center lg:col-span-7">
          <h1 className="font-display text-[3rem] font-medium leading-[0.98] tracking-[-0.035em] text-ink sm:text-[4.4rem] lg:text-[5.4rem]">
            The AI stack we actually use to{' '}
            <em className="font-normal text-amberInk">build faster.</em>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-ink2">
            A short, opinionated list of AI tools — each one tested in our own workflow, with
            an honest verdict on what it does well and where it falls short. No directory, no
            pay-to-rank.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#stack"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-paper transition hover:bg-amberInk"
            >
              Browse the stack
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#how-we-pick" className="link-draw pb-0.5 text-sm font-semibold text-ink">
              How we pick
            </a>
          </div>
        </div>

        <figure className="rise lg:col-span-5" style={{ animationDelay: '.12s' }}>
          <div className="overflow-hidden rounded-sm bg-paper2">
            <Image
              src={heroImage.src}
              width={heroImage.width}
              height={heroImage.height}
              alt={heroImage.alt}
              priority
              sizes="(min-width: 1024px) 440px, 100vw"
              className="aspect-[4/5] h-auto w-full object-cover max-lg:aspect-[4/3]"
            />
          </div>
          <figcaption className="mt-3 flex gap-2 text-sm italic leading-6 text-ink3">
            <span className="shrink-0 whitespace-nowrap not-italic font-semibold text-ink2">Fig. 1</span>
            The working desk — every tool on this page has earned a place on it.
          </figcaption>
        </figure>
      </div>

      <dl className="grid grid-cols-2 border-y border-ink sm:grid-cols-4">
        {heroMetrics.map((m, i) => (
          <div
            key={m.label}
            className={[
              'py-5 sm:px-6',
              i % 2 === 1 ? 'border-l border-line pl-5' : '',
              i > 0 ? 'sm:border-l sm:border-line' : 'sm:pl-0',
              i > 1 ? 'border-t border-line sm:border-t-0' : ''
            ].join(' ')}
          >
            <dt className="font-display text-3xl font-medium leading-none text-ink">{m.value}</dt>
            <dd className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink3">{m.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
