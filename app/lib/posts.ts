/* ==========================================================================
   AURION FUTURE: Journal posts.
   Each post is plain content blocks so it renders without an MDX pipeline.
   Add a post by appending to the array; the index, sitemap and OG all update.
   ========================================================================== */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;     // meta description + listing excerpt
  category: 'Guide' | 'Comparison' | 'Workflow';
  readingTime: string;
  date: string;            // ISO date
  dateLabel: string;       // human label
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: '7-ai-tools-that-replaced-my-content-team',
    title: '7 AI Tools That Replaced My Content Team (And What They Cost)',
    description:
      'The AI tools we use to script, voice, edit and publish content without hiring: what each one does, what it costs and where it falls short.',
    category: 'Workflow',
    readingTime: '8 min read',
    date: '2026-05-20',
    dateLabel: 'May 20, 2026',
    body: [
      { type: 'p', text: 'Producing content in volume used to mean a team: a writer, a video editor, a voiceover artist and a designer. Today one person with the right tools can cover all four roles. These are the AI tools we use for that in our own content pipeline.' },
      { type: 'p', text: 'We go role by role, name the tool we use, and say what it costs and where it falls short. Most lists leave out that last part.' },

      { type: 'h2', text: '1. Scripting and copy: Writesonic' },
      { type: 'p', text: 'Every piece of content starts as text. Give Writesonic a topic and a short brief, and it returns headlines, hooks and full drafts in seconds. It is strongest on short, structured copy such as ad angles, video hooks and email sequences. Long-form thought leadership still needs a lot of human editing.' },
      { type: 'p', text: 'Cost: from around $16/month. Worth it once you write more than a couple of pieces a week.' },

      { type: 'h2', text: '2. Voiceover: ElevenLabs' },
      { type: 'p', text: 'Voice used to be the easiest way to tell that something was machine-made. With ElevenLabs that is rarely the case anymore: pauses and emphasis sound natural. It is our default for narrating shorts, demos and longer videos, so we never need to book a studio. Voice cloning only works well with a clean input sample.' },
      { type: 'p', text: 'Cost: a free tier you can use for real projects, then from about $5/month. The best value for the quality in this list.' },

      { type: 'h2', text: '3. Presenter video: Synthesia' },
      { type: 'p', text: 'If you do not want to be on camera, Synthesia turns a script into a presenter video with an AI avatar. It is the fastest way we know from text to a clean talking-head clip, and it supports more than a hundred languages. The limitation is close-ups: the avatars look convincing in motion but still read as AI in tight shots.' },
      { type: 'p', text: 'Cost: from roughly $18/month. Best suited to faceless channels and content in several languages.' },

      { type: 'h2', text: '4. Repurposing: Pictory' },
      { type: 'p', text: 'One long recording can become a week of short clips. Pictory takes over the tedious part: finding highlights, adding captions and resizing for each platform. Treat its automatically selected clips as a first draft, not a final cut. Used that way, it saves us several hours a week.' },
      { type: 'p', text: 'Cost: from about $19/month.' },

      { type: 'h2', text: '5. Ad creative: AdCreative.ai' },
      { type: 'p', text: 'When content turns into paid promotion, AdCreative.ai generates ad creatives in volume and scores them, so you can see which ones are likely to perform before you spend money on ads. The scoring is what sets it apart. Keep an eye on the credit system: unused credits largely expire, and you cannot edit much after generation.' },
      { type: 'p', text: 'Cost: from around $25/month.' },

      { type: 'h2', text: '6. The website: Framer' },
      { type: 'p', text: 'Your content needs a website that does not look like a template. Framer lets you design and publish a polished site without code, including animations. Complex web apps will outgrow it, but for landing pages and portfolios it is what we recommend.' },
      { type: 'p', text: 'Cost: from about $5/month, with a free tier to start.' },

      { type: 'h2', text: '7. Automation: Make' },
      { type: 'p', text: 'All of the above loses value if you spend the day moving files between tools by hand. Make connects the tools and handles posting, syncing and notifications automatically. Plan an afternoon to learn its visual builder. After that, each automation you build saves time on every run.' },
      { type: 'p', text: 'Cost: a free tier, then usage-based pricing.' },

      { type: 'h2', text: 'What it costs to run' },
      { type: 'p', text: 'A lean version of this setup costs much less per month than a single freelancer. AI does not replace craft here. It lets one person cover the work a small team used to do.' },
      { type: 'quote', text: 'Start with the role that slows you down the most. For most people that is voice or video.' },
      { type: 'p', text: 'Add the other tools one at a time as you need them. You do not need all seven on day one.' }
    ]
  },
  {
    slug: 'best-ai-voiceover-tool-2026',
    title: 'The Best AI Voiceover Tool in 2026 (We Tested the Top Options)',
    description:
      'How the leading AI voiceover tools compare on naturalness, price, cloning and languages, and which one we use ourselves.',
    category: 'Comparison',
    readingTime: '6 min read',
    date: '2026-05-15',
    dateLabel: 'May 15, 2026',
    body: [
      { type: 'p', text: 'For years, AI voiceover was easy to spot: flat, robotic and monotone. That has changed. The best tools now produce audio that most listeners do not notice as synthetic, and that has changed how creators handle narration, shorts, podcasts and demos.' },
      { type: 'p', text: 'We compared the leading options on the four things that matter most in practice: naturalness, pricing, voice cloning and language support.' },

      { type: 'h2', text: 'What makes a voice tool good' },
      { type: 'p', text: 'Three things. Intonation: does the voice stress the right words and pause where a person would? Consistency: does it sound the same across a long script? Cloning: can it reproduce a specific voice from a sample, and how clean does that sample need to be?' },
      { type: 'ul', items: [
        'Naturalness: the difference between “usable” and “sounds like a person”.',
        'Pricing model: paying per character or per minute makes a big difference at scale.',
        'Cloning: the most useful feature for personal brands, but the result depends on the sample.',
        'Languages: important if you publish the same content in several markets.'
      ] },

      { type: 'h2', text: 'Our pick: ElevenLabs' },
      { type: 'p', text: 'ElevenLabs was the first tool where we stopped hearing the AI. Stress and pauses sound like a real speaker, the free tier is large enough to finish real projects before paying, and cloning from a short sample is fast. It is also the tool our audience asks us about most often.' },
      { type: 'p', text: 'The caveat: cloning quality depends almost entirely on the input. A clean recording without room echo gives a very close match. A noisy phone recording gives a mediocre one. If you want to clone your own voice, record the sample properly.' },
      { type: 'quote', text: 'A clean thirty-second sample works better than five minutes of noisy audio.' },

      { type: 'h2', text: 'When you might not need a separate voice tool' },
      { type: 'p', text: 'If your content is presenter-led video, a tool like Synthesia includes a decent voice together with the AI avatar. That can be simpler than combining voice and video yourself. For pure audio such as narration, podcasts or audiobook-style reading, a dedicated voice tool sounds noticeably better.' },

      { type: 'h2', text: 'Our verdict' },
      { type: 'p', text: 'If your content depends on audio, a dedicated AI voice tool is worth it. We use ElevenLabs every day. Start with the free tier and listen to the results before you choose a paid plan.' }
    ]
  },
  {
    slug: 'how-to-make-faceless-content-with-ai',
    title: 'How to Make Faceless Content With AI (A Complete 2026 Workflow)',
    description:
      'You do not need to show your face to build an audience. This is the step-by-step AI workflow we use for faceless content.',
    category: 'Guide',
    readingTime: '7 min read',
    date: '2026-05-10',
    dateLabel: 'May 10, 2026',
    body: [
      { type: 'p', text: 'Many people want to create content but do not want to be on camera, whether for privacy, nerves, or because filming takes too long. With AI tools, faceless content no longer has to look like a compromise. This is the process we use, step by step.' },

      { type: 'h2', text: 'Step 1: Start with the script' },
      { type: 'p', text: 'Without a presenter on screen, the script has to carry the whole video. Start with a strong hook and a clear structure. A copy tool like Writesonic helps you find angles and write first drafts quickly. Edit them hard afterwards.' },

      { type: 'h2', text: 'Step 2: Turn the script into a voice' },
      { type: 'p', text: 'This step used to be the weak point of faceless content. Run your script through a voice tool like ElevenLabs to get narration that sounds human. Use a stock voice, or clone your own from a clean sample if you want the same voice across your channel.' },
      { type: 'ul', items: [
        'Write for listening, not reading: short sentences and a natural rhythm.',
        'Use punctuation to control pauses and pacing.',
        'Generate two or three takes and keep the most natural one.'
      ] },

      { type: 'h2', text: 'Step 3: Build the visuals' },
      { type: 'p', text: 'There are two main options. For presenter-style videos, an AI avatar tool like Synthesia gives you a talking head without a camera. For narration over footage, combine the voiceover with B-roll, screen recordings or stock clips. In both cases the voice leads and the visuals support it.' },

      { type: 'h2', text: 'Step 4: Cut it into clips' },
      { type: 'p', text: 'One long video can fill a week of short posts. A repurposing tool like Pictory finds the highlights, adds captions and resizes everything for TikTok, Reels and Shorts. Check its selection: the automatic picks are a first draft, not a final cut.' },

      { type: 'h2', text: 'Step 5: Automate the publishing' },
      { type: 'p', text: 'The last manual step is distribution. An automation tool like Make can upload finished clips to your platforms, tag them and notify you, so your time goes into the content itself.' },
      { type: 'quote', text: 'Get the first three steps working for one video before you add repurposing and automation.' },

      { type: 'h2', text: 'The complete workflow' },
      { type: 'p', text: 'Script in Writesonic, voice in ElevenLabs, visuals in Synthesia, clips in Pictory, publishing in Make. One person can run this whole pipeline. Publish a first video with steps one to three, then add repurposing and automation as your output grows.' }
    ]
  }
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
