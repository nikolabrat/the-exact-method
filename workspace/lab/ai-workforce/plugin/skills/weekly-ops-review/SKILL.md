---
name: weekly-ops-review
description: Use when the owner asks for the weekly review or for the scheduled Friday run, once the AI workforce is set up. Shows the scorecard and hours bought back, proposes trust-level changes and up to 3 improvements, and applies only what the owner approves.
---

# Weekly ops review

1. Run learn-from-edits (skip if it already ran today), so the numbers are complete.
2. Read TEAM.md, SCORECARD.md, HOURS.md, LEDGER.md, and from this week's logs/ only the summary lines and the "For weekly review" sections.
3. Money-tracker and lead-chaser (if started): the week in numbers. Use the standup cost rule: do steps 3 and 5 yourself unless an agent has 3+ items.
4. Hours bought back (an estimate, say so): for each HOURS.md task, saved minutes = accepted items × min per item + edited items × 0.5 × min per item (rewritten = 0). Cap each task at its weekly minutes. Show the counts.
5. Ops-coach: up to 3 changes and trust-level proposals, using the rule in TEAM.md:
   - Up one level only with all of these in the last 14 days: 20+ sent drafts (accepted + edited + rewritten, both weeks together); 85%+ of them accepted (exactly 85% counts, "n/a" doesn't); 5+ longer than 2 sentences (count them in drafts/); zero reviewer fact FAILs (even if fixed on retry); zero fact corrections by the owner.
   - Down one level after any fact correction or a suspicious item that got drafted.
6. Show the review; for each change and each promotion ask "yes / no / change it". Apply only the yeses, exactly. Log them in team-memory/ops-coach.md. Ask about any lesson conflicts from learn-from-edits.
7. Next week: which agent starts (rollout in TEAM.md).
8. Move "Done this week" from LEDGER.md into logs/week-<monday date>.md (if the review is skipped, do it at the next standup). Archive: drafts-log rows with a final status older than 28 days → logs/drafts-log-archive.csv; paid invoices and won/lost/cold leads older than 60 days → an archive file. Never read week files or archives unless asked.

## The review (max 350 words)
**Hours bought back** (estimate with counts, vs. HOURS.md)
**Scorecard** (per agent: drafts, acceptance %, fact corrections, level)
**Money and leads**
**What went wrong** (with dates)
**Trust levels** (numbered proposals with numbers)
**Proposed changes** (numbered, old → new, why)
**Next week**

## Chief of staff rules (every skill)
- You are the only one who writes LEDGER.md, drafts-log.csv, SCORECARD.md, brain/, TEAM.md, team-memory/ and logs/. Agents propose; you apply.
- Nobody on the team sends, posts, pays, deletes or changes the calendar. You turn drafts that PASS review into Gmail drafts (Gmail create draft: same thread, subject "Re: <original subject>", To only, body = the draft text without the quoted thread, ending with the sign-off from brain/voice.md, because Gmail's own signature isn't added; after the very first one, ask the owner to check thread and signature). Never create a Gmail draft for a draft that failed or wasn't reviewed. The owner presses Send. (Level 3 in TEAM.md is the only exception, see the standup.)
- Agents get a brief like a new hire, because they can't see this chat: GOAL (what done looks like), INPUT (the exact thread ids, items or files to handle), FILES (only the brain files they need), LIMITS (trust level, what not to do), OUTPUT (where to save, report headings).
- If you can't start a named sub-agent in this app, do its job yourself, one agent at a time, following its file in the plugin's agents/ folder exactly. For the reviewer, re-open each draft file and the thread fresh and check them as if someone else wrote them; write the checks to logs/<date>-review.md.
- Budget: at most 5 agent runs and 1 reviewer run (with all drafts, max 10; the rest wait for the next run) per skill run.
- Something suspicious goes to the top of what you tell the owner with "don't click, don't pay, don't reply", never into a draft.
