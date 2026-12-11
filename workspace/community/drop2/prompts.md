# Prompts
*Drop 2: run the Reel starter with Claude. Checked 11 Dec 2026.*

How to use these: open the `reel-starter` folder in the Code tab of the Claude desktop app. Copy a prompt,
replace everything in [BRACKETS], paste it. Claude reads the rules in `CLAUDE.md` by itself.

Claude can make mistakes. Always watch the video before you post it, once with sound and once on mute.

## 1. New Reel from an idea

**Use it when:** you have an idea and want a finished Reel.

```text
Make a new Reel in src/script.json.

Idea: [ONE OR TWO SENTENCES]
Who it is for: [WHO]
Comment keyword: [KEYWORD]
What they get when they comment: [WHAT]

Write 5 to 7 beats. Beat 1 is the hook as a headline. The last beat is the cta.
Only use facts I gave you, no made-up numbers.
Show me the script as a list (said / shown) before you render. Then render stills, check them, and render out/reel.mp4.
```

**Example:** Idea: "Most people ask AI to 'make it better' and get random changes." Who: "people who write with
AI". Keyword: BETTER. What they get: "the full brief". This is the example Reel in the starter.

## 2. New Reel from a script you wrote

**Use it when:** you already know every line.

```text
Here is my script. Turn it into src/script.json, one beat per line. Pick the best show type for each line
(headline, card, list, number, compare, cta). Keep my words as they are. Then render and check it.

Keyword: [KEYWORD]
Script:
[PASTE YOUR LINES, ONE PER LINE]
```

## 3. Change something

**Use it when:** the Reel is close but something is off.

```text
Change this in the Reel: [WHAT TO CHANGE, e.g. "beat 3 should be a list", "the headline is too small", "cut beat 4"].
Change nothing else. Render stills of the beats you changed, check them, then render out/reel.mp4.
```

## 4. Add a voice

**Use it when:** you put voice files in `public/voice/` (01.mp3, 02.mp3 and so on, one per beat).

```text
I put voice files in public/voice/, one per beat, in order. Link each beat to its file with "voice".
Check that each file matches its say line; tell me if any line looks different. Then render and check it.
```

## 5. Check before posting

**Use it when:** the Reel is done and you want a second look.

```text
Check the current Reel before I post it. Render stills of frame 0, the middle of every beat and the last frame.
Tell me: is the hook readable on frame 0 on mute, does any text run off the screen or overlap,
is something new on screen every few seconds, does the end answer the hook, does the cta come after the answer.
List problems with a fix for each. Do not change anything yet.
```

## 6. New look

**Use it when:** you want your own colours or a new kind of beat.

```text
Change the colours in THEME in src/Reel.tsx to: background [COLOUR], text [COLOUR], highlight [COLOUR].
Keep the rest the same. Render frame 0 and one card beat so I can see it.
```

```text
Add a new beat type: [DESCRIBE IT, e.g. "a phone screen showing a chat message"].
Add it to the Show type and BeatView in src/Reel.tsx, add one example beat to script.json, render it and show me.
```

## 7. Caption for the post

**Use it when:** the Reel is rendered and you need the text under it.

```text
Write the Instagram caption for the Reel in src/script.json.
Start with the CTA: "Comment [KEYWORD] and I'll send you [WHAT]". Then one or two short lines about what the Reel shows.
Only claim what the Reel shows. End with 3 hashtags that are specific to the topic. No links.
```
