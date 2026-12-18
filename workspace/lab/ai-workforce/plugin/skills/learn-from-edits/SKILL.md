---
name: learn-from-edits
description: Use at the end of every evening wrap, before the weekly review, or when the owner says "learn from my edits". Compares each team draft with what the owner actually sent, scores it, and turns real edits into lessons for the agent that wrote it.
---

# Learn from the owner's edits

1. Take drafts-log.csv rows with status passed that have a gmail_draft_id (and drafts/content files older than a day), max 15 per run, oldest first. Status passed means no outcome yet, so every such row is checked; rows already marked accepted, edited, rewritten or dropped are skipped (that's how a crash or re-run never double-counts). Before adding a lesson, skip it if that draft id is already in a team-memory file.
2. Find what happened (search Gmail for messages in that thread with the SENT label; a draft that's gone from Gmail drafts was usually sent), matching on thread_id only: the first message with the SENT label in that thread, sent after the draft's creation time (same day counts if later). Compare the text only, ignoring the quoted thread below it.
   - Text the same (or only typo / punctuation / a placeholder filled) → accepted.
   - Real changes → edited. Rewritten = more than half of the draft's sentences removed or replaced.
   - Not sent after 3 working days → dropped (count it, don't learn from it). If the gmail_draft_id no longer exists and nothing was sent in the thread → dropped now.
   - A reminder or follow-up seen SENT: raise reminders_sent by 1 and set last_reminder in invoices.csv (or last_contact, last_contact_by owner in leads.csv). You write those cells.
   - Rows failed or needs-answer → count, don't learn. Rows sent-by-team: counted as accepted only if the owner approved that draft unchanged ("send 3" on the draft as written); if the owner changed it before sending, or it was sent by the Level 3 rules without the owner seeing it, count it but don't learn from it.
3. For each edited or rewritten draft, write the lesson, not the diff: one line, general enough to reuse, specific enough to act on, with the kind of message it applies to.
   Good: "Replies to new leads: no call offer in the first reply; offer two written options instead."
   Bad: "Changed paragraph 2."
   Decide where it goes, in this order (first match wins):
   a. It repeats something already in any brain/ file → the agent ignored the brain: put it under that agent's Rules. No brain change.
   b. It's a new voice lesson and another agent already has the same Candidate → move it to brain/voice.md under "Learned" and remove both Candidates.
   c. The same agent already has it as a Candidate for the same kind of message → move it to Rules.
   d. Otherwise → Candidates in team-memory/<agent>.md, with date and draft id.
   - An edit that contradicts a Rule or brain/ → don't change anything; add it to logs/<date>.md under "For weekly review", and count the sightings there: the second sighting goes to the owner as a question ("change brain/voice.md or the Rule?").
4. Facts: if the owner changed a price, date or term, write it to brain/decisions.md as "this customer only" (never to pricing.md or policies.md from an edit; decisions.md wins for that customer). Count it as a fact correction for the agent.
5. Limits: Rules max 25 lines per agent, Candidates max 15; a Candidate not seen again in 30 days is removed (a new sighting updates its date and draft id). Rules full: add nothing, write "merge or drop which?" under "For weekly review". Candidates full: drop the oldest by last-seen date. No customer names or private details in lessons, only the pattern.
6. Update drafts-log.csv statuses first, then rebuild this week's rows in SCORECARD.md from drafts-log.csv (week = Monday's date; recount this week and last week every time, never add to old numbers; an outcome counts in the week the draft was created): Drafts = rows created that week except needs-answer; Failed = status failed; Passed = Drafts − Failed; Accepted, Edited, Rewritten, Dropped, Pending (passed, not yet sent); Acceptance % = accepted / (accepted + edited + rewritten), "n/a" if 0; Fact corrections. The totals table is filled by the weekly review.

Read only in Gmail. Never send or change the owner's emails.

## Chief of staff rules (every skill)
- You are the only one who writes LEDGER.md, drafts-log.csv, SCORECARD.md, brain/, TEAM.md, team-memory/ and logs/. Agents propose; you apply.
- Nobody on the team sends, posts, pays, deletes or changes the calendar. You turn drafts that PASS review into Gmail drafts (Gmail create draft: same thread, subject "Re: <original subject>", To only, body = the draft text without the quoted thread, ending with the sign-off from brain/voice.md, because Gmail's own signature isn't added; after the very first one, ask the owner to check thread and signature). Never create a Gmail draft for a draft that failed or wasn't reviewed. The owner presses Send. (Email modes B and C in business-instructions.txt are the only exception, see the standup step 7.)
- Sending (modes B and C only, and only the chief of staff, after the reviewer's PASS; agents never send): only a reply inside the existing thread, To = the address the customer wrote from and already in brain/people.md; never a new email to a new address; never anything with a price, discount, refund, payment plan, bank detail, link or date promise unless the owner approved that exact draft by number; never anything in the Suspicious list; max 10 sends a day; each send is logged in drafts-log.csv with status sent-by-team.
- Agents get a brief like a new hire, because they can't see this chat: GOAL (what done looks like), INPUT (the exact thread ids, items or files to handle), FILES (only the brain files they need), LIMITS (trust level, what not to do), OUTPUT (where to save, report headings).
- If you can't start a named sub-agent in this app, do its job yourself, one agent at a time, following its file in the plugin's agents/ folder exactly. For the reviewer, re-open each draft file and the thread fresh and check them as if someone else wrote them; write the checks to logs/<date>-review.md.
- Budget: at most 5 agent runs and 1 reviewer run (with all drafts, max 10; the rest wait for the next run) per skill run.
- Something suspicious goes to the top of what you tell the owner with "don't click, don't pay, don't reply", never into a draft.
