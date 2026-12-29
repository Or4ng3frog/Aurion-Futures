// Two weeks with one post a day for Aurion Future: texts, pictures and the package for AION.
// Run from the repository: PW=<folder of playwright>/ node docs/social/taeglich.mjs, then python3 docs/social/reels.py
// Everything said about a tool comes from app/lib/tools.ts and app/lib/posts.ts. No prices, they change too often.
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const { chromium } = createRequire(process.env.PW)("playwright");
const root = path.resolve("public") + "/", out = root + "social/taeglich/", tmp = process.env.TMP_DIR ?? "/tmp/aurion-taeglich/", site = "https://aurionfuture.com", base = site + "/social/taeglich/";
for (const d of [out, tmp, root + "social/profil/"]) fs.mkdirSync(d, { recursive: true });
const img = (f) => `file://${root}images/${f}.webp`, font = (f) => `file://${path.resolve("node_modules/@fontsource")}/${f}.woff2`;
const mark = fs.readFileSync("app/icon.svg", "utf8").replace(/<\?xml[^>]*>/, "");
const css = `@font-face{font-family:F;font-weight:500;src:url(${font("fraunces/files/fraunces-latin-500-normal")})}@font-face{font-family:F;font-style:italic;font-weight:500;src:url(${font("fraunces/files/fraunces-latin-500-italic")})}
@font-face{font-family:M;font-weight:400;src:url(${font("manrope/files/manrope-latin-400-normal")})}@font-face{font-family:M;font-weight:700;src:url(${font("manrope/files/manrope-latin-700-normal")})}
*{box-sizing:border-box;margin:0}body{overflow:hidden;position:relative;background:#F4EFE6;color:#1A1714;font:400 44px/1.42 M}
h1{font:500 104px/1.04 F;letter-spacing:-.03em;text-wrap:balance}h1 em{color:#B6541E}p{margin-top:30px;color:#403A33;text-wrap:pretty}b{color:#1A1714}
.pic{position:absolute;left:0;right:0;top:0;width:100%;height:640px;object-fit:cover}.low{position:absolute;left:84px;right:84px;top:704px}.mid{position:absolute;left:84px;right:84px;top:50%;transform:translateY(-50%)}
.k{display:flex;align-items:center;gap:26px;font:700 30px/1.2 M;letter-spacing:.06em;color:#9A4416;margin-bottom:26px}.k::before{content:"";width:70px;height:3px;background:currentColor}
.foot{position:absolute;left:84px;right:84px;bottom:62px;display:flex;align-items:center;gap:18px;font:700 32px/1 M}.foot svg{width:46px;height:46px}.foot i{margin-left:auto;font:400 28px/1 M;font-style:normal;color:#6E665B}
.catch{border-top:3px solid #1A1714;padding-top:26px;margin-top:38px}.catch b{color:#9A4416}
.ink{background:#1A1714;color:#F4EFE6}.ink p{color:#D8CFBF}.ink h1 em{color:#E08A52}.ink .k,.ink .foot i{color:#E0A07A}.ink b{color:#fff}
.forest{background:#2B3A2E;color:#F4EFE6}.forest p{color:#DDD9CB}.forest h1 em{color:#F0B48C}.forest .k,.forest .foot i{color:#F0B48C}.forest b{color:#fff}
.amber{background:#B6541E;color:#fff}.amber p{color:#fff}.amber h1 em{color:#FFE2CC}.amber .foot i{color:#fff}
ol{list-style:none;padding:0;margin-top:46px}li{border-top:2px solid currentColor;padding:24px 0;font:500 60px/1.15 F;display:flex;gap:34px}li span{color:#B6541E;font-style:italic}.forest li span,.ink li span{color:#F0B48C}li small{font:400 38px/1.4 M;align-self:center}
.say{font:500 62px/1.22 F;margin-top:20px}.old{color:#6E665B;text-decoration:line-through;text-decoration-thickness:3px;text-decoration-color:#B6541E}`;
const foot = (r = "") => `<div class="foot">${mark}Aurion Future<i>${r}</i></div>`;
const pic = (f, k, h, p, r = "", pos = "50% 50%") => [`<img class="pic" style="object-position:${pos}" src="${img(f)}"><div class="low">${k ? `<div class="k">${k}</div>` : ""}<h1 style="font-size:88px">${h}</h1>${p ? `<p style="margin-top:22px;font-size:41px">${p}</p>` : ""}</div>${foot(r)}`, ""];
const card = (c, k, h, p = "", r = "", watch = "") => [`<div class="mid">${k ? `<div class="k">${k}</div>` : ""}<h1>${h}</h1>${p ? `<p>${p}</p>` : ""}${watch ? `<p class="catch"><b>Watch out:</b> ${watch}</p>` : ""}</div>${foot(r)}`, c];
const AI = "Images created with AI.", AD = "Ad · affiliate links on aurionfuture.com";
// id, topic, page the link leads to, slides (null = reel), what the pictures show, text, hashtags
const posts = [
  ["faceless-workflow", "Faceless video in five steps", "/blog/how-to-make-faceless-content-with-ai", [
    pic("post-faceless", "", "A video without <em>your face</em>", "Five steps, one person.", "Swipe"),
    card("", "Step 1", "Start with the script.", "Without a presenter, the script carries everything. Writesonic gives you a first draft. Edit it hard.", "1/5"),
    card("", "Step 2", "Turn it into a voice.", "ElevenLabs reads your script. Generate two or three takes and keep the most natural one.", "2/5"),
    card("", "Step 3", "Add pictures.", "An avatar from Synthesia, or your voice over footage and screen recordings. The voice leads.", "3/5"),
    card("", "Step 4", "Cut it into clips.", "Pictory finds highlights and adds captions. Its choice is a first draft, so check every cut.", "4/5"),
    card("", "Step 5", "Let publishing run.", "Make passes finished clips on and tells you when something is stuck.", "5/5"),
    card("ink", "", "Begin with <em>one to three.</em>", "Finish one video that way before you add clips and automation."),
  ], ["White half mask beside a camera. Text: A video without your face. Five steps, one person.", "Text: Step 1. Start with the script.", "Text: Step 2. Turn it into a voice.", "Text: Step 3. Add pictures.", "Text: Step 4. Cut it into clips.", "Text: Step 5. Let publishing run.", "Text: Begin with one to three."],
    `${AD}\n\nYou can make videos without ever standing in front of a camera. It takes five steps, and you don’t need all of them on day one.\n\nScript, voice, pictures. That’s your first video. Clips and automation come later, when you publish more often.\n\nThe full workflow is on our site, with what each tool is bad at.\n\nWhich step do you get stuck on?\n\n${AI}`, "#aitools #facelesscontent #contentcreation #videoworkflow"],
  ["slowest-job", "Which job slows you down?", "/", [[`<div class="mid"><h1 style="font-size:92px">Which one slows you down <em>most?</em></h1><ol><li><span>A</span>Writing the script</li><li><span>B</span>Recording the voice</li><li><span>C</span>Cutting the video</li><li><span>D</span>Actually posting it</li></ol></div>${foot("Comment A, B, C or D")}`, ""]],
    ["Text: Which one slows you down most? A Writing the script, B Recording the voice, C Cutting the video, D Actually posting it"],
    "A, B, C or D?\n\nThat’s the job to fix first. Not the one with the most exciting tool, the one that keeps your drafts lying around.\n\nTell us your letter and what you make.", "#contentcreator #creatorworkflow #smallteam"],
  ["every-tool-has-a-catch", "Every tool has a catch", "/", [card("amber", "", "Every tool has a <em>catch.</em>", "We write it down. Every review on our site has a part called “Watch out”.")],
    ["Text on burnt orange: Every tool has a catch. We write it down."],
    `${AD}\n\nMost lists of AI tools read as if everything were perfect. Then you pay, and find out in week two what doesn’t work.\n\nOn Aurion Future, every review says what a tool is bad at. Yes, we earn a commission if you buy through our links. The weak points stay in all the same.\n\nWhich tool disappointed you, and why?`, "#aitools #honestreview #softwarereview"],
  ["reel-good-to-know", "What the sales page leaves out", "/", null, [],
    `${AD}\n\nFour tools we recommend. And the one thing you should know about each before you pay.\n\nSynthesia: in close-ups you can still tell it’s AI.\nElevenLabs: cloning a voice needs a clean recording.\nPictory: it picks clips for you, but check every one.\nAdCreative.ai: unused credits often expire.\n\nAnything to add?\n\n${AI}`, "#aitools #synthesia #elevenlabs #pictory"],
  ["clone-your-voice", "Clone your voice properly", "/tools/elevenlabs", [
    pic("elevenlabs", "", "Clone your voice. <em>Properly.</em>", "The recording decides, not the tool.", "Swipe"),
    card("", "One", "Find a quiet room.", "No echo, no fridge, no street. Curtains and a sofa help more than an expensive microphone."),
    card("", "Two", "Keep it short and clean.", "Thirty clean seconds beat five minutes with noise in the background."),
    card("", "Three", "Write for the ear.", "Short sentences. Commas and full stops control the pauses."),
    card("", "Four", "Make three takes.", "Listen to them on your phone. Keep the one that sounds least like reading."),
    card("ink", "", "Only <em>your own</em> voice.", "Or one you have permission for. In writing."),
  ], ["Studio microphone. Text: Clone your voice. Properly.", "Text: One. Find a quiet room.", "Text: Two. Keep it short and clean.", "Text: Three. Write for the ear.", "Text: Four. Make three takes.", "Text: Only your own voice."],
    `${AD}\n\nIf your cloned voice sounds strange, it’s usually the recording.\n\nElevenLabs can only copy what it hears. If it hears your kitchen, you get your kitchen.\n\nFour things that help are in the pictures. And the most important one: only clone your own voice, or one you have permission to use.\n\nHave you tried it yet?\n\n${AI}`, "#elevenlabs #aivoice #voiceover #podcasting"],
  ["avatar-or-voice", "Avatar or voiceover?", "/tools/synthesia", [
    pic("synthesia", "", "Avatar or <em>just a voice?</em>", "It depends on what you’re making.", "Swipe"),
    card("", "Take an avatar", "When someone has to explain.", "Courses, onboarding, product walkthroughs. And when you need the same video in several languages.", "", "in close-ups you can still tell."),
    card("", "Take a voice", "When the pictures do the work.", "Shorts, demos, screen recordings, stories. A good voice over real footage often feels more alive.", "", "a weak script has nowhere to hide."),
    card("forest", "", "Film yourself <em>if it’s personal.</em>", "An apology, a launch, your own story. No tool does that better than you."),
  ], ["Cine camera facing an empty director’s chair. Text: Avatar or just a voice?", "Text: Take an avatar when someone has to explain.", "Text: Take a voice when the pictures do the work.", "Text: Film yourself if it’s personal."],
    `${AD}\n\nNot every video needs a face. And not every video without a face needs an avatar.\n\nExplaining something: avatar. Showing something: voice over footage. Something personal: you, on your phone, badly lit. That still works best.\n\nWhat do you use at the moment?\n\n${AI}`, "#synthesia #aivideo #videomarketing #onlinecourse"],
  ["write-for-listening", "Write for listening", "/blog/how-to-make-faceless-content-with-ai", [[`<div class="mid"><div class="k">Before</div><div class="say old">In this video, we will be taking a closer look at some of the most common mistakes.</div><div class="k" style="margin-top:80px">After</div><div class="say">Three mistakes.<br>The first one costs you an hour a day.</div></div>${foot("Read it out loud")}`, ""]],
    ["Text: Before: In this video, we will be taking a closer look at some of the most common mistakes. After: Three mistakes. The first one costs you an hour a day."],
    "Read your script out loud before you record it. Wherever you run out of breath, the sentence is too long.\n\nNobody listens to an announcement. Start with the thing itself.\n\nWhat’s the first sentence of your last video?", "#scriptwriting #hooks #shortformvideo #copywriting"],
  ["one-recording", "One recording, a week of posts", "/tools/pictory", [
    pic("pictory", "", "One recording. <em>A week of posts.</em>", "How to cut a long video into short ones.", "Swipe"),
    card("", "Monday, 30 minutes", "Let the tool pick.", "Pictory looks for highlights and adds captions. Take its list as a suggestion."),
    card("", "Then you", "Cut the run-up.", "Most clips start one sentence too early. Begin with the point."),
    card("", "Then you", "Read the captions.", "Names, brands and numbers go wrong most often. That’s exactly what people notice."),
    card("", "Then you", "Throw half of it away.", "Three good clips are better than seven that fill a calendar."),
    card("ink", "", "What was your last <em>long</em> recording?", "There are probably three posts in it."),
  ], ["Film strips laid out beside scissors. Text: One recording. A week of posts.", "Text: Let the tool pick.", "Text: Cut the run-up.", "Text: Read the captions.", "Text: Throw half of it away.", "Text: What was your last long recording?"],
    `${AD}\n\nA podcast, a webinar, a long call you recorded: there are usually several short posts in it.\n\nPictory takes over the tedious part. It finds candidates and writes captions. Which ones are good is still your decision.\n\nA good rule of thumb: throw half of them away.\n\nWhat do you have lying around?\n\n${AI}`, "#contentrepurposing #pictory #shortvideo #podcast"],
  ["cancel-one", "Cancel one subscription", "/", [[`<div class="mid"><h1>Cancel one tool <em>today.</em></h1><ol style="margin-top:56px"><li><span>1</span><small>Did you open it in the last 30 days?</small></li><li><span>2</span><small>Would you notice if it were gone?</small></li><li><span>3</span><small>Does another tool you pay for do the same?</small></li></ol></div>${foot("Takes ten minutes")}`, "forest"]],
    ["Text: Cancel one tool today. Did you open it in the last 30 days? Would you notice if it were gone? Does another tool you pay for do the same?"],
    "Strange advice from a site that recommends tools. We mean it.\n\nOpen your bank statement and look for the small monthly amounts. Three questions for each one: opened in the last 30 days? Would you notice if it were gone? Does something else already do the job?\n\nExport your data first, then cancel.\n\nHow many did you find?", "#subscriptions #smallbusiness #solopreneur #productivity"],
  ["reel-four-jobs", "Four jobs, one person", "/blog/7-ai-tools-that-replaced-my-content-team", null, [],
    `${AD}\n\nWriter, speaker, editor, web designer. If you work alone, that’s all you.\n\nWritesonic for the first draft. ElevenLabs for the voice. Pictory for the clips. Framer for the page.\n\nNone of them makes the decisions for you. They just take over the part that takes for ever.\n\nWhich job would you hand over first?\n\n${AI}`, "#solopreneur #aitools #contentcreator #framer"],
  ["before-you-pay", "Five questions before you pay", "/", [
    card("ink", "", "Five questions <em>before</em> you pay for an AI tool", "", "Swipe"),
    card("", "One", "Can you test it with real work?", "Not with the demo. Take something you need this week."),
    card("", "Two", "What happens to unused credits?", "With some plans they’re gone at the end of the month."),
    card("", "Three", "May you use the result commercially?", "Free plans often don’t allow it. It’s in the terms, look for “commercial use”."),
    card("", "Four", "Can you get your things out?", "Export without a watermark, in a format others can open."),
    card("", "Five", "How do you cancel?", "Look for the button before you enter your card. And note the date the trial ends."),
    card("amber", "", "Save this for the <em>next trial.</em>"),
  ], ["Text: Five questions before you pay for an AI tool", "Text: One. Can you test it with real work?", "Text: Two. What happens to unused credits?", "Text: Three. May you use the result commercially?", "Text: Four. Can you get your things out?", "Text: Five. How do you cancel?", "Text: Save this for the next trial."],
    "The demo always works. That’s what it’s for.\n\nBefore you pay for an AI tool, take five minutes for these questions. The one about credits and the one about commercial use catch most people out.\n\nWhat would be your number six?", "#aitools #softwaretips #smallbusiness #creators"],
  ["reel-where-to-start", "Where would you start?", "/", null, [],
    `${AD}\n\nDon’t start with the tool. Start with what annoys you.\n\nDon’t want to be on camera: Synthesia.\nNo website yet: Framer.\nTired of copy and paste: Make.\nNeed a lot of ad variants: AdCreative.ai.\n\nEach one has a catch, and it’s in our reviews.\n\nWhat annoys you most right now?\n\n${AI}`, "#aitools #synthesia #framer #automation"],
  ["automate-first", "What to automate first", "/tools/make", [
    pic("make", "", "What to automate <em>first</em>", "Three small things that save you time every week.", "Swipe"),
    card("", "One", "New enquiry.", "The form fills a line in your table and sends you a message. Nobody gets forgotten."),
    card("", "Two", "Finished clip.", "You drop it into a folder. The caption, the date and the reminder follow by themselves."),
    card("", "Three", "Monday list.", "Everything that’s due this week, in one message at eight."),
    card("forest", "With Make", "Plan <em>an afternoon.</em>", "The visual builder takes some getting used to.", "", "build one small thing first and let it run for a week."),
  ], ["Brass clockwork linked by thread to a card and a key. Text: What to automate first", "Text: One. New enquiry.", "Text: Two. Finished clip.", "Text: Three. Monday list.", "Text: With Make. Plan an afternoon."],
    `${AD}\n\nAutomation goes wrong when you start with the big plan.\n\nTake something small that you do every week. A form that ends up in a table. A folder that reminds you. A list on Monday morning.\n\nYou can build all three with Make. Give yourself an afternoon to learn it, and let the first one run for a week before you build the next.\n\nWhat do you copy by hand every week?\n\n${AI}`, "#automation #makecom #nocode #productivity"],
  // The id stays, because the short link and the plan in AION use it.
  ["first-look-postiz", "Review: Postiz", "/tools/postiz", [
    card("ink", "New review", "Postiz", "One calendar for all your social channels.", "Swipe"),
    card("", "What it does", "Plan once, post everywhere.", "Several accounts and brands in one place, each channel with its own settings."),
    card("", "Why we use it", "It fits our workflow.", "We approve posts in our own system. Postiz publishes them on time."),
    card("", "The catch", "The setup.", "", "", "every account is connected one by one, and plans are limited by number of channels."),
    card("amber", "", "4.5 out <em>of 5.</em>", "An early score from our first posts. If longer use changes our mind, we change it."),
  ], ["Text: New review. Postiz. One calendar for all your social channels.", "Text: Plan once, post everywhere.", "Text: Why we use it. It fits our workflow.", "Text: The catch. The setup.", "Text: 4.5 out of 5. An early score from our first posts."],
    `${AD}\n\nThis post was published with the tool it’s about.\n\nWe use Postiz to publish for several brands from one calendar. Once everything is connected, it simply runs. Getting there takes patience: every account separately, and Instagram has to be a professional account.\n\nOur score so far: 4.5 out of 5. It’s an early one, and the full review is on our site.\n\nWhat do you use to plan your posts? A tool, a table, or your memory?`, "#postiz #socialmediamanagement #opensource #contentplanning"],
];
// Reels: title, four scenes (picture, small line, big line), last line. Read by reels.py
const reels = {
  "reel-good-to-know": ["What the sales page leaves out", [["synthesia", "Synthesia", "In close-ups you can still tell."], ["elevenlabs", "ElevenLabs", "Cloning needs a clean recording."], ["pictory", "Pictory", "Check every clip it picks."], ["adcreative", "AdCreative.ai", "Unused credits often expire."]], "Good to know <em>before</em> you pay."],
  "reel-four-jobs": ["Four jobs, one person", [["writesonic", "Writer", "Writesonic. For the first draft."], ["elevenlabs", "Speaker", "ElevenLabs. For the voice."], ["pictory", "Editor", "Pictory. For the short clips."], ["framer", "Web designer", "Framer. For the page."]], "You still <em>decide.</em>"],
  "reel-where-to-start": ["Where would you start?", [["synthesia", "Camera-shy?", "Synthesia"], ["framer", "No website yet?", "Framer"], ["make", "Tired of copy and paste?", "Make"], ["adcreative", "Need twenty ad variants?", "AdCreative.ai"]], "Start with what <em>annoys</em> you."],
};
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), p = await b.newPage();
async function shot(file, [h, c], H = 1350, W = 1080, clear = false) {
  await p.setViewportSize({ width: W, height: H });
  fs.writeFileSync(tmp + "s.html", `<meta charset=utf8><style>${css}body{width:${W}px;height:${H}px;${clear ? "background:none" : ""}}</style><body class="${c}">${h}`);
  await p.goto("file://" + tmp + "s.html"); await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => { const f = document.querySelector(".foot")?.getBoundingClientRect().top ?? innerHeight; return [...document.querySelectorAll("h1,p,li,.say,.k")].filter((e) => { const r = e.getBoundingClientRect(); return r.right > innerWidth - 60 || r.top < 50 || r.bottom > f - 14 || e.scrollWidth > e.clientWidth + 2; }).map((e) => e.innerText); });
  if (over.length) console.log("PASST NICHT", file.split("/").pop(), over);
  await p.screenshot(clear ? { path: file, omitBackground: true } : { path: file, ...(file.endsWith("jpg") && { type: "jpeg", quality: 90 }) });
}
for (const [id, [title, scenes, end]] of Object.entries(reels)) {
  const low = (h) => [`<div style="position:absolute;left:84px;right:150px;top:1080px">${h}</div>`, ""];
  await shot(`${tmp}${id}-0.png`, low(`<h1 style="font-size:132px">${title}</h1>`), 1920, 1080, true);
  for (const [i, [, n, s]] of scenes.entries()) await shot(`${tmp}${id}-${i + 1}.png`, low(`<h1 style="font-size:116px">${n}</h1><p style="font-size:56px;line-height:1.3">${s}</p>`), 1920, 1080, true);
  await shot(`${tmp}${id}-5.png`, [`<div class="mid"><h1 style="font-size:132px">${end}</h1></div><div class="foot" style="bottom:420px;font-size:46px">${mark.replace("<svg", '<svg style="width:66px;height:66px"')}aurionfuture.com</div>`, "ink"], 1920);
}
fs.writeFileSync(tmp + "reels.json", JSON.stringify(Object.fromEntries(Object.entries(reels).map(([k, v]) => [k, v[1].map((s) => s[0])]))));
const list = [];
for (const [day, [id, topic, to, slides, alts, text, tags]] of posts.entries()) {
  const names = slides ? slides.map((_, i) => `${id}${slides.length > 1 ? "-" + (i + 1) : ""}.jpg`) : [id + ".mp4"];
  if (slides) { if (alts.length != slides.length) throw id; for (const [i, s] of slides.entries()) await shot(out + names[i], s); }
  const link = `More: ${site}${to}?utm_source=facebook&utm_medium=social&utm_campaign=daily&utm_content=${id.replace("reel-", "")}`, end = text.indexOf("\n\n" + AI), face = end < 0 ? `${text}\n\n${link}` : `${text.slice(0, end)}\n\n${link}${text.slice(end)}`;
  list.push({ id, topic, format: !slides ? "reel" : slides.length > 1 ? "carousel" : "image", day, time: "18:30", ai: text.includes(AI), media: names.map((f, i) => ({ url: base + f, type: slides ? "image" : "video", ...(slides && { alt: alts[i] }) })), ...(!slides && { cover: `${base}${id}-cover.jpg` }), copy: { Instagram: `${text}\n\n${tags}`, Facebook: `${face}\n\n${tags.split(" ").slice(0, 2).join(" ")}`, TikTok: `${text}\n\n${tags}` } });
}
await shot(root + "social/profil/profilbild.jpg", [`<div style="position:absolute;inset:0;display:grid;place-items:center">${mark.replace("<svg", '<svg style="width:820px;height:820px"')}</div>`, "ink"], 1080);
await shot(root + "social/profil/titelbild-facebook.jpg", [`<img src="${img("post-7-ai-tools")}" style="position:absolute;right:0;top:0;width:900px;height:624px;object-fit:cover"><div style="position:absolute;inset:0;background:linear-gradient(to right,#F4EFE6 46%,rgba(244,239,230,0) 74%)"></div><div style="position:absolute;left:180px;top:50%;transform:translateY(-50%);width:640px"><h1 style="font-size:84px">AI tools, with <em>the catch</em> included.</h1><p style="font-size:34px;font-weight:700">aurionfuture.com</p></div>`, ""], 624, 1640);
await b.close();
fs.writeFileSync(out + "paket.json", JSON.stringify({ version: 1, id: "daily-1", project: "aurion", title: "Zwei Wochen täglich", language: "en", timezone: "Europe/Berlin", profile: { mode: "add", domain: site, category: "Affiliate", stage: "marketing", priority: 1, channels: ["Instagram", "Facebook", "TikTok"], brand_voice: "English. Calm, honest, practical. Short sentences. Every recommendation names a weak point.", focus: "AI tools for creators and small teams. Reviews with a “Watch out”, simple workflows.", checklist: ["Instagram, Facebook-Seite und TikTok anlegen, Profilbild und Texte einsetzen", "Kanäle in Postiz verbinden und in AION zuordnen"].map((label) => ({ label, done: false })) }, posts: list }, null, 2) + "\n");
fs.writeFileSync(root + "social/pakete.json", JSON.stringify({ version: 1, project: "aurion", packages: [{ id: "daily-1", title: "Zwei Wochen täglich", url: base + "paket.json" }] }, null, 2) + "\n");
console.log(list.length, "Beiträge");
