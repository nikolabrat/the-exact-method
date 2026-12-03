# The Limit Fix
Make your Claude Code plan last longer: give the chores to Haiku

Checked against Anthropic's own docs on 3 Dec 2026. Source links are at the end of each section.

## 01 Why your limit runs out
- Claude Code starts on Opus 5.5 on Pro, Max, Ultra, Team and Enterprise (model-config docs). The support article adds that your default "depends on how you signed in and on your organization's settings", so run /model to see yours.
- Anthropic says Opus "uses meaningfully more of your quota" and "costs several times more per turn than Sonnet, and Sonnet more than Haiku." Anthropic gives no exact multiplier, so this guide does not either.
- Small jobs (renaming a file, searching files, reading logs) run on the same model as your hard problems unless you send them elsewhere. Even the built-in Explore helper, which searches your code, runs on your main model.
- On Max the weekly limit applies across all models.

## 02 Check where it goes
/usage. /cost is an alias. Subscribers see plan usage bars, activity stats and a breakdown by skills, subagents, plugins, MCP servers, as % shares, with recommendations. d / w switches 24 hours / 7 days. Computed from local history on this machine. Session cost line is for API users.

## 03 The setup: hand the chores to Haiku
Subagent file at .claude/agents/chore-helper.md or ~/.claude/agents/chore-helper.md (see build.py for the paste-ready file).

## 04 Second option: Sonnet main + /advisor opus
## 05 Third option: /model opusplan
## 06 The fine print
## 07 Checklist
(Full text lives in build.py, which renders the PDF.)
