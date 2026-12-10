# I-1 fact check (checked 10 Dec 2026)

## Composio
- Does (README, github.com/ComposioHQ/composio): "1000+ pre-authenticated toolkits" so agents can turn intent into action.
- Apps number: README "1000+ toolkits / 1000+ apps"; docs.composio.dev/docs/composio-connect.md says "more than 1,500 apps"; composio.dev/pricing says "2,000+ apps". Official figures disagree. SAFE: "1,000+".
- Free: composio.dev/pricing Free plan $0, no card, 10,000 tool calls/month, $2 one-time credits, up to 3 custom MCP servers. (WebFetch returned stored copy, 10 Dec; recheck the page before filming.)
- Install (docs.composio.dev/docs/composio-connect.md): Claude desktop: + in message box > Connectors > Add connector > Add custom connector, name "Composio", URL https://connect.composio.dev/mcp, Add, sign in in browser. Claude Code: docs say paste a prompt / run `curl -fsSL https://composio.dev/install | sh` then `composio login` (no `claude mcp add` line in docs). Generic Claude Code HTTP MCP: `claude mcp add --transport http <name> <url>` (code.claude.com/docs/en/mcp), so `claude mcp add --transport http composio https://connect.composio.dev/mcp` is our inference, not a Composio-documented line. claude.ai: docs do not cover it. No API key for these setups.
- Caveat: Claude Code docs warn "Verify you trust each server before connecting it. Servers that fetch external content can expose you to prompt injection risk." Composio acts as you in connected accounts (send Gmail, etc.).

## Claude in Chrome
- Does (claude.com/chrome): "reads the page you're signed in to, then clicks, types, and fills forms while you decide what happens next." Also "Claude in Chrome is a browser extension that lets Claude work on the web pages you have open."
- Plans: "Available on all paid plans" (help article: Pro, Max, Ultra, Team, Enterprise). Not free.
- Browsers: Google Chrome only; not other Chromium browsers or mobile (support.claude.com/en/articles/12012173).
- Install: click Add to Chrome (Chrome Web Store), sign in with Claude account, pin it, grant permissions (scripting, debugger, tabs). Also via Claude desktop app Settings > Customize > Connectors; in chats it is off by default, enable per conversation. Works with Claude Code too ("Claude Code and the Chrome extension work together"). Desktop app must be open for local-file tasks or driving Chrome from another surface.
- Caveats: "Pages can hide instructions meant to redirect Claude." "While we've implemented protections, they aren't foolproof." Can hallucinate. Avoid banking, health records, credentials, financial transactions. Asks before sensitive actions like purchases.
- NOT sourced: "uploads" (page text lists clicks, types, fills forms only); "works on sites without an API" (nobody says this; it is an inference from "works on pages you have open").

## find-skills (vercel-labs/skills)
- Does: skill's own description: "Helps users discover and install agent skills when they ask 'how do I do X', 'find a skill for X'". skills.sh page: "Discover and install specialized agent skills from the open ecosystem when users need extended capabilities."
- Free: yes. Repo licence MIT ("This project is licensed under the MIT License"). CLI is open source.
- Install: `npx skills add https://github.com/vercel-labs/skills --skill find-skills` (skills.sh/vercel-labs/skills/find-skills). Then ask Claude "find a skill for X"; it runs `npx skills find [query]` and `npx skills add <package>`. Needs Node/npx. Agents: Claude Code, Cursor, Codex, Copilot, Windsurf, Gemini and more. Skills run in Claude Code, and in Claude desktop/claude.ai only if skills are uploaded there; the npx route is Claude Code (terminal) / this kind of coding agent.
- Number: skills.sh page showed "4.7M installs" for find-skills (stored copy 9 Dec); only say if shown live on screen.
- Caveat: skills.sh docs: skills "aren't guaranteed to be safe or high quality, so review them before installing." So "installs it" should be "finds it and installs it when you say yes".

