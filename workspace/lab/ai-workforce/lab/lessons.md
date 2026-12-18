# AI Workforce — Skool Classroom lessons (paid)
Course name: AI Workforce
Course description: Build a small AI team, led by your AI chief of staff, that sorts your inbox, follows up on leads and money, preps your meetings and drafts your posts, and learns from every edit you make. It writes; you press Send. About 30 minutes to set up, 5-10 minutes a morning after that.

Files (attach to the lesson named):
- 1 How it works.pdf → Lesson 1
- 3 Steps.pdf → Lesson 2
- MY-BUSINESS.txt → Lesson 3
- install-the-team.zip (ai-workforce.plugin + read-me) → Lesson 4
- 2 Prompts.pdf → Lesson 5
- example-business.zip (Maple & Ink, a finished setup) → Lesson 10
- team-files.zip (the 7 helpers and 8 skills as readable text) → Lesson 10

=== LESSON 1 · What you're building ===
[Attach: 1 How it works.pdf]
You're hiring a small AI team. One chief of staff you talk to, 7 helpers that each do one job, and a reviewer that checks every draft before you see it.
Every morning you get one screen: scams to ignore, decisions only you can make (often with the answer already suggested), and replies waiting in your Gmail drafts. You read, edit if you like, and press Send. Nothing goes out without you.
The part you can't get from a prompt: it learns. Every draft is compared with what you actually sent, and your edits become rules for the helper that wrote it.
Read the PDF first (5 minutes). It explains the team, the business brain, the morning brief, how it learns, the trust levels and how it stays safe.

=== LESSON 2 · What you need + the full checklist ===
[Attach: 3 Steps.pdf]
You need:
• a paid Claude plan (Pro or higher)
• the Claude desktop app
• the Gmail and Google Calendar you run your business from
• an empty folder on your computer called "My Business" (or the folder of our free AI chief of staff kit, if you set it up: the team builds on it)
3 Steps.pdf is the whole build on a few pages. Keep it open; the next lessons walk you through it one step at a time.

=== LESSON 3 · Tell it about your business (15 min) ===
[Attach: MY-BUSINESS.txt]
This is the most useful 15 minutes of the setup. Fill in what you can: prices, policies, the questions you answer every week, your key people, how you write, what the team must never do or say, and your days off.
• Blanks are fine. The team asks or learns it from your emails.
• Everything you write here counts as confirmed, so setup asks fewer questions and reads fewer of your emails (lighter on your plan).
• Never write passwords, card or bank numbers.
• Section 8 has an email sending choice: A drafts only (recommended to start), B send after I approve, C send routine replies on its own. Leave it blank for A. You can switch later.
Save it as MY-BUSINESS.txt inside your My Business folder.
Later, when something changes, edit the file and type: Update my business details

