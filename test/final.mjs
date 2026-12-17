// Rule check: every final DM is a button card (text <= 640 chars, no link in the text, button -> Gumroad).
import { KEYWORDS, POINTERS, PROMPT_SETS, GUIDES, guideFor, finalMessage } from "../src/rules.js";
const LABURL = /^https:\/\/www\.skool\.com\/the-exact-lab-8575\/about$/;
let bad = 0, n = 0;
const caps = new Set(["", "same conversation"]);
POINTERS.forEach((p) => p.contains && caps.add(p.contains));
PROMPT_SETS.forEach((p) => p.contains && caps.add(p.contains));
for (const kw of KEYWORDS) for (const c of caps) {
  const f = finalMessage(kw, c); n++;
  const errs = [];
  const labKw = GUIDES[kw] && guideFor(kw, c).lab; // freebie that lives in the Lab's free tier (BRIEF): one button straight to the Lab
  if (!f.url || !(labKw ? LABURL : /^https:\/\/theexactmethod\.gumroad\.com\/l\//).test(f.url)) errs.push("button url not a Gumroad product (or the Lab for a Lab freebie)");
  if (!f.btn) errs.push("no button title");
  if (!labKw && (!f.lab || !/^https:\/\/www\.skool\.com\/the-exact-lab-8575\/about$/.test(f.lab.url) || !f.lab.btn || f.lab.btn.length > 20)) errs.push("Lab button missing/invalid");
  if (/https?:\/\//.test(f.text) || /https?:\/\//.test(f.pre || "")) errs.push("link in text");
  if (f.text.length > 640) errs.push(`text ${f.text.length} > 640`);
  if ((f.pre || "").length > 1000) errs.push("pre > 1000");
  if (errs.length) { bad++; console.log("FAIL", kw, JSON.stringify(c), errs.join(", ")); }
}
console.log(bad ? `${bad} of ${n} FAILED` : `all ${n} final messages pass the button rule`);
process.exit(bad ? 1 : 0);
