# Facts for "Make animated Reels with Claude, no editing"
All lines checked 11 Dec 2026. Official sources only. UNVERIFIED = could not confirm from an official page.

## 1. Claude Code
- Plans that include Claude Code: Pro, Max, Ultra, Team, Enterprise (or Console account). Free plan does NOT.
  - Source: https://code.claude.com/docs/en/setup
  - Quote: "The free claude.ai plan does not include Claude Code access."
  - checked 11 Dec 2026
- Desktop app has a Code tab, works without terminal; needs paid plan.
  - Source: https://code.claude.com/docs/en/desktop-quickstart
  - Quote: "Claude Code is in the **Code** tab at the top of the app's sidebar."
  - Quote: "without using a terminal"
  - checked 11 Dec 2026
- Desktop app is available for macOS and Windows (x64; ARM64 on Windows 11 / ARM64 installer for Win 10 ARM).
  - Source: https://code.claude.com/docs/en/desktop-quickstart
  - Quote: "Universal build for Intel and Apple Silicon"
  - Quote: "For x64 processors, and ARM64 on Windows 11"
  - checked 11 Dec 2026
- Desktop app needs no Node.js and no CLI install.
  - Source: https://code.claude.com/docs/en/desktop-quickstart
  - Quote: "you don't need to install Node.js or the CLI to use the Code tab"
  - checked 11 Dec 2026