## Caveman (JuliusBrussee/caveman)
- Source in setup.sh: skills/caveman in our repo (copy of JuliusBrussee/caveman, Apache-2.0; our copy is the plain SKILL.md only).
- Does (repo About, live 10 Dec, v5.1.0): "why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable."
- Free: yes, Apache-2.0 (About also lists MIT). Auto part: earlier README said it needs a free account.
- Install (README): skill only `npx skills add JuliusBrussee/caveman -g`; everything `npx @caveman-ai/cli@latest` (Node 22.13+); Claude Code plugin `claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman`. Claude web/phone/Cowork: Customize > Plugins, README says "Not tested end to end yet".
- Numbers (exact, with conditions): "42.9% cheaper whole Claude Code sessions, 32 coding & ops tasks, Sonnet 5.5, 32 of 32 passed" (this is the Read less part = trimmed tool output, measured in dollar cost, not plan limit); "Say less" (the short-answer voice) is only "3% shorter than 'Answer concisely.' (ultracave 35%), n=10", rules cost ~1,160 input tokens, "if you pay per request (GitHub Copilot), shorter answers save nothing". Old "cuts 65% of tokens" repo-description wording is gone and was never a measured result. Third-party: JetBrains 8.5% fewer output tokens (86 tasks, no measurable quality loss); Elastic 63.6% fewer response tokens (remade version). SAFE: no percentage, or "up to ~43% cheaper sessions in the project's own test" only with that caveat. Do NOT claim a percentage for the skill-only voice.
- Caveat: plugin/CLI install runs scripts and hooks on your machine; piping curl|bash is offered. Our setup.sh uses skill only, no plugin.

## Contradictions with planned lines
1. "connects Claude to over a thousand apps": OK ("1,000+" in README; other pages say 1,500+/2,000+). Say "over a thousand".
2. "there's a free plan": OK for Composio (Free $0, 10,000 tool calls/mo). Be careful it is not the same for Chrome (paid Claude plan needed) , so do not say "all free".
3. "Claude gets your real browser: clicks, types, uploads and fills out forms": clicks/types/fills forms are sourced; "uploads" is not on the official page; also it is Chrome only and paid plans only. Drop "uploads" or say "fills forms".
4. "works on sites without an API": not stated by Anthropic. Safer: "it works on pages you're already signed in to".
5. "find-skills searches for a skill that already does it and installs it": mostly OK per its description; soften to "finds a skill and installs it for you" and note it asks you first / skills are unvetted.
6. "Caveman makes Claude answer short so it burns less of your limit": partly CONTRADICTED. Short-answer part saves only ~3% vs "be concise" per README; large savings come from trimming tool output, measured in API cost, not Pro/Max limit; no figure is about your usage limit. Safer: "talks in short caveman sentences; fewer tokens". Our own use is skill-only (voice).

## One prompt for all four?
- Composio: yes via Claude Code (install script + `composio login` needs browser sign-in, so the user must click once).
- find-skills and Caveman: yes, `npx skills add ...` commands, a prompt can run them.
- Claude in Chrome: no, not by prompt. Official steps are Add to Chrome in Chrome Web Store, sign in, pin, grant permissions. I found no documented command that installs the extension (cannot fully prove none exists). Claude Code can then use it once installed.
- So honest line: one prompt sets up 3 of 4, you click Add to Chrome yourself.

## Screenshots (workspace/remotion/public/i1v/shots/, 1080x1350)
- composio.png OK (GitHub repo page), findskills.png OK (GitHub vercel-labs/skills), caveman.png OK (GitHub, shows v5.1.0, 125.9k stars), chrome.png OK (claude.com/chrome; announcement popup on first shot, retaken hiding it, check). Extras: chrome_alt.png (Chrome Web Store, loaded), composio_site.png (composio.dev). GitHub shots are cluttered (header + file tree); crop recommended. None failed.

## Real find-skills run (10 Dec 2026)
`npx skills find "make reels"` top 3: iart-ai/tiktok-video-skills@short-form-video 10K installs; iart-ai/ad-video-skills@ad-creative-video 3.6K; melvynx/video-agent-skills@insta-audit 3K.
