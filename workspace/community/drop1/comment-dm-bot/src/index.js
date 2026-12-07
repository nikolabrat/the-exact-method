// Comment-to-DM bot (a small ManyChat-style bot you own).
// Someone comments a keyword on your Instagram post or Reel -> the bot sends them a DM
// (intro with button -> follow check -> your link as a button card) and replies "check your DMs" under the comment.
// Two paths feed the same handler: Meta webhooks (instant) and a 2-minute check (backup).
// You do not need to edit this file. Edit src/rules.js.

import { DurableObject } from "cloudflare:workers";
import { findKeyword, introText, followText, notFollowingText, finalMessage, PUBLIC_REPLIES, BUTTONS } from "./rules.js";

const GRAPH = "https://graph.facebook.com/v23.0";
const IG_GRAPH = "https://graph.instagram.com/v23.0";
const WEEK = 7 * 24 * 3600 * 1000;
const PLACEHOLDER_USERNAME = "your_instagram_username";
const BUTTON_TEXT_MAX = 640; // Instagram's limit for the text of a button card

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    try {
      if (url.pathname === "/webhook" && req.method === "GET") return verifyWebhook(url, env);
      if (url.pathname === "/webhook" && req.method === "POST") return await receiveWebhook(req, env, ctx);
      if (url.pathname === "/log") return await showLog(env);
      if (url.pathname === "/") return await health(env);
      return new Response("Not found", { status: 404 });
    } catch (e) {
      await log(env, { kind: "error", where: url.pathname, msg: String((e && e.message) || e) });
      return new Response("Error", { status: 500 });
    }
  },

  // Runs every 2 minutes (see "triggers" in wrangler.jsonc).
  async scheduled(event, env, ctx) {
    ctx.waitUntil(Promise.all([poll(env), maybeRefresh(env), store(env).prune()]));
  },
};

// ---------- webhooks (Meta calls us) ----------

// Meta checks the callback URL once when you save it in the app dashboard.
function verifyWebhook(url, env) {
  if (url.searchParams.get("hub.mode") === "subscribe" && url.searchParams.get("hub.verify_token") === env.VERIFY_TOKEN) {
    return new Response(url.searchParams.get("hub.challenge") || "", { status: 200 });
  }
  return new Response("Forbidden", { status: 403 });
}

async function receiveWebhook(req, env, ctx) {
  const raw = await req.text();
  const sig = req.headers.get("x-hub-signature-256") || "";
  const secrets = [env.META_APP_SECRET, env.IG_APP_SECRET].filter(Boolean); // IG_APP_SECRET is optional
  let okSig = false;
  for (const sec of secrets) if (await validSignature(raw, sig, sec)) okSig = true;
  if (!okSig) {
    await log(env, { kind: "webhook-rejected", reason: "bad signature (check the META_APP_SECRET secret)" });
    return new Response("Bad signature", { status: 401 });
  }
  const body = JSON.parse(raw);
  const jobs = [];
  for (const entry of body.entry || []) {
    for (const ch of entry.changes || []) {
      if (ch.field !== "comments" || !ch.value) continue;
      const v = ch.value;
      if (v.parent_id) continue; // replies inside a thread are not keyword requests
      jobs.push(() => handleComment(env, {
        id: v.id,
        text: v.text,
        username: v.from && v.from.username,
        fromId: v.from && v.from.id,
        mediaId: v.media && v.media.id,
        timestamp: Date.now(),
        source: "webhook",
      }));
    }
    for (const ev of entry.messaging || []) {
      if (ev.message && ev.message.is_echo) continue; // our own sends
      jobs.push(() => handleMessaging(env, ev));
    }
  }
  ctx.waitUntil(Promise.all(jobs.map((j) => j().catch((e) => log(env, { kind: "error", where: "webhook-job", msg: String((e && e.stack) || e).slice(0, 500) })))));
  return new Response("EVENT_RECEIVED", { status: 200 });
}

async function validSignature(raw, header, secret) {
  if (!header.startsWith("sha256=")) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(raw)));
  const hex = [...mac].map((b) => b.toString(16).padStart(2, "0")).join("");
  const given = header.slice(7);
  if (given.length !== hex.length) return false;
  let diff = 0;
  for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ given.charCodeAt(i);
  return diff === 0;
}

// ---------- step 1: a comment arrives ----------

