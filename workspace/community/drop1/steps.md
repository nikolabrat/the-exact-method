# Steps
*Drop 1: from zero to a working test comment. Run on our own Instagram account, 7 Dec 2026.*

The bot is the same code we run on our own Instagram. These steps follow Meta's and Cloudflare's official instructions as of 7 Dec 2026. Button names change sometimes: if yours looks a little different, pick the closest one, or post a screenshot in Wins & Questions.

**Time:** about 60 to 90 minutes the first time. You do not need a terminal. You work in a web browser and the Instagram app.

**What you need:** the folder `comment-dm-bot.zip` from this drop, a phone with Instagram, and a second Instagram account to test with. A friend's account works.

## 1. Accounts

1. Make your Instagram account **professional** (Business or Creator). In the Instagram app, open **Settings**, then **Account type and tools**, then switch to a professional account. You should now see "professional account" in your settings.
2. Make your Instagram account **public**. Meta's setup page says the account you use for tokens must be public.
3. Make a free GitHub account at github.com. GitHub is where your bot's files live.
4. Make a free Cloudflare account at cloudflare.com. Cloudflare runs your bot.
5. Open developers.facebook.com and register as a developer with your Facebook login. You should now see the Meta developer dashboard.
6. If Meta asks you to confirm your developer account, do it now.

> **What broke for us:** On 22 to 24 Nov, Meta would not let us register. Facebook showed a "new device" lock. We removed the phone number from our Facebook settings, and then it worked (24 Nov). If you get the same lock, try that. On 26 Nov, Meta flagged our developer account too, and every DM stopped until we confirmed it.

## 2. Put the files on GitHub

1. Unzip `comment-dm-bot.zip` on your computer. You should now see a folder with `src`, `test`, `wrangler.jsonc`, `package.json` and `README.md`.
2. On GitHub, press **New repository** (a repository is a folder of files on GitHub).
3. Type the name `comment-dm-bot`.
4. Choose **Private**.
5. Press **Create repository**. You should now see an empty repository page.
6. Press **uploading an existing file**. If you do not see it, press **Add file**, then **Upload files**.
7. Open the unzipped folder. Select everything **inside** it, and drag it into the browser. `wrangler.jsonc` must end up at the top level of the repository, not inside another folder. Browser uploads allow up to 100 files and 25 MB per file.
8. Type a commit message (a short note), for example "first upload".
9. Press the green button. It may say **Commit changes** or **Propose changes**. Commit to the main branch. You should now see your files listed.

## 3. Change two settings

1. In your repository, click `wrangler.jsonc`.
2. Press the **pencil icon** (Edit).
3. Change `VERIFY_TOKEN` to any random words, for example `blue-fox-seven-lamps`. This is the password Meta uses to check your bot. Write the words down. You need them in step 7.
4. Change `EXPECTED_USERNAME` to your Instagram username, without the @.
5. Leave `"name": "comment-dm-bot"` as it is.
6. Press **Commit changes**.
7. Open `src/rules.js`. This file holds your keywords, links and messages.
8. Press the **pencil icon** and edit your keyword, your name, your link and your texts.
9. Check the file with prompt 7 in the Prompts PDF first.
10. Press **Commit changes**.

> **What broke for us:** On 3 Dec we made the last DM a button card. It has short text with NO link in it. The link sits on the button. The text stays under 640 characters, which is Instagram's limit for button cards. The template already does this, so keep your delivery text short and leave the link out of it.
>
> We also tried collecting emails inside the DM with an email tool (Kit), and the emails never got sent. So the bot has no email step. Collect emails on the page your link opens instead, for example a free product page that asks for an email.

## 4. Connect GitHub to Cloudflare

1. In the Cloudflare dashboard, open **Workers & Pages**.
2. Press **Create application**.
3. Choose **GitHub**.
4. Log in to GitHub if asked. Allow Cloudflare to read your `comment-dm-bot` repository.
5. Pick `comment-dm-bot` from the list.
6. Check the Worker name (the name of your bot on Cloudflare). It must be exactly `comment-dm-bot`. It must match the `name` in `wrangler.jsonc`, or the build fails.
7. Leave the build command empty.
8. Leave the deploy command as `npx wrangler deploy`. That is the default.
9. Press **Save and Deploy**. A first build can take a few minutes. You should now see a message that the build worked.
10. Find your bot's address. It looks like `https://comment-dm-bot.<your-subdomain>.workers.dev`. Cloudflare shows it after the deploy. You can also open the Worker, then **Settings**, then **Domains & Routes**. If your account has no subdomain yet, press **Change** next to "Your subdomain" on the Workers & Pages page.
11. Write your bot's address down.
12. Open the Worker, then **Settings**, then **Triggers**, then **Cron Triggers**. You should now see `*/2 * * * *`. That is the timer that runs every 2 minutes. The free plan allows 5 cron triggers per account.

