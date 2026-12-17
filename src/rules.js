// Keyword rules for comment-to-DM. Edit here, push to branch `bot`, Cloudflare redeploys.
// A comment qualifies when its text contains one of KEYWORDS as a whole word (case-insensitive).
// If several appear, the first one in the text wins.

export const KEYWORDS = ["NARROW", "PLAIN", "VIDEO", "METHOD", "PROMPT", "LIMIT", "BOT", "INSTALL", "BRIEF"];

export const GUIDES = {
  NARROW: { name: "The Narrowing Method", link: "https://theexactmethod.gumroad.com/l/bwydhs" },
  METHOD: { name: "The Narrowing Method", link: "https://theexactmethod.gumroad.com/l/bwydhs" },
  PLAIN: { name: "Plain Voice", link: "https://theexactmethod.gumroad.com/l/vxwyul" },
  VIDEO: { name: "The Video Brief", link: "https://theexactmethod.gumroad.com/l/atnqas" },
  LIMIT: { name: "The Limit Playbook", link: "https://www.skool.com/the-exact-lab-8575/about", lab: true, labText: "Here's The Limit Playbook 👇 it's free in The Exact Lab: join for free, then open Classroom → Free: The Limit Playbook. 8 short lessons plus the kit: the chore-helper subagent file, compact instructions for your CLAUDE.md and the 2-minute daily routine." },
  BOT: { name: "Your Own Comment-to-DM Bot: How It Works", link: "https://theexactmethod.gumroad.com/l/qylpo" },
  INSTALL: { name: "The 4 Installs", link: "https://theexactmethod.gumroad.com/l/the-4-installs" },
  BRIEF: { name: "The AI chief of staff kit", link: "https://www.skool.com/the-exact-lab-8575/about", lab: true, labText: "Here's The AI chief of staff kit 👇 it's free in The Exact Lab: join for free, then open Classroom. You pick how it handles email: drafts only, send after you approve, or send on its own." },
};

// Older Reels whose setup lives only in a Gumroad PDF keep that PDF (17 Dec: LIMIT moved to the Lab Playbook,
// but the /advisor and opusplan setups are only in The Limit Fix). Matched against the Reel caption.
export const LEGACY = {
  LIMIT: { contains: ["advisor", "opusplan"], guide: { name: "The Limit Fix", link: "https://theexactmethod.gumroad.com/l/xjvwrn" }, what: "the setup from the video, a ready-to-paste Haiku helper file" },
};

