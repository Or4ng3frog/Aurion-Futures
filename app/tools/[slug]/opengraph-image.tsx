import { renderOg, ogSize, ogContentType } from '../../lib/og';
import { getTool, tools } from '../../lib/tools';
import { toolCover } from '../../lib/media';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Aurion Future tool review';

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export default async function ToolOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) {
    return renderOg({ kicker: 'Review', title: 'Aurion Future', image: 'hero' });
  }
  return renderOg({
    kicker: `${tool.category} · ${tool.rating === null ? 'First look' : 'Reviewed'}`,
    title: tool.name,
    titleSize: tool.name.length > 11 ? 84 : 104,
    subtitle: tool.tagline,
    note: tool.rating === null ? 'First look' : `Rated ${tool.rating.toFixed(1)} / 5`,
    image: toolCover(tool.slug).og
  });
}
