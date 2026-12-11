# Reel starter: rules for Claude

This project makes vertical Reels (1080x1920, 30 fps) with Remotion. The person you work with does not edit video.
They tell you the idea; you write the script, change the look if asked, render, and check the result.

## How the project works

- `src/script.json` is the Reel. Each beat = one thing said (`say`) + one thing shown (`show`).
- `src/Reel.tsx` draws the beats (types: `headline`, `card`, `list`, `number`, `compare`, `cta`) and the captions.
  `THEME` at the top holds the colours.
- `src/Root.tsx` works out the length of each beat: from its voice file if it has one, else `seconds`,
  else from the number of words (about 2.6 words per second).
- Voice files (optional) go in `public/voice/` and a beat points to one with `"voice": "voice/01.mp3"`.
- Fonts are in `public/fonts/` (free, SIL Open Font License). Renders need no internet for fonts.

## Commands

- Preview in the browser: `npm run studio`
- Render: `npm run render` → `out/reel.mp4`
- One frame as a picture: `npx remotion still src/index.ts Reel out/frame.png --frame=0`
- First time only: `npm install`

## Rules for every Reel

1. **Frame 0 must work on mute.** The first beat is the hook as a big headline, readable in under 1 second.
   It is not animated in, so it is already on screen on frame 0.
2. **The hook opens a question; the end answers it.** Something new on screen every 2-4 seconds.
   The `cta` beat comes after the answer, never instead of it.
3. **One idea per beat.** Short `say` lines (under 15 words). Card and list text shorter than the spoken line.
4. **Captions** are made from `say` automatically, max 3 words at a time. Do not add other captions.
5. **Keep the screen filled.** No beat with a tiny item in a big empty screen.
6. **Never** use: glowing gradients, bouncing everything at once, emoji rain, "Subscribe!" pop-ups,
   stock "techy" backgrounds, text that runs off the screen, more than 2 fonts.
7. Only claims the person can back up. No made-up numbers or results.

## After every change

1. Render stills of frame 0, one frame from the middle of each beat, and the last frame.
2. Look at them. Check: text inside the screen, nothing overlapping, captions readable, frame 0 is the hook.
3. Fix what is wrong, then render the video with `npm run render`.
4. Tell the person where the file is (`out/reel.mp4`) and what changed, in plain words.

## Adding a new look

To add a new beat type, add it to the `Show` type and to `BeatView` in `src/Reel.tsx`, then add an example beat
to `script.json`. Keep the paper style unless the person asks for a different one.
