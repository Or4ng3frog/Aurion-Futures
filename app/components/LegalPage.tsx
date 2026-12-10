import Shell from './Shell';

type LegalPageProps = {
  title: string;
  intro: string;
  lastUpdated?: string;
  children: React.ReactNode;
};

export default function LegalPage({ title, intro, lastUpdated, children }: LegalPageProps) {
  return (
    <Shell>
      <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8 lg:py-20">
        <p className="kicker text-amberInk">Legal</p>
        <h1 className="mt-4 font-display text-5xl font-medium tracking-[-0.03em] text-ink md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink2">{intro}</p>
        {lastUpdated && <p className="mt-3 text-sm text-ink3">Last updated: {lastUpdated}</p>}

        <div className="prose-paper mt-10 border-t-2 border-ink bg-cream p-7 md:p-10">{children}</div>
      </div>
    </Shell>
  );
}