async function handleComment(env, c) {
  const auth = await getAuth(env);
  if (!auth) return; // no working token yet: leave it, nothing is marked as handled
  if (!c.id || !c.text) return;
  if (c.username === auth.username || c.fromId === auth.user_id) return; // your own comments
  if (Date.now() - c.timestamp > WEEK) return; // private replies only work within 7 days
  const kw = findKeyword(c.text);
  if (!kw) return;

  // The webhook and the 2-minute check can both see the same comment. Only the first one sends.
  if (!(await store(env).claim(`c:${c.id}`))) return;

  const caption = c.mediaId ? await getCaption(env, auth, c.mediaId) : "";
  const dm = await ig(auth, `/${auth.user_id}/messages`, "POST", {
    recipient: { comment_id: c.id },
    message: buttons(introText(kw, auth.username), [{ type: "postback", title: BUTTONS.send, payload: `SEND|${kw}|${c.mediaId || ""}` }]),
  });
  if (!dm.ok) {
    await log(env, { kind: "dm-failed", user: mask(c.username), kw, src: c.source, err: dm.error });
    return;
  }
  const rid = (dm.data && dm.data.recipient_id) || c.fromId;
  if (rid) await saveState(env, rid, { kw, media: c.mediaId || "", caption, stage: "intro", tries: 0, user: c.username || "" });
  const n = (parseInt((await store(env).get("replyIndex")) || "0", 10) + 1) % PUBLIC_REPLIES.length;
  await store(env).put("replyIndex", String(n));
  const pub = await ig(auth, `/${c.id}/replies`, "POST", { message: PUBLIC_REPLIES[n] });
  await log(env, { kind: "sent", user: mask(c.username), kw, src: c.source, reply: pub.ok ? "ok" : pub.error });
}

// ---------- steps 2 and 3: the person taps a button ----------

function buttons(text, btns) {
  return { attachment: { type: "template", payload: { template_type: "button", text: text.slice(0, BUTTON_TEXT_MAX), buttons: btns } } };
}

// Everything the bot remembers (who is at which step, handled comments, the log) lives in one
// Durable Object with SQLite storage. It is free on the Workers Free plan and always up to date.
export class Store extends DurableObject {
  async get(k) { return (await this.ctx.storage.get(k)) ?? null; }
  async put(k, v) { await this.ctx.storage.put(k, v); }
  async claim(k) { // true only for the first caller
    if (await this.ctx.storage.get(k)) return false;
    await this.ctx.storage.put(k, Date.now());
    return true;
  }
  async log(item) {
    const arr = (await this.ctx.storage.get("log")) || [];
    arr.unshift(item);
    await this.ctx.storage.put("log", arr.slice(0, 300));
  }
  async readLog(n) { return ((await this.ctx.storage.get("log")) || []).slice(0, n); }
  // Once a day: forget handled comments and finished chats older than 30 days.
  async prune() {
    const last = (await this.ctx.storage.get("lastPrune")) || 0;
    if (Date.now() - last < 86400000) return;
    await this.ctx.storage.put("lastPrune", Date.now());
    const cutoff = Date.now() - 30 * 86400000;
    const stale = [];
    for (const [k, v] of await this.ctx.storage.list({ prefix: "c:" })) if (typeof v === "number" && v < cutoff) stale.push(k);
    for (const [k, v] of await this.ctx.storage.list({ prefix: "s:" })) if (v && v.ts && v.ts < cutoff) stale.push(k);
    for (const k of stale) await this.ctx.storage.delete(k);
  }
}

function store(env) {
  return env.STORE.get(env.STORE.idFromName("main"));
}

async function saveState(env, igsid, st) {
  await store(env).put(`s:${igsid}`, { ...st, ts: Date.now() });
}

async function getState(env, igsid) {
  const st = await store(env).get(`s:${igsid}`);
  if (!st || Date.now() - (st.ts || 0) > 14 * 86400000) return null;
  return st;
}

async function send(auth, igsid, message) {
  return ig(auth, `/${auth.user_id}/messages`, "POST", { recipient: { id: igsid }, message });
}

// true / false, or null when Instagram does not tell us
async function isFollowing(auth, igsid) {
  const r = await ig(auth, `/${igsid}?fields=is_user_follow_business`, "GET");
  if (!r.ok || typeof r.data.is_user_follow_business !== "boolean") return null;
  return r.data.is_user_follow_business;
}

