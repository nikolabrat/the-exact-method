# G-1 facts: Graphify (checked 10 Dec 2026)

Reference Reel: @skillwars.ai "Claude just killed the token problem". Claims: "up to 71 times fewer tokens", "every new Claude Code session rereads your whole codebase".

## 1. The real repo
- Repo: https://github.com/Graphify-Labs/graphify (YC S26 company; also a paid SaaS at app.graphify.com). Stars: 159,301 (gh search, 10 Dec 2026).
- Licence: Apache-2.0 (repo LICENSE; a LICENSE-MIT file also sits in the repo). PyPI package: `graphifyy` (double y). README warns other `graphify*` packages on PyPI are NOT official.
- Latest release: 0.9.129, 9 Dec 2026 (CHANGELOG + PyPI). Very fast-moving (0.9.99 -> 0.9.129 in the changelog window, hundreds of releases).
- What it is: a Python CLI (pip/uv) that also installs a `/graphify` skill into Claude Code (and 20+ other assistants). Needs Python 3.11.5-3.14. Not an MCP by default (MCP stdio server is an optional extra `graphifyy[mcp]`).
- Install (README, verbatim):
  - `uv tool install graphifyy` (or `pipx install graphifyy`)
  - `graphify install` (sets up Claude Code, the default)
  - then in Claude Code: `/graphify .`
  - "always use the graph": `graphify claude install` in the project (writes config + a hook that fires before search/Read calls and nudges Claude toward the graph; `--strict` makes it deny the first Read/Grep per session).
- Outputs (README): `graphify-out/graph.html` (browser view), `GRAPH_REPORT.md` ("key concepts, surprising connections, suggested questions"), `graph.json` (full graph, queried with `graphify query/path/explain` without re-reading files).
- LLM / cost (README, Privacy): code is parsed locally with tree-sitter, "no LLM, nothing leaves your machine"; "A code-only corpus requires no API key". Docs/PDFs/images need a semantic pass by "your AI assistant's model" (the `/graphify` skill inside Claude Code = uses your session tokens) or a configured API key / `claude` CLI (uses your subscription). `GRAPHIFY_BACKEND=none` = code-only, no LLM. README: "No telemetry". Every query is logged locally to `~/.cache/graphify-queries.log` (opt-out env var).
- Risky / worth knowing: (1) name-squatting risk, only install `graphifyy`; (2) the Claude Code hook changes how Claude reads files (nudges, optional hard denials); (3) first-run semantic pass on docs/images costs tokens; (4) README and site push a paid hosted product; (5) `graph.json` is huge (1.6 MB on 1.6 MB of source) and must never be pasted into chat; (6) without an LLM, community names are placeholders ("Community 7").

## 2. Claims table
| Claim | Source | Verdict |
|---|---|---|
| "Up to 71x fewer tokens" | docs/how-it-works.md "Token benchmark": "On a mixed corpus (Karpathy repos + 5 papers + 4 images, 52 files): **71.5x fewer tokens per query** vs reading the raw files directly." Same table: 4 files = 5.4x, 6-file httpx = "~1x". Text: "Token reduction scales with corpus size. Six files already fits in a context window". | TRUE only as "up to", per QUERY, on a 52-file mixed corpus (papers+images). Not in the main README benchmark table (that one is recall/accuracy, no token multiplier). Not a Claude Code session measurement. |
| "71x per session" wording | Comes from a third-party repo (lucasrosati/claude-code-memory-setup: "Up to 71.5x fewer tokens per session on Claude Code with Obsidian + Graphify") and blog posts ("up to 70x", mindstudio.ai: no method given, "500+ files", first session shows no savings). | Not official. "Per session" is wrong; official is "per query". |
| README's own real-code result | BENCHMARKS.md: ERPNext (~1M LOC), agent with one graphify tool: key-fact coverage 70.8% (grep/read) -> 82.0%, "about 140K tokens per query" (n=6). Says packing the whole repo each turn "costs roughly 20x the tokens". | Official accuracy gain, small n. No "Nx fewer tokens vs grep" figure. |
| "Every new Claude Code session rereads your whole codebase" | Claude Code docs (below) | FALSE as worded. See section 3. |
| "Free and open source" | Apache-2.0 repo, `uv tool install graphifyy`, code graph = 0 LLM credits | TRUE for the CLI/skill. The hosted Graphify app is a separate product; docs/image extraction can cost tokens. |

## 3. What Claude Code docs actually say
- https://code.claude.com/docs/en/how-claude-code-works : "**Sessions are independent.** Each new session starts with a fresh context window, without the conversation history from previous sessions."
- Same page: Claude "searches for relevant files, reads multiple files to understand context" (tools: File operations, Search, Execution...). Files are read through tools as needed, not preloaded. CLAUDE.md ("Claude should know every session") and the first 200 lines/25KB of auto-memory MEMORY.md load at start. Skills: "full content only loads when a skill is used".
- Same page: context fills up; "Claude compacts automatically"; `/compact` can take a focus.
- https://code.claude.com/docs/en/costs : "Vague requests like 'improve this codebase' trigger broad scanning. Specific requests ... let Claude work efficiently with minimal file reads." And: code intelligence plugins "reduc[e] unnecessary file reads when exploring unfamiliar code"; a "codebase-overview" skill lets Claude get context "instead of spending tokens reading multiple files". `/clear` between tasks.
- Honest one-sentence problem: "A new Claude Code session starts with no memory of your last one, so it has to search and read your files again to find what it needs, and that costs tokens each time" (it does NOT load the whole codebase; it reads on demand).

