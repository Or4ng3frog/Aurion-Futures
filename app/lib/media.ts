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
  make: 'An antique brass clockwork mechanism linked by thread to a pin, a card and a key.',
  postiz: 'A wooden mail sorter with envelopes in its pigeonholes, a brass bell and a stamp.'
};

export function toolCover(slug: string) {
  return {
    src: `/images/${slug}.webp`,
    og: slug,
    width: 1600,
    height: 1063,
    alt: toolCovers[slug] ?? ''
  };
}

/* Product screenshots taken from the vendors' own public pages, December 2026.
   They are vendor examples, not our accounts. Always show the source line. */
type ToolScreen = { width: number; height: number; alt: string; caption: string; source: string; sourceUrl: string };

const toolScreens: Record<string, ToolScreen> = {
  synthesia: {
    width: 1338, height: 897,
    alt: 'Synthesia video editor with a scene list, a presenter in the preview, the script below and design settings on the right.',
    caption: 'The video editor: scenes on the left, the script under the preview, layout and music on the right.',
    source: 'docs.synthesia.io', sourceUrl: 'https://docs.synthesia.io'
  },
  elevenlabs: {
    width: 1460, height: 822,
    alt: 'ElevenLabs Text to Speech page with a text field, voice and model selection, and sliders for stability and similarity.',
    caption: 'Text to Speech: paste a script, pick a voice and a model, then adjust stability and similarity.',
    source: 'elevenlabs.io/docs', sourceUrl: 'https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech'
  },
  pictory: {
    width: 1473, height: 766,
    alt: 'Pictory 3 editor with the AI Studio panel, a recipe scene on the canvas and a timeline of scenes.',
    caption: 'The Pictory 3 editor: visuals on the left, the selected scene on the canvas, the timeline below.',
    source: 'pictory.ai/academy', sourceUrl: 'https://pictory.ai/academy/how-to-edit-video-with-ai-video-editor-pictory-ai'
  },
  writesonic: {
    width: 1423, height: 841,
    alt: 'Writesonic Article Writer 6 with ten steps on the left and fields for topic, audience location and language.',
    caption: 'Article Writer 6 walks you through ten steps, starting with the topic, audience location and language.',
    source: 'docs.writesonic.com', sourceUrl: 'https://docs.writesonic.com'
  },
  adcreative: {
    width: 1200, height: 632,
    alt: 'Four versions of a skincare ad in different formats, each with a score between 84 and 96.',
    caption: 'From the product demo on the AdCreative.ai website: four ad versions in different formats, each with a score. The brand and the scores are the vendor’s own example.',
    source: 'adcreative.ai', sourceUrl: 'https://www.adcreative.ai/next-level-dark'
  },
  framer: {
    width: 1315, height: 876,
    alt: 'Framer canvas with a page list on the left, a website design in the middle and style settings on the right.',
    caption: 'The Framer canvas: pages on the left, the live design in the middle, position and style on the right.',
    source: 'framer.com', sourceUrl: 'https://www.framer.com/design/'
  },
  make: {
    width: 1360, height: 460,
    alt: 'Make scenario with three connected modules: Facebook Pages, Image and Dropbox.',
    caption: 'A simple scenario: watch a Facebook page for photos, convert each image, then save it to Dropbox.',
    source: 'help.make.com', sourceUrl: 'https://help.make.com/scenario-execution-flow'
  },
  postiz: {
    width: 1185, height: 740,
    alt: 'Postiz week calendar with scheduled posts for two example brands and a list of connected channels.',
    caption: 'The week calendar with sample brands: connected channels on the left, scheduled posts by day and time.',
    source: 'docs.postiz.com', sourceUrl: 'https://docs.postiz.com/general/calendar/overview'
  }
};

export function toolScreen(slug: string) {
  const s = toolScreens[slug];
  return s ? { ...s, src: `/images/screens/${slug}.webp` } : null;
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
