// Keyword matching. Run: node test/keywords.mjs
import { findKeyword } from "../src/rules.js";
const cases = [["guide", "GUIDE"], ["GUIDE please!", "GUIDE"], ["send me the Guide", "GUIDE"], ["guide.", "GUIDE"], ["guidebook", null], ["nice post", null], ["", null]];
let bad = 0;
for (const [t, want] of cases) { const got = findKeyword(t); if (got !== want) { bad++; console.log("FAIL", JSON.stringify(t), "->", got, "wanted", want); } }
console.log(bad ? `${bad} FAILED` : `all ${cases.length} keyword checks pass`);
process.exit(bad ? 1 : 0);
