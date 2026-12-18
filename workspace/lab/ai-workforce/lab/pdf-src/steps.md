# AI Workforce: Build It Step by Step
From zero to your first morning brief in about 30 minutes. Do the steps in order.

## 00 Before you start
- A paid Claude plan (Pro or higher).
- The Claude desktop app (Mac, Windows or Linux), signed in.
- The Gmail and Google Calendar accounts you run your business from.
- A folder on your computer for the team's files. Make a new empty one called "My Business". If you already use our free AI chief of staff kit, use that folder: the team builds on its files.

## 01 Fill in your business file (15 min)
Open MY-BUSINESS.txt (Lesson 3). Fill in what you can (including the email sending line in section 8: A, B or C; leave it for A): your prices, policies, the questions you answer again and again, your key people, how you write, and what the team must never do. Leave anything blank; the team asks or learns it from your emails. Never write passwords, card or bank numbers.
Save it as MY-BUSINESS.txt inside your My Business folder.

## 02 Install the team (2 min)
Unzip "install-the-team.zip" (Lesson 4). In the Claude desktop app, open Plugins in the left sidebar and upload ai-workforce.plugin. Switch it on.
(Can't find Plugins? Look under Customize or Settings. The menus move between app versions.)

## 03 Connect Gmail and Google Calendar (3 min)
In a chat, click + and open Connectors. Connect Gmail and Google Calendar with your business account. A connector is a link between Claude and one of your apps.
Check the account: it must be the one your customers email, not a personal one.

Optional, only for email mode B or C: Claude's own Gmail connector can't send. To let the team send, add Composio as a connector: open Customize > Connectors > Add custom connector, paste the MCP URL Composio gives you, then connect your Gmail inside Composio. Check Composio's current free plan first. Skip this for mode A.

## 04 Lock it (2 min, don't skip)
Open each connector's tool permissions (click it in Connectors to see its list of actions) and set these to Blocked:
- Gmail: trash_message, trash_thread, delete_draft, delete_label, and any send, reply or forward tool if one appears.
- Google Calendar: create_event, update_event, delete_event, respond_to_event.
Keep search, read and create/update draft on. Blocked means Claude can't do it, even by mistake. The chief of staff checks this with you in step 6.
Mode B or C: set Composio's Gmail send and reply tools (for example GMAIL_SEND_EMAIL, GMAIL_REPLY_TO_THREAD) to Needs approval, so Claude asks every time. Don't set them to Allow always.

## 05 Open the team's chat
Start a new chat with your My Business folder connected (choose it when Claude asks for a folder). This is where your chief of staff lives. Use this same chat, or a new one with the same folder, every day.

## 06 Hire your team (10 min)
Type: Hire my team.
The chief of staff:
1. checks your connectors and the lock
2. reads MY-BUSINESS.txt and asks only what's missing, one question at a time
3. works out where your hours go (your "before")
4. reads about 20 of your sent emails to learn your voice (10 if your business file is full), after asking who must never be read
5. shows you your brain files and every conflict it found. Fix or confirm each one.
6. picks your rollout dates and writes the team's files into your folder
7. runs a dry run on your inbox and shows you the result
When it offers scheduled tasks, say "not yet". You'll add them in step 10, once you've seen a few mornings.

## 07 Your first morning brief
Type: Run my morning standup.
Read it top to bottom:
- Don't click, don't pay: delete those emails yourself.
- Decisions: answer in one line. "ok all" accepts every suggestion, "ok except 3" all but one, or answer by number.
- Yours to handle: do these yourself.
- Ready in Gmail: drafts waiting for you.
- Ready to send (modes B and C): numbered replies. Type send 1 and 3, or send all ready, then click Allow on Claude's prompt.

## 08 Read, edit, press Send
Open Gmail, then Drafts. Each draft sits inside the customer's email thread. Read it. Change anything you like, then press Send. Your edits are how the team learns: the next standup compares each draft with what you sent.
The first time, check that the drafts sit in the right thread and end with your normal sign-off.

## 09 Your daily routine (5-10 min)
1. Run my morning standup (or let the schedule do it).
2. Read the brief, answer the decisions in one line.
3. Gmail, Drafts: read, edit, Send.
Things change? Edit MY-BUSINESS.txt and type "Update my business details". Going away? Type "I'm away until Mon 4 Jan."

## 10 Let it run on its own (after a few good mornings)
Type: Set up my scheduled tasks.
You get two: the weekday morning standup (ready before you start work) and the Friday review. Click Run now on the standup once and choose Always allow on each prompt, or later runs will wait for you.
Scheduled runs happen on your computer: it must be awake with the Claude app open.

## 11 Every Friday
Run my weekly ops review. You see your scorecard (drafts sent unchanged per helper, hours bought back) and up to 3 proposed changes, including which helpers earned the next trust level. Say yes or no to each.

## Stuck?
Post in Wins & Questions with the step number and a screenshot.
