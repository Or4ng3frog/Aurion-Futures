import { tools } from '../../lib/tools';
import ToolLogo from '../ToolLogo';
import { trustLogos } from '../../lib/home-content';

export default function LogoStrip() {
  const items = trustLogos
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <section aria-label="Tools in the stack" className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-ink3">
          Featured here
        </p>
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {items.map((t) => (
            <li key={t.slug}>
              <a
                href={`/tools/${t.slug}`}
                className="group inline-flex items-center gap-2 text-ink2 transition hover:text-ink"
              >
                <ToolLogo slug={t.slug} name={t.name} className="h-4 w-4" />
                <span className="link-draw text-[0.95rem] font-semibold">{t.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
