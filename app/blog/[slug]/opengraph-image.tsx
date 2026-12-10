import { renderOg, ogSize, ogContentType } from '../../lib/og';
import { getPost, posts } from '../../lib/posts';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Aurion Future journal article';

const covers: Record<string, string> = {
  '7-ai-tools-that-replaced-my-content-team': 'post-7-ai-tools',
  'best-ai-voiceover-tool-2026': 'post-voiceover',
  'how-to-make-faceless-content-with-ai': 'post-faceless'
};

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return renderOg({ kicker: 'Journal', title: 'Aurion Future', image: 'hero' });
  }
  return renderOg({
    kicker: `Journal · ${post.category}`,
    title: post.title,
    titleSize: post.title.length > 60 ? 46 : 54,
    note: post.readingTime,
    image: covers[post.slug] ?? 'hero'
  });
}
