import { toolLogoPaths } from '../lib/tool-logos';

/* Brand mark for a tool — inline SVG from app/lib/tool-logos.ts, or a
   nothing when no mark is registered. Fully self-hosted:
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
        aria-hidden="true"
        data-tool={name}
        className={`${className} shrink-0 fill-current`}
      >
        <path d={path} />
      </svg>
    );
  }

  // No registered mark: render nothing rather than a monogram that only
  // repeats the first letter of the name printed right next to it.
  return null;
}
