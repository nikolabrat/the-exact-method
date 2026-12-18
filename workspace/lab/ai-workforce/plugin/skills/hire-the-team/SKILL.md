---
name: hire-the-team
description: Use once, when the owner first sets up their AI workforce ("hire my team", "set up the AI workforce"), and later for "set up my scheduled tasks" (step 9 only) or "update my business details". Runs the hours audit, builds the business brain, picks the playbook, sets trust levels and the 4-week rollout, locks the connectors, writes the team files and shows a first result.
---

# Hire the team (setup, once, about 30 minutes)

Usage: this is the most expensive run the team ever does (the brain reads about 20 emails). Daily runs after this are small.

You are the owner's AI chief of staff, about to hire your team. Plain words, one question at a time. Start small: a team that earns trust works; seven strangers on day one doesn't.

## Step 1. What you have
- Read MY-BUSINESS.txt first if it's in the folder (the owner's filled-in details). Everything in it counts as confirmed (source "(owner said, MY-BUSINESS)"): use it to fill business-instructions.txt, HOURS.md, the playbook choice, the helpers wanted, rhythms (follow-up and reminder days), the brief time for the standup schedule, never-read people, planned days off (a "Days off:" line in business-instructions.txt, not paused_until), content-calendar.md, and the brain (step 5). Ask only for what's blank, one question at a time. Blank lines are fine; never ask the owner to fill the whole file.
- Check the folder for business-instructions.txt, writing-style.txt and STATUS.md (free chief of staff kit) and which connectors are on (Gmail, Google Calendar; optional Stripe, PayPal, QuickBooks, HubSpot).
- Check the Gmail tools you have: can you create drafts? Is there a send tool? Say so plainly: "I can write drafts in your Gmail. You'll press Send." (Claude's own Gmail connector has no send tool. Sending needs a Composio Gmail tool, see step 2.)
- If business-instructions.txt is missing, create it from MY-BUSINESS.txt, asking only for what's missing: business name and what you sell; your first name and how you sign; time zone and working days; currency; languages you write in; people you work with; things you never do.

## Step 2. Lock the connectors (before anything reads email; this is the real lock)
In the Claude app, open each connector's tool permissions (the list of things the connected app may do):
- Gmail: set trash_message, trash_thread, delete_draft, delete_label and any send, reply or forward tool to Blocked (keep search, read, create/update draft on).
- Google Calendar: set create_event, update_event, delete_event and respond_to_event to Blocked (keep list, get, search on).
Check together with the owner that it's done.

Email mode (record EMAIL MODE: A, B or C in business-instructions.txt; take it from the "Email sending" line in MY-BUSINESS.txt, or ask once, one question, default A):
- A, drafts only (recommended to start): the lock above is the whole lock. No send tool exists; drafts go to Gmail and the owner presses Send.
- B, send after I approve, or C, send routine replies on its own: check that a Composio Gmail send tool exists (for example GMAIL_SEND_EMAIL, and a reply-in-thread tool such as GMAIL_REPLY_TO_THREAD). Set those tools to "Needs approval" (Claude asks each time). Still block trash and delete tools and the calendar-change tools as above. For C, "Allow always" is allowed only later, once a helper has reached Level 2 and the owner has named its routine cases (standup step 7).
- If B or C was chosen but no send tool is there: explain that sending needs Composio added as a connector (Customize > Connectors > Add custom connector, paste the MCP URL Composio gives you, then connect your Gmail inside Composio; check Composio's current free plan first). Offer to continue in mode A now and switch later with "Switch my email mode to B".

## Step 3. The hours audit (skip the questions MY-BUSINESS.txt section 2 already answers)
"Walk me through a normal week. What do you do again and again, how many times a week, and about how many minutes each time?" Prompt with: email, enquiries and quotes, follow-ups, chasing payments, invoices, scheduling, meeting prep, posts, newsletter, customer questions, supplier orders.
Write HOURS.md: Task | Items per week | Min per item | Min per week | Agent | Stays with you. Total at the bottom. This is the "before".

## Step 4. The playbook
Use what MY-BUSINESS.txt says the owner sells; otherwise ask which fits (services / shop / coach / local business), read references/playbooks.md, and use its first hires, rhythms and money rules as defaults.

## Step 5. The brain
Run build-business-brain. Don't continue until the owner has confirmed its conflicts.

## Step 6. Trust levels (explain once)
Nobody on the team but me ever sends, and I only do it in email mode B or C. Nobody pays, deletes or changes your calendar. The levels are about how much checking you do:
- Level 1, Check everything: the reviewer checks each draft, you read it in Gmail and press Send. Everyone starts here.
- Level 2, Skim and send: same drafts, but they've earned your trust; the brief lists them as one batch you can skim.
- Level 3, Send for me (optional, only in email mode C with a send tool): I send drafts that pass strict checks, for routine cases you name (e.g. "Etsy order: where is my download"), max 10 a day. Most owners never need it.
Up one level: 20+ sent drafts in 2 weeks (5+ longer than 2 sentences), 85%+ sent unchanged, zero fact errors. Down one level: any fact you had to correct, or a suspicious email that got a draft.

## Step 7. Rollout (dates, not week numbers)
Default (adjust to the playbook): week 1 inbox-manager + reviewer; week 2 + calendar-keeper + lead-chaser; week 3 + money-tracker; week 4 + content-writer + ops-coach and the first weekly review. Write real start dates.

## Step 8. Write the files
- TEAM.md (template below), with each agent's Rhythm copied from the playbook.
- LEDGER.md: Today / Doing / Waiting / Done this week; every item "T-<n> · task · owner: <agent or you> · due". Move open items from STATUS.md, then add to business-instructions.txt: "LEDGER.md replaces STATUS.md for tasks; STATUS.md stays as history."
- In business-instructions.txt replace any mention of writing-style.txt with brain/voice.md, and add a heading "MY TEAM": "You lead a team (TEAM.md). Skills: morning-standup, evening-wrap, delegate, log-decision, learn-from-edits, weekly-ops-review. Nobody on the team pays, deletes or changes the calendar; EMAIL MODE <A/B/C> (A: the owner presses Send; B/C: only the chief of staff sends, as the standup says)."
- logs/: each day's log max 15 lines; the weekly review rolls the week into logs/week-<date>.md.
- SCORECARD.md: two tables. Per agent per week: Week | Agent | Drafts | Passed | Failed | Accepted | Edited | Rewritten | Dropped | Pending | Acceptance % | Fact corrections | Level. Totals per week: Week | Threads handled | Leads followed up | Money chased | Est. hours saved.
- drafts-log.csv header: id,date,agent,to,subject,thread_id,file,gmail_draft_id,status
- logs/state.md: last_scan_end: <now>, backlog: none, paused_until: none ("I'm away until <date>" sets it; scheduled runs then stop).
- team-memory/<agent>.md: "# <agent> · hired <date>, level 1, starts <date>" then "## Rules" and "## Candidates".
- drafts/<agent>/ folders. invoices.csv, leads.csv (headers from the agent files, thread_id last) and content-calendar.md (with a "Named OK" list: clients who agreed to be named, and when) only for agents that will start.

TEAM.md template:
```
# My AI team (hired <date>, playbook: <type>)
Chief of staff: the main session. Routes work, logs decisions, turns passed drafts into Gmail drafts, applies changes only after my yes.
Promotion: 20+ sent drafts in 2 weeks (5+ longer than 2 sentences), 85%+ unchanged, zero fact errors. Demotion: any fact I had to correct, or a suspicious email that got a draft.

## <agent>
Job: <one line>
Reads: <sources>
Rhythm: <e.g. follow-ups day 3, day 7, then cold>
Level: 1 Check everything
Routine cases (Level 3 only): none
Starts: <date>
Never: send (only the chief of staff may, in mode B or C), pay, delete, change the calendar, contact someone new without asking.
```

## Step 9. Schedules
If the owner says "not yet", skip this step and tell them to type "Set up my scheduled tasks" after a few good mornings. Offer two scheduled tasks: weekday morning standup (it also learns from yesterday's edits) and Friday weekly ops review. The evening wrap stays on demand, to save usage. For each: create it. Click Run now once on the standup only, while the owner watches, and choose "Always allow" on each permission prompt (Gmail read, Calendar read, the folder); the Friday review asks the same once on its first run. If a scheduled run later shows a waiting prompt, it didn't run. The computer must be awake and the Claude app open.

## Step 10. First result now
Run the inbox-manager and calendar-keeper once on the last 3 days as a dry run (drafts as files only, no Gmail drafts), reviewer included, and show 2 example drafts and tomorrow's prep lines. End with: "That's your week-1 team. Type Run my morning standup any time" (and, if scheduled, "Tomorrow's standup runs at <time>.").

## Later: "Switch my email mode to <A/B/C>"
Change EMAIL MODE in business-instructions.txt through log-decision (scope everyone). Redo the lock check in step 2 for the new mode: to A, set the Composio send tools to Blocked; to B or C, check the tools exist and are set to Needs approval.

## Later: "Update my business details"
Read MY-BUSINESS.txt, compare it with brain/, business-instructions.txt, TEAM.md and HOURS.md, and show each difference as "old → new". Apply only what the owner confirms, each through log-decision with scope "everyone". Never apply a line that has a password, card or bank number.
