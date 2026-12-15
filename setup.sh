#!/usr/bin/env bash
# One-time setup for a new Claude chat working on The Exact Method.
# Run from the repo root (branch "references"):  bash setup.sh
# Safe to run again: every step skips what is already there.
set -uo pipefail
REPO="$(cd "$(dirname "$0")" && pwd)"
SK="$HOME/.claude/skills"
TMP="$(mktemp -d)"
mkdir -p "$SK"
ok(){ echo "OK   $*"; }
warn(){ echo "WARN $*"; }

clone(){ git clone -q --depth 1 "$1" "$2" 2>/dev/null || warn "could not clone $1"; }

# 1. Skills ---------------------------------------------------------------
[ -d "$SK/content-principles" ] || cp -R "$REPO/skills/content-principles" "$SK/" && ok "content-principles"
[ -d "$SK/find-skills" ] || cp -R "$REPO/skills/find-skills" "$SK/"; [ -d "$SK/find-skills" ] && ok "find-skills (vercel-labs/skills, MIT)"
# replica (Jakeschincariol/replica-skill, MIT): 11 skills to reverse-engineer and rebuild apps (Rebuild drops). Copy in skills/replica/.
for d in "$REPO"/skills/replica/replica-*; do [ -d "$SK/$(basename "$d")" ] || cp -R "$d" "$SK/"; done; [ -d "$SK/replica-recon" ] && ok "replica (11 skills, MIT)"
# The Exact Lab skills (7 Dec). Licensed copies in skills/: skool-money-model-strategist (MIT), find-first-customers (Apache-2.0 + CC BY 4.0, impactbrussels/founderos), trend-discovery (MIT, scrapecreators), trend-radar (MIT, scrollmark), daily-ai-news (MIT, yyh211).
for s in skool-money-model-strategist find-first-customers trend-discovery trend-radar daily-ai-news; do [ -d "$SK/$s" ] || cp -R "$REPO/skills/$s" "$SK/"; [ -d "$SK/$s" ] && ok "$s"; done
# No licence upstream: cloned from source at setup, never copied into the repo.
if [ ! -d "$SK/how-to-guide" ]; then clone https://github.com/az9713/ai-co-writing-claude-skills.git "$TMP/htg" && cp -R "$TMP/htg/.claude/skills/how-to-guide" "$SK/"; fi; [ -d "$SK/how-to-guide" ] && ok "how-to-guide (az9713, cloned)"
if [ ! -d "$SK/github-trending" ]; then clone https://github.com/hoodini/ai-agents-skills.git "$TMP/ght" && cp -R "$TMP/ght/skills/github-trending" "$SK/"; fi; [ -d "$SK/github-trending" ] && ok "github-trending (hoodini, cloned)"
if [ ! -d "$SK/hackernews" ]; then clone https://github.com/okou-ai/okou-skills.git "$TMP/hn" && cp -R "$TMP/hn/hackernews" "$SK/"; fi; [ -d "$SK/hackernews" ] && ok "hackernews (okou-ai, cloned)"
rm -rf "$SK/growth-system"; cp -R "$REPO/skills/growth-system" "$SK/" && ok "growth-system (always refreshed)"

if [ ! -d "$SK/ig-reel" ]; then
  clone https://github.com/Jakeschincariol/instagram-agent-skill.git "$TMP/ig" && cp -R "$TMP/ig/skills/"* "$SK/"
fi; [ -d "$SK/ig-reel" ] && ok "instagram-agent (ig-*)"

if [ ! -d "$SK/no-slop-motion" ]; then
  clone https://github.com/ferndesk/no-slop-motion.git "$TMP/nsm" && cp -R "$TMP/nsm/skills/no-slop-motion" "$SK/"
fi; [ -d "$SK/no-slop-motion" ] && ok "no-slop-motion"

if [ ! -d "$SK/copywriting" ]; then
  clone https://github.com/coreyhaines31/marketingskills.git "$TMP/mk" && cp -R "$TMP/mk/skills/"* "$SK/"
