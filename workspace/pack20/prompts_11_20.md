# Prompts #11-#20 (draft 1, before test runs)

Style rules (same as #01-#10): the prompt in quotes, decisions already made, [brackets] for the reader's details,
one short note that says why the line that matters works. No tool claims beyond what we tested.

## 11 Editing a Photo Without Changing the Face
"Edit the photo I've attached. The one change: [what you want changed, e.g. swap the plain background for a
sunlit café]. Keep the person exactly as they are: same face, features, expression, skin tone, hair, body shape
and pose. Change only what I named and nothing else. If the change can't be made without altering the person,
tell me instead of doing it."
Note: Image tools redraw the whole picture, so anything you don't protect gets reinterpreted. Naming what stays,
and giving it a way out, is what stops it quietly inventing a new face.
Trend: aistuff "why does it change your entire face" (60x), shrug.manny "/identity lock" (4.9M).

## 12 Turning a Phone Photo Into a Studio Product Shot
"Here's a phone photo of my product: [attach it]. It's a [what the product is]. Turn it into a studio product
shot: [background, e.g. a plain warm-white backdrop], soft even light from the front left, a gentle shadow under
the product, the product centred and filling about two thirds of the frame. Keep the product exactly as it is:
same shape, colours, label and text, nothing added or removed. If any label text would come out unreadable,
keep it as it is in my photo."
Note: Label text is where image tools slip most. Saying what must not change, and what to do if it can't hold
it, keeps the result usable as a real listing photo.
Trend: shrug.manny "/studio quality"; stm_fast one product photo -> ads.

## 13 Explaining Anything Like You're 10, Then Testing You
"Explain [topic] to me as if I'm 10 years old: short sentences, no jargon, and one everyday comparison I'd
already understand. Keep it under 200 words. Then ask me 3 questions, one at a time, waiting for my answer each
time, to check I actually understood. If I get one wrong, explain only that part again, a different way."
Note: The questions are the part people skip. Repeating a simple explanation isn't the same as understanding
it, and the quiz shows you exactly which part didn't land.
Trend: "ELI10" code (mavgpt 9.6M, sabrina_ramonov 3.8M).

## 14 Turning a Book or Long PDF Into a Mind Map and Flashcards
"Here's [the book / document / notes]: [attach or paste it]. First, give me a mind map of its main ideas as an
indented list: the central idea, then 4 to 6 branches, each with no more than 3 points. Use only what's in the
text, and mark anything you're unsure is in it with (?) instead of filling it in. Then make 12 flashcards as a
table with two columns, Question and Answer, each answer under 20 words."
Note: Attach the text. Given only a title, it works from memory and can confidently invent chapters. The (?)
rule makes any guess visible instead of blended in.
Trend: cindiezhu "/mindmap", "/flashcards" (1.7M).

## 15 Building a Working Mini-Tool in One Message
"Build me a small working tool I can use right here in the chat: [what it does, e.g. a calculator that splits
a restaurant bill, with tip, between any number of people]. Inputs: [list each one]. Output: [exactly what it
should show]. One screen, no sign-up, nothing saved. Before you build it, list the inputs and the output back
to me in one line each, then build it."
Note: The read-back line costs one second and catches a misread input before it's baked into the tool. Tested
in Claude, which built the tool right inside the chat, working on the first try.
Trend: "artifacts" code (mavgpt 3.1M, marketrypro 2.6M); our W-7 calculator.

## 16 A Landing Page That Doesn't Look Cheap
"Build a one-page landing page for [product] for [who it's for], as a single HTML file. Sections in this
order: a headline that states the result, three benefits with one line each, one example or piece of proof,
then the price and one button that says [button text]. Style: [two or three words, e.g. calm, warm,
editorial], one accent colour ([colour]), lots of white space, no stock photos, no emoji, no gradients. Use
only the facts I gave you, and leave a [bracket] wherever a fact is missing instead of inventing one."
Note: "Expensive" mostly means fewer things: a fixed section order, one accent colour and a short ban list.
The bracket rule stops it filling the gaps with made-up testimonials and numbers.
Trend: valeridoesai "a website that looks like it costs $10,000" (2.0M).

## 17 Three Versions, Scored, and the Best One Merged
"I need [what you're making, e.g. a tagline for my home bakery]. It has to: [2 or 3 things it must do]. Write
3 versions that take clearly different approaches. Score each one from 1 to 10 against each of those points,
with one sentence of reason per score. Then write one merged version that keeps the strongest part of each, and
say which part came from which version."
Note: Asking again and again gets you variations of the same first idea. Fixed points and scores make the choice
visible, and you can argue with one score instead of starting over.
Trend: opusjake Arena (2.6M), "stop asking Claude again and again".

## 18 The 10x Version of Your Goal, Then the First Step
"My goal is [goal], and my current plan is [plan]. Describe what this would look like if it were 10 times
bigger, in 5 bullet points. Then, for that 10x version, give me the smallest first step I could take this week
with [the time and money I actually have]. Mark which parts of the 10x version are realistic for me now and
which aren't yet."
Note: The big version is only useful if it comes back down to something you can do this week. The last line
keeps the ambition honest.
Trend: "x10" code (mavgpt); rubenhassid "be delusional while prompting".

## 19 Pricing Your Product or Service
"I sell [what you sell] to [who buys it]. My costs per [unit / hour / order] are [list them]. Similar offers I
know of cost [what you've seen, or "I don't know"]. Before suggesting anything, ask me up to 3 questions about
my customers and my goals, one at a time. Then give me three price options, low, middle and high, what each
would mean for me, and the one thing to test first. Don't call any of them the right price; I'll make that
call."
Note: Without your real costs it can only guess from averages. With them, every option shows what you'd
actually keep, and the last line keeps it a recommendation, not a verdict.
Trend: our N-7 / W-7 cake-pricing runs.

## 20 Any Topic on One Page You'll Actually Keep
"Make a one-page cheat sheet on [topic] for [who it's for, and how much they already know]. At most 6
sections, each with a short heading and no more than 4 lines. Only things they can act on or look up: no
history, no introduction. End with the 3 most common mistakes. Lay it out as a single printable page that also
reads well on a phone."
Note: The limits do the work. Six sections and four lines force it to choose what matters, which is the whole
point of a cheat sheet.
Trend: rubenhassid / cracked save-able one-pagers (11.7x, 8.3x).
