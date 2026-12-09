import { tools } from '../../lib/tools';
import ToolLogo from '../ToolLogo';
import { workflow } from '../../lib/home-content';

export default function WorkflowSection() {
  return (
    <section id="workflow" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 lg:px-8 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="kicker text-amberInk">03 — The workflow</p>
            <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              From idea to launch, <em className="font-normal text-amberInk">one stack.</em>
            </h2>
            <p className="mt-5 leading-8 text-ink2">
              Six stages, each mapped to the exact tool we reach for — so you can see how the
              whole thing fits together before you commit to any of it.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-8 lg:col-start-5">
          {workflow.map((s) => {
            const stack = s.toolSlugs
              .map((slug) => tools.find((t) => t.slug === slug))
              .filter((t): t is NonNullable<typeof t> => Boolean(t));
            return (
              <li
                key={s.step}
                className="grid grid-cols-[3.5rem_1fr] gap-x-5 border-t border-line py-7 first:border-ink sm:grid-cols-[4.5rem_1fr_auto] sm:items-baseline"
              >
                <span className="font-display text-4xl font-light leading-none text-amber">{s.step}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-1.5 max-w-md leading-7 text-ink2">{s.body}</p>
                </div>
                <div className="col-start-2 mt-4 flex flex-wrap gap-2 sm:col-start-3 sm:mt-0 sm:justify-end">
                  {stack.map((t) => (
                    <a
                      key={t.slug}
                      href={`/tools/${t.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-ink"
                    >
                      <ToolLogo slug={t.slug} name={t.name} className="h-3.5 w-3.5" />
                      {t.name}
                    </a>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
