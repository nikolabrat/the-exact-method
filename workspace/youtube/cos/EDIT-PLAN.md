# "I gave my business an AI chief of staff": script + edit plan (v1, 15 Dec)

**Promise (one sentence):** In about 20 minutes, with no code, you can set Claude up so every weekday morning it plans your day from your email and calendar, writes your replies as drafts, and keeps your to-do list current, and it never sends anything on its own.
**Shape:** tutorial / problem → result → build → run. 16:9, 1920x1080, 30 fps. **Target runtime 9:30–10:30.**
**Narrator:** Sage (ElevenLabs "Mike" voice, eleven_v4, same settings as the Reels). Speaks as the guide, never as Alex. Honest framing: Maple & Ink is a demo business so we can show a real inbox without anyone's private mail.
**Look:** our Reels style carried to 16:9: paper background with dot grid, ink-outlined cards with hard shadows, Archivo / Newsreader italic / Plex Mono, red-orange-mint-gold accents. No music. Light SFX only (zoom whoosh, card pop, stamp, chapter tick).

---

## 1. How the screen footage is treated (every clip)

- **Frame:** the screen recording never sits flat full-screen. It lives in a rounded "screen card" (ink border, hard shadow) on the paper background at about 88% size, so the brand frame stays visible.
- **Always cropped out:** the Ubuntu top bar and the left dock (zoomed past in every shot).
- **Zoom:** smooth eased camera moves (Remotion interpolate on scale + translate). Default 1.0×, reading zooms 1.6–2.2× on the part that matters, never jumps. One move at a time; hold 1.5–2.5 s after each zoom lands.
- **Waiting:** every "Claude is thinking" stretch is sped up 4–8× with a small chip in the corner (⏩ 6×). No spinner longer than 1 s at normal speed.
- **Emphasis kit:** ink highlight box + the rest dimmed 40%; ScribbleCircle (remocn) on single words or numbers; callout pins (numbered dots with a short label); red **BLOCKED** stamps; green ✓ ticks.
- **Cursor:** a click ripple wherever a click lands.
- **On-screen text:** short labels only, never the sentence Sage is saying.

## 2. Where Sage appears

| Mode | When | Where |
|---|---|---|
| **Full presenter** (big talking bust, left 45% of frame, card on the right) | Intro, each chapter card, the safety explainer, the "watch out" caveats, outro | Left side, footage shrinks to a card on the right |
| **Corner bubble** (talking bust in a 240 px circle) | While narrating over footage where the bottom-right corner shows nothing important (Claude thinking, settings pages) | Bottom-right, 40 px margin |
| **Hidden** | Whenever text is being read: files scrolling, the brief, the drafts, the weekly review, the before/after | Off screen (slides out) |

Rule: Sage never covers anything the viewer needs to read. Checked on the frame sheets at QA.

## 3. Blur / hide list (must be clean before anything ships)

| # | What | Where | How |
|---|---|---|---|
| 1 | Device name "nikola-ThinkPad-T460" in Claude's right panel ("Used in this session") | Every Claude-app clip | Blur box tracked to the panel row (the panel is fixed, so one static box per layout) |
| 2 | Folder path "/home/nikola/MapleInk" in the folder-permission popup | Daily brief clip, first ~3 s | Cut: start after Allow |
| 3 | Line "All 5 emails came from the same address (theexactmethodhq@gmail.com)…" | Daily brief, Heads-up section | Blur that bullet; zoom framing keeps it out where possible |
| 4 | Line "Check the address: all 3 drafts go to theexactmethodhq@gmail.com…" | Drafts clip | Blur that bullet |
| 5 | Your own plugins/skills list in the + menu (seo-pins, it-reelsmaker, AnimatedWebs, Remotion…) | Gmail + Calendar connect clips | Blur the menu list except the "Plugins" row being clicked |
| 6 | Plugins page: Composio (connect.composio.dev), Semrush "sign-in expired", Buffer, Claude in Chrome rows | Gmail + Calendar connect clips | Blur the "Your plugins" list; keep the search box and Gmail result sharp |
| 7 | Google "Choose an account" screen | Calendar connect clip end | Cut before it |
| 8 | Text-editor tab row (other files incl. a "L-3 I killed the t…" tab) | Files opened in B02b, B03, B04, skill file | Crop/zoom to file content; blur the tab row if visible |
| 9 | Recent artifacts row + "Back at it" home screen | B01 start | Cut: start at the send |
| 10 | Any other "nikola", "theexactmethod", "composio", real email address | All clips | **Automated OCR sweep at 1 fps over every used second** (agent), every hit fixed and re-checked before render |

