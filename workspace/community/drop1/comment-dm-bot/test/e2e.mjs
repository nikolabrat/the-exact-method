// End-to-end test with a fake Instagram. Run: node --import ./test/register.mjs test/e2e.mjs
// Checks: webhook signature, intro DM, duplicate comment, follow step (and skip for followers),
// delivery button card, public reply, /log with masked names, bad signature, token check.
import worker, { Store } from "../src/index.js";
import { introText, finalMessage } from "../src/rules.js";
import crypto from "node:crypto";

let failed = 0;
const check = (name, ok, extra = "") => { console.log((ok ? "PASS " : "FAIL ") + name + (ok ? "" : "  " + extra)); if (!ok) failed++; };

function mkEnv() {
  const m = new Map();
  const storage = {
    get: async (k) => m.get(k),
    put: async (k, v) => { m.set(k, v); },
    delete: async (k) => { m.delete(k); },
    list: async ({ prefix }) => new Map([...m].filter(([k]) => k.startsWith(prefix))),
  };
  const st = new Store({ storage }, {});
  return { STORE: { idFromName: () => "x", get: () => st }, IG_TOKEN: "TESTTOKEN123456789", META_APP_SECRET: "s", VERIFY_TOKEN: "vt", EXPECTED_USERNAME: "your_instagram_username" };
}

function fakeInstagram(sent, following) {
  globalThis.fetch = async (u, o = {}) => {
    u = String(u);
    const body = o.body && String(o.body).startsWith("{") ? JSON.parse(o.body) : null;
    if (u.includes("graph.instagram.com") && u.includes("/me?fields=user_id,username")) return new Response(JSON.stringify({ user_id: "1784", username: "mybrand" }));
    if (u.includes("/me/subscribed_apps")) return new Response(JSON.stringify({ success: true }));
    if (u.includes("fields=caption")) return new Response(JSON.stringify({ caption: "morning routine post" }));
    if (u.includes("is_user_follow_business")) return new Response(JSON.stringify({ is_user_follow_business: following() }));
    if (u.endsWith("/replies")) { sent.push({ kind: "reply", message: body.message }); return new Response(JSON.stringify({ id: "r1" })); }
    if (u.endsWith("/messages")) { sent.push({ kind: "dm", to: body.recipient, message: body.message }); return new Response(JSON.stringify({ recipient_id: "U1", message_id: "m" })); }
    return new Response(JSON.stringify({}));
  };
}

async function hook(env, obj, secret = "s") {
  const body = JSON.stringify(obj);
  const sig = "sha256=" + crypto.createHmac("sha256", secret).update(body).digest("hex");
  const p = [];
  const res = await worker.fetch(new Request("https://x/webhook", { method: "POST", body, headers: { "x-hub-signature-256": sig } }), env, { waitUntil: (x) => p.push(x) });
  await Promise.all(p);
  return res;
}
const comment = (text) => ({ object: "instagram", entry: [{ changes: [{ field: "comments", value: { id: "c9", text, from: { id: "U1", username: "tester" }, media: { id: "m1" } } }] }] });
const tap = (payload) => ({ object: "instagram", entry: [{ messaging: [{ sender: { id: "U1" }, recipient: { id: "1784" }, postback: { payload } }] }] });
const cardOf = (m) => m.message.attachment.payload;

