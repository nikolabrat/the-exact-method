# Drop 1 prompts: use Claude or ChatGPT to run your bot

*Run on our own Instagram account, 7 Dec 2026.*

How to use these: copy a prompt, replace everything in [BRACKETS], paste it into Claude or ChatGPT. When a prompt says "paste my file", paste the whole text of `src/rules.js` below it. Never paste your tokens or secrets into any chat.

The AI can make mistakes. Prompt 7 checks your file before you save it. Use it every time.

---

## 1. Add a new keyword and link

**When to use:** you made a new Reel with a new keyword and want the bot to answer it.

```text
Below is my rules.js file for a comment-to-DM bot. Add one new keyword.

Keyword (uppercase, one word, letters and digits only): [KEYWORD]
What I give away (name): [NAME]
What is inside, in a few words: [WHAT]
Link (must start with https://): [LINK]

Do exactly this:
1. Add the keyword to KEYWORDS.
2. Add a block for it in GUIDES with name, what and link.
3. Change nothing else. Keep every comment in the file.
Give me the complete new file in one code block, so I can paste it over the old one. Then list in one line what you changed.

Here is my file:
[PASTE MY FILE]
```

**Example from our setup:**

```text
Keyword: LIMIT
Name: The Limit Fix
What is inside: the setup from the video, a ready-to-paste Haiku helper file
Link: https://example.com/the-limit-fix
```

---

## 2. Write the DM texts in my voice

**When to use:** the first setup, or when the messages sound like a robot.

```text
I run a comment-to-DM bot on Instagram. Rewrite the messages below in my voice.

My voice: [DESCRIBE IT IN 2-3 WORDS, e.g. friendly, short, a bit funny]
Here are 3 things I wrote that sound like me: [PASTE 3 SHORT EXAMPLES]
What I give away: [WHAT IT IS]

Hard rules:
- Every message must be under 640 characters. Count them.
- The last message (the delivery) must have NO link in the text. The link is on a button.
- Keep the words in {curly brackets} exactly as they are: {keyword} {name} {what} {account} {pointer}.
- Plain words. No hype. No em dashes.

Rewrite these 4 texts and show the character count after each:
1. INTRO_TEXT: [PASTE]
2. FOLLOW_TEXT: [PASTE]
3. NOT_FOLLOWING_TEXT: [PASTE]
4. DELIVERY_TEXT: [PASTE]
```

---

## 3. Write a pointer line for a post

**When to use:** the DM should say where to find what the Reel promised.

```text
Write one pointer line for my comment-to-DM bot. A pointer line is one short sentence in the last DM that tells the person where to find the thing my video promised.

My video's caption: [PASTE CAPTION]
What the video promised: [PROMISE]
Where it is in my guide (page, section or file name): [WHERE]

Rules: one sentence, under 200 characters, no link, no hype, plain words.
Give me the line, then the full entry for my POINTERS list in this shape:
{ kw: "[KEYWORD]", contains: "[2-4 WORDS FROM THE CAPTION]", text: "..." },
```

**Example from our setup:**

```text
Video promised: the setup that cuts a heavy AI limit problem
Where it is: section 03, The Setup (page 3)
Result: { kw: "LIMIT", contains: "limit", text: "The setup from the video is in section 03, The Setup (page 3): a ready-to-paste Haiku helper file." },
```

---

## 4. Read my log and tell me what is wrong

**When to use:** a test comment did not get a DM, or people say they got nothing.

```text
This is the /log page of my Instagram comment-to-DM bot (newest entry first). Tell me what is wrong and what I do next, in simple steps.

What the entries mean:
- sent: intro DM and public reply went out
- step2-follow: person tapped Send it, follow question sent
- not-following: person tapped "I'm following" but is not following yet
- follow-ok: follow step finished
- step3-delivered: the link card was sent (ok: true means it worked)
- dm-failed: Instagram refused the intro DM (read "err")
- poll-failed: the 2-minute check could not read my posts (usually the token)
- token-unusable / token-refresh-failed: the access token is wrong or expired
- webhook-rejected: the message did not match my app secret
- subscribe: the bot subscribed my account to comments and messages
- src "webhook" = instant path, src "poll" = backup path

What I did: [DESCRIBE THE TEST, e.g. "commented GUIDE from my second account at 14:05"]
What I expected: [WHAT SHOULD HAPPEN]
What happened: [WHAT YOU SAW]

Here is the log:
[PASTE THE LOG]
```

If the log is empty, say so in the prompt. An empty log after a test comment tells the AI a lot.

---

## 5. Explain an error in plain words

**When to use:** Cloudflare or Meta shows an error you do not understand.

```text
I set up a free comment-to-DM bot for Instagram. Cloudflare Workers runs the code, GitHub holds the files, and Meta's Instagram API sends the DMs.

I got this error. Explain it in simple words, tell me the most likely cause, and give me the exact clicks to fix it. If you are not sure, say so and tell me what to check first.

Where I saw it: [CLOUDFLARE BUILD LOG / CLOUDFLARE DASHBOARD / META APP DASHBOARD / MY /LOG PAGE / INSTAGRAM APP]
What I was doing: [WHAT YOU CLICKED OR DID]
The exact error text: [PASTE IT]

Do not ask me for my token or my app secret.
```

---

## 6. Translate my DM texts

**When to use:** your audience speaks another language.

```text
Translate the DM texts below into [LANGUAGE], the way a friendly native speaker would write to a follower on Instagram.

Rules:
- Keep the words in {curly brackets} exactly as they are, in English: {keyword} {name} {what} {account} {pointer}.
- Keep the \n marks where they are. They are line breaks.
- Keep emojis.
- Each text must stay under 640 characters.
- Do not add a link to any text.
- Give me the translated lines in the same format as I pasted, so I can paste them into my file.

[PASTE INTRO_TEXT, FOLLOW_TEXT, NOT_FOLLOWING_TEXT, DELIVERY_TEXT, PUBLIC_REPLIES AND BUTTONS FROM MY FILE]
```

Note: in `rules.js` the keyword itself stays the word your followers type.

---

## 7. Check my file before I save it

**When to use:** every time, before you press Commit changes.

```text
Check my rules.js file for mistakes before I upload it. It is the settings file of a comment-to-DM bot. Do not rewrite it. Only list problems and the fix for each.

Check these things:
1. Every word in KEYWORDS is UPPERCASE, one word, letters and digits only.
2. Every keyword in KEYWORDS has a block in GUIDES, and every GUIDES block has a keyword in KEYWORDS.
3. Every link starts with https:// and has no spaces.
4. DELIVERY_TEXT and every pointer line has no link in it.
5. Every text (INTRO_TEXT, FOLLOW_TEXT, NOT_FOLLOWING_TEXT, DELIVERY_TEXT) is under 640 characters even after the {curly brackets} are filled in. Count the worst case.
6. The words in {curly brackets} are only: keyword, name, what, account, pointer.
7. Quote marks, commas and brackets are balanced, so the file will not break.
8. Anything that looks like a secret or token in the file.

End with "OK to save" or "Fix these first".

[PASTE MY FILE]
```