fi; [ -d "$SK/copywriting" ] && ok "marketing skills"

if [ ! -d "$SK/remocn" ]; then
  clone https://github.com/Remocn/remocn.git "$TMP/rc" && {
    cp -R "$TMP/rc/plugins/remocn/skills/remocn" "$SK/remocn"
    cp -R "$TMP/rc/plugins/remocn/skills/add" "$SK/remocn-add"
    cp -R "$TMP/rc/plugins/remocn/skills/video" "$SK/remocn-video"
    sed -i 's/^name: .*/name: remocn-add/' "$SK/remocn-add/SKILL.md"
    sed -i 's#\.\./video/#../remocn-video/#g' "$SK/remocn-add/SKILL.md"
    sed -i 's/^name: .*/name: remocn-video/' "$SK/remocn-video/SKILL.md"
  }
fi; [ -d "$SK/remocn" ] && ok "remocn"

# real-sfx is not redistributed here (no licence file upstream): clone it.
if [ ! -d "$SK/real-sfx" ]; then
  clone https://github.com/Clipwing/skills.git "$TMP/cw" && cp -R "$TMP/cw/skills/real-sfx" "$SK/"
fi
if [ -d "$SK/real-sfx" ]; then
  mkdir -p "$HOME/sfx-library" && cp -R --update=none "$REPO/assets/sfx-library/"* "$HOME/sfx-library/"
  ( cd "$SK/real-sfx" && [ -f library_index.json ] || {
      python3 scripts/setup.py init --uisfx >/dev/null 2>&1
      python3 scripts/setup.py add-library main "$HOME/sfx-library/openverse-cc0" --tier main >/dev/null 2>&1
      python3 scripts/setup.py add-library elevenlabs "$HOME/sfx-library/elevenlabs" --tier extra --index >/dev/null 2>&1
    } )
  ( cd "$SK/real-sfx" && python3 scripts/setup.py check 2>&1 | tail -3 )
  ok "real-sfx + libraries in ~/sfx-library"
fi

# 2. Caveman + AgentOne Token Compression: skills only (no plugins, no hooks).
# Caveman (Apache-2.0) is kept in the repo. AgentOne's licence is "all rights reserved",
# so it is not redistributed here: its SKILL.md is fetched from upstream, like real-sfx.
[ -d "$SK/caveman" ] || cp -R "$REPO/skills/caveman" "$SK/"; [ -d "$SK/caveman" ] && ok "caveman (skill)"
[ -d "$SK/sellbird-playbooks" ] || cp -R "$REPO/skills/sellbird-playbooks" "$SK/"; [ -d "$SK/sellbird-playbooks" ] && ok "sellbird-playbooks (skill, AGPL copy)"
if [ ! -d "$SK/agentone-token-compression" ]; then
  clone https://github.com/IterateAI/compression.git "$TMP/ao" && [ -f "$TMP/ao/skills/agentone-token-compression/SKILL.md" ] && \
    mkdir -p "$SK/agentone-token-compression" && cp "$TMP/ao/skills/agentone-token-compression/SKILL.md" "$SK/agentone-token-compression/"
fi; [ -f "$SK/agentone-token-compression/SKILL.md" ] && ok "agentone-token-compression (skill)" || warn "agentone-token-compression not installed"

# 3. Remotion project -------------------------------------------------------
RM="$REPO/workspace/remotion"
if [ ! -d "$RM/node_modules" ]; then (cd "$RM" && npm ci --silent >/dev/null 2>&1) || warn "npm ci failed in $RM"; fi
B=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | tail -1)
[ -n "$B" ] && echo "$B" > "$RM/.browser"
[ -d "$RM/node_modules/remotion" ] && ok "Remotion project in workspace/remotion"

# 4. Python tools ----------------------------------------------------------
python3 -c "import pymupdf" 2>/dev/null || pip install -q --break-system-packages pymupdf >/dev/null 2>&1
python3 -c "import faster_whisper" 2>/dev/null || pip install -q --break-system-packages faster-whisper >/dev/null 2>&1
python3 -c "import faster_whisper" 2>/dev/null && ok "faster-whisper (caption check)" || warn "faster-whisper not installed"