async function handleMessaging(env, ev) {
  const auth = await getAuth(env);
  if (!auth) return;
  const igsid = ev.sender && ev.sender.id;
  if (!igsid || igsid === auth.user_id) return;
  const payload = (ev.postback && ev.postback.payload) || (ev.message && ev.message.quick_reply && ev.message.quick_reply.payload) || "";
  const [action, pkw, pmedia] = payload.split("|");
  let st = await getState(env, igsid);
  // Buttons carry their keyword, so a tap always follows the flow it belongs to,
  // even if this person is in another flow or the stored state is missing.
  const sameFlow = st && st.kw === pkw && (action !== "SEND" || (st.media || "") === (pmedia || ""));
  if (pkw && !sameFlow) {
    const caption = pmedia ? await getCaption(env, auth, pmedia) : "";
    st = { kw: pkw, media: pmedia || "", caption, stage: action === "SEND" ? "intro" : "follow", tries: 0, user: (st && st.user) || "" };
    await saveState(env, igsid, st);
  }
  if (!st) return; // not in a keyword flow: leave the chat to you
  let r;

  if (action === "SEND") {
    if (st.stage === "done") return sendFinal(env, auth, igsid, st);
    if (st.stage !== "intro") return;
    const f = await isFollowing(auth, igsid);
    if (f === true) return afterFollow(env, auth, igsid, st, "already-following"); // skip the follow step
    r = await send(auth, igsid, buttons(followText(auth.username), [{ type: "postback", title: BUTTONS.following, payload: `FOLLOWING|${st.kw}|` }]));
    await saveState(env, igsid, { ...st, stage: "follow" });
    return log(env, { kind: "step2-follow", user: mask(st.user), kw: st.kw, following: f, ok: r.ok, err: r.error });
  }

  if (action === "FOLLOWING") {
    if (st.stage !== "follow") return;
    const f = await isFollowing(auth, igsid);
    if (f === false && st.tries < 2) {
      r = await send(auth, igsid, buttons(notFollowingText(auth.username), [{ type: "postback", title: BUTTONS.followingAgain, payload: `FOLLOWING|${st.kw}|` }]));
      await saveState(env, igsid, { ...st, tries: st.tries + 1 });
      return log(env, { kind: "not-following", user: mask(st.user), try: st.tries + 1, ok: r.ok, err: r.error });
    }
    return afterFollow(env, auth, igsid, st, f === true ? "followed" : "let-through");
  }
}

async function afterFollow(env, auth, igsid, st, why) {
  await saveState(env, igsid, { ...st, stage: "done" });
  await log(env, { kind: "follow-ok", user: mask(st.user), why });
  return sendFinal(env, auth, igsid, st);
}

// Step 3: the delivery. A button card: short text, no link in the text, the button opens your link.
async function sendFinal(env, auth, igsid, st) {
  const f = finalMessage(st.kw, st.caption, auth.username);
  const r = await send(auth, igsid, buttons(f.text, [{ type: "web_url", title: f.btn, url: f.url }]));
  await log(env, { kind: "step3-delivered", user: mask(st.user), kw: st.kw, ok: r.ok, err: r.error });
}

// ---------- the 2-minute check (backup if a webhook is missed) ----------

async function poll(env) {
  const auth = await getAuth(env);
  if (!auth) return;
  const fields = "id,caption,timestamp,comments.limit(50){id,text,timestamp,username,from,replies{username}}";
  const r = await ig(auth, `/${auth.user_id}/media?fields=${encodeURIComponent(fields)}&limit=8`, "GET");
  if (!r.ok) {
    await log(env, { kind: "poll-failed", err: r.error });
    return;
  }
  for (const m of r.data.data || []) {
    if (m.caption !== undefined && (await store(env).get(`cap:${m.id}`)) !== (m.caption || "")) await store(env).put(`cap:${m.id}`, m.caption || "");
    for (const cm of (m.comments && m.comments.data) || []) {
      const ts = Date.parse(cm.timestamp);
      if (Date.now() - ts > WEEK) continue;
      const replied = ((cm.replies && cm.replies.data) || []).some((x) => x.username === auth.username);
      if (replied) continue; // already answered
      if (!findKeyword(cm.text)) continue;
      await handleComment(env, {
        id: cm.id, text: cm.text, username: cm.username || (cm.from && cm.from.username),
        fromId: cm.from && cm.from.id, mediaId: m.id, timestamp: ts, source: "poll",
      });
    }
  }
}

// ---------- your token ----------

