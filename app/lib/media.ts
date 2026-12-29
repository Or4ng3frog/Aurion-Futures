/* ==========================================================================
   Editorial imagery — self-hosted WebP in /public/images (generated with
   Higgsfield, December 2026). One cover per tool slug and per post slug.
   ========================================================================== */

export const heroImage = {
  src: '/images/hero.webp',
  width: 1600,
  height: 2000,
  alt: 'A creator’s desk seen from above: film camera, studio microphone, open notebook, coffee and contact sheets in warm window light.'
};

const toolCovers: Record<string, string> = {
  synthesia: 'A vintage cine camera on a tripod facing an empty director’s chair under a warm spotlight.',
  elevenlabs: 'A classic studio microphone with pop filter and headphones on a warm ivory backdrop.',
  pictory: 'A strip of film cut into short clips and laid out in neat rows beside brass scissors.',
  writesonic: 'A vintage typewriter with crumpled drafts and a stack of finished pages.',
  adcreative: 'A grid of printed poster proofs pinned to a corkboard, one circled in amber.',
  framer: 'Hand-drawn website wireframes on paper with a ruler, set square and pencil.',
  make: 'An antique brass clockwork mechanism linked by thread to a pin, a card and a key.'
};

export function toolCover(slug: string) {
  // Reuse the editorial automation cover until the dedicated Postiz image is ready.
  const file = slug === 'postiz' ? 'make' : slug;
  return {
    src: `/images/${file}.webp`,
    og: file,
    width: 1600,
    height: 1063,
    alt: toolCovers[file] ?? ''
  };
}

const postCovers: Record<string, { file: string; alt: string }> = {
  '7-ai-tools-that-replaced-my-content-team': {
    file: 'post-7-ai-tools',
    alt: 'Seven small tools laid out in a row on paper: camera, microphone, film, pen, pin, ruler and gear.'
  },
  'best-ai-voiceover-tool-2026': {
    file: 'post-voiceover',
    alt: 'Five vintage microphones lined up on a shelf, one lit by a warm spotlight.'
  },
  'how-to-make-faceless-content-with-ai': {
    file: 'post-faceless',
    alt: 'A white theatrical half mask resting on a notebook beside a camera and microphone.'
  }
};

export function postCover(slug: string) {
  const c = postCovers[slug];
  return c ? { src: `/images/${c.file}.webp`, width: 1600, height: 1063, alt: c.alt } : null;
}