// Pointer line: where in the PDF the thing the Reel promised is. First match wins.
// `contains` is matched case-insensitively against the Reel caption; omit it for the keyword's default.
export const POINTERS = [
  { kw: "METHOD", text: "Habit one from the video, narrowing the question, is this whole guide: the three prompts are written out word for word, ready to copy." },
  { kw: "VIDEO", contains: "13-item ban list", text: "The 13-item ban list from the video is in section 13, The Anti-Slop Toolkit (page 15), word for word. Paste it under your video prompt, as in the video." },
  { kw: "VIDEO", contains: "6-block brief", text: "The 6-block brief from the video is in section 07, The Brief (page 9), ready to fill in. The prompts that turn it into a video are in sections 08 and 09 (pages 10 and 11), and the 8 phone checks are in section 10 (page 12)." },
  { kw: "VIDEO", contains: "no-slop-motion", text: "The skill from the video, no-slop-motion, is in section 13, The Anti-Slop Toolkit (page 15), with its GitHub link and the full banned list in plain words." },
  { kw: "VIDEO", contains: "never-list", text: "The never-list is part of the brief in section 07, The Brief (page 9), and the 8 checks for every render are in section 10 (page 12)." },
  { kw: "VIDEO", contains: "video editor", text: "The full workflow starts in section 02 (page 3), and the prompts are written out in sections 08 and 09 (pages 10 and 11)." },
  { kw: "VIDEO", contains: "like you're on your phone", text: "The eight checks from the video, with the phone test and the fix message, are in section 10, The Eight Checks, and the Fix Message (page 12)." },
  { kw: "VIDEO", text: "The brief template is in section 07 (page 9) and the skills, each with its GitHub link, are in sections 11 to 14 (pages 13 to 17)." },
  { kw: "PLAIN", contains: "absolutely right", text: "The line that stops Claude opening with \"You're absolutely right\" is in the Claude instructions, section 06 (page 7). Where to paste it is in section 04 (page 5)." },
  { kw: "PLAIN", contains: "candle shop", text: "The ChatGPT rules from the video are in section 05 (page 6), and the two settings to switch to Less are in section 04 (page 5). The follow-up line is in section 04 too: if a reply still uses bold or lists, send it and name what went wrong." },
  { kw: "PLAIN", text: "The ready-to-paste prompts for ChatGPT, Claude and Gemini are in sections 05 to 07 (pages 6 to 8), and where to paste each one is in section 04 (page 5)." },
  { kw: "NARROW", contains: "what should i sell online first", text: "The three prompts from the video are in section 03, The Three-Prompt Template (page 4), ready to copy. Fill in your own limits in prompt two." },
  { kw: "NARROW", contains: "which ai should i pay for", text: "The three prompts from the video are in section 03, The Three-Prompt Template (page 4), ready to copy. Put your own jobs and budget into prompt two, and turn web search on first so it prices from today, not from memory." },
  { kw: "NARROW", contains: "first 100 visitors", text: "The three prompts from the video are in section 03, The Three-Prompt Template (page 4), ready to copy. Put your own limits (time a day, budget, followers) into prompt two, and turn web search on before you start." },
  { kw: "NARROW", text: "The three prompts from the video are written out word for word, ready to copy." },
  { kw: "LIMIT", contains: "advisor", text: "The setup from the video is in section 04, Sonnet main + /advisor opus (page 5): the two commands, how to turn it off, and the pairing rule. Section 06 (page 6) has the fine print." },
  { kw: "LIMIT", contains: "token problem", text: "The file from the video (the chore-helper subagent on Haiku) is in section 03, page 3." },
  { kw: "LIMIT", contains: "opusplan", text: "The opusplan setup from the video is in section 05, page 6." },
  { kw: "LIMIT", text: "The setup from the video is in section 03, The Setup (page 3): a ready-to-paste Haiku helper file for the chores. Section 06 (page 6) has the fine print on the 90% price." },
  { kw: "INSTALL", text: "The one prompt that sets up Composio, find-skills and Caveman is in section 06 (page 7), with the steps to add Claude in Chrome yourself. Each tool's setup is on pages 3 to 6." },
  { kw: "BOT", text: "What broke for us, with the fix for each of the 11 problems, starts at the bottom of page 2 and runs onto page 3. What it costs is on page 2, and the ManyChat price comparison is on page 1." },
];

export const PROMPT_TEXT = `Here are both prompts, word for word. Run them in order, in the same chat:

1. "I want to build [what you want to build, in plain language]. Give me a numbered build plan where each number is a single, indivisible task. Anywhere a number would secretly cover two different jobs, break it into two separate numbers instead."

2. "Rewrite the plan above as direct instructions for an AI coding assistant to carry out, one number at a time, in order. Keep the one-task-per-number structure exactly as it is: nothing merged, nothing skipped, nothing reordered."

Then paste what prompt 2 gives you into a new chat or your coding tool.`;

// PROMPT on W-8 (caption contains "keep the face"): prompt #11 from the $17 pack, word for word.
export const PROMPT_11_TEXT = `Here's the prompt from the video, word for word. Attach your photo and send it with this:

"Edit the photo I've attached. The one change: [what you want changed, e.g. swap the plain background for a sunlit café]. Keep the person exactly as they are: same face, features, expression, skin tone, hair, body shape and pose. Change only what I named and nothing else. If the change can't be made without altering the person, tell me instead of doing it."

Keep "the one change" to one thing. If it would need a new pose, it tells you instead of guessing, like in the video.`;

// Which PROMPT text a Reel gets, by its caption. First match wins; the last one is the default (W-7).
export const PROMPT_SETS = [
  { contains: "keep the face", name: "Prompt #11", what: "the exact prompt from the video, word for word", text: PROMPT_11_TEXT,
    final: "That's prompt #11 (page 6) of 20 Zero-Ambiguity Prompts 👇 19 more like it, each tested on a real run." },
  { name: "The two prompts", what: "both prompts from the video, word for word", text: PROMPT_TEXT,
    final: "Want more prompts like these? Here's 20 Zero-Ambiguity Prompts 👇 each one tested on a real run." },
];
export function promptSet(caption) {
  const cap = (caption || "").toLowerCase();
  return PROMPT_SETS.find((r) => !r.contains || cap.includes(r.contains));
}

export const PUBLIC_REPLIES = ["Sent it to your DMs 📩", "Check your DMs 📩", "Just sent it to you 📩"];

