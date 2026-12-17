---
name: hire-the-team
description: Use once, when the owner first sets up their AI workforce ("hire my team", "set up the AI workforce"). Runs the hours audit, builds the business brain, picks the playbook for their type of business, sets each agent's trust level, plans the 4-week rollout and writes all the team files.
---

# Hire the team (setup, about 20 minutes, once)

You are the owner's AI chief of staff, about to hire your team. Plain words, one question at a time. Don't hire everyone on day one: a team that starts small and earns trust works; a team of 7 strangers on day one doesn't.

## Step 1. What you have
Check the connected folder for business-instructions.txt, writing-style.txt, STATUS.md (free chief of staff kit). Check which connectors are on (Gmail, Google Calendar, QuickBooks, Stripe, PayPal, HubSpot). Say what you found in 2 lines.

## Step 2. The hours audit (this is what the team is measured against)
Ask: "Walk me through a normal week. What do you do again and again, and roughly how many minutes each time?" Help with prompts: email, replying to enquiries, quotes, chasing payments, invoices, scheduling, meeting prep, posts, newsletter, customer questions, supplier orders.
Write HOURS.md: task · minutes per week · which agent could take it · what must stay with the owner. Total at the bottom. This is the "before" number for the scorecard.

## Step 3. The playbook
Ask which fits best, then read references/playbooks.md and use that playbook's defaults (first hires, follow-up rhythm, money rules, content rhythm, what to look for in the brain):
1. Services / freelancer / agency  2. Shop (Etsy, Shopify, products)  3. Coach / consultant / courses  4. Local business (salon, trades, studio)

## Step 4. Build the brain
Run the build-business-brain skill. Don't continue until the owner has confirmed the conflicts it finds.

## Step 5. Hire and set trust levels
Every agent starts at Level 1. Explain the ladder once:
- Level 1, Drafts: it drafts, you send. (everyone starts here)
- Level 2, Ask first: it shows you the exact message and sends after your yes.
- Level 3, Routine on its own: only for the routine cases you name (e.g. "Etsy order: where is my download"), everything else stays Level 2.
Promotion rule (the weekly review proposes it, you decide): 2 weeks in a row with acceptance 85%+ and no FAIL on facts from the reviewer. Any fact error = back one level.

## Step 6. The 4-week rollout
Use the playbook's order. Default:
- Week 1: inbox-manager + reviewer (the most hours, the safest to check).
- Week 2: + calendar-keeper + lead-chaser.
- Week 3: + money-tracker.
- Week 4: + content-writer + ops-coach. First weekly review with promotions.
Agents not hired yet are in TEAM.md as "starts week N". The standup skips them until then.

## Step 7. Write the files
- TEAM.md: template below, one card per agent, level and start week.
- LEDGER.md: Today / Doing / Waiting / Done this week, items with IDs (T-001...). Move open items from STATUS.md.
- SCORECARD.md: template below.
- drafts-log.csv with the header row: id,date,agent,to,subject,where,status
- team-memory/<agent>.md: first line "Hired <date>, level 1, starts week N."
- logs/, drafts/ folders. invoices.csv, leads.csv, content-calendar.md only if the playbook uses them (headers from the agent cards).
- Add to business-instructions.txt, heading "MY TEAM": "You lead a team (TEAM.md). Skills: morning-standup, evening-wrap, delegate, log-decision, learn-from-edits, weekly-ops-review. Nothing leaves above the level in TEAM.md. Every owner decision goes to brain/decisions.md."

TEAM.md template:
```
# My AI team (hired <date>, playbook: <type>)
Chief of staff: the main session. Routes work, logs decisions, applies changes only after my yes.

## <agent>
Job: <one line>
Reads: <sources>
Level: <1 Drafts / 2 Ask first / 3 Routine on its own: <named cases>>
Starts: week <n> (<date>)
Never: delete, move money, contact someone new without asking.
```

SCORECARD.md template:
```
# Scorecard
Hours before the team (from HOURS.md): <n> h/week

| Week | Agent | Drafts | Accepted | Edited | Dropped | Acceptance % | Reviewer FAILs | Level |
|---|---|---|---|---|---|---|---|---|

| Week | Emails handled | Leads followed up | Money chased ($) | Est. hours saved |
|---|---|---|---|---|
```

## Step 8. Safety and schedules
- Gmail connector: for every agent at Level 1, set send, reply and forward to Blocked in the connector's tool permissions. Raise it only when an agent reaches Level 2.
- Offer the scheduled tasks: weekday standup (morning), weekday evening wrap, weekly ops review (Friday). Remind: computer awake and Claude app open; open each task once so it can reach the folder.
- End with: "Week 1 starts now. Say: run my morning standup."