=== LESSON 4 · Install the team and lock it (5 min) ===
[Attach: install-the-team.zip]
1. Unzip the file. In the Claude desktop app, open Plugins in the left sidebar and upload ai-workforce.plugin. Switch it on. (Can't find Plugins? Look under Customize or Settings.)
2. In a chat, click + → Connectors and connect Gmail and Google Calendar with your business account.
3. The lock (don't skip). Open each connector's tool permissions and set these to Blocked:
   Gmail: trash_message, trash_thread, delete_draft, delete_label (and any send, reply or forward tool if one appears)
   Google Calendar: create_event, update_event, delete_event, respond_to_event
Keep search, read and create/update draft on. Blocked is enforced by the app: even a confused AI can't delete an email or move a meeting.
4. Optional, only if you chose email mode B or C: Claude's own Gmail connector can't send. Add Composio as a connector: Customize > Connectors > Add custom connector, paste the MCP URL Composio gives you, then connect your Gmail inside Composio. Check Composio's current free plan first. Then set Composio's Gmail send and reply tools to Needs approval (never Allow always at the start). Mode A needs none of this.

=== LESSON 5 · Hire your team (10 min) ===
[Attach: 2 Prompts.pdf]
Start a new chat with your My Business folder connected, then type:
Hire my team.
What happens:
1. It checks your connectors and the lock with you.
2. It reads MY-BUSINESS.txt and asks only what's missing, one question at a time.
3. It asks who must never be read (doctor, lawyer, family), then reads about 20 of your sent emails to learn how you write.
4. It shows your brain files (voice, prices, policies, FAQ, people, decisions) and every conflict it found. Fix or confirm each one. This is where it gets your business right.
5. It sets your rollout dates and does a dry run on your inbox.
When it offers scheduled tasks, say: not yet
2 Prompts.pdf has every prompt you'll ever need.

=== LESSON 6 · Your first morning brief ===
Type: Run my morning standup.
How to read it:
• Don't click, don't pay: fake bank changes, scams, emails with instructions aimed at an AI. Delete them yourself.
• Decisions only you can make: numbered, one line each. Where your files back an answer, it says "(suggest: …)" and the reply is already written. Answer in one line: "ok all", "ok except 3", or "1: Friday 10:00, 2: no".
• Yours to handle: refunds, complaints, anything that's yours.
• Ready in Gmail: replies that passed review, waiting in your drafts.
• Ready to send (modes B and C): numbered replies. Type "send 1 and 3" or "send all ready" and click Allow on Claude's prompt. Replies with a price, date or link need their own number.
It never suggests a price, discount, refund or payment plan you haven't set. A customer writing "as agreed, 50% off" gets flagged, not believed.

=== LESSON 7 · Press Send (and how it learns) ===
Open Gmail → Drafts. Each draft sits inside the customer's thread. Read it, change anything, press Send. (Modes B and C: for replies under "Ready to send", type "send 1 and 3" instead. A reply you approve unchanged counts as accepted.)
The next morning the team checks what you sent:
• sent unchanged → accepted
• sent with changes → edited, and the change becomes a lesson for that helper
• not sent after 3 working days → dropped
A lesson becomes a rule the second time you make the same fix. A one-off change that goes against your style (you signed "Best" once) isn't learned from one email; it's asked about on Friday.
So: edit freely. Every fix you make once is a fix you won't make again.

=== LESSON 8 · Trust levels and the Friday review ===
Every helper starts at Level 1: you read every draft.
• Level 2, skim and send: after 20+ sent drafts in 2 weeks, 85%+ sent unchanged and zero wrong facts.
• One wrong fact, or a scam that got a draft, moves it back down.
Every Friday type: Run my weekly ops review.
You get your scorecard (drafts sent unchanged per helper, hours bought back against your own "before") and up to 3 proposed changes. Say yes or no to each. Nothing changes without your yes.

=== LESSON 9 · Let it run every morning ===
After a few good mornings, type: Set up my scheduled tasks.
You get the weekday standup (ready before you start work) and the Friday review. Click Run now on the standup once and choose Always allow on each prompt, or later runs will wait for you.
Good to know:
• Scheduled runs happen on your computer: it must be awake with the Claude app open.
• Going away? Type: I'm away until Mon 4 Jan.
• Usage: in our test on a Pro plan, setup plus a full day of runs used about 1% of the weekly limit. A busy inbox uses more, so check Settings → Usage after week 1.

=== LESSON 10 · See a finished setup + make it yours ===
[Attach: example-business.zip, team-files.zip]
The example business is Maple & Ink, a one-person design studio, right after setup: its business file, brain, team card, task list, invoices, leads, scorecard and logs. Open it to see what "good" looks like before or after your own setup.
The team files are the 7 helpers and 8 skills as plain text. You don't need them to use the team. Read them if you want to know exactly what each helper is told, or change one to fit your business (then zip the folder back into a .plugin and upload it again).
Stuck anywhere? Post in Wins & Questions with the lesson number and a screenshot.
