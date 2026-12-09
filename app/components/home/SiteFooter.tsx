import { footerLinks } from '../../lib/home-content';
import Logo from '../Logo';
import { CookieSettingsButton } from '../ConsentManager';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-[#B8AE9F]">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <p className="max-w-3xl font-display text-3xl leading-tight tracking-tight text-paper md:text-4xl">
          Fewer tools, chosen carefully.{' '}
          <em className="text-[#E0A673]">That is the whole idea.</em>
        </p>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-[1.6fr_.8fr_.8fr]">
          <div>
            <a href="/" aria-label="Aurion Future home" className="inline-flex">
              <Logo tone="paper" markClass="h-9 w-9" wordClass="text-xl" />
            </a>
            <p className="mt-4 max-w-sm leading-7">
              Independent reviews of the AI tools worth your time — for creators, traders and
              founders building what is next.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Aurion Future contains affiliate links. We may earn a commission on purchases made
              through them, at no additional cost to you.
            </p>
          </div>

          <FooterColumn title="Explore" links={footerLinks.navigation} />
          <FooterColumn title="Legal" links={footerLinks.legal}>
            <li>
              <CookieSettingsButton className="text-left transition hover:text-paper" />
            </li>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-7 text-sm sm:flex-row sm:items-center">
          <p>© {year} Aurion Future. All rights reserved.</p>
          <p>
            Website designed by{' '}
            <a
              href="https://klahn-consulting.de/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-paper underline-offset-4 hover:underline"
            >
              Klahn Consulting
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  children
}: {
  title: string;
  links: { label: string; href: string }[];
  children?: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-paper">{title}</h3>
      <ul className="space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="transition hover:text-paper">
              {l.label}
            </a>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}
