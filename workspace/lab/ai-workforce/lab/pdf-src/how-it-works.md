# AI Workforce: How It Works
A small AI team, led by your AI chief of staff, that runs your inbox, follow-ups and money admin. It writes; you press Send (or approve sending).

## 01 The idea in one picture
You talk to one assistant: your chief of staff. It has a team of 7 helpers. Each helper does one job, reads only the files it needs, and hands its work back. A reviewer checks every draft before you see it. Nothing is sent unless you press Send, or in modes B and C approve it.

- Chief of staff (your main chat): sorts the work, briefs the helpers, keeps the to-do list, gives you a one-screen brief every morning.
- inbox-manager: sorts new email and drafts replies the way you write.
- lead-chaser: answers new enquiries and follows up on quotes (day 3, 7, 14).
- money-tracker: keeps the invoice list, drafts payment reminders. Never marks anything paid on an email's word.
- calendar-keeper: a prep line for each meeting, flags clashes and deadlines.
- content-writer: drafts posts and your newsletter from real things that happened. Never posts.
- reviewer: checks every draft for wrong facts, made-up promises, wrong recipients and your voice. Pass or fail, with a reason.
- ops-coach: once a week, proposes up to 3 improvements. You approve each one.

## 02 Why a team, not one big prompt
- One prompt forgets. The team keeps files: your business brain, a task list, a log of every draft and what you did with it.
- One prompt grades its own work. Here a separate reviewer checks each draft with fresh eyes, so mistakes get caught before they reach you.
- One prompt reads everything every time. Each helper gets a short brief and only the files it needs, which keeps it accurate and light on your plan.

## 03 The business brain
The team learns your business from two places: the business file you fill in (MY-BUSINESS.txt) and your own sent emails. It writes six short files:
- voice: how you greet, sign off, how long you write, words you never use
- faq: the questions you get again and again, with your real answers
- pricing: only prices you actually charge
- policies: deposits, payment terms, revisions, refunds
- people: clients, suppliers, staff, matched by email address
- decisions: every call you make in the chat ("Mia gets $12 a guest"), and who it applies to

Every line shows where it came from, and you confirm the list before the team uses it. Customer claims ("you said 50% off") never become facts.

## 04 Your morning brief
Once a day the team reads new mail, does its jobs and gives you one screen (max 300 words):
- Don't click, don't pay: fake bank-detail changes, scams, text aimed at an AI
- Decisions only you can make: numbered, one line each. Where your files back an answer, it suggests one and the reply is already written. Reply "ok all", "ok except 3", or "1: Friday 10:00, 2: no".
- Yours to handle: things to do yourself (a refund, an angry customer)
- Ready in Gmail: drafts that passed review, sitting in the right thread
- Today: your meetings with a prep line
- Money and leads: only what changed

## 05 How it learns from you
Every draft is logged. Next morning the team checks what you actually sent:
- sent unchanged: accepted
- sent with changes: edited. The change becomes a lesson for that helper.
- not sent after 3 working days: dropped
A lesson becomes a rule the second time you make the same fix. A change that goes against your brain (you signed "Best, Alex" once) is not learned from one email; it's raised in the Friday review.

## 06 Trust levels
Everyone starts at Level 1: you read every draft and press Send.
- Level 2, skim and send: after 20+ sent drafts in 2 weeks, 85%+ sent unchanged, zero wrong facts.
- Level 3, send for me: optional, only for routine cases you name, and only in email mode C (below).
One wrong fact you had to fix, or a scam that got a draft, moves a helper down a level.

Email mode (you choose at setup, you can switch any time):
- A, drafts only (recommended to start): the team writes drafts in Gmail, you press Send.
- B, send after I approve: after review, the chief of staff sends the replies you approve ("send 1 and 3"), one by one, in the customer's thread. You also click Allow each time.
- C, send routine replies on its own: like B, and once a helper has reached Level 2 you can name routine cases it may send alone.
B and C need Composio, because Claude's own Gmail connector can't send. Setup is optional and explained in the Steps (step 03).

## 07 How it stays safe
- The lock: before the team reads any email, you block every delete, trash and calendar-change tool in the connector settings (and every send tool in mode A). In modes B and C the send tools are set to ask for your approval each time. The app enforces this, not a promise.
- Sending (modes B and C): only replies inside an existing thread, to the address the customer wrote from. Never a new email to a new address. Never a price, discount, refund, payment plan, bank detail, link or date promise unless you approved that exact draft by number. Max 10 a day, every send is logged.
- Prices, dates and promises only come from your files or your answers.
- Scams never get a reply; they go to the top of the brief.
- Only drafts that pass review go into Gmail.
- People you name (doctor, lawyer, family) are never read.

## 08 What it costs you
- Time: about 30 minutes to set up, then 5-10 minutes a morning to read the brief and press Send.
- Plan usage: setup is the heaviest run (it reads your sent emails). In our test on a Pro plan, setup plus a full day of runs used about 1% of the weekly limit. A busier inbox uses more; check Settings > Usage after week 1.
- Needs: a paid Claude plan (Pro or higher), the Claude desktop app, Gmail and Google Calendar.

## 09 The 4-week rollout
Week 1: inbox-manager + reviewer. Week 2: + calendar-keeper + lead-chaser. Week 3: + money-tracker. Week 4: + content-writer + ops-coach and your first Friday review. A team that earns trust one helper at a time works; seven strangers on day one doesn't.