## 4. Chapters (YouTube)

00:00 What it does · 00:45 One folder, three files · 03:40 Connect Gmail and Calendar safely · 05:50 Build the three skills · 07:15 Run it: brief and drafts · 08:50 Put it on autopilot · 09:30 Weekly review and the before/after

## 5. Beat-by-beat script

Clip names = what you recorded. Source seconds are approximate; exact cut points get set from frames at build time. "Core" beats can't be cut; "cut" beats go first if we run long.

### Chapter 1 · What it does (0:00–0:45) · core

| # | Visual / animation | Sage (narration) | Sage mode |
|---|---|---|---|
| 1 | Cold open on the payoff: daily brief output (brief clip, ~55–70 s) in the screen card, camera glides down TOP 3 → NEEDS YOU → OVERDUE with callout pins 1-2-3. Then a fast cut to Gmail Drafts with 3 drafts (drafts clip end). Stamp "0 emails sent". | "Every weekday morning, this writes my plan for the day. It reads my email and my calendar, tells me the three things that matter, and writes my replies as drafts. It has never sent a single email on its own." | Hidden |
| 2 | Split screen: left = B01 answer ("I can't see your calendar…"), right = B14 answer ("three quick things tonight"). Labels "plain Claude" / "my chief of staff". | "Same question, same Claude. On the left, it knows nothing about me. On the right, it knows my business, my week and my inbox." | Hidden |
| 3 | Title card animates in: "Build your AI chief of staff" + 3 icons (folder, envelope, calendar) + "No code · ~20 min". Prerequisite chips pop: "Claude Pro" · "Claude desktop app" · "Gmail + Google Calendar". | "You need a paid Claude plan, the desktop app, and Gmail with Google Calendar. No code. I'll build the whole thing in front of you in about ten minutes, and every file is in the description." | Full presenter |

### Chapter 2 · One folder, three files (0:45–3:40) · core

| # | Visual / animation | Sage | Sage mode |
|---|---|---|---|
| 4 | Animated system diagram (the map of the video): empty folder card → 3 file cards fly in (business-instructions, writing-style, STATUS) → CLAUDE.md "rules" card on top → plugs for Gmail + Calendar → 3 skill cards → a clock "weekdays 7:49". Each piece greys out after appearing; it lights back up at its chapter. | "Here's the whole system. One folder on your computer. Three files that tell Claude who you are, how you write, and what's on your plate. A rules file so it reads them every time. Then Gmail, Calendar, and three skills. That's it." | Full presenter |
| 5 | Short card: "Demo business: Maple & Ink · Alex · planners + design work". | "For this video I'm using a demo business, Maple & Ink, run by Alex. Real emails, real calendar, but nobody's private inbox." | Corner |
| 6 | B02a: zoom 1.8× on the prompt with the pasted notes (highlight the messy notes), Enter, thinking sped up 6×, then zoom on Claude's summary ("Some things I added or worked out": overdue invoice, restock). | "Step one: give Claude the business. I start a new chat, connect an empty folder, and paste my rough notes, typos and all. I ask it to turn them into a clean instructions file: who I am, what I sell, this quarter's goals, the people, and the rules." | Corner during thinking, hidden on the summary |
| 7 | B02b: business-instructions.txt in the editor, cropped to content, slow scroll; highlight boxes on "WHAT I SELL", "THIS QUARTER'S GOALS", and the RULES line "Never send email". | "Notice it didn't just tidy up. It worked out that Priya's invoice is thirteen days late and that the restock is due Thursday." | Hidden |
| 8 | B03: prompt + 3 pasted emails (zoom), sped thinking, Claude's style summary zoomed (Short · Hi/Hey · warm · signs off Alex), then writing-style.txt scroll with ScribbleCircle on the sign-off rule. | "Step two: how you write. I paste three emails I actually sent and ask it to study them. It picks up the details: short sentences, 'Hi' for clients and 'Hey' for suppliers, and I sign off with just 'Alex'. Every draft it writes later follows this file." | Corner, then hidden |
| 9 | B04: to-do dump pasted (zoom), sped thinking, STATUS.md opened: highlight Today / Overdue / Waiting on / Log, one by one. Callout on "suggests which listing Sam updates first". | "Step three: everything on my plate. One messy paragraph in, a status file out, with today, this week, what's overdue, what I'm waiting on, and a dated log. This file is the memory of the whole system. Claude reads it every morning and updates it every time it does something." | Hidden |
| 10 | B05: prompt (zoom), result: "I saved your instructions as CLAUDE.md". Diagram mini-card: CLAUDE.md lights up. | "Last part of the setup: make it permanent. I tell Claude to read those three files at the start of every session, to keep the status file current, and to never send, reply to or forward email. It saves that as CLAUDE.md, the file it checks first in this folder." | Corner |
| 11 | Rehook card (Sage full): "Now the part that scares people: giving it your inbox." | "Now the part most people get nervous about. Giving it your inbox." | Full presenter |

