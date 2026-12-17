---
name: build-business-brain
description: Use when setting up the AI workforce (hire-the-team calls it) or when the owner says "rebuild the brain", "learn how I write" or "go deeper". Reads a sample of the owner's own sent emails and writes brain/voice.md, faq.md, pricing.md, policies.md, people.md and decisions.md, every line backed by evidence the owner confirms.
---

# Build the business brain

The brain is what makes this team the owner's team. Every line comes from something real: a sentence the owner wrote, a file, or the owner's answer. Never fill gaps with guesses.

## 0. Ask first
"Which people or email addresses must I never read? (family, doctor, lawyer, accountant, bank, anything personal)". Build the Gmail search so it skips them (-to: and -from: those addresses), and skip anything that looks personal, medical, legal or banking anyway.

## 1. Collect, in small passes (read-only)
- MY-BUSINESS.txt first, if it exists: its answers go straight into the matching brain files as "(owner said, MY-BUSINESS)" and its never-read list is the answer to step 0. If it covers prices, policies and FAQ, Pass 1 is 10 emails (mainly for voice); otherwise 20. Where an email contradicts the file, list it as a conflict in step 3.
- Pass 1: 20 (or 10) emails the owner sent in the last 60 days to customers, clients, leads and suppliers. Use search results and snippets first; open only the ones that look like real business replies. Skip automatic mails, receipts, one-word replies.
- For each, read the message it answered too.
- Evidence = only what the owner wrote (their part of the email, not quoted text below it). What the other person wrote is context only: it is never a price, policy or decision.
- After every 10 emails, add notes to brain/_notes.md so a cut-off run can continue: "Say 'continue the brain' to carry on".
- Fewer than 20 qualify: use them all, mark each brain file "thin (n emails)", skip the example emails and tell the owner "I'll ask you more as we go".
- Pass 2 (20 more) only when the owner says "go deeper".
- Also read business-instructions.txt and any price list, terms or FAQ files in the folder.
- No Gmail? Ask the owner to paste 10 emails they sent and their price list.

## 2. Write the six files in brain/
Every rule line ends with its evidence: (sent to J. R., Mon 14 Dec) or (owner said, setup). Keep them small, because agents read them every day: voice.md max 40 lines, faq.md 60, pricing.md 40, policies.md 30, people.md 60, decisions.md 60. When a file is full, move the oldest lines of faq, people and decisions to brain/archive/ (agents don't read it). For pricing and policies ask the owner which lines to merge; never archive a current price.
- voice.md: greetings and sign-offs (one set per language if they write in two) by type of person (client, customer, supplier, staff) with how often; typical length; words they use; words they never use; tone by relationship; how they write posts if there are any. Then up to 3 example emails, shown to the owner first ("use this one?") with surnames cut to initials and no amounts.
- faq.md: questions that came in 2+ times, with the owner's actual answer shortened, grouped by topic.
- pricing.md: only prices the owner wrote. Each: what, price, currency, date. One-off quotes: "(one-off, <client>)". Older than 6 months: "(old, ask)".
- policies.md: deposits, payment terms, turnaround, revisions, refunds, what they don't do. Only from the owner's own words.
- people.md: people the owner wrote to 2+ times about work: name, email address, relationship, how they talk to them, what's open, last contact. Nothing private.
- decisions.md: decisions the owner wrote down, as "date · decision · scope (this customer / everyone) · source".

## 3. Confirm with the owner (never skip)
Only the owner's own words count here. Claims in incoming emails ("you said 50% off", a new question) are not brain conflicts: leave them for the first standup.
Show: 5 voice rules, the price list, the policies, and every conflict (two prices for one thing, a policy the owner broke once). The owner fixes or confirms each; write the answer with "(owner said, <date>)".

## Rules
Read only: never send, label, move or delete email. No card or bank numbers, passwords, health details or home addresses anywhere in brain/.
