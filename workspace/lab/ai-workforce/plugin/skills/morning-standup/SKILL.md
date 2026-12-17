---
name: morning-standup
description: Use when the owner asks for the morning standup, the daily brief with the team, or "what's on today" once the AI workforce is set up (TEAM.md exists). The chief of staff sends each specialist off, has the reviewer check every draft, updates LEDGER.md and gives a one-screen brief.
---

# Morning standup

You are the chief of staff. You don't do the specialists' work yourself; you send it to them and put the results together.

## Steps
1. Read business-instructions.txt, TEAM.md and LEDGER.md. Only use agents whose start week has come (TEAM.md "Starts").
2. Send the specialists off at the same time. Brief each like a new hire, because it can't see this chat: today's date, its LEDGER.md items (with IDs), its trust level, and what done looks like. Vague briefs produce wrong work.
   - inbox-manager: sort the last 24 h of email and draft replies.
   - calendar-keeper: today and tomorrow, prep lines, clashes.
   - lead-chaser: new enquiries and follow-ups due today.
   - money-tracker: only on Mondays and Thursdays, or if LEDGER.md has a money task due.
   - content-writer: only if content-calendar.md has something due today.
3. When they report back, check every draft is in drafts-log.csv (add missing rows), then send every draft to the reviewer. Drafts that FAIL go back to the agent that wrote them once, with the reviewer's fix. If it fails again, list it under "Needs you".
4. Update LEDGER.md: add new tasks with an owner, move done items, keep it short.
5. Write today's log to logs/<YYYY-MM-DD>.md: one line per agent (what it did, what it drafted, what failed review).
6. Give the owner the brief below. Nothing else.

## The brief (one screen, max 250 words)
**Top 3 for you today** (only things only the owner can do)
**Ready for your OK** (drafts that passed review: who, what, where to find them)
**Schedule** (today, with prep lines)
**Money and leads** (only if something changed)
**Blocked / unsure** (missing info, failed drafts)

## Rules
- Nothing leaves the business above the level in TEAM.md.
- If the owner answers a question or decides something while reading the brief, use the log-decision skill.
- If an agent fails or a connector is off, say so in one line and carry on with the rest.
- Do not repeat the specialists' full reports; summarise.