### Chapter 3 · Connect Gmail and Calendar safely (3:40–5:50) · core

| # | Visual / animation | Sage | Sage mode |
|---|---|---|---|
| 12 | Calendar clip: Week view, zoom on Wed–Fri, pins on the 4 events. | "Here's Alex's real week: a focus block Wednesday morning, a call with Jordan at three, the Etsy restock deadline Thursday, and the printer call Friday." | Hidden |
| 13 | Inbox clip: 6 senders, pins on Jordan, Hannah, Sam; PaperCraft dimmed with a "noise" tag. | "And the inbox: a client wants to move a call, a customer wants a refund, the printer sent a quote, my assistant has a question, and one newsletter nobody needs." | Hidden |
| 14 | Gmail connect clip, **blur #5 #6 applied**: + menu → Plugins → search "gmail" → Connect (speed 1.5×). Cut at sign-in. Then the connected clip, zoom on "Connected". Same for Calendar (only 2 s of it, as a quick repeat). | "Connecting takes a minute. In the plus menu, open Plugins, search for Gmail, and connect it with your Google account. Then the same for Google Calendar." | Corner |
| 15 | Calendar question clip: prompt zoom, sped thinking, answer zoom; ScribbleCircle on "Some things don't match what you told me". | "First test: what's on my calendar this week. It gets all four, and then it flags that Jordan's email asks to move his call. It's already cross-checking." | Hidden |
| 16 | Lock clip, slowed to 0.6×: Gmail → Permissions; zoom on Forward / Reply / Send rows; three red BLOCKED stamps land on them one by one; then a green ✓ on "Create draft · Needs approval". | "This is the most important setting in the video. Open Gmail's permissions and set send, reply and forward to Blocked. Now it physically can't send anything. Drafts are allowed, and only after I approve. The rule in the file asks it not to send; this setting makes sure it can't." | Full presenter (footage as card on the right) |

### Chapter 4 · Build the three skills (5:50–7:15) · core

| # | Visual / animation | Sage | Sage mode |
|---|---|---|---|
| 17 | Skills clip: the long prompt zoomed, names highlighted one by one (daily-brief, draft-replies, weekly-review); thinking sped 8×. | "Skills are saved routines Claude can run on command. I ask it to build three: a daily brief, draft replies, and a weekly review, each with exactly what to read and what to output." | Corner |
| 18 | Skills clip: the "Skill proposals" cards; zoom on /daily-brief card, click ripple on **Save**, ✓ on each. | "It writes them and offers to save each one. One click each, and they're installed." | Hidden |
| 19 | Skill-show clip: folder with 3 zips (pins), then daily-brief SKILL.md scroll; highlight "1. Read the folder", "2. Gather", "4. Reply in this format", "Rules: never send". | "It also zipped them into the folder, so you can share them. Here's the daily brief from the inside: read the files, check the calendar and the last day of email, answer in a fixed format, update the status file, and never send." | Hidden |

