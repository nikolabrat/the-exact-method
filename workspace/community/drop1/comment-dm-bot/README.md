# comment-dm-bot

A small bot you own. Someone comments a keyword on your Instagram post or Reel. The bot:

1. replies in their DMs with a message and a button (Send it),
2. checks that they follow you (people who already follow you skip this),
3. sends your link as a button card.

It also posts a short public reply under the comment ("Check your DMs").

It runs on Cloudflare Workers (free plan). It uses Meta's official Instagram API.

## The files

- `src/rules.js` is the only file you edit. Keywords, links and every message are there.
- `wrangler.jsonc` has two settings to change: `VERIFY_TOKEN` and `EXPECTED_USERNAME`.
- `src/index.js` is the bot itself. You do not need to touch it.
- `test/` are checks you can run on a computer. You do not need them to use the bot.

## Two secrets (set in the Cloudflare dashboard, never in a file)

- `IG_TOKEN`: the access token you generate in your Meta app dashboard for your own Instagram account.
- `META_APP_SECRET`: the app secret from your Meta app (App settings, Basic).

If the log shows "bad signature" and `META_APP_SECRET` is right, also add a secret named `IG_APP_SECRET` with the Instagram app secret from the Instagram API setup page.

## Pages your bot has

Open these in a browser: `https://comment-dm-bot.<your-subdomain>.workers.dev` plus

- `/` shows if the bot is connected.
- `/log` shows the last events. Usernames are hidden except the first 2 letters.
- `/webhook` is for Meta. You paste this address into Meta's webhook setup.

## Change what the bot says

Open `src/rules.js` on GitHub, press the pencil, edit, press Commit changes. Cloudflare publishes the new version by itself.

## Run the checks (optional, needs Node.js 20 or newer)

    node --import ./test/register.mjs test/e2e.mjs
    node test/final.mjs
    node test/keywords.mjs

`final.mjs` checks your messages against Instagram's rules (card text 640 characters at most, no link in the text, the button opens an https link).

## Where it stores things

Only in one Durable Object with SQLite storage (included in the Workers Free plan). There is no KV and no database to set up. The bot forgets handled comments after 30 days.

## Limits to know

- A private reply works within 7 days of the comment, and one per comment.
- The 2-minute check looks at your 8 newest posts and up to 50 comments each.
- The Meta access token lasts 60 days. The bot renews it by itself once a week while it keeps running.

The full setup is in steps.md. How it works and what to do when it breaks is in how-it-works.md.
