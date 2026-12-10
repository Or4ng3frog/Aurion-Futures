import type { Metadata } from 'next';
import Shell from '../../components/Shell';

export const metadata: Metadata = {
  title: 'Subscription confirmed',
  robots: { index: false, follow: false }
};

/* Brevo redirects here after the double opt-in link is clicked. */
export default function NewsletterConfirmed() {
  return (
    <Shell>
      <div className="mx-auto max-w-3xl px-5 py-20 lg:px-8 lg:py-28">
        <p className="kicker text-amberInk">Newsletter</p>
        <h1 className="mt-4 font-display text-5xl font-medium tracking-[-0.03em] text-ink md:text-6xl">
          You are subscribed
        </h1>
        <p className="mt-6 text-lg leading-8 text-ink2">
          Thanks for confirming your email address. You will get the next newsletter when a new
          review or guide is published. Every email has a link to unsubscribe.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="/#stack"
            className="inline-flex items-center rounded-full bg-ink px-7 py-4 text-sm font-semibold text-paper transition hover:bg-amberInk"
          >
            Browse the stack
          </a>
          <a href="/blog" className="text-sm font-semibold text-ink">
            <span className="link-draw">Read the journal</span>
          </a>
        </div>
      </div>
    </Shell>
  );
}
