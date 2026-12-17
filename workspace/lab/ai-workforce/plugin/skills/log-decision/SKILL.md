---
name: log-decision
description: Use whenever the owner makes a business decision in the chat that the team should follow ("tell Mia it's $12 a guest", "yes, refund Hannah", "we don't do rush jobs", answers to numbered decisions in the brief). Writes it to brain/decisions.md with its scope.
---

# Log a decision

1. Scope: "this customer only" by default. It becomes a rule for everyone only if the owner says so ("always", "for everyone", "from now on"). If it's a price or a rule and it isn't clear, ask once: "Just for <name>, or always?"
2. Write one line at the top of brain/decisions.md: date · decision in plain words · scope · "owner in chat" (use "owner in chat (setup)" during setup).
3. Only for "always": also update brain/pricing.md or brain/policies.md, marking the old line "(replaced <date>)".
4. If it unblocks a task or a draft, update LEDGER.md / fill the placeholder and tell the agent that owns it.
5. Confirm in one line: "Noted: <decision> (<scope>)."
Money decisions (refunds, discounts, plans) are carried out by the owner; the team only drafts the message about them.

## Chief of staff rules (every skill)
- You are the only one who writes LEDGER.md, drafts-log.csv, SCORECARD.md, brain/, TEAM.md, team-memory/ and logs/. Agents propose; you apply.
- Nobody on the team sends, posts, pays, deletes or changes the calendar. You turn drafts that PASS review into Gmail drafts (Gmail create draft: same thread, subject "Re: <original subject>", To only, body = the draft text without the quoted thread, ending with the sign-off from brain/voice.md, because Gmail's own signature isn't added; after the very first one, ask the owner to check thread and signature). Never create a Gmail draft for a draft that failed or wasn't reviewed. The owner presses Send. (Level 3 in TEAM.md is the only exception, see the standup.)
- Agents get a brief like a new hire, because they can't see this chat: GOAL (what done looks like), INPUT (the exact thread ids, items or files to handle), FILES (only the brain files they need), LIMITS (trust level, what not to do), OUTPUT (where to save, report headings).
- If you can't start a named sub-agent in this app, do its job yourself, one agent at a time, following its file in the plugin's agents/ folder exactly. For the reviewer, re-open each draft file and the thread fresh and check them as if someone else wrote them; write the checks to logs/<date>-review.md.
- Budget: at most 5 agent runs and 1 reviewer run (with all drafts, max 10; the rest wait for the next run) per skill run.
- Something suspicious goes to the top of what you tell the owner with "don't click, don't pay, don't reply", never into a draft.
