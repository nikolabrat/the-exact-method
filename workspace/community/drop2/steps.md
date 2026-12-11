# Steps
*Drop 2: from zero to your first animated Reel. Checked 11 Dec 2026.*

**Time:** about 30 to 45 minutes the first time, then a few minutes per Reel.
**You do not need a terminal.** Claude runs every command for you in the Code tab.

**What you need:** a computer (Mac with macOS 13 or newer, or Windows 10 or 11), a paid Claude plan (Pro or
higher), and the file `reel-starter.zip` from this drop.

## 1. Install the Claude desktop app

1. Download the Claude desktop app from claude.com/download and install it.
2. Log in with your Claude account.
3. Open the **Code** tab at the top of the sidebar. You should now see a box to start a session in a folder.

> If the Code tab is missing, check your plan. The free plan does not include Claude Code.
> On Windows, if the app asks for Git, install Git for Windows from git-scm.com and restart the app.

## 2. Install Node.js

1. Go to nodejs.org.
2. Download the version marked **LTS** for your computer and run the installer. Keep the default options.
3. Restart the Claude desktop app, so it sees Node.

Remotion needs Node 16 or newer. Any LTS version on nodejs.org today is far newer, so it works.

## 3. Open the starter

1. Unzip `reel-starter.zip`. You should now see a folder called `reel-starter` with `src`, `public`,
   `CLAUDE.md` and `package.json` inside.
2. Move the folder somewhere you will find it again, for example Documents.
3. In the Code tab, start a new session and choose the `reel-starter` folder.

## 4. First render (the example)

Paste this to Claude:

```text
Run npm install. Then render the example Reel with npm run render. Then render frame 0 as a picture and show it to me.
```

1. Claude asks for permission before it runs commands. Allow them.
2. The first install and render take a few minutes. Remotion downloads its own browser the first time.
3. You should now see `out/reel.mp4` in the folder: an 18-second example Reel about "make it better".

> **What broke for us:** the first test render failed because the fonts loaded from the internet and the
> connection was blocked. The starter now has the fonts inside the folder. If a render fails anyway, paste
> the error to Claude and ask it to fix it.

## 5. Your first own Reel

1. Paste prompt 1 from the **Prompts** PDF, with your idea and keyword.
2. Claude rewrites `src/script.json`, renders stills, checks them and renders the video.
3. Open `out/reel.mp4` and watch it twice: once with sound, once on mute.
4. Ask for changes in plain words (prompt 3). Each change ends with a new `out/reel.mp4`.

Rules Claude follows by itself (they are in `CLAUDE.md`): the hook is on screen on frame 0, captions are
max 3 words, something new appears every few seconds, the CTA comes after the answer.

## 6. Optional: add a voice

You can post with captions only. If you want a voice:

1. Make an account at elevenlabs.io.
2. Generate one audio file per beat (one `say` line each) and download them.
3. Put them in `public/voice/` named `01.mp3`, `02.mp3` and so on.
4. Paste prompt 4. Claude links each beat to its file. The starter measures each file and sets the beat
   length from it, so the picture always matches the voice.

> **Licence:** the ElevenLabs free plan has no commercial license, and you must put "elevenlabs.io" or
> "11.ai" in the title when you publish. If your Reels promote something you sell, use a paid plan
> (Starter, $6 a month at the time of writing; prices can differ by country).

## 7. Post it

1. Send `out/reel.mp4` to your phone (AirDrop, Google Drive, or email to yourself).
2. Post it as a Reel. The file is 1080x1920, the size our own Reels use.
3. Write the caption: start with the CTA ("Comment BETTER and I'll send you…"), then one line about the Reel.

## If something goes wrong

- **The render stops with an error:** paste the whole error to Claude and say "fix this and render again".
- **Text runs off the screen:** say "the text on beat 3 is cut off, make it fit" (prompt 3).
- **The Reel feels slow:** say "make every beat shorter, max 3 seconds" or cut a beat.
- **Still stuck:** post a screenshot in Wins & Questions.