- Git for Windows is NOT required (optional) for native Windows CLI; without it Claude Code uses PowerShell. (This is about the CLI; desktop-quickstart lists no Git requirement. Desktop page says session isolation/worktrees need Git.)
  - Source: https://code.claude.com/docs/en/setup
  - Quote: "Installing Git for Windows is optional."
  - Quote: "Session isolation requires Git" (https://code.claude.com/docs/en/desktop)
  - checked 11 Dec 2026
- CLI system requirements: macOS 13.0+, Windows 10 1809+, 4 GB+ RAM, internet.
  - Source: https://code.claude.com/docs/en/setup
  - Quote: "macOS 13.0+" / "Windows 10 1809+"
  - checked 11 Dec 2026
- Whether desktop-app Code tab itself needs Git on Windows beyond worktrees: UNVERIFIED (desktop page was only partly read, 100k of 274k chars).

## 2. Node.js and Remotion requirements
- Remotion docs say minimum Node 16 (or Bun 1.0.3). Remotion v4 and v5 migration pages both say the same.
  - Source: https://www.remotion.dev/docs/
  - Quote: "you need at least Node 16 or Bun 1.0.3"
  - Source: https://www.remotion.dev/docs/5-0-migration
  - Quote: "The minimum Node version is now 16."
  - checked 11 Dec 2026
  - Practical note: current Node LTS is far above 16, so any LTS works.
- Node.js current LTS shown on nodejs.org: v26.15.0.
  - Source: https://nodejs.org/en/download
  - Quote: "Latest LTS"
  - checked 11 Dec 2026
- Official Node install method for Mac/Windows (installer, package manager): UNVERIFIED (nodejs.org/en/download page did not render installer links in fetch; only a Windows .msi note).
  - Source: https://nodejs.org/en/download
  - Quote: "use the Windows Installer (.msi) for system-wide installations"
- Remotion system requirements page (OS list, ffmpeg bundled or not): UNVERIFIED (docs/system-requirements and docs/ffmpeg returned fetch errors).
- Remotion renders with Chrome Headless Shell that it downloads itself.
  - Source: https://www.remotion.dev/docs/cli/render
  - Quote: "Remotion downloads and uses Chrome Headless Shell"
  - checked 11 Dec 2026

## 3. Remotion license, commands, skills
- Free license: individuals and companies up to 3 people, unlimited commercial use.
  - Source: https://www.remotion.dev/docs/license/pricing.md
  - Quote: "For individuals and companies of up to 3 people."
  - Quote: "unlimited commercial use"
  - checked 11 Dec 2026
- Remotion also says it is free for any individual or small company.
  - Source: https://www.remotion.dev/docs/license/pricing.md
  - Quote: "completely free to use for any individual or small company"
  - checked 11 Dec 2026
  - Note: https://www.remotion.dev/docs/license itself only links to the pricing page; eligibility quiz at remotion.dev/license/quiz; Terms apply.
- Create a new project:
  - Source: https://www.remotion.dev/docs/
  - Command: `npx create-video@latest --yes --blank my-video` then `cd my-video`, `npx remotion skills add`, `npm run dev`
  - Quote: "using the blank template and Agent Skills"
  - checked 11 Dec 2026
- Render command: `npx remotion render <composition-id> <output-location>` (example `npx remotion render HelloWorld`). Default codec H.264 (MP4). An explicit `out/video.mp4` path is the output argument.
  - Source: https://www.remotion.dev/docs/cli/render
  - Quote: "npx remotion render <entry-point|serve-url>? <composition-id> <output-location>"
  - Quote: "it will use the H.264 encoder"
  - checked 11 Dec 2026
  - Note: page shows no explicit ".mp4 is default" sentence; "mp4 out file" works by H.264 + path ending .mp4 (inference).
- Official Remotion agent skills exist:
  - Source: https://www.remotion.dev/docs/ai/skills
  - Inside a Remotion project: `npx remotion skills add`
  - Not in a project: `npx skills add remotion-dev/skills`
  - Quote: "npx skills add remotion-dev/skills"
  - checked 11 Dec 2026
  - Also on https://www.remotion.dev/docs/: `npx -y skills@latest add remotion-dev/skills -g -y`

## 4. ElevenLabs
- Free plan: 10k credits per month, $0.
  - Source: https://elevenlabs.io/pricing
  - Quote: "10k credits per month"
  - checked 11 Dec 2026
  - Minutes-equivalent of 10k credits: UNVERIFIED (pricing table garbled in fetch).
- Free plan has NO commercial license.
  - Source: https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform
  - Quote: "does not include a commercial license and cannot be used for any commercial purpose"
  - checked 11 Dec 2026
- Attribution required on free plan: put "elevenlabs.io" or "11.ai" in the title when publishing.
  - Source: https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform
  - Quote: "elevenlabs.io" or "11.ai" in the title
  - checked 11 Dec 2026
- Cheapest paid plan: Starter, $6/month (first month $1), $60/year; 30k credits/month.
  - Source: https://elevenlabs.io/pricing
  - Quote: "$6 per month" / "30k credits per month"
  - checked 11 Dec 2026
- Starter unlocks Commercial License, Instant Voice Cloning, 20 Projects in Studio, Dubbing Studio.
  - Source: https://elevenlabs.io/pricing
  - Quote: "Commercial License"
  - checked 11 Dec 2026
  - Note: prices may differ by region/currency; user is in Europe.

## 5. Instagram Reels
- Max length of Reels recorded/edited in the app: 3 minutes per Instagram meta description; Instagram's feature page FAQ says up to 20 minutes record/edit, and Reels over 3 min won't be recommended to new audiences. Sources conflict by page; say "up to 3 minutes is the safe number".
  - Source: https://help.instagram.com/2720958398006062/
  - Quote: "Record and edit videos up to 3 minutes with Instagram Reels."
  - Source: https://about.instagram.com/features/reels
  - Quote: "Reels over 3 minutes won't be recommended to new audiences."
  - checked 11 Dec 2026 (fetched pages were stored copies dated Oct 2026)
- Creators FAQ: videos for unconnected audiences 3 minutes or less; upload the highest resolution possible.
  - Source: https://creators.instagram.com/faq?locale=en_US
  - Quote: "Upload the highest resolution possible."
  - checked 11 Dec 2026
- Recommended aspect ratio (9:16) and size (1080x1920): UNVERIFIED. The article "Reel size & aspect ratios on Instagram" exists (https://help.instagram.com/1038071743007909) but its body did not load; only title/description about "Reels aspect ratios, cover photo sizes and how to choose upload quality".
- File format (MP4/MOV): UNVERIFIED from Instagram sources.

## 6. Claude Motion
- Confirmed: available in beta on Team and Enterprise only.
  - Source: https://support.claude.com/en/articles/17454997
  - Quote: "Claude Motion is available in beta on Team and Enterprise plans."
  - Also: on by default for Team, off by default for Enterprise until an owner turns it on.
  - checked 11 Dec 2026
