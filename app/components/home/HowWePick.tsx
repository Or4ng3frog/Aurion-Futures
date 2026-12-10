import { principles, ratingCriteria } from '../../lib/home-content';

export default function HowWePick() {
  return (
    <section id="how-we-pick" className="scroll-mt-20 bg-forest text-[#D9D2C4]">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <p className="kicker text-[#E0A673]">How we pick</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-cream md:text-5xl">
          How a tool gets on this list
        </h2>

        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map((p) => (
            <li key={p.title} className="border-t border-white/25 pt-6">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-cream">{p.title}</h3>
              <p className="mt-3 leading-7">{p.body}</p>
            </li>
          ))}
        </ul>

        <div id="how-we-rate" className="mt-20 grid scroll-mt-24 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-3xl font-medium tracking-tight text-cream">How we rate</h3>
            <p className="mt-4 leading-7">
              The score on each review (1 to 5) is our editorial judgement after using the tool in
              real projects. It is not a lab benchmark. Four things go into it:
            </p>
          </div>
          <dl className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {ratingCriteria.map((c) => (
              <div key={c.title} className="border-t border-white/25 py-5">
                <dt className="font-semibold text-cream">{c.title}</dt>
                <dd className="mt-1.5 leading-7">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