export function findKeyword(text) {
  const up = (text || "").toUpperCase();
  let best = null;
  for (const kw of KEYWORDS) {
    const m = new RegExp(`(^|[^A-Z0-9])${kw}([^A-Z0-9]|$)`).exec(up);
    if (m && (best === null || m.index < best.index)) best = { kw, index: m.index };
  }
  return best ? best.kw : null;
}


// ---------- DM sequence (ManyChat-style) ----------
// 1 intro [Send it] -> 2 follow [I'm following] (skipped for followers) -> 3 Gumroad link (or the PROMPT text) in the DM.

// What each keyword's guide holds, in a few words (used in message 1).
export const WHAT = {
  NARROW: "the three prompts from the video, word for word",
  METHOD: "the three prompts from the video, word for word",
  PLAIN: "ready-to-paste instructions for ChatGPT, Claude and Gemini",
  VIDEO: "the brief, the prompts and the skills from the video",
  PROMPT: "both prompts from the video, word for word",
  LIMIT: "8 short lessons on what eats your Claude limit and how to stop it, plus the ready-to-use kit",
  BOT: "how the bot works, what it costs and what broke, in 5 pages",
  INSTALL: "the setup steps for Composio, Claude in Chrome, find-skills and Caveman, plus one prompt that installs three of them",
  BRIEF: "the prompts I typed, the 3 skills (daily brief, draft replies, weekly review) and the ready-made files from the video",
};

export const BTN = { send: "Send it 📩", following: "I'm following ✅", followingAgain: "Done, following ✅", guide: "Get the guide", pack: "Get the pack" };

export function introText(kw, caption) {
  const ps = kw === "PROMPT" ? promptSet(caption) : null;
  const lg = legacyFor(kw, caption);
  const name = ps ? ps.name : guideFor(kw, caption).name;
  return `Hey 👋 thanks for commenting ${kw}!\n\n${name}: ${ps ? ps.what : lg ? lg.what : WHAT[kw]}. Free.\n\nTap below and I'll send it over.`;
}

export const FOLLOW_TEXT = "Before I send it: are you following @theexactmethod?\n\nI post AI workflows like this several times a week, so you won't miss the next one.";
export const NOT_FOLLOWING_TEXT = "I can't see the follow yet 👀\n\nTap Follow on @theexactmethod, then tap the button again.";
// Message 4 (RULE, every keyword, every new one): the final message is a button card like the VIDEO one:
// short text (what it is + where in the PDF), NO link in the text, and a button that opens the product's Gumroad page.
// PROMPT first sends the prompt itself as plain text (`pre`), then the button card for the pack.
// Returns {pre?, text, url, btn}. test/final.mjs checks every keyword and pointer against this rule.
export const PACK = { name: "20 Zero-Ambiguity Prompts", link: "https://theexactmethod.gumroad.com/l/aoyxea" };
// The Exact Lab (Skool): second button + one line on every final card.
export const LAB = { link: "https://www.skool.com/the-exact-lab-8575/about", btn: "Weekly AI setups", line: "Want a new tested setup every week? Join The Exact Lab (free to join)." };
export function finalMessage(kw, caption) {
  const f = baseFinal(kw, caption);
  const gg = guideFor(kw, caption);
  if (gg && gg.lab) return f;
  return { ...f, text: `${f.text}\n\n${LAB.line}`, lab: { url: LAB.link, btn: LAB.btn } };
}
function baseFinal(kw, caption) {
  if (kw === "PROMPT") { const ps = promptSet(caption); return { pre: ps.text, text: ps.final, url: PACK.link, btn: BTN.pack }; }
  const g = guideFor(kw, caption);
  if (g.lab) return { text: g.labText, url: g.link, btn: BTN.guide };
  const cap = (caption || "").toLowerCase();
  const p = POINTERS.find((r) => r.kw === kw && (!r.contains || cap.includes(r.contains)));
  return { text: `Here's ${g.name} 👇 it's free, just enter $0 at checkout.\n\n${p.text}`, url: g.link, btn: BTN.guide };
}

function legacyFor(kw, caption) {
  const l = LEGACY[kw], cap = (caption || "").toLowerCase();
  return l && l.contains.some((c) => cap.includes(c)) ? l : null;
}
export function guideFor(kw, caption) { const l = legacyFor(kw, caption); return l ? l.guide : GUIDES[kw]; }
