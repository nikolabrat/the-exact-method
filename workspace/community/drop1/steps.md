# Drop 1 steps: from zero to a working test comment

*Run on our own Instagram account, 7 Dec 2026.*

**Time:** about 60 to 90 minutes the first time. You do not need a terminal. Everything is done in a web browser and the Instagram app.

**What you need:** the folder `comment-dm-bot.zip` from this drop, a phone with Instagram, and a second Instagram account to test with (a friend's account works).

Steps marked **UNVERIFIED** are ones we could not confirm in the official docs. Menu names change over time. If a button has a slightly different name, look for the closest one.

---

## 1. Accounts

1. Your Instagram account must be **professional** (Business or Creator). In the Instagram app: Settings, then "Account type and tools", then switch to a professional account. *(UNVERIFIED: exact menu names. Meta's docs only say the account must be professional.)*
2. Your Instagram account should be **public**. Meta's setup page says the account you add for tokens must be public.
3. Make a free GitHub account at github.com.
4. Make a free Cloudflare account at cloudflare.com.
5. Open developers.facebook.com and register as a developer with your Facebook login. *(UNVERIFIED: Meta's current registration screens. If Meta asks you to confirm your developer account, do it now. We were blocked on 26 Nov until we did.)*

## 2. Put the files on GitHub

1. Unzip `comment-dm-bot.zip` on your computer.
2. On GitHub, press **New repository**. Name it `comment-dm-bot`. Choose Private. Press **Create repository**.
3. On the empty repository page, press **uploading an existing file** (or the **Add file** menu, then **Upload files**).
4. Open the unzipped folder. Select everything **inside** it (`src`, `test`, `wrangler.jsonc`, `package.json`, `README.md`) and drag it into the browser. `wrangler.jsonc` must end up at the top level of the repository, not inside another folder. Browser uploads allow up to 100 files and 25 MB per file.
5. Write a commit message like "first upload" and press the green commit button. GitHub may call it **Commit changes** or **Propose changes**. Commit to the main branch.

## 3. Change two settings

1. In your repository, click `wrangler.jsonc`, then the pencil icon (Edit). *(UNVERIFIED: GitHub's edit button label, it is standard but we did not re-check it.)*
2. Change `VERIFY_TOKEN` to any random words, for example `blue-fox-seven-lamps`. Write them down. You need them in step 8.
3. Change `EXPECTED_USERNAME` to your Instagram username, without the @.
4. Leave `"name": "comment-dm-bot"` as it is.
5. Press **Commit changes**.
6. Open `src/rules.js` and edit it the same way: your keyword, your name, your link, your texts. Check it with prompt 7 from `prompts.md` first. Commit.

## 4. Connect GitHub to Cloudflare

1. In the Cloudflare dashboard open **Workers & Pages**.
2. Press **Create application**, then choose **GitHub**.
3. Log in to GitHub if asked and allow Cloudflare to read your `comment-dm-bot` repository.
4. Pick `comment-dm-bot` from the list.
5. The Worker name must be exactly `comment-dm-bot`. It must match the `name` in `wrangler.jsonc`, or the build fails. Leave the build command empty. The deploy command is `npx wrangler deploy` (that is the default).
6. Press **Save and Deploy**. Wait until the build says it worked. A first build can take a few minutes.
7. Your bot's address is `https://comment-dm-bot.<your-subdomain>.workers.dev`. Cloudflare shows it after the deploy. You can also see it in the Worker under **Settings**, **Domains & Routes**. Write it down. *(UNVERIFIED: how a brand new account first gets its subdomain. Cloudflare says accounts come with one and you can change it with **Change** next to "Your subdomain" on the Workers & Pages page.)*
8. Open the Worker, then **Settings**, then **Triggers**, then **Cron Triggers**. You should see `*/2 * * * *`. The free plan allows 5 cron triggers per account.

The Durable Object (the bot's memory) is created by the deploy. Nothing to click. The free plan allows SQLite Durable Objects.

## 5. Make the Meta app and your token

1. Go to developers.facebook.com, open **My Apps**, press **Create App**.
2. Choose the use case for **Instagram messaging and content** (Meta calls it "Manage messaging and content on Instagram", *UNVERIFIED: the exact name in the app creation screen*). If you see "Other", choose it and then app type **Business**.
3. Give it a name and your email, then continue.
4. In the left menu go to **Instagram**, then **API setup with Instagram login**. Pick this one, not the Facebook login version.
5. Press **Add all required permissions**. It adds `instagram_business_basic` and `instagram_business_manage_messages`.
6. Open **Permissions and features** in the left menu and add `instagram_business_manage_comments` too. Comments need it.
7. Under **Generate access tokens**, press **Add account**, log in to your Instagram account, and press **Generate token** next to it. Copy the token right away. Meta says dashboard tokens are valid for 60 days.
8. Open **App settings**, then **Basic**. Copy the **App secret**. *(UNVERIFIED: Meta's page only says the secret is here. Usually you press Show and may need to enter your password.)*

Keep the token and the app secret private. Never paste them into GitHub, a chat or a screenshot.

## 6. Give Cloudflare your two secrets

1. In Cloudflare: **Workers & Pages**, open `comment-dm-bot`, then **Settings**.
2. Under **Variables and Secrets** press **Add**.
3. Type: **Secret**. Name: `IG_TOKEN`. Value: your token.
4. Press **Add variable**. Type: **Secret**. Name: `META_APP_SECRET`. Value: your app secret.
5. Press **Deploy**.
6. Open your bot's address in a browser. You should see `"connected"` followed by your username with letters hidden. If not, open `/log` at the end of the address.

Do not create a normal variable with the same name as a secret. Cloudflare then deletes the secret. Secrets you add in the dashboard are not in your GitHub files. In our own setup they stay in place when a new version is deployed from GitHub. *(UNVERIFIED in Cloudflare's docs: they do not mention Git deploys on that page.)*

## 7. Turn on webhooks

1. In your Meta app, go back to **Instagram**, then **API setup with Instagram login**, then **Configure webhooks**.
2. **Callback URL:** your bot's address plus `/webhook`. Example: `https://comment-dm-bot.yourname.workers.dev/webhook`
3. **Verify token:** the random words from step 3.
4. Press **Verify and save**. It must succeed before you can subscribe to anything. If it fails, check that the address and the words are exactly right.
5. Subscribe to the fields `comments`, `messages` and `messaging_postbacks`. *(UNVERIFIED: how each field switch looks in the dashboard today.)*

## 8. Set the app to Live

Meta says the app must be **Live** to send webhooks.

1. In **App settings**, **Basic**, fill in what Meta asks for. Meta's page says the **Terms of Service URL** is required to go Live. *(UNVERIFIED: whether a Privacy Policy URL, icon or category are also required.)* A simple page on your website or a public page with your terms works.
2. Use the app mode switch in the toolbar at the top of the App Dashboard to go Live. Only the app admin can do this.

*(UNVERIFIED: Meta's docs say comment webhooks need Advanced Access, which needs App Review. Its overview also says Standard Access is enough if the app only serves your own account. We could not make these two statements agree. Our own app is Live and works. If webhooks do not arrive for you, the 2-minute check still answers comments within about 2 minutes.)*

## 9. The phone setting

On your phone, in Instagram: **Settings**, **Messages and story replies**, **Message controls**, then **Connected tools**, and turn on **Allow access to messages**. Without it the bot cannot send DMs.

## 10. Test it

1. Post anything, or use an old post. Use a post that is under 7 days old for the test comment.
2. From your **second account**, comment your keyword (for example `guide`).
3. Within a few seconds the second account should get the intro DM with a **Send it** button, and a reply under the comment. If the second account does not follow you, the DM may be in **Message Requests**.
4. Tap **Send it**. You get the follow question. Tap **I'm following** (follow first, or the bot asks again).
5. You get the delivery card with your button. Tap it. Your link opens.
6. Open `/log` on your bot's address. You should see, from the bottom up: `sent`, `step2-follow`, `follow-ok`, `step3-delivered`.

If the test account has no role on your Meta app and nothing arrives, add it under **App roles**, **Roles** as a tester and try again. *(UNVERIFIED: whether this is needed for a Live app.)*

---

## If it doesn't work

- [ ] **`/` says not connected.** The secret `IG_TOKEN` is missing, has a space at the end, or is expired. Make a new token (step 5.7) and paste it again, then press Deploy.
- [ ] **Build failed in Cloudflare.** The Worker name is not `comment-dm-bot`, or `wrangler.jsonc` is inside a folder instead of at the top of the repository.
- [ ] **Webhook "Verify and save" fails.** Callback URL must end with `/webhook`. Verify token must match `VERIFY_TOKEN` exactly. Open the bot's `/webhook` address in a browser: "Forbidden" is normal, "Not found" means a wrong address.
- [ ] **Log says "bad signature".** `META_APP_SECRET` is wrong. Copy it again from App settings, Basic. If it still fails, also add a secret `IG_APP_SECRET` with the Instagram app secret shown on the Instagram API setup page. *(UNVERIFIED: which of the two secrets Meta signs with for your app type. The bot accepts both.)*
- [ ] **Nothing in the log after a comment.** Wait 2 minutes. If it then shows with `"src": "poll"`, your webhooks are not arriving: check step 7 and step 8.
- [ ] **Log says `dm-failed`.** Read the error text. Check step 9 (phone setting), the token, and that the comment is under 7 days old. Paste the log into prompt 4.
- [ ] **No DM, but the log says `sent`.** Check the Message Requests folder of the test account. Check step 9.
- [ ] **Keyword ignored.** It must be a whole word, and it must be in `KEYWORDS` and `GUIDES`. Run prompt 7.
- [ ] **Meta says "API access blocked" or asks you to confirm your developer account.** Open developers.facebook.com and follow the confirmation it asks for.
- [ ] **It worked for weeks and then stopped.** The token probably expired. Make a new one and paste it into `IG_TOKEN`.

Still stuck? Paste the `/log` into prompt 4 or the error into prompt 5. Do not paste your token or app secret.
