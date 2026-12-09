import { ArrowRight } from 'lucide-react';

export default function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="grid gap-10 border-t-2 border-ink pt-10 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-5xl font-medium leading-[1] tracking-[-0.035em] text-ink md:text-7xl lg:col-span-8">
          Build your AI stack with <em className="font-normal text-amberInk">less noise.</em>
        </h2>
        <div className="lg:col-span-4">
          <p className="leading-8 text-ink2">
            Skip the endless comparison tabs. Start from a shortlist that has already been
            tested, argued over and shipped with.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#stack"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-paper transition hover:bg-amberInk"
            >
              Browse the stack
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href="/blog" className="text-sm font-semibold text-ink">
              <span className="link-draw">Read the journal</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
