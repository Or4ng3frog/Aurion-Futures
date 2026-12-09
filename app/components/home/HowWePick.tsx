import { principles } from '../../lib/home-content';

export default function HowWePick() {
  return (
    <section id="how-we-pick" className="scroll-mt-20 bg-forest text-[#D9D2C4]">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker text-[#E0A673]">02 — How we pick</p>
            <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-cream md:text-6xl">
              Three rules, <em className="font-normal text-[#E0A673]">no exceptions.</em>
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-8 lg:col-span-6 lg:col-start-7 lg:self-end">
            We would rather recommend seven tools we trust than seventy we don’t. This is an
            opinionated shortlist, not a directory — and that is the point.
          </p>
        </div>

        <ol className="mt-14 grid gap-10 border-t border-white/20 pt-10 md:grid-cols-3 md:gap-8">
          {principles.map((p) => (
            <li key={p.kicker}>
              <span className="font-display text-6xl font-light leading-none text-[#E0A673]">{p.kicker}</span>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-cream">{p.title}</h3>
              <p className="mt-3 leading-7">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