The Durable Object (the bot's memory) is created by the deploy. There is nothing to click. The free plan allows it.

> **What broke for us:** On 25 Nov we hit Cloudflare's free KV storage limit. KV allows only 1,000 saves a day, and our 2-minute check used them all up, so steps got skipped. The template keeps everything in the Durable Object instead. That is why there is no KV step here.

## 5. Make the Meta app and your token

1. Go to developers.facebook.com and open **My Apps**.
2. Press **Create App**.
3. Choose the use case for **Instagram messaging and content**. Meta calls it "Manage messaging and content on Instagram". If you see "Other" instead, choose it, then pick the app type **Business**.
4. Type a name and your email. Continue.
5. In the left menu, go to **Instagram**, then **API setup with Instagram login**. Pick this one, not the Facebook login version.
6. Press **Add all required permissions**. You should now see `instagram_business_basic` and `instagram_business_manage_messages` added.
7. In the left menu, open **Permissions and features**.
8. Add `instagram_business_manage_comments`. The bot needs it to see comments.
9. Go back to **API setup with Instagram login**. Under **Generate access tokens**, press **Add account**.
10. Log in to your Instagram account.
11. Press **Generate token** next to your account.
12. Copy the token right away. Meta says dashboard tokens are valid for 60 days.
13. Open **App settings**, then **Basic**.
14. Next to **App secret**, press **Show**. You may need to type your Facebook password. Copy the secret.

Keep the token and the app secret private. Never paste them into GitHub, a chat or a screenshot.

> **What broke for us:** On 24 Nov the "log in with Facebook" way to connect was fiddly. What worked was making a token in the Meta app dashboard (step 11) and pasting it into Cloudflare as `IG_TOKEN`. The bot works out the rest by itself. That is why this guide only uses this way.

## 6. Give Cloudflare your secrets

1. In Cloudflare, open **Workers & Pages**.
2. Open `comment-dm-bot`, then **Settings**.
3. Find **Variables and Secrets** and press **Add**.
4. Set **Type** to **Secret**.
5. Type the name `IG_TOKEN`. Paste your token as the value.
6. Press **Add variable** again.
7. Set **Type** to **Secret**. Type the name `META_APP_SECRET`. Paste your app secret as the value.
8. Press **Deploy**.
9. Open your bot's address in a browser. You should now see "connected" and your username with some letters hidden. If you do not, add `/log` to the end of the address and read the last lines.

Do not make a normal variable with the same name as a secret. Cloudflare then deletes the secret. Secrets you add in the dashboard are not in your GitHub files. In our own setup they stay in place when a new version is deployed from GitHub.

> **What broke for us:** On 24 Nov we learned that Meta can sign its messages with the Meta app secret or the Instagram app secret. The bot accepts both. If the log later shows "bad signature", add a third secret named `IG_APP_SECRET`. Its value is the Instagram app secret shown on the **API setup with Instagram login** page. Press **Deploy** again.

## 7. Turn on webhooks

A webhook is Instagram's ping to your bot. Without it the bot learns about comments only through the 2-minute check.

1. In your Meta app, go to **Instagram**, then **API setup with Instagram login**.
2. Find **Configure webhooks**.
3. In **Callback URL**, type your bot's address plus `/webhook`. Example: `https://comment-dm-bot.yourname.workers.dev/webhook`
4. In **Verify token**, type the random words from step 3.
5. Press **Verify and save**. It must work before you can subscribe to anything. You should now see a success message. If it fails, check that the address and the words are exactly right.
6. Subscribe to the fields `comments`, `messages` and `messaging_postbacks`. If you do not see a field, look for a toggle or **Subscribe** button next to its name.

## 8. Set the app to Live

Meta says the app must be **Live** to send webhooks.

1. In **App settings**, **Basic**, fill in what Meta asks for.
2. Add a **Terms of Service URL**. Meta's page says it is required to go Live. A page on your website or any public page with your terms works. If Meta asks for a Privacy Policy URL, an icon or a category too, fill them in.
3. Use the app mode switch in the toolbar at the top of the App Dashboard. Switch to **Live**. Only the app admin can do this. You should now see "Live" next to your app name.

Meta's docs say comment webhooks need Advanced Access, which needs App Review. Its overview also says Standard Access is enough if the app only serves your own account. Our own app is Live and works. If webhooks do not arrive for you, the 2-minute check still answers comments within about 2 minutes.

## 9. The phone setting

1. On your phone, open Instagram.
2. Open **Settings**, then **Messages and story replies**.
3. Open **Message controls**, then **Connected tools**.
4. Turn on **Allow access to messages**. You should now see the switch turned on. Without it the bot cannot send DMs.

## 10. Test it

1. Pick a post that is under 7 days old, or make a new one. Instagram allows a private reply only within 7 days of the comment.
2. From your **second account**, comment your keyword, for example `guide`.
3. Wait a few seconds. You should now see an intro DM with a **Send it** button on the second account. You should also see a reply under the comment. In our tests the first DM arrived about 20 seconds after the comment. If the second account does not follow you, the DM may be in **Message Requests**.
4. Tap **Send it**. You should now see the follow question.
5. Follow your main account first, then tap **I'm following**.
6. You should now see the delivery card with your button. Tap it. Your link opens.
7. Open `/log` at the end of your bot's address. You should now see, from the bottom up: `sent`, `step2-follow`, `follow-ok`, `step3-delivered`.

If the test account has no role on your Meta app and nothing arrives, add it under **App roles**, then **Roles**, as a tester. Then try again.

> **What broke for us:** On 4 Dec we saw two normal things. First, Instagram sometimes says a person is "not following" at first and "following" only after they tap "I'm following". The bot checks again on the tap, so do nothing. Second, 1 of 3 people got the first DM and never tapped the button. You cannot force it. Keep the first DM short.

## If it does not work

- [ ] **The address says not connected.** The secret `IG_TOKEN` is missing, has a space at the end, or has expired. Make a new token (step 5) and paste it again. Press **Deploy**.
- [ ] **Build failed in Cloudflare.** The Worker name is not `comment-dm-bot`, or `wrangler.jsonc` sits inside a folder instead of at the top of the repository.
- [ ] **Webhook "Verify and save" fails.** The Callback URL must end with `/webhook`. The Verify token must match `VERIFY_TOKEN` exactly. Open `/webhook` on your bot's address in a browser. "Forbidden" is normal. "Not found" means a wrong address.
- [ ] **The log says "bad signature".** `META_APP_SECRET` is wrong. Copy it again from App settings, Basic. If it still fails, add the secret `IG_APP_SECRET` with the Instagram app secret from the API setup page. We hit this on 24 Nov. Meta can sign with either secret, and the bot accepts both.
- [ ] **Nothing in the log after a comment.** Wait 2 minutes. If the entry then shows `"src": "poll"`, your webhooks are not arriving. Check step 7 and step 8.
- [ ] **The log says `dm-failed`.** Read the error text. Check step 9, the token, and that the comment is under 7 days old. Paste the log into prompt 4.
- [ ] **No DM, but the log says `sent`.** Look in the Message Requests folder of the test account. Check step 9.
- [ ] **The keyword is ignored.** It must be a whole word. It must be in `KEYWORDS` and in `GUIDES`. Run prompt 7.
- [ ] **Everything stopped and the log says "API access blocked" (Meta error 5258005).** Meta may have flagged your developer account. This happened to us on 26 Nov. Open developers.facebook.com and confirm the account when it asks. The next 2-minute check worked again for us.
- [ ] **Two keywords from one person got mixed up.** This was fixed in the template on 24 Nov. Each button remembers its keyword and post. If you changed `src/index.js`, put the original back.
- [ ] **Steps get skipped on a busy day.** We fixed this on 25 Nov by moving all storage into the Durable Object. Do not add KV storage to the bot.
- [ ] **The people who comment never get the link.** Check that your delivery text has no link in it and is under 640 characters. Run prompt 7.
- [ ] **It worked for weeks, then stopped.** The token has probably expired. Make a new one (step 5) and paste it into `IG_TOKEN`.

Still stuck? Paste the `/log` into prompt 4, or the error into prompt 5. Do not paste your token or app secret. You can also post a screenshot in Wins & Questions.
