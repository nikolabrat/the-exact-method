# L1 fact-check (3 Dec 2026, official Anthropic sources only)

1. API prices per MTok (input / output) - https://platform.claude.com/docs/en/about-claude/pricing (docs.claude.com redirects here)
   - Haiku 5.5: $0.10 / $0.50 for prompts up to 100,000 tokens; $0.50 / $2.50 above 100,000 (5x on both). Batch: $0.05/$0.25 -> $0.25/$1.25.
     Quote: "a request whose prompt is over 100,000 tokens pays higher prices."
     Prompt length counts cache reads/writes; per request, even if part is cache hit.
   - Haiku 4.5: $1 / $5
   - Sonnet 5.5: $2 / $10
   - Opus 5.5: $4 / $20
   - Sonnet 5.5 / Opus 5.5: no long-context surcharge. Quote: "include the full 1M token context window at standard pricing."
   - Haiku 4.5: page gives no surcharge rule.

2. /advisor - https://code.claude.com/docs/en/advisor and https://code.claude.com/docs/en/commands
   - Does: main model consults a second (stronger) model at key moments. Quote: "consult a second, typically stronger model at key moments"
   - Claude decides when to call it; advisor sees full conversation; runs server-side. Experimental.
   - Setup (3 ways): `/advisor opus` (saves to advisorModel; no arg = picker; `/advisor off`), settings `{"advisorModel": "opus"}`, or `claude --advisor opus` (one session).
   - Main model = whatever you picked with /model. Advisor must rank at or above main. Examples: Sonnet 5.5 main -> Fable, Opus 5+, Sonnet 5.5; Opus 5/5.5 main -> Fable, Opus 5+; Haiku 5.5 main -> Fable, Opus 4.7+, Sonnet 5+, Haiku 5.5. Haiku 4.5 can call but not be an advisor.
   - Versions: /advisor in non-interactive/SDK/desktop/Remote Control needs v2.1.260+; Haiku 5.5 as main or advisor needs v2.1.293+; AWS/Google-managed providers need v2.1.300+.
   - Plans/providers: "available to both subscription and API-billed accounts". Needs Anthropic API, Claude Platform on AWS or Claude Models on Google Cloud. NOT Bedrock, Google Cloud Agent Platform, Foundry.
   - Cost: "advisor usage counts toward your plan's usage limits" (Fable advisor bills to usage credits on some plans).

3. Default model and /model - https://code.claude.com/docs/en/model-config
   - Default: Pro, Max, Ultra, Team, Enterprise, API all "defaults to Opus 5.5" (Foundry: Sonnet 5.5). Not plan-split between Pro and Max.
   - /model aliases: default, best (= opus), fable, sonnet, opus, haiku, sonnet[1m], opus[1m], opusplan.
     "opus during plan mode, then switches to sonnet for execution" (opusplan[1m] for 1M context; /model needs v2.1.265+).
     On Anthropic API: opus/sonnet/haiku = Opus 5.5 / Sonnet 5.5 / Haiku 5.5.
   - Caveat: support page https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code says default "depends on how you signed in and on your organization's settings"; run /model to see yours.

4. Subagents - https://code.claude.com/docs/en/sub-agents
   - Yes, haiku allowed. Quote: "`sonnet`, `opus`, `haiku`, `fable`, a full model ID such as `claude-opus-5-5`, or `inherit`."
   - Explore does NOT default to Haiku. Quote: "the parent conversation's model." On subscription/Console/gateway it runs on the `opus` alias target; on Bedrock/Google/Foundry/AWS it stays on Fable.
   - To run Explore on Haiku: define your own subagent named Explore with `model: haiku`. Quote: "define one with `model: haiku`"
   - Built-ins on Haiku: claude-code-guide (Haiku), web-fetch (Haiku, or parent model if Haiku unusable). statusline-setup = Sonnet. Plan and general-purpose = parent's model.
   - Cost page also recommends it: https://code.claude.com/docs/en/costs ("specify `model: haiku` in your subagent configuration").

5. Subscription limits by model - https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code
   - Yes, in Claude Code. Quotes: Opus "uses meaningfully more of your quota." and "Opus costs several times more per turn than Sonnet, and Sonnet more than Haiku." Haiku = "the fastest and cheapest option."
   - Caveat: that article does not give exact multipliers and does not name Pro/Max in its metering table.
   - Max plan page (https://support.claude.com/en/articles/11049741-what-is-the-max-plan): "a weekly usage limit that applies across all models" plus "a separate weekly limit for Fable." No Opus-vs-Sonnet rates there.
   - Usage-limits page (https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work): lists "which Claude model you're chatting with" as a factor, no numbers.
   - Claude Code errors: model-specific "You've hit your Opus limit" / "Sonnet limit" messages exist (https://code.claude.com/docs/en/costs).
   - Exact multiplier (e.g. "5x"): NOT FOUND.

6. Usage commands - https://code.claude.com/docs/en/commands and https://code.claude.com/docs/en/costs
   - /usage: "Show session cost, plan usage limits, and activity stats." Pro/Max/Ultra/Team/Enterprise also get a breakdown of what counts against limits (skills, subagents, plugins, MCP servers, % shares, recommendations), 24h/7d toggle (d/w keys), usage-credits row. Subscribers see "plan usage bars, activity stats, and a usage breakdown". Session cost figure "isn't relevant for billing" for subscribers (API-user oriented). Figures computed from local history on this machine (other devices/claude.ai not included). Breakdown needs v2.1.305+ for fix shortcut.
   - /cost: "Alias for `/usage`" (also /stats).
   - /status: "Open the Settings interface on the Status tab, showing version, model, account, and connectivity." Not a usage view.
   - Also: /usage-credits (manage extra usage), /insights (HTML report of how you work).
