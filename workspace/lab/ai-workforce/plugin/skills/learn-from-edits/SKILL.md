---
name: learn-from-edits
description: Use at the end of every evening wrap, or when the owner says "learn from my edits". Compares each draft the team made (drafts-log.csv) with what the owner actually sent, scores it, and turns every edit into a lesson in the agent's team-memory file so tomorrow's drafts come out closer.
---

# Learn from the owner's edits

This is how the team gets better every week without the owner writing rules.

## Steps
1. Open drafts-log.csv. Take every row with status "pending" that is at least a few hours old.
2. For each, find what really happened in Gmail (or in drafts/ for posts):
   - Sent unchanged (same text, maybe a typo fix) → status "accepted".
   - Sent with changes → status "edited". Compare the draft with the sent version line by line.
   - Still a draft after 3 days, or deleted → status "dropped". Ask nothing; just record it.
3. For every "edited": write the lesson, not the diff. One line, general enough to apply next time, specific enough to act on:
   - Good: "Owner never offers a call in the first reply to a new lead; offers 2 written options instead."
   - Bad: "Changed paragraph 2."
   Add it to team-memory/<agent>.md with the date and the draft id. If the same lesson is already there, add "(again <date>)" instead of a new line.
4. If an edit changed a fact (price, date, policy), also update the brain file it belongs to (brain/pricing.md, policies.md or decisions.md) with "(from edit, <date>)".
5. Update SCORECARD.md (this week's row per agent): drafts, accepted, edited, dropped, acceptance % = accepted / (accepted + edited + dropped).

## Rules
- Read only in Gmail. Never send or change the owner's emails.
- A lesson is about how the owner wants it, never about the customer's private details.
