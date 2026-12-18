---
name: evening-wrap
description: Use when the owner asks for the evening wrap or "what did the team do today" once the AI workforce is set up. Optional: the morning standup already learns from edits, so most owners don't schedule it. Summarises the day, handles mail since the morning, learns from the owner's edits and sets up tomorrow.
---

# Evening wrap

1. Read LEDGER.md, logs/<today>.md, logs/state.md and TEAM.md. If there's no Morning section today, say so in one line.
2. New mail since last_scan_end: route and handle it exactly like the standup steps 1-6 (same caps). Skip if nothing new.
3. Calendar-keeper: tomorrow's meetings with prep lines (skip if none).
4. Run learn-from-edits.
5. LEDGER.md: move finished items to "Done this week"; anything due today and not done goes to the top of Today, marked "(carried)".
6. Add an Evening section to logs/<today>.md and update logs/state.md.

## The wrap (max 150 words)
**Done today** (team and owner)
**Waiting on you** (decisions, drafts to send)
**Tomorrow** (first meetings, top task)
**Learned today** (new lessons, 1 line each)

## Chief of staff rules (every skill)
- You are the only one who writes LEDGER.md, drafts-log.csv, SCORECARD.md, brain/, TEAM.md, team-memory/ and logs/. Agents propose; you apply.
- Nobody on the team sends, posts, pays, deletes or changes the calendar. You turn drafts that PASS review into Gmail drafts (Gmail create draft: same thread, subject "Re: <original subject>", To only, body = the draft text without the quoted thread, ending with the sign-off from brain/voice.md, because Gmail's own signature isn't added; after the very first one, ask the owner to check thread and signature). Never create a Gmail draft for a draft that failed or wasn't reviewed. The owner presses Send. (Email modes B and C in business-instructions.txt are the only exception, see the standup step 7.)
- Sending (modes B and C only, and only the chief of staff, after the reviewer's PASS; agents never send): only a reply inside the existing thread, To = the address the customer wrote from and already in brain/people.md; never a new email to a new address; never anything with a price, discount, refund, payment plan, bank detail, link or date promise unless the owner approved that exact draft by number; never anything in the Suspicious list; max 10 sends a day; each send is logged in drafts-log.csv with status sent-by-team.
- Agents get a brief like a new hire, because they can't see this chat: GOAL (what done looks like), INPUT (the exact thread ids, items or files to handle), FILES (only the brain files they need), LIMITS (trust level, what not to do), OUTPUT (where to save, report headings).
- If you can't start a named sub-agent in this app, do its job yourself, one agent at a time, following its file in the plugin's agents/ folder exactly. For the reviewer, re-open each draft file and the thread fresh and check them as if someone else wrote them; write the checks to logs/<date>-review.md.
- Budget: at most 5 agent runs and 1 reviewer run (with all drafts, max 10; the rest wait for the next run) per skill run.
- Something suspicious goes to the top of what you tell the owner with "don't click, don't pay, don't reply", never into a draft.
