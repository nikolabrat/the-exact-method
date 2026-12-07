// ============================================================================
//  rules.js: the ONLY file you edit.
//  Everything the bot says, and which words make it answer, is on this page.
//  After you change something, save the file on GitHub (Commit changes).
//  Cloudflare then publishes it by itself in about a minute.
//
//  Keep the quote marks "like this" and the commas at the end of lines.
//  If you are unsure, paste this file into Claude or ChatGPT and ask it to
//  check it before you save (see prompts.md).
// ============================================================================


// ---------- 1. YOUR KEYWORDS ----------
// A comment counts when it contains one of these words on its own.
// Capital letters do not matter: "guide", "Guide" and "GUIDE" all work.
// If a comment has two keywords, the first one in the comment wins.
// Use UPPERCASE letters and digits only, no spaces.
export const KEYWORDS = ["GUIDE"];


// ---------- 2. WHAT EACH KEYWORD SENDS ----------
// One block per keyword. Every keyword in the list above needs a block here.
//   name: what you call the thing you give away
//   what: a few words that say what is inside (used in the first DM)
//   link: where the button opens. Must start with https://
export const GUIDES = {
  GUIDE: {
    name: "My Free Guide",                      // <- change me
    what: "the checklist from the video",       // <- change me
    link: "https://example.com/my-free-guide",  // <- change me
  },
};


// ---------- 3. POINTER LINES (optional) ----------
// A pointer line is one short sentence in the last DM that says where to find
// what the post promised ("The 3 prompts from the video are on page 4.").
// Leave the list empty and the last DM has no pointer line. That is fine.
//
// Each entry looks like this:
//   { kw: "GUIDE", contains: "morning routine", text: "The routine from the video is on page 2." },
//     kw       the keyword this line belongs to
//     contains (optional) a word or phrase from the post's caption. If the post's
//              caption has it (capitals do not matter), this line is used.
//              Leave "contains" out to make this line the default for the keyword.
//     text     the sentence. No links in it. Keep it short.
// The bot checks the list from the top. The first entry that matches wins.
// So put the specific ones (with "contains") first and the default last.
export const POINTERS = [
  // { kw: "GUIDE", contains: "morning routine", text: "The routine from the video is on page 2." },
  // { kw: "GUIDE", text: "The checklist from the video is on page 1." },
];


// ---------- 4. THE WORDS THE BOT SAYS ----------
// In these texts, words in {curly brackets} are filled in by the bot:
//   {keyword}  the word the person commented, e.g. GUIDE
//   {name}     the "name" of the guide from section 2
//   {what}     the "what" of the guide from section 2
//   {account}  your Instagram username, taken from your token
//   {pointer}  the pointer line from section 3 (empty if there is none)
// Do not delete the curly brackets or change the words inside them.
//
// RULES FROM INSTAGRAM (the tests check these for you):
//   - Every message here is a card with buttons. Its text can be 640 characters at most.
//   - The delivery text has NO link in it. The link goes on the button.

// DM 1: the first message, sent as a private reply to the comment.
export const INTRO_TEXT =
  "Hey 👋 thanks for commenting {keyword}!\n\n{name}: {what}.\n\nTap below and I'll send it over.";

// DM 2: asks the person to follow you. People who already follow you skip this one.
export const FOLLOW_TEXT =
  "Before I send it: are you following @{account}?\n\nI post new things like this often, so you won't miss the next one.";

// Sent if the person taps "I'm following" but is not following yet (up to 2 times).
export const NOT_FOLLOWING_TEXT =
  "I can't see the follow yet 👀\n\nTap Follow on @{account}, then tap the button again.";

// DM 3: the delivery. The link is on the button, not in this text.
export const DELIVERY_TEXT = "Here's {name} 👇\n\n{pointer}";

// Button labels (keep them short).
export const BUTTONS = {
  send: "Send it 📩",                 // button on DM 1
  following: "I'm following ✅",      // button on DM 2
  followingAgain: "Done, following ✅", // button on the "can't see the follow" message
  delivery: "Get it",                 // button on DM 3, opens your link
};

// Public replies under the comment. The bot takes turns, one after the other.
export const PUBLIC_REPLIES = ["Sent it to your DMs 📩", "Check your DMs 📩", "Just sent it to you 📩"];


// ============================================================================
//  Below this line is code. You do not need to change anything.
// ============================================================================

export function findKeyword(text) {
  const up = (text || "").toUpperCase();
  let best = null;
  for (const kw of KEYWORDS) {
    const m = new RegExp(`(^|[^A-Z0-9])${kw}([^A-Z0-9]|$)`).exec(up);
    if (m && (best === null || m.index < best.index)) best = { kw, index: m.index };
  }
  return best ? best.kw : null;
}

export function fill(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, k) => (vars[k] === undefined ? "" : vars[k])).replace(/\s+$/, "");
}

export function pointerFor(kw, caption) {
  const cap = (caption || "").toLowerCase();
  const p = POINTERS.find((r) => r.kw === kw && (!r.contains || cap.includes(r.contains.toLowerCase())));
  return p ? p.text : "";
}

export function introText(kw, account) {
  const g = GUIDES[kw];
  return fill(INTRO_TEXT, { keyword: kw, name: g.name, what: g.what, account });
}
export function followText(account) { return fill(FOLLOW_TEXT, { account }); }
export function notFollowingText(account) { return fill(NOT_FOLLOWING_TEXT, { account }); }

// Returns { text, url, btn } for the last DM.
export function finalMessage(kw, caption, account) {
  const g = GUIDES[kw];
  return {
    text: fill(DELIVERY_TEXT, { keyword: kw, name: g.name, what: g.what, account, pointer: pointerFor(kw, caption) }),
    url: g.link,
    btn: BUTTONS.delivery,
  };
}
