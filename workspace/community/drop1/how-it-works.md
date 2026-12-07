# Drop 1: Your own comment-to-DM bot

*Run on our own Instagram account, 7 Dec 2026.*

## What it does

You post a Reel and say "Comment GUIDE and I'll send it to you." Someone comments GUIDE. In our own tests the DM arrived about 20 seconds later. 

The DM flow has 3 steps:

1. **Intro with a button.** "Thanks for commenting GUIDE! Tap below and I'll send it over." The person taps "Send it".
2. **Follow check.** The bot asks if they follow you. If they already follow you, this step is skipped. If they tap "I'm following" but are not, the bot asks again (up to 2 times, then lets them through).
3. **Your link as a button card.** A short message and a button that opens your link. The link is on the button, not in the text.

Under the comment, the bot also posts a short reply like "Check your DMs".

## What it replaces

Tools like ManyChat do this for you and charge by the number of contacts. On 7 Dec 2026 ManyChat's pricing page showed a free plan (up to 1,000 contacts) and a Pro plan "from $15 a month", with the price rising as your contact list grows. Source: manychat.com/pricing. Prices change, so check the page before you decide.

Our bot does one job: keyword comment to DM. It has no drag-and-drop builder and no broadcasts. In return you own it and it costs nothing at small size.

## What it costs

- **Cloudflare Workers, free plan.** 100,000 requests a day. 5 cron triggers per account (the bot uses 1). Memory for the bot uses a SQLite Durable Object, which the free plan allows (limit: 100,000 rows written a day). Builds from GitHub: 3,000 build minutes a month.
- **Meta developer app.** Free.
- **GitHub.** Free.

A small account will not reach these. The limits that matter come from Instagram (see "Where it breaks").

## How the parts connect

Instagram → Meta webhook → your Worker → Instagram API sends the DM.

1. Someone comments under your post.
2. Meta sends a webhook (a short message) to your Worker's address, ending in `/webhook`.
3. The Worker checks the message is from Meta (using your app secret), looks for your keyword, and asks the Instagram API to send the intro DM.
4. When the person taps a button, Meta sends another webhook. The Worker sends the next step.

**The backup.** Every 2 minutes the Worker also looks at your newest posts and finds comments with a keyword that nobody answered. If a webhook was missed, the comment is answered within about 2 minutes. A comment is never answered twice.

## Where it breaks, and what to do

**Meta says "API access blocked", or your developer account needs confirming.** We hit this on 26 Nov. Meta flagged our developer account. The fix was to confirm the account at developers.facebook.com (follow what the page asks). We could not find this in Meta's docs, so treat it as our experience.

**Token expired or invalid.** The log shows `token-unusable`, `poll-failed` or an error with code 190. Make a new token in your Meta app and paste it into the `IG_TOKEN` secret. A token from the dashboard lasts 60 days. The bot renews it once a week by itself, but only while it keeps running.

**DMs do not arrive because a phone setting is off.** In Instagram: Settings, Messages and story replies, Message controls, Connected tools, turn on "Allow access to messages".

**The keyword does not match.** It must be a whole word. "guide", "Guide" and "GUIDE!" work. "guides" and "guidebook" do not.

**Webhooks do not arrive.** The log shows nothing right after a test comment, but 2 minutes later it appears with `src: "poll"`. Meta says your app must be set to Live to send webhooks. Check the app mode.

**Bad signature in the log.** The `META_APP_SECRET` secret is wrong. Copy it again from App settings, Basic.

**Instagram's limits on automated messages.**
- One private reply per comment. More messages are allowed only after the person answers (a button tap counts), within 24 hours of that answer.
- The private reply must go out within 7 days of the comment.
- 750 private replies an hour per account (posts and Reels).
- Someone who does not follow you gets the first DM in their Message Requests folder.

## Is this allowed?

It uses Meta's official Instagram API with your own account and a token you create yourself. It does not use your password and does not scrape anything. It only answers people who comment a keyword on your own posts, with one first message per comment. Meta can still change its rules or restrict an account, and we cannot promise it will never happen, so do not send things people did not ask for. We have run it on our own account since 25 Nov.