// ---- Flow A: person is NOT following yet, taps "I'm following" once too early ----
{
  const sent = []; let following = false; const env = mkEnv(); fakeInstagram(sent, () => following);
  const r1 = await hook(env, comment("guide please"));
  check("webhook accepted", r1.status === 200);
  await hook(env, comment("guide please")); // same comment delivered twice
  const dms = () => sent.filter((s) => s.kind === "dm");
  check("one intro DM only (duplicate ignored)", dms().length === 1, JSON.stringify(sent.map((s) => s.kind)));
  check("intro goes to the comment (private reply)", dms()[0].to.comment_id === "c9");
  check("intro text from rules.js", cardOf(dms()[0]).text === introText("GUIDE", "mybrand"));
  check("intro has the Send button", cardOf(dms()[0]).buttons[0].payload === "SEND|GUIDE|m1");
  check("one public reply", sent.filter((s) => s.kind === "reply").length === 1);

  await hook(env, tap("SEND|GUIDE|m1"));
  check("follow ask sent", dms().length === 2 && /following @mybrand/.test(cardOf(dms()[1]).text), cardOf(dms()[1] || { buttons: [], text: "" }).text);
  await hook(env, tap("FOLLOWING|GUIDE|"));
  check("not following: asked again", dms().length === 3 && /can't see the follow/.test(cardOf(dms()[2]).text));
  following = true;
  await hook(env, tap("FOLLOWING|GUIDE|"));
  const fin = finalMessage("GUIDE", "morning routine post", "mybrand");
  const last = cardOf(dms()[3]);
  check("delivery card sent", dms().length === 4 && last.text === fin.text);
  check("delivery button opens the link", last.buttons[0].type === "web_url" && last.buttons[0].url === fin.url);
  check("no link in delivery text", !/https?:\/\//.test(last.text));

  const lg = await (await worker.fetch(new Request("https://x/log"), env, { waitUntil() {} })).json();
  const kinds = lg.map((x) => x.kind).reverse().join(">");
  check("log shows the steps", /sent.*step2-follow.*not-following.*follow-ok.*step3-delivered/.test(kinds), kinds);
  check("log masks usernames", lg.filter((x) => x.user).every((x) => /\*\*\*/.test(x.user)), JSON.stringify(lg.map((x) => x.user)));
  const st = await (await worker.fetch(new Request("https://x/"), env, { waitUntil() {} })).json();
  check("status page says connected (masked)", st.connected === "my***", JSON.stringify(st));
}

// ---- Flow B: person already follows: follow step skipped ----
{
  const sent = []; const env = mkEnv(); fakeInstagram(sent, () => true);
  await hook(env, comment("GUIDE"));
  await hook(env, tap("SEND|GUIDE|m1"));
  const dms = sent.filter((s) => s.kind === "dm");
  check("follower: intro then delivery only", dms.length === 2 && cardOf(dms[1]).buttons[0].type === "web_url", String(dms.length));
}

// ---- Flow C: no keyword, own comment, bad signature, wrong verify token ----
{
  const sent = []; const env = mkEnv(); fakeInstagram(sent, () => true);
  await hook(env, comment("nice post!"));
  check("no keyword: nothing sent", sent.length === 0);
  const own = comment("GUIDE"); own.entry[0].changes[0].value.from = { id: "1784", username: "mybrand" };
  await hook(env, own);
  check("own comment ignored", sent.length === 0);
  const bad = await hook(env, comment("GUIDE"), "wrong-secret");
  check("bad signature rejected (401)", bad.status === 401 && sent.length === 0);
  const v1 = await worker.fetch(new Request("https://x/webhook?hub.mode=subscribe&hub.verify_token=vt&hub.challenge=123"), env, { waitUntil() {} });
  check("webhook verification works", v1.status === 200 && (await v1.text()) === "123");
  const v2 = await worker.fetch(new Request("https://x/webhook?hub.mode=subscribe&hub.verify_token=nope&hub.challenge=123"), env, { waitUntil() {} });
  check("wrong verify token refused (403)", v2.status === 403);
}

// ---- Flow D: the 2-minute backup finds a comment the webhook missed ----
{
  const sent = []; const env = mkEnv(); fakeInstagram(sent, () => true);
  const base = globalThis.fetch;
  globalThis.fetch = async (u, o = {}) => {
    if (String(u).includes("/1784/media?")) return new Response(JSON.stringify({ data: [{ id: "m1", caption: "morning routine post", comments: { data: [{ id: "c77", text: "guide", timestamp: new Date().toISOString(), username: "someone" }] } }] }));
    return base(u, o);
  };
  const p = [];
  await worker.scheduled({}, env, { waitUntil: (x) => p.push(x) });
  await Promise.all(p);
  check("backup check sends the intro", sent.filter((s) => s.kind === "dm").length === 1);
  const p2 = [];
  await worker.scheduled({}, env, { waitUntil: (x) => p2.push(x) });
  await Promise.all(p2);
  check("backup does not send twice", sent.filter((s) => s.kind === "dm").length === 1);
}

// ---- Flow E: no token ----
{
  const env = mkEnv(); delete env.IG_TOKEN; fakeInstagram([], () => true);
  const st = await (await worker.fetch(new Request("https://x/"), env, { waitUntil() {} })).json();
  check("no IG_TOKEN: status says not connected", st.connected === false);
}

console.log(failed ? `\n${failed} FAILED` : "\nall e2e checks passed");
process.exit(failed ? 1 : 0);
