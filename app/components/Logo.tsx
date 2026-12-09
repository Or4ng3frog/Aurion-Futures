/* ==========================================================================
   AURION FUTURE — brand mark + wordmark lockup.
   "Ascending Path" monogram (kept in sync with app/lib/brand-mark.ts):
     • a bold off-white chevron (open peak) — direction / momentum
     • a smaller amber chevron nested inside — a forward / ascending path
     • only subtly references the letter "A" (the peak) — not a literal A
   Flat fills only — no gradients, no orbit, no node, no 3D, no thin lines.
   Inline SVG so it stays crisp from a 16px favicon to the footer lockup.
   ========================================================================== */

type Tone = 'ink' | 'paper';

const TONES: Record<Tone, { mark: string; accent: string; word: string; accentWord: string }> = {
  // on paper backgrounds (header, pages)
  ink: { mark: '#1A1714', accent: '#B6541E', word: 'text-ink', accentWord: 'text-amberInk' },
  // on ink backgrounds (footer)
  paper: { mark: '#F4EFE6', accent: '#E0A673', word: 'text-paper', accentWord: 'text-[#E0A673]' }
};

export function BrandMark({ className = 'h-10 w-10', tone = 'ink' }: { className?: string; tone?: Tone }) {
  const t = TONES[tone];
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-hidden="true" fill="none">
      {/* bold chevron */}
      <path fill={t.mark} d="M7 41 L24 12 L41 41 L32 41 L24 25 L16 41 Z" />
      {/* nested amber chevron — the ascending path */}
      <path fill={t.accent} d="M21 40 L24 33 L27 40 Z" />
    </svg>
  );
}

/* Lockup: mark + wordmark. Used in header & footer.
   Clean geometric sans, "Aurion" in ink (or paper on dark) / amber "Future". */
export default function Logo({
  markClass = 'h-10 w-10',
  wordClass = 'text-xl',
  tone = 'ink'
}: {
  markClass?: string;
  wordClass?: string;
  tone?: Tone;
}) {
  const t = TONES[tone];
  return (
    // One unit: items-center handles the base alignment; the icon gets a 2px
    // upward nudge to correct the chevron's bottom-heavy optical center, and a
    // small negative right margin to absorb the mark's built-in side padding so
    // the gap reads tight and premium rather than loose.
    <span className="inline-flex items-center gap-2">
      <BrandMark tone={tone} className={`${markClass} -mr-1.5 -translate-y-[2px] shrink-0`} />
      <span
        className={`font-sans font-semibold leading-none tracking-[-0.01em] ${t.word} ${wordClass}`}
      >
        Aurion<span className={t.accentWord}>&nbsp;Future</span>
      </span>
    </span>
  );
}
