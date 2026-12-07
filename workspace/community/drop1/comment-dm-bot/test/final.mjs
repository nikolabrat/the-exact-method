// Rule check for rules.js. Run: node test/final.mjs
// Every card text must be 640 characters or less; the delivery text must have no link; the button must open an https link.
import { KEYWORDS, GUIDES, POINTERS, PUBLIC_REPLIES, BUTTONS, introText, followText, notFollowingText, finalMessage } from "../src/rules.js";
let bad = 0, n = 0;
const fail = (m) => { bad++; console.log("FAIL", m); };

for (const kw of KEYWORDS) {
  if (!/^[A-Z0-9]+$/.test(kw)) fail(`keyword "${kw}" must be uppercase letters/digits only, no spaces`);
  const g = GUIDES[kw];
  if (!g) { fail(`keyword ${kw} has no block in GUIDES`); continue; }
  for (const f of ["name", "what", "link"]) if (!g[f]) fail(`GUIDES.${kw}.${f} is empty`);
}
for (const kw of Object.keys(GUIDES)) if (!KEYWORDS.includes(kw)) fail(`GUIDES.${kw} is not in KEYWORDS (it will never be used)`);
for (const p of POINTERS) if (!KEYWORDS.includes(p.kw)) fail(`pointer for unknown keyword ${p.kw}`);

const caps = new Set([""]);
POINTERS.forEach((p) => p.contains && caps.add(p.contains));
for (const kw of KEYWORDS) {
  if (!GUIDES[kw]) continue;
  const texts = { intro: introText(kw, "me"), follow: followText("me"), notFollowing: notFollowingText("me") };
  for (const [k, t] of Object.entries(texts)) { n++; if (t.length > 640) fail(`${k} text ${t.length} > 640`); if (/\{\w+\}/.test(t)) fail(`${k} text has a leftover {bracket}`); }
  for (const c of caps) {
    n++;
    const f = finalMessage(kw, c, "me");
    const errs = [];
    if (!/^https:\/\//.test(f.url || "")) errs.push("button link must start with https://");
    if (!f.btn) errs.push("no button label");
    if (/https?:\/\//.test(f.text)) errs.push("link in the text (put it on the button)");
    if (f.text.length > 640) errs.push(`text ${f.text.length} > 640`);
    if (/\{\w+\}/.test(f.text)) errs.push("leftover {bracket}");
    if (errs.length) fail(`${kw} ${JSON.stringify(c)}: ${errs.join(", ")}`);
  }
}
if (!PUBLIC_REPLIES.length) fail("PUBLIC_REPLIES is empty");
for (const [k, v] of Object.entries(BUTTONS)) if (!v) fail(`BUTTONS.${k} is empty`);

console.log(bad ? `${bad} problem(s) found` : `all ${n} message checks pass`);
process.exit(bad ? 1 : 0);
