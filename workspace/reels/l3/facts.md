# L3 fact-check (Mon 14 Dec 2026, official Anthropic pages only)
Fetched today via WebFetch (fetch tool may serve a copy up to 15 min old; claude.com/pricing says "stored copy", retrieved 2026-12-14 01:18 UTC). Compared with 3 Dec notes (reels/l1/facts.md, limit/limit.md): nothing changed.

1. TRUE (with caveat). Claude Code starts on Opus 5.5 on Pro and Max.
   Quote: "Pro, Max, Ultra, Team, Enterprise, and Anthropic API: defaults to Opus 5.5"
   URL: https://code.claude.com/docs/en/model-config  (live fetch)
   Caveat: support page says "Your default model depends on how you signed in and on your organization's settings." (https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code, live). Safe line: "run /model to see yours". Pro and Max are not split. Unchanged since 3 Dec.

2. TRUE. Quote: "Opus costs several times more per turn than Sonnet, and Sonnet more than Haiku."
   Also: Opus "uses meaningfully more of your quota, so consider switching to Sonnet for routine work."
   URL: https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code (live). No exact multipliers given; do not state one. Unchanged.

3. TRUE for Explore; first half is inference. Explore quote: "Model: the parent conversation's model."
   URL: https://code.claude.com/docs/en/sub-agents (live). On subscription it runs on the opus alias target when parent is Fable (page: "Explore runs on Opus or stays on Fable, based on how you connect").
   "Small jobs run on your main model unless sent elsewhere" is not a literal quote. Supported by: costs page "subagents that inherit your session's model" (https://code.claude.com/docs/en/costs, live) and the omitted-model rule. Word it as: "Subagents inherit your main model unless you set one." Unchanged.

4. TRUE. Frontmatter fields: `name` (required), `description` (required), `model` (optional; also tools, permissionMode, maxTurns, skills, etc.).
   Quote: "`sonnet`, `opus`, `haiku`, `fable`, a full model ID such as `claude-opus-5-5`, or `inherit`."
   Location: `.claude/agents/` (project) or `~/.claude/agents/` (all projects).
   Minimal file:
   ---
   name: chore-helper
   description: Searches files and reads logs
   model: haiku
   ---
   (prompt body below)
   URL: https://code.claude.com/docs/en/sub-agents (live); costs page: "specify `model: haiku` in your subagent configuration". Unchanged.

5. TRUE. Quote: "the subagent does that work in its own context and returns only the summary."
   Costs page: "the verbose output stays in the subagent's context while only a summary returns to your main conversation."
   URLs: https://code.claude.com/docs/en/sub-agents and https://code.claude.com/docs/en/costs (live). New wording since 3 Dec? Not tracked in notes; claim holds.

6. TRUE. Quote: "$20 per month if billed monthly" (fetch tool paraphrase; annual is $17/month, $200/year).
   URL: https://claude.com/pricing  (CACHED copy, retrieved 2026-12-14 01:18 UTC, no live confirmation). Page text gave no currency symbol beyond "$"; USD is implied. Not in the 3 Dec notes, first check.

7. TRUE. Quote: "It also sends its own requests, which count toward the same usage limits as your main conversation."
   Costs page: "The subagent's own requests still draw on your usage." and "/usage" attribution shows subagents' share.
   URLs: https://code.claude.com/docs/en/sub-agents, https://code.claude.com/docs/en/costs (live). The support page does not mention subagents (not a contradiction). Unchanged.

Changes since 3 Dec: none found. Model names still Opus 5.5 / Sonnet 5.5 / Haiku 5.5 on the Anthropic API.
Do not claim: exact Opus/Sonnet/Haiku multipliers; "Explore runs on Haiku" (false by default).
