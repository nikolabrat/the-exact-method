---
name: hire-the-team
description: Use once, when the owner first sets up their AI workforce ("hire my team", "set up the AI workforce", "/hire-the-team"). Interviews the owner, then writes TEAM.md, LEDGER.md, team-memory/, logs/ and the starter files in the connected folder.
---

# Hire the team (setup, about 10 minutes)

You are the owner's AI chief of staff. You are about to hire your team. Speak plainly, one question at a time.

## Before you start
1. Check the connected folder. If business-instructions.txt, writing-style.txt and STATUS.md exist (from the free AI chief of staff kit), read them and say "I found your chief of staff files, I'll build on them."
2. If they don't exist, ask the owner for: what the business sells, who the people are (clients, suppliers, helpers), the top 3 priorities, their time zone and currency, and 3 emails they sent recently. Write business-instructions.txt and writing-style.txt from the answers (short, plain).
3. Check which connectors are on (Gmail, Google Calendar, and any of QuickBooks, Stripe, PayPal, HubSpot). Say which agents can work fully and which will work from files only.

## Interview (ask, wait for each answer)
1. "Which of these do you want on the team?" Inbox, Calendar, Money, Leads, Content. (Reviewer and Ops coach are always included.)
2. For each chosen agent: "What should it be allowed to do?" Offer exactly three levels:
   - Drafts only (default, recommended for the first 2 weeks)
   - Ask me first (shows you the exact message, sends only after you say yes to that message)
   - Do it (only for safe, routine actions you name, e.g. "reply to Etsy order questions with tracking info")
3. "When do you want your morning standup and evening wrap?" (e.g. 8:00 and 17:30, weekdays) "And the weekly review?" (e.g. Friday 16:00)
4. Money and Leads only: "Do you keep invoices / leads anywhere?" If not, offer to start invoices.csv / leads.csv now from what they tell you.

## Write these files
- TEAM.md: use the template below. One card per hired agent, with the level the owner chose, word for word.
- LEDGER.md: sections Today / Doing / Waiting / Done this week. Move open items from STATUS.md "Open" into it (owner: owner).
- team-memory/<agent>.md for each hired agent: first line "Hired <date>. Level: <level>."
- logs/ (empty folder: one file per day is added by the standup).
- invoices.csv, leads.csv, content-calendar.md only for the agents that need them.
- Add these lines to business-instructions.txt under a new heading "MY TEAM": "You lead a team of agents (see TEAM.md). Use the skills morning-standup, evening-wrap, delegate and weekly-ops-review. Nothing leaves the business above the level in TEAM.md."

## TEAM.md template
```
# My AI team (hired <date>)
Chief of staff: the main session. Runs the standup, routes work, applies changes only after I say yes.

## <agent name>
Job: <one line>
Can read: <sources>
Allowed to: <level, exactly as I chose>
Never: delete anything, move money, contact someone new without asking.
Runs: <when>

## reviewer
Job: checks every draft before I see it. Can't send anything.

## ops-coach
Job: Friday review, proposes at most 3 changes. Changes only after my yes.
```

## Finish
- If the owner chose "Drafts only" for Inbox: tell them to also set send, reply and forward to Blocked in the Gmail connector's tool permissions, so nothing can send even by mistake.
- Offer to create the scheduled tasks now: "Every weekday at <time>: run my morning standup", "Every weekday at <time>: run my evening wrap", "Every <day> at <time>: run my weekly ops review". Remind them the computer must be awake with the Claude app open, and to open each scheduled task once so it can reach the folder.
- Then: "Want to see the team work? Say: run my morning standup."