# rea-video (juneyaooo/rea-video, Apache-2.0): skill kept in the repo, CLI pip-installed from a pinned commit.
[ -d "$SK/rea-video" ] || cp -R "$REPO/skills/rea-video" "$SK/"
{ command -v rea-video >/dev/null && python3 -c "import sherpa_onnx" 2>/dev/null; } || pip install -q --break-system-packages "rea-video[ocr,asr] @ git+https://github.com/juneyaooo/rea-video@557b1ee" >/dev/null 2>&1
command -v rea-video >/dev/null && [ -d "$SK/rea-video" ] && ok "rea-video (skill + CLI)" || warn "rea-video not installed"

# apify-instagram-niche-mapper (apify/awesome-skills @7618fce, Apache-2.0): idea mining on Instagram Reels. Needs pandas.
[ -d "$SK/apify-instagram-niche-mapper" ] || cp -R "$REPO/skills/apify-instagram-niche-mapper" "$SK/"
python3 -c "import pandas" 2>/dev/null || pip install -q --break-system-packages pandas >/dev/null 2>&1
[ -f "$SK/apify-instagram-niche-mapper/scripts/step1_reels.py" ] && python3 -c "import pandas" 2>/dev/null && ok "apify-instagram-niche-mapper" || warn "apify-instagram-niche-mapper not installed"

# outlier-post-finder (ScrapeCreators/social-media-research-skills @64ba7b4, MIT): backup idea-mining skill.
[ -d "$SK/outlier-post-finder" ] || cp -R "$REPO/skills/outlier-post-finder" "$SK/"; [ -d "$SK/outlier-post-finder" ] && ok "outlier-post-finder"

# ig-competitor-research (criscatalyst/creator-skills @47dcc85, MIT): Chrome backup for idea mining.
[ -d "$SK/ig-competitor-research" ] || cp -R "$REPO/skills/ig-competitor-research" "$SK/"; [ -f "$SK/ig-competitor-research/SKILL.md" ] && ok "ig-competitor-research (Chrome backup)"

# reddit-automation (flowkit-labs/skills @90c852b, MIT): find high-intent Reddit threads, draft disclosed helpful replies (human posts).
[ -d "$SK/reddit-automation" ] || cp -R "$REPO/skills/reddit-automation" "$SK/"; [ -f "$SK/reddit-automation/SKILL.md" ] && ok "reddit-automation"
# hand-raisers (ToolMonsters/hand-raisers @0d11fe1, MIT): this week's Reddit posts asking for what we sell, qualified, reply drafted (human posts).
[ -d "$SK/hand-raisers" ] || cp -R "$REPO/skills/hand-raisers" "$SK/"; [ -f "$SK/hand-raisers/SKILL.md" ] && ok "hand-raisers"
# Long-video skills (15 Dec, all MIT, copies in skills/): technical-video-script (samber), youtube-scriptwriting (cdeistopened), video-editing (affaan-m/ecc), screen-recording-demos (iamaanahmad).
for s in technical-video-script youtube-scriptwriting video-editing screen-recording-demos; do [ -d "$SK/$s" ] || cp -R "$REPO/skills/$s" "$SK/"; [ -f "$SK/$s/SKILL.md" ] && ok "$s"; done

# Limit Fix setup (user rule 14 Dec, from our own PDF The Limit Fix section 03): chores run on Haiku.
mkdir -p "$HOME/.claude/agents"
for a in chore-helper Explore; do cmp -s "$REPO/agents/$a.md" "$HOME/.claude/agents/$a.md" || cp "$REPO/agents/$a.md" "$HOME/.claude/agents/"; done
[ -f "$HOME/.claude/agents/chore-helper.md" ] && [ -f "$HOME/.claude/agents/Explore.md" ] && ok "Limit Fix agents (chore-helper + Explore on Haiku)"

ok "ElevenLabs: through Composio (no key needed in the chat)"

rm -rf "$TMP"
echo "Setup done."
