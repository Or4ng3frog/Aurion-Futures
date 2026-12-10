import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { heroImage } from '../../lib/media';
import { tools } from '../../lib/tools';

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-8 lg:px-8 lg:pt-12">
      <p className="border-b border-ink pb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ink2">
        Independent AI tool reviews
      </p>

      <div className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
        <div className="rise flex flex-col justify-center lg:col-span-7">
          <h1 className="font-display text-[3rem] font-medium leading-[0.98] tracking-[-0.035em] text-ink sm:text-[4.4rem] lg:text-[5.4rem]">
            The AI stack we actually use to{' '}
            <em className="font-normal text-amberInk">build faster.</em>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-ink2">
            {tools.length} AI tools for video, voice, copy, ads, websites and automation. Each review
            says who the tool is for, why we use it and what to watch out for.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#stack"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-paper transition hover:bg-amberInk"
            >
              Browse the stack
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#how-we-rate" className="link-draw pb-0.5 text-sm font-semibold text-ink">
              How we rate tools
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
        </figure>
      </div>

      <div className="border-b border-ink" />
    </section>
  );
}
