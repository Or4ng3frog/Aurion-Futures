import { renderOg, ogSize, ogContentType } from './lib/og';

// Default share image (home and any page without its own).
export const alt = 'Aurion Future — the AI stack we actually use to build faster.';
export const size = ogSize;
export const contentType = ogContentType;

export default function OpengraphImage() {
  return renderOg({
    kicker: 'Independent AI tool reviews',
    title: 'The AI stack we actually use to',
    accent: 'build faster.',
    titleSize: 66,
    subtitle: 'Reviews of AI tools for video, voice, copy, ads and automation.',
    image: 'hero'
  });
}
