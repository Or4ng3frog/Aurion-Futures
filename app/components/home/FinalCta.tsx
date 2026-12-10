import { ArrowRight } from 'lucide-react';
import { tools } from '../../lib/tools';

export default function FinalCta() {
  const pick = tools.find((t) => t.tag?.toLowerCase() === "editor's pick") ?? tools[0];

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
      <div className="grid gap-8 border-t-2 border-ink pt-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-ink md:text-5xl">
            Not sure where to start?
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-ink2">
            Start with our editor&rsquo;s pick, {pick.name}. {pick.tagline}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-5 lg:justify-end">
          <a
            href={`/tools/${pick.slug}`}
            className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-paper transition hover:bg-amberInk"
          >
            Read the {pick.name} review
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a href="#stack" className="text-sm font-semibold text-ink">
            <span className="link-draw">See all tools</span>
          </a>
        </div>
      </div>
    </section>
  );
}