### Chapter 5 · Run it: brief and drafts (7:15–8:50) · core

| # | Visual / animation | Sage | Sage mode |
|---|---|---|---|
| 20 | Brief clip from after Allow (**blur #2 cut**): "Run my daily brief." in a fresh chat; zoom on "Used in this session: Skills · daily-brief" while thinking at 6×. | "Here's the payoff. A brand-new chat, three words: run my daily brief. It loads the skill and the files on its own." | Corner |
| 21 | Brief output, **blur #3 applied**, camera walks TOP 3 → TODAY/TOMORROW → NEEDS YOU → OVERDUE → HEADS UP (2 s each). ScribbleCircle on "13 days late" and on the Thursday clash heads-up. | "Top three: finish Jordan's logos, answer Sam, sort out Hannah's refund. Then the schedule, who needs me, what's overdue, and a heads-up I'd have missed: if Jordan's call moves to Thursday, it lands on restock day." | Hidden |
| 22 | Drafts clip, **blur #4 applied**: prompt, approvals (show one approval click), result "DRAFTS READY (3)" zoom, [CHECK] markers highlighted in gold; then Gmail Drafts list with 3 drafts. | "Then: draft the replies. It writes three, to Jordan, Sam and Hannah, in my voice, and it leaves a CHECK marker wherever only I can decide, like the new price or whether I have the file. It skipped Dana and Priya because they didn't ask for anything. In Gmail: three drafts, zero sent." | Hidden |

### Chapter 6 · Put it on autopilot (8:50–9:30) · core

| # | Visual / animation | Sage | Sage mode |
|---|---|---|---|
| 23 | Schedule clip: prompt, the "Maple & Ink daily brief · Every weekday at 7:49" card zoomed; ScribbleCircle on 7:49. | "One more sentence makes it automatic: every weekday at eight, run my daily brief. It set it for 7:49, so a busy server doesn't delay it." | Corner |
| 24 | Sage full presenter + 2 warning cards: "Laptop awake + app open" and "Check the folder access on the task". | "Two honest catches. Because it reads files on your computer, your laptop has to be awake with the Claude app open at that time. And open the task once to make sure it's allowed into the folder." | Full presenter |

### Chapter 7 · Weekly review and the before/after (9:30–10:20)

| # | Visual / animation | Sage | Sage mode |
|---|---|---|---|
| 25 | Weekly review clip (cut: show only the result, 12 s): MONEY and NEXT WEEK TOP 3 zoomed; pin on "Owed: $1,230". | "And on Friday: run my weekly review. Done, slipped, money in and owed, and next week's top three." | Hidden · **cuttable** |
| 26 | Back to the split screen from beat 2, now played in full (B01 left vs B14 right). | "So, same question as the start. What should I focus on today? Before: generic advice. Now: reply to Sam, Jordan and Hannah, and your drafts are already waiting." | Hidden |
| 27 | Outro: diagram from beat 4 fully lit; file cards; "Files in the description" + "Ready-made versions in The Exact Lab". | "Everything I typed, the three skills and the ready-made files are linked below. If you'd rather skip the build, the finished versions are in The Exact Lab. Set it up once, and every morning starts with a plan." | Full presenter |

Word count ≈ 1,250 → ~8.5 min of speech; with holds and footage ≈ 10 min.

## 6. Cut list (decided now)

- Cut: B01 home screen before the send; all file-manager navigation; every permission popup (folder access) except the one approval click in beat 22; the Calendar connect clip except 2 s; the Google sign-in; the end of the long skills clip (folder opening, it's in the skill-show clip); weekly review except its result.
- Speed: every thinking/loading stretch 4–8× with the ⏩ chip.
- If over 10:30: drop beat 25, then shorten beat 14 to Gmail only.

## 7. Audio

Sage voice track (one line per beat), −14 LUFS, true peak < −1 dB. SFX: zoom whoosh (soft), card pop, stamp (BLOCKED), tick (chapter), click ripple tick. No music.

## 8. QA before you see it

Frame sheets every 2 s, OCR blur sweep (blur list item 10), Sage-never-covers-text check, caption/voice timing, loudness, chapter timestamps written from the final cut.
