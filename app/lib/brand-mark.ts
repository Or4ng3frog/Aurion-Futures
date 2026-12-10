/* ==========================================================================
   AURION FUTURE — brand mark (single source of truth for generated assets).
   "Ascending Path" — a minimal, flat, premium abstract mark:
     • a bold chevron (open peak) — direction / momentum
     • a smaller amber chevron nested inside — a forward / ascending path
     • only subtly references the letter "A" (the peak) — not a literal A
   FLAT fills only — ink #1A1714 + amber #B6541E on paper, or paper #F4EFE6 +
   soft amber #E0A673 on ink. No gradients, no 3D, no thin lines; reads to 16px.

   `brandMarkSvg()` returns a standalone, transparent SVG string. It is consumed
   by the Next.js metadata routes (app/apple-icon, app/lib/og.tsx share images) as a data
   URI so every generated icon matches the on-page <BrandMark> exactly.
   ========================================================================== */

type Tone = 'ink' | 'paper';
const TONE: Record<Tone, { mark: string; accent: string }> = {
  ink: { mark: '#1A1714', accent: '#B6541E' },   // on paper
  paper: { mark: '#F4EFE6', accent: '#E0A673' }  // on ink
};

export function brandMarkSvg(size = 48, tone: Tone = 'ink'): string {
  const t = TONE[tone];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
  <path fill="${t.mark}" d="M7 41 L24 12 L41 41 L32 41 L24 25 L16 41 Z"/>
  <path fill="${t.accent}" d="M21 40 L24 33 L27 40 Z"/>
</svg>`;
}

/* Convenience: a ready-to-embed data URI of the transparent mark. */
export function brandMarkDataUri(size = 48, tone: Tone = 'ink'): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(brandMarkSvg(size, tone))}`;
}

/* Editorial palette reused by the generated share images and icons. */
export const BRAND = {
  paper: '#F4EFE6',
  ink: '#1A1714',
  ink2: '#403A33',
  amber: '#B6541E',
  amberInk: '#9A4416',
  amberSoft: '#E0A673'
} as const;
