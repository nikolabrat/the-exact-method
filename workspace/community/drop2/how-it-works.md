# How it works
*Drop 2: animated Reels with Claude, no editing. The setup we use for our own Reels, checked 11 Dec 2026.*

## What you get

You write (or ask Claude for) a short script. Claude turns it into an animated vertical Reel: headline, cards,
lists, before/after, captions and a comment CTA. You never open a video editor. You get an MP4 you can post.

Our animated Reels on @theexactmethod are made this way: Claude writes the code, Remotion turns the code into video.
This drop gives you a smaller, clean version of that setup: the **Reel starter** (`reel-starter.zip`).

## The three parts

1. **Claude Code** writes and changes the video. You use it in the **Code** tab of the Claude desktop app
   (Mac or Windows), with no terminal. It needs a paid Claude plan (Pro or higher). The free plan does not
   include Claude Code.
2. **Remotion** is a free tool that makes video out of code. It is free for individuals and companies of up to
   3 people, including commercial use. It downloads its own browser to draw the frames.
3. **Node.js** is the program Remotion runs on. You install it once.

Optional: **ElevenLabs** for a voiceover. You can post Reels with captions and no voice.

## How one Reel is made

1. You tell Claude the idea in one or two sentences.
2. Claude writes `src/script.json`: a list of beats. Each beat is one sentence said and one thing shown.
3. Claude renders stills, looks at them, fixes what is off, then renders `out/reel.mp4`.
4. You watch it. You say what to change in plain words ("bigger headline", "make beat 3 a list").
5. You post the MP4.

A beat looks like this:

```json
{
  "say": "Tell it three things instead.",
  "show": {"type": "list", "title": "Tell it instead:", "items": ["Who it is for", "What must change", "What must stay"]}
}
```

## What the starter can show

- **headline**: big text, one word highlighted. Use it for the hook (beat 1).
- **card**: a taped note with a label and a short line. Add `"stamp": "VAGUE"` for a red stamp.
- **list**: up to about 4 items that tick in one by one.
- **number**: a big number that counts up, with a label.
- **compare**: a before card that gets crossed out, then an after card.
- **cta**: "comment KEYWORD" and one line under it.

Captions come from the `say` lines by themselves, max 3 words at a time. Claude can add new beat types if you
ask; the rules for that are in the starter's `CLAUDE.md`.

## Why it works like this

- **The hook is on screen on frame 0.** One of our Reels lost most of its viewers at second 1, because the
  first frame did not say what the Reel was about. People often watch with the sound off. The starter never animates the first beat in, so frame 0 already shows the hook.
- **Something new every few seconds.** Each beat brings a new card, list or line.
- **The CTA comes after the answer.** The Reel gives the value first, then asks for the comment.
- **`CLAUDE.md` holds the rules.** Claude reads it every time, so you do not repeat yourself.

## What broke for us

- **Fonts from the internet.** Our first test render failed because the fonts loaded from Google Fonts and the
  connection was blocked. The starter now ships the font files inside the project, so it renders offline.
- **The last second was blank.** The video holds 1 second at the end, and at first the last beat ended before
  that. Now the CTA stays on screen until the last frame.
- **Voice timing.** When we add a voice, each beat must be as long as its voice line. The starter measures
  each voice file and sets the beat length from it, so you never time anything by hand.

## What it costs

- Claude: a paid plan (Pro or higher).
- Remotion: free (individuals and companies of up to 3 people).
- Node.js: free.
- ElevenLabs (optional): the free plan has 10k credits a month but no commercial license, and you must put
  "elevenlabs.io" or "11.ai" in the title when you publish. The Starter plan ($6 a month at the time of
  writing) includes a commercial license. Prices can differ by country.

Next: open **Steps** and make your first Reel.
