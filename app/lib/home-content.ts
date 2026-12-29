/* ==========================================================================
   AURION FUTURE — homepage content model.
   Structural copy for the editorial homepage.
   Tool data itself still lives in app/lib/tools.ts — these arrays only
   reference tools by slug so there is a single source of truth.
   ========================================================================== */

export const nav = [
  { label: 'The Stack', href: '/#stack' },
  { label: 'How we pick', href: '/#how-we-pick' },
  { label: 'Journal', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];

/* Trust strip — references the same tools by slug (logos via components/ToolLogo). */
export const trustLogos = [
  'synthesia',
  'elevenlabs',
  'pictory',
  'writesonic',
  'adcreative',
  'framer',
  'make',
  'postiz'
];

/* Workflow: each stage maps to the recommended tool slugs. */
export type WorkflowStep = {
  step: string;
  title: string;
  icon: 'Lightbulb' | 'PenLine' | 'Mic' | 'Video' | 'Layout' | 'Workflow';
  body: string;
  toolSlugs: string[];
};

export const workflow: WorkflowStep[] = [
  {
    step: '01',
    title: 'Research',
    icon: 'Lightbulb',
    body: 'Check the idea against what already exists and find the angle before you produce anything.',
    toolSlugs: ['writesonic']
  },
  {
    step: '02',
    title: 'Script',
    icon: 'PenLine',
    body: 'Write the script and the supporting copy: captions, descriptions, page text.',
    toolSlugs: ['writesonic']
  },
  {
    step: '03',
    title: 'Voice',
    icon: 'Mic',
    body: 'Generate the narration from the script, or clone your own voice once and reuse it.',
    toolSlugs: ['elevenlabs']
  },
  {
    step: '04',
    title: 'Video',
    icon: 'Video',
    body: 'Render a presenter video, then cut it into short captioned clips for each platform.',
    toolSlugs: ['synthesia', 'pictory']
  },
  {
    step: '05',
    title: 'Landing Page',
    icon: 'Layout',
    body: 'Build the landing page and the ad creatives that send traffic to it.',
    toolSlugs: ['framer', 'adcreative']
  },
  {
    step: '06',
    title: 'Automation',
    icon: 'Workflow',
    body: 'Connect the tools so publishing, syncing and follow-up emails run without manual steps.',
    toolSlugs: ['make', 'postiz']
  }
];

/* "How we pick" — the three selection rules. */
export const principles = [
  {
    title: 'We use it ourselves',
    body: 'We use or actively evaluate each tool in our own projects. First looks are clearly marked and remain unscored until hands-on testing is complete.'
  },
  {
    title: 'We say what it is bad at',
    body: 'Every review has a "Watch out" section. If a tool only fits a narrow use case, we name that use case.'
  },
  {
    title: 'Built for small teams',
    body: 'We pick tools that let a creator or a small founding team publish more with less effort: video, voice, copy, ads, a website and the automation between them.'
  }
];

/* "How we rate" — what the 1–5 score on each review is based on. */
export const ratingCriteria = [
  { title: 'Output quality', body: 'Would we publish the result with light edits, or does it need heavy rework?' },
  { title: 'Time saved', body: 'How much faster is the job compared with doing it without the tool?' },
  { title: 'Value for money', body: 'What the paid plan costs against what you actually get from it.' },
  { title: 'Learning curve', body: 'How long it takes to get from sign-up to a first usable result.' }
];

export const socials = [
  // TikTok (https://www.tiktok.com/@aurion.future) and YouTube follow once the channels exist.
  { label: 'Instagram', href: 'https://www.instagram.com/aurion.future', brand: 'instagram.com' },
  { label: 'Facebook', href: 'https://www.facebook.com/aurion.future', brand: 'facebook.com' }
];

export const footerLinks = {
  navigation: nav,
  legal: [
    { label: 'Imprint', href: '/imprint' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
    { label: 'Terms of Use', href: '/terms-of-use' }
  ]
};
