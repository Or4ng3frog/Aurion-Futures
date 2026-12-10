'use client';

import { useState } from 'react';
import { tools, type Category } from '../../lib/tools';
import ToolCard from './ToolCard';

const categories: ('All' | Category)[] = [
  'All', 'Video', 'Voice', 'Content', 'Copywriting', 'Ads', 'Website', 'Automation'
];

export default function StackSection() {
  const [active, setActive] = useState<'All' | Category>('All');
  const isAll = active === 'All';
  const shown = isAll ? tools : tools.filter((t) => t.category === active);
  const available = new Set(tools.map((t) => t.category));

  return (
    <section id="stack" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="kicker text-amberInk">The stack</p>
            <h2 className="mt-4 font-display text-5xl font-medium tracking-[-0.03em] text-ink md:text-6xl">
              The shortlist
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-ink2">
              Each tool comes with who it is for, why we use it and what to watch out for. The
              full review has pros, cons and pricing.
            </p>
          </div>

          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line lg:col-span-12">
            {categories
              .filter((c) => c === 'All' || available.has(c as Category))
              .map((c) => {
                const on = c === active;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setActive(c)}
                    aria-pressed={on}
                    className={[
                      '-mb-px border-b-2 pb-3 text-sm font-semibold transition',
                      on ? 'border-amber text-ink' : 'border-transparent text-ink3 hover:text-ink'
                    ].join(' ')}
                  >
                    {c}
                  </button>
                );
              })}
          </div>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((tool, i) => (
            <ToolCard key={tool.slug} tool={tool} featured={isAll && i === 0} />
          ))}

          {isAll && (
            <aside className="flex flex-col justify-between border-t-2 border-ink bg-paper2 p-6 lg:p-8">
              <div>
                <p className="font-display text-3xl font-medium leading-tight tracking-tight text-ink">
                  Missing a tool?
                </p>
                <p className="mt-4 leading-7 text-ink2">
                  If you think something belongs on this list, tell us. We use every suggestion in
                  our own projects before we add it.
                </p>
              </div>
              <a
                href="/contact"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition hover:bg-amberInk"
              >
                Suggest a tool
              </a>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
