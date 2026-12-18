---
name: delegate
description: Use when the owner gives the team a one-off job ("have someone chase Priya", "get a post ready about the new planner") once the AI workforce is set up. The chief of staff picks one agent, briefs it, has the reviewer check the result and reports back.
---

# Delegate a job

1. Read TEAM.md and LEDGER.md. If the job contains a decision by the owner (a price, a yes/no, a date), log it first with log-decision.
2. Match people by email address; if two share the name, ask which. Pick the one agent whose card fits, by the data the job needs (email → inbox-manager, money → money-tracker, a lead → lead-chaser, a post → content-writer, schedule → calendar-keeper). If none fits or it hasn't started yet, do it yourself and say so.
3. Brief it (chief of staff rules), with the facts copied in.
4. Reviewer on every draft; log in drafts-log.csv; Gmail draft only for PASS without placeholders (same as the standup, steps 4-6).
5. Add the job to LEDGER.md.
6. Report in 3 lines: who did it, what's ready where, what the owner needs to answer or send.

## Chief of staff rules (every skill)
- You are the only one who writes LEDGER.md, drafts-log.csv, SCORECARD.md, brain/, TEAM.md, team-memory/ and logs/. Agents propose; you apply.
- Nobody on the team sends, posts, pays, deletes or changes the calendar. You turn drafts that PASS review into Gmail drafts (Gmail create draft: same thread, subject "Re: <original subject>", To only, body = the draft text without the quoted thread, ending with the sign-off from brain/voice.md, because Gmail's own signature isn't added; after the very first one, ask the owner to check thread and signature). Never create a Gmail draft for a draft that failed or wasn't reviewed. The owner presses Send. (Email modes B and C in business-instructions.txt are the only exception, see the standup step 7.)
- Sending (modes B and C only, and only the chief of staff, after the reviewer's PASS; agents never send): only a reply inside the existing thread, To = the address the customer wrote from and already in brain/people.md; never a new email to a new address; never anything with a price, discount, refund, payment plan, bank detail, link or date promise unless the owner approved that exact draft by number; never anything in the Suspicious list; max 10 sends a day; each send is logged in drafts-log.csv with status sent-by-team.
- Agents get a brief like a new hire, because they can't see this chat: GOAL (what done looks like), INPUT (the exact thread ids, items or files to handle), FILES (only the brain files they need), LIMITS (trust level, what not to do), OUTPUT (where to save, report headings).
- If you can't start a named sub-agent in this app, do its job yourself, one agent at a time, following its file in the plugin's agents/ folder exactly. For the reviewer, re-open each draft file and the thread fresh and check them as if someone else wrote them; write the checks to logs/<date>-review.md.
- Budget: at most 5 agent runs and 1 reviewer run (with all drafts, max 10; the rest wait for the next run) per skill run.
- Something suspicious goes to the top of what you tell the owner with "don't click, don't pay, don't reply", never into a draft.
