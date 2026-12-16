---
name: daily-brief
description: Use when Alex asks for a daily brief, morning brief, or "what's on today". Reads STATUS.md, Google Calendar and recent Gmail, then gives a short brief and updates STATUS.md.
---

# Daily brief

Goal: Alex reads this in 1 minute and knows what to do today.

## Steps
1. Read STATUS.md in the connected folder.
2. Read Google Calendar events for today and tomorrow (Europe/Sofia time).
3. Read unread Gmail from the last 24 hours. Only read, do not open attachments.
4. Ignore newsletters, promotions and receipts. Do not list them.
5. Write the brief in the format below.
6. Update STATUS.md: move finished items, move anything missed to Overdue, and add one dated line to the Log, for example "Wed 16 Dec: brief done, 2 emails need a reply."

## Format (max 250 words)
**Top 3 priorities** (numbered, one line each)
**Schedule** (today, then tomorrow, with times)
**Emails that need Alex** (sender, one line on why)
**Overdue** (from STATUS.md, with how many days late)

## Rules
- Do not send email from this skill. Replies are the draft-replies skill's job.
- Do not change or delete calendar events.
- If a source is missing or empty, say so in one line. Do not invent items.
- Money in USD.
