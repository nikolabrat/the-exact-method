# How it works
*A free guide from The Exact Lab (Drop 1). Our own bot, live on our Instagram account since 25 Nov 2026. Checked 9 Dec 2026.*

> This guide shows what the bot does, what it costs and what broke while we built it. The bot files, the prompts and the full setup are in The Exact Lab (last page).

## What it does

You post a Reel and say "Comment GUIDE and I'll send it to you." Someone comments GUIDE. In our own tests the first DM (direct message) arrived about 20 seconds later.

The DM has 3 steps:

1. **Intro with a button.** "Thanks for commenting GUIDE! Tap below and I'll send it over." The person taps "Send it".
2. **Follow check.** The bot asks if they follow you. If they already follow you, this step is skipped. If they tap "I'm following" but are not, the bot asks again. It asks up to 2 times, then lets them through.
3. **Your link on a button.** A short message and a button that opens your link. The link sits on the button, not in the text.

Under the comment, the bot also posts a short reply like "Check your DMs".

## What it replaces

Tools like ManyChat do this for you and charge by how many people you talk to each month. On 9 Dec 2026, ManyChat's plans for new accounts (made on or after 2 March 2026) were: Free for up to 25 active contacts a month (people who interact with your automations), Essential $17 a month ($14 a month if you pay yearly) for 250, and Pro $39 a month ($29 a month if you pay yearly) for 2,500. Each extra contact costs more. Accounts made before 2 March 2026 may still be on ManyChat's older plans. Source: manychat.com/pricing. Prices change, so check the page before you decide.

Our bot does one job: a keyword comment gets a DM. It has no drag-and-drop builder and no mass messages. You own it, and at small size it costs nothing.

## What it costs

- **Cloudflare Workers, free plan.** Cloudflare runs your bot for you. You get 100,000 requests a day. You get 5 cron triggers (timers) and the bot uses 1. The bot's memory is a Durable Object (Cloudflare's built-in memory) with SQLite storage. The free plan allows it, up to 100,000 rows saved a day. Builds from GitHub: 3,000 build minutes a month.
- **Meta developer app.** Free.
- **GitHub.** Free. It holds your bot's files.

A small account will not reach these limits. The limits that matter come from Instagram (see "Instagram's own limits").

## How the parts connect

Instagram sends a webhook (Instagram's ping to your bot) to your Worker (the small program Cloudflare runs). The Worker uses the Instagram API (the way programs talk to Instagram) to send the DM.

1. Someone comments under your post.
2. Meta sends a webhook to your Worker's address, which ends in `/webhook`.
3. The Worker checks the ping really came from Meta, using your app secret (a password for your Meta app). It looks for your keyword. It sends the intro DM.
4. When the person taps a button, Meta sends another webhook. The Worker sends the next step.

**The backup.** Every 2 minutes the Worker also looks at your newest posts. It finds keyword comments nobody answered yet. If a webhook was missed, the comment is still answered within about 2 minutes. A comment is never answered twice.

## What broke for us, and the fix

This is our real log from 22 Nov to 4 Dec. Each problem is fixed in the template. You will not hit most of them. Read this so you know the fix if you do.

**1. Meta would not let us register as a developer (22 to 24 Nov).** Facebook showed a "new device" lock. We removed the phone number from our Facebook settings. Then it worked (24 Nov). If you get the same lock, try that.

**2. The "log in with Facebook" way to connect was fiddly (24 Nov).** What worked: make a token (a password-like key) in the Meta app dashboard, and paste it into Cloudflare as `IG_TOKEN`. The bot works out the rest by itself. That is why the template only uses this way.

**3. Meta can sign its pings with two different secrets (24 Nov).** One is the Meta app secret. The other is the Instagram app secret. The bot accepts both. If the log shows "bad signature", add `IG_APP_SECRET` (the full setup in The Exact Lab shows how).

**4. Replies got mixed up when one person commented two keywords (24 Nov).** Now each button remembers its keyword and its post. This is already in the template.

**5. Cloudflare's free storage ran out (25 Nov).** The free storage called KV allows only 1,000 saves a day. Our 2-minute check used them all up, so steps got skipped. We moved everything into the Durable Object. This is already in the template. It is why you will not see a KV step.

**6. Collecting emails inside the DM did not work (25 Nov).** We tried an email tool (Kit). The emails never got sent. We took emails out of the bot. Collect emails on the page your link opens instead. For example, a free product page that asks for an email.

**7. Every DM stopped (26 Nov, evening).** The log said "API access blocked" (Meta error 5258005). Meta had flagged our developer account. We opened developers.facebook.com and confirmed the account when it asked. The next check, 2 minutes later, worked again.

**8. The last DM is a button card (3 Dec).** It has short text with NO link in it. The link sits on the button. The text stays under 640 characters, which is Instagram's limit for button cards. The template already does this.

**9. Instagram says "not following" at first (4 Dec).** Sometimes Instagram says a person is not following. Then it says "following" only after they tap "I'm following". That is normal. The bot checks again when they tap.

**10. 1 of 3 people never tapped the button (4 Dec).** They got the first DM and did nothing. This is normal. You cannot force it. Keep the first DM short.

**11. Speed.** In our tests the first DM arrived about 20 seconds after the comment.

## Instagram's own limits

- One private reply per comment. More messages are allowed only after the person answers (a button tap counts), within 24 hours of that answer.
- The private reply must go out within 7 days of the comment.
- 750 private replies an hour per account (posts and Reels).
- Someone who does not follow you gets the first DM in their Message Requests folder (the inbox for strangers).
- The keyword must be a whole word. "guide", "Guide" and "GUIDE!" work. "guides" and "guidebook" do not.
- The Meta token lasts 60 days. The bot renews it once a week by itself, but only while it keeps running.

## Is this allowed?

It uses Meta's official Instagram API with your own account and a token you make yourself. It does not use your password. It does not scrape (copy data from) anything. It only answers people who comment a keyword on your own posts, with one first message per comment. Meta can still change its rules or restrict an account, and we cannot promise it never will. Do not send things people did not ask for. We have run it on our own account since 25 Nov.


## Where this guide stops

This guide explains the bot. It does not give you the bot itself or the setup. Those are Drop 1 in The Exact Lab, my community on Skool:

- **7 prompts for your bot.** Paste them into Claude to change your keyword, your messages and your link. You fill in the [brackets].
- **Step-by-step setup (9 pages).** From an empty Meta developer account to your first DM, written for people who don't code.
- **The bot files.** The ready template to upload to GitHub. You only edit one file.

Every week the Lab gets one new AI setup that I run myself first, written up so you can copy it.

Joining is free. The full drops are in the paid part: $7 a month for founding members until 20 Dec 2026, and you keep that price as long as you stay. After that it's $12 a month.

> **Join The Exact Lab here:** https://www.skool.com/the-exact-lab-8575/about