## 4. Our real test (container, no API key, GRAPHIFY_BACKEND=none)
Setup: `pip install graphifyy tiktoken` (graphify 0.9.129, Python 3.13.18, worked first try). Copied code to /tmp so the repo stays clean. Tokens = tiktoken cl100k_base (chars/4 shown too). Commands: `run/commands.txt`. Outputs: `run/` (reports, query outputs).

Note: workspace/remotion/src is NOT ~40 files: 135 .ts/.tsx + 87 .json = 222 files (includes the remocn component library). So two corpora:

| Corpus | Raw source tokens | Graphify report (GRAPH_REPORT.md) | Build time | Graph |
|---|---|---|---|---|
| A: remotion/src, 135 .ts/.tsx | 544,951 (chars/4: 404,321) | 5,256 (16 KB) | 6.9 s extract + 1.0 s report | 2,144 nodes, 4,489 edges, 99 communities |
| A+json: all 222 indexed files | 806,007 | 5,256 | same | same |
| B: the 33 top-level Reel .tsx (W7, P6, V5...) | 356,220 (chars/4: 258,963) | 2,757 (8 KB) | 3.7 s | 1,271 nodes, 2,534 edges, 42 communities |
| graph.json (never read by Claude) | n/a | A: 446,169 tokens, B: 223,468 tokens | | |

Ratios (raw source / report): A = 104x, A+json = 153x, B = 129x. Extraction 99% EXTRACTED edges, 1% INFERRED, token cost 0.

BUT the report is only a map (god nodes like `W7()`, `P6()`, `mountGradient()`, community lists, suggested questions). With no LLM the communities are named "Community 0..98", so it tells Claude where to look, not what the code does. Claude would never read all 33 files anyway, so "report vs all files" is NOT a real session saving.

Like-for-like question tests (graph B):
1. `graphify query "how does the W7 reel use Sage and captions"` -> 2,102 tokens (5.9 KB, 0.9 s): list of W7.tsx functions with line numbers (Sage L123, Caption L95, Hook L261...) and call edges. Reading W7.tsx instead = 17,343 tokens. So 8.3x smaller, but it returns a structure outline, not the code; Claude would still open the lines it wants.
2. `graphify query "which reel compositions share the ScribbleCircle component"` -> 2,138 tokens, TRUNCATED (105 of 226 nodes shown, tool warns) with nodes like `ref_components`, noisy. `grep -l ScribbleCircle *.tsx` -> 45 tokens, exact 11 files (A1 L1 M1 N7 P6 P7 V2 V4 W5 W7 W8). Plain grep won here, ~47x cheaper and complete.
3. `graphify explain "W7"` -> "Ambiguous: matches 2 nodes", needs the full node id (`w7_w7`); then 1,141 chars: degree 21, list of calls with line numbers. Works, a bit fiddly.
4. `graphify def ScribbleCircle` -> "not found" (imported lib component, not defined in the 33 files).

## 5. Verdict and safe wording
- Can we say a number from OUR run? Yes, but only these measured ones, and always with the scope:
  - "On my Reel code (33 files, about 356,000 tokens) Graphify's summary came out about 2,800 tokens" (true, ~130x smaller). Must say it is a summary map, not the answers.
  - "One question about one reel: 2,100 tokens from the graph vs 17,300 to read the file" (true, ~8x), outline only.
  - We did NOT run a real Claude Code session with/without graph, so any "Nx fewer tokens per session" from us would be invented. Do not say it.
- Safe lines:
  - "Graphify is free and open source (Apache-2.0). Its own docs say up to 71.5x fewer tokens per query, on a 52-file test set, and about 1x on a 6-file project."
  - "On my own code the map came out about 130x smaller than the files. That is a map, not the answers."
  - "It builds a map of your code once, so Claude can look things up instead of reading files again."
  - "Test it on your own project: ask the same question with and without it and compare."
- Unsafe: "71x fewer tokens" flat or "per session"; "every session rereads your whole codebase"; "Claude killed the token problem"; "free" without "the code mapping part"; "saves you money" (plan limits not measured); "works with any AI" without naming Claude Code/others as the README lists.
- Honest nuance for a story: gain grows with project size (README: 6 files ~1x); our Reel project (33 comps, 0.36M tokens) is large enough to show the map effect, but grep beat it on a simple "which files use X" question. Official accuracy result: 82.0% vs 70.8% key facts on ERPNext, n=6.
- Setup for a non-coder: needs Claude Code already installed + terminal. Install Python 3.11.5-3.14 and uv (1-2 commands), `uv tool install graphifyy`, `graphify install`, open Claude Code in the project folder, type `/graphify .`. About 5 commands, 2-10 minutes; PATH issues (`uv tool update-shell`, "command not found") are the README's first troubleshooting item. Code-only repos need no API key. Not "one click".

## 6. Blockers / open points
- GitHub REST for this repo is blocked from the shell (repo not enabled in session), so release page/star count came from `gh search` (stars) and CHANGELOG/PyPI (release 0.9.129, 9 Dec). Stars may drift by tens per hour.
- Not tested: the `/graphify` skill inside a live Claude Code session, `graphify claude install` hook, docs/image semantic pass (needs LLM), real before/after token measurement in Claude Code. If the Reel needs a real "with vs without" screen recording, the user must run it on the laptop with `/usage` before and after.
- Their Reel's 71x is the max row of a 3-row table; the same table shows ~1x for small projects. Mention in the Reel that results scale with project size.
