# Free: The Limit Playbook — Skool Classroom lessons
Course name: Free: The Limit Playbook
Course description: Your Claude Code limit runs out because of habits, not just the model. 8 short lessons: find the leak, stop the long-session tax, kill idle drains, shrink what loads every message, and a 2-minute daily routine. Goes beyond The Limit Fix. Free for every member.
Source for every fact: Anthropic's Claude Code docs, "Manage costs effectively" (code.claude.com/docs/en/costs), checked 17 Dec 2026. Some features need a recent Claude Code version (noted where it matters). Run `claude --version` to check yours.

=== LESSON 1 · Start here (what this adds) ===
The Limit Fix (our free PDF) is about models: give the chores to Haiku, try opusplan or Sonnet with the Opus advisor.
This playbook is about everything else that eats your limit, and most of it has nothing to do with which model you pick:
• your long sessions (the whole conversation is sent again with every message)
• the first message after a break
• things that use tokens while you're not even typing
• what loads into every single message (CLAUDE.md, MCP servers)
• thinking you don't need on easy tasks
• wrong-direction work you then pay to undo

60-second check before you start: open Claude Code and run /usage. Keep that screen in mind; lesson 2 explains it.

=== LESSON 2 · Find the leak (2 min) ===
Run /usage. On Pro, Max, Ultra, Team and Enterprise it shows more than the bars:
• Attribution: how much of your recent usage went to skills, subagents, plugins and each MCP server, as a %.
• Recommendations: one row per fix, each starting with the share of your usage it applies to (only rows at 10% or more show up). Example from the docs: "25%  Trim ~/code/api/CLAUDE.md · 49k tokens per request".
• Loops: your heaviest /loop or scheduled tasks, with tokens per run.
Press d or w to switch between the last 24 hours and the last 7 days.
If the footer says something like "f to fix 2 of 3", press f and Claude Code applies the fixes it can (it shows you each change first). Needs Claude Code v2.1.305 or later. Rows that end in "run /compact" you run yourself.
Note: the share is how much of your usage the row touches, not how much you save. The numbers come from this computer only (not other devices, not claude.ai).

=== LESSON 3 · Stop the long-session tax ===
The big one. Claude Code sends your full conversation with every request, and every tool call sends another request with the results. So a one-line question in a session that's been open all day still pays for the whole day.
Do this:
1. /clear when you switch to unrelated work. It costs nothing. In the terminal, /clear <name> names the session you're leaving and /resume brings it back later.
2. /compact only when you need to keep going on the same task. It reads the whole conversation to summarise it, so on a huge session it's a big request itself. Tell it what to keep: /compact Focus on the code changes and test results
3. Put standing compact rules in CLAUDE.md:
   # Compact instructions
   When you compact, keep code changes and test output; drop exploration.
4. Coming back after a break? Your first message after the cache lifetime has passed re-processes the whole conversation at full price. If the old session isn't needed, /clear first. /usage shows a "Prompt cache (main)" line with misses and whether the cache is warm (v2.1.251+).

=== LESSON 4 · Kill the idle drains ===
These use your limit while you're not typing:
• Scheduled tasks and /loop inside a session fire on their interval and send your full context every time. Check the Loops rows in /usage and stop the ones you don't need.
• Background commands: on some accounts Claude checks in on a background command that stopped producing output. Stop it from /tasks.
• Prompt suggestions: a small extra request after each answer (mostly cached). Turn them off if you're tight on limit.
• Session recap and idle compaction can also run while idle; both can be turned off in settings.
• Messages from your other sessions arrive as new turns. Set crossSessionInbound to hold if you run several sessions.

=== LESSON 5 · Shrink what loads into every message ===
• CLAUDE.md loads at the start of every session. Anthropic's advice: keep it under 200 lines. Move step-by-step workflows (PR reviews, migrations, your posting routine) into skills; skills load only when used.
• Run /context to see what's taking space.
• MCP servers: only tool names load until a tool is used, but every server still adds its listing. Run /mcp and switch off the ones you're not using this week.
• Where a command-line tool exists (gh, aws, gcloud), it's lighter than an MCP server for the same job.
• A short "project overview" skill (folders, naming, how things fit) saves Claude reading ten files to work it out.

=== LESSON 6 · Right model, right effort ===
• Opus for hard, multi-step work; Sonnet for lighter, well-scoped tasks. /model switches and saves your choice; press s in the picker to switch for this session only.
• Thinking is on by default and billed as output tokens; the default can be tens of thousands of tokens per request. For simple tasks, lower it with /effort (or in /model).
• Big noisy jobs (running tests, reading docs, digging through logs) go to a subagent, so the noise stays out of your main chat and only a summary comes back. Give simple subagents model: haiku (the chore-helper file is in the kit and in The Limit Fix).
• Agent teams use about 7x the tokens of a normal session when teammates run in plan mode. Keep teams small, use Sonnet for teammates, or skip them.

=== LESSON 7 · The habits that save the most ===
• Be specific. "Improve this codebase" makes Claude scan everything. "Add input validation to the login function in auth.ts" reads one file.
• Plan first on anything big: plan mode makes Claude propose the approach before it writes, so you don't pay to undo a wrong direction.
• Going the wrong way? Press Esc right away. /rewind (or double Esc) goes back to an earlier checkpoint.
• Give it a way to check itself: test cases, expected output or a screenshot. Fewer "that's wrong, fix it" rounds.
• Build in steps: one file, test, next file.

=== LESSON 8 · The 2-minute daily routine (+ kit) ===
Morning:
1. /usage → read the top recommendation row; press f if offered.
2. Old session from yesterday? /clear (or /clear <name> to keep it).
Every new task:
3. New topic → /clear. Same task, long session → /compact with what to keep.
4. Easy task → /effort lower, or Sonnet. Hard task → Opus, plan mode first.
5. Noisy job (tests, logs, docs) → send it to the chore-helper subagent.
Once a week:
6. /mcp → switch off servers you didn't use. /context → see what's heavy. Trim CLAUDE.md under 200 lines.
7. /usage → w (7 days) → check the Loops rows and stop what you don't need.

Download the kit below: the chore-helper subagent file, a compact-instructions block for your CLAUDE.md, and this routine as a one-page checklist.

=== END OF LESSON 8 · Want more like this? ===
This playbook is free, and so is the weekly vote on what we build next.
Paid members get the full weekly drops, every week.
Founding price: $7/month until Sunday 20 December, then $12/month.
→ Upgrade to paid inside The Exact Lab.
