import { toolLogoPaths } from '../lib/tool-logos';

/* Brand mark for a tool — inline SVG from app/lib/tool-logos.ts, or a
   typographic monogram when no mark is registered. Fully self-hosted:
   no request leaves the site, so no consent is needed. */
export default function ToolLogo({
  slug,
  name,
  className = 'h-7 w-7'
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const path = toolLogoPaths[slug];

  if (path) {
    return (
      <svg
        viewBox="0 0 24 24"
        role="img"
        aria-label={`${name} logo`}
        className={`${className} shrink-0 fill-current text-slate-100`}
      >
        <path d={path} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={`${name} logo`}
      className={`${className} shrink-0 text-slate-100`}
    >
      <text
        x="12"
        y="12"
        dy="0.35em"
        textAnchor="middle"
        fontFamily="var(--font-display), Georgia, serif"
        fontWeight={600}
        fontSize="19"
        fill="currentColor"
      >
        {name.charAt(0).toUpperCase()}
      </text>
    </svg>
  );
}
