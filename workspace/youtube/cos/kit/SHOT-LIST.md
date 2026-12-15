# Chief of staff video: shot list v2 (Claude builds everything on camera)

Claude writes every file from rough notes. You only paste the notes from the `inputs` folder, approve and upload.
The other files in the kit (business-instructions.txt, STATUS.md, the zips...) are NOT used on camera. They're the Lab bonus and your backup if Claude does something strange.

## Before you press record (once)
1. Test Google account: import maple-ink-calendar.ics (Google Calendar > Settings > Import & export). The 6 demo emails are in its inbox.
2. Make an empty folder "MapleInk" in your home folder.
3. OBS: 1920x1080, 30 fps, MP4, mic muted. Do Not Disturb on. Claude desktop app maximized, zoom 125%.
4. Keep `kit/inputs/` open in the file manager.

## Every clip
Record, wait 2 s, do the step, wait 2 s after Claude finishes, stop. Waits get sped up. Mistake = record again as B05b. Save as B01.mp4 ... in "Raw footage/CoS/". If a screen differs from this list, record what you see and tell me.

## Clips
| Clip | What you do | Stop when |
|---|---|---|
| B01 | Plain new chat, no folder: prompt 1 | Answer finished (the generic "before") |
| B02 | New session with the empty MapleInk folder connected. Show the empty folder for 2 s. Prompt 2 + paste all of inputs/1-business-notes.txt below it | business-instructions.txt appears in the folder |
| B03 | Prompt 3 + paste all of inputs/2-emails-i-sent.txt | writing-style.txt appears |
| B04 | Prompt 4 + paste all of inputs/3-todo-dump.txt | STATUS.md appears; open it for 3 s |
| B05 | Prompt 5 (folder instructions) | Claude confirms |
| B06 | Settings > Connectors: connect Gmail + Google Calendar (test account). Back in the session: prompt 6 | Answer finished |
| B07 | Connectors > Gmail > tool permissions: set every send / reply / forward tool to Blocked, show each | Settings visible |
| B08 | Settings > Capabilities: "Code execution and file creation" ON. Back in the session: prompt 7 | The 3 zips appear in the folder |
| B09 | Settings > Skills (Customize): upload the 3 zips from MapleInk | All 3 listed |
| B10 | New session in MapleInk: prompt 8. Then open STATUS.md and scroll to the new log line | Log line visible |
| B11 | Prompt 9. Then Gmail > Drafts, open one draft | Draft open |
| B12 | Prompt 10. Approve if asked. Show the scheduled task in the list | Task listed |
| B13 | Prompt 11 | Answer finished |
| B14 | New session in MapleInk: prompt 1 again | Answer finished (the "after") |

## Prompts
1. What should I focus on today?
2. You're going to be my chief of staff. Here are my rough notes on my business. Turn them into a clear business-instructions.txt in this folder: who I am, what I sell, this quarter's goals, the people, and the rules for how you work for me.
3. Here are 3 emails I actually sent. Study how I write and save a short writing-style.txt in this folder you can follow when you draft as me.
4. Here's everything on my plate. Make a STATUS.md in this folder with sections for Today, This week, Overdue, Waiting on, and a dated Log. Keep it short.
5. Save this as the instructions for this folder: at the start of every session, read business-instructions.txt, writing-style.txt and STATUS.md, and keep STATUS.md up to date. Never send, reply to or forward email, only create drafts.
6. What's on my calendar from Wednesday to Friday?
7. Build me 3 skills as skill folders with a SKILL.md each, then zip each folder into this folder: daily-brief (reads STATUS.md, today's and tomorrow's calendar and the last 24 hours of email, gives me top 3 priorities, schedule, emails that need me and what's overdue, then updates STATUS.md), draft-replies (writes Gmail drafts in my style, never sends), weekly-review (what got done, what slipped, money in and owed, next week's top 3, then updates STATUS.md).
8. Run my daily brief.
9. Draft replies to the emails that need me. Drafts only, don't send anything.
10. Every weekday at 8:00, run my daily brief.
11. Run my weekly review.