// You paste a token into the Cloudflare secret IG_TOKEN. The bot checks it once, remembers which
// Instagram account it belongs to, and subscribes the account to comments and messages.
async function getAuth(env) {
  if (!env.IG_TOKEN) return null;
  const a = await store(env).get("auth");
  const fp = env.IG_TOKEN.slice(-12) + ":v1"; // changes when you paste a new token
  if (a && a.fp === fp) return { ...a, token: a.refreshed || env.IG_TOKEN };
  const det = await detectToken(env.IG_TOKEN, env.EXPECTED_USERNAME);
  if (!det) { await log(env, { kind: "token-unusable", hint: "token is wrong, expired, or belongs to another account than EXPECTED_USERNAME" }); return null; }
  const auth = { ...det, fp, refreshed_at: Date.now() };
  await store(env).put("auth", auth);
  await log(env, { kind: "token-detected", user: mask(auth.username), host: auth.host.includes("instagram") ? "instagram" : "facebook" });
  if (auth.host === IG_GRAPH) {
    const sub = await fetch(`${IG_GRAPH}/me/subscribed_apps?subscribed_fields=comments,messages,messaging_postbacks`, { method: "POST", headers: { Authorization: `Bearer ${env.IG_TOKEN}` } });
    await log(env, { kind: "subscribe", ok: sub.ok });
  } else {
    const sub = await ig({ ...auth, token: env.IG_TOKEN }, `/${auth.user_id}/subscribed_apps`, "POST", { subscribed_fields: ["comments", "messages", "messaging_postbacks"] });
    await log(env, { kind: "subscribe", ok: sub.ok, err: sub.error });
  }
  return { ...auth, token: env.IG_TOKEN };
}

function expectedName(expected) {
  return expected && expected !== PLACEHOLDER_USERNAME ? expected.replace(/^@/, "") : null; // placeholder = no check
}

async function detectToken(token, expectedRaw) {
  const expected = expectedName(expectedRaw);
  const h = { Authorization: `Bearer ${token}` };
  try {
    const me = await (await fetch(`${IG_GRAPH}/me?fields=user_id,username`, { headers: h })).json();
    if (me.username && (!expected || me.username === expected)) return { host: IG_GRAPH, user_id: String(me.user_id || me.id), username: me.username };
  } catch {}
  try {
    const aj = await (await fetch(`${GRAPH}/me/assigned_instagram_accounts?fields=id,username`, { headers: h })).json();
    const acct = ((aj && aj.data) || []).find((x) => !expected || x.username === expected);
    if (acct) return { host: GRAPH, user_id: String(acct.id), username: acct.username };
  } catch {}
  return null;
}

// Tokens from the Meta dashboard last 60 days. Once a week the bot swaps for a fresh one (it needs to be at least 24 hours old).
async function maybeRefresh(env) {
  const a = await store(env).get("auth");
  if (!a || a.host !== IG_GRAPH || !env.IG_TOKEN) return;
  if (Date.now() - (a.refreshed_at || 0) < WEEK) return;
  const cur = a.refreshed || env.IG_TOKEN;
  const j = await (await fetch(`${IG_GRAPH}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(cur)}`)).json();
  if (j.access_token) {
    await store(env).put("auth", { ...a, refreshed: j.access_token, refreshed_at: Date.now() });
    await log(env, { kind: "token-refreshed" });
  } else {
    await store(env).put("auth", { ...a, refreshed_at: Date.now() - WEEK + 24 * 3600 * 1000 }); // try again in a day
    await log(env, { kind: "token-refresh-failed", err: safeErr(j), hint: "if this repeats, make a new token and paste it into IG_TOKEN" });
  }
}

// ---------- helpers ----------

async function getCaption(env, auth, mediaId) {
  const cached = await store(env).get(`cap:${mediaId}`);
  if (cached !== null) return cached;
  const r = await ig(auth, `/${mediaId}?fields=caption`, "GET");
  const cap = r.ok ? r.data.caption || "" : "";
  if (r.ok) await store(env).put(`cap:${mediaId}`, cap);
  return cap;
}

async function ig(auth, path, method, body) {
  const res = await fetch((auth.host || IG_GRAPH) + path, {
    method,
    headers: { Authorization: `Bearer ${auth.token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { data = null; }
  if (!res.ok || (data && data.error)) return { ok: false, error: safeErr(data) || `HTTP ${res.status}` };
  return { ok: true, data };
}

// Short error text for the log. Never includes the token.
function safeErr(j) {
  if (!j) return "";
  const e = j.error || j;
  return [e.code, e.error_subcode, e.message || e.error_message || e.error_type].filter(Boolean).join(" ").slice(0, 300);
}

function mask(u) {
  return u ? u.slice(0, 2) + "***" : "?";
}

async function log(env, item) {
  await store(env).log({ t: new Date().toISOString(), ...item });
}

async function showLog(env) {
  const items = await store(env).readLog(60);
  return new Response(JSON.stringify(items, null, 1), { headers: { "Content-Type": "application/json" } });
}

async function health(env) {
  const auth = await getAuth(env);
  const body = auth
    ? { bot: "comment-dm-bot", connected: mask(auth.username), note: "Ready. Test it with a comment from another account, then open /log." }
    : { bot: "comment-dm-bot", connected: false, note: env.IG_TOKEN ? "IG_TOKEN is set but not working. Open /log. Make a new token and paste it into IG_TOKEN." : "Add the secret IG_TOKEN in the Cloudflare dashboard." };
  return new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } });
}
