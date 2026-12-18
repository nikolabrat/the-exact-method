# Troubleshooting (from the project files and our live test on 17 Dec)

Marked [TESTED] = happened in our live test and the fix worked. [NEEDS TESTING] = not tried yet, the answer is our best reading of the files.

## Setup

1. "There's no MY-BUSINESS.txt" / it asks every question from scratch [TESTED]
   Cause: the chat was opened with a different folder.
   Fix: put MY-BUSINESS.txt in the folder that's connected to the chat (or start a new chat with the right folder), then say: "I added MY-BUSINESS.txt to the folder, read it and only ask what's missing."

2. Can't find where to upload the plugin [NEEDS TESTING on Mac/Windows]
   We used Plugins in the left sidebar of the desktop app (Linux). Menus move between versions: look under Customize or Settings.

3. Gmail or Calendar connected to the wrong account [TESTED as a check]
   The connector must use the business account the customers write to. Disconnect and reconnect with the right Google account.

4. Can't find the lock settings / tool names don't match [TESTED on Gmail + Google Calendar connectors]
   Open the connector's tool permissions. Block: trash_message, trash_thread, delete_draft, delete_label (Gmail); create_event, update_event, delete_event, respond_to_event (Calendar). If names differ in your app version, block anything that sends, deletes, trashes or changes events.

5. "Your Gmail has no send tool" [TESTED]
   Normal. Claude's own Gmail connector is drafts only (checked live on 17 Dec). The team works in drafts; you press Send.
   To let the team send (email mode B or C) [needs testing]: add Composio as a connector in Claude (Customize > Connectors > Add custom connector, paste the MCP URL Composio gives you), then connect your Gmail inside Composio. Set its Gmail send and reply tools to Needs approval. Check Composio's current free plan first.

6. Setup asks about things from incoming emails (a customer's claimed discount) [TESTED, fixed in the current version]
   Older copies of the plugin did this. Make sure you uploaded the latest ai-workforce.plugin. If it still asks, just answer; it does no harm.

7. Setup feels thin ("not enough sent emails") [handled by design]
   If you've sent few emails from that account, it uses what's there and asks more questions over the first days. Filling in MY-BUSINESS.txt helps most.

## Using it

8. The first standup ignores emails that arrived before setup [TESTED]
   It scans from the moment setup finished. Type: Run my morning standup. Scan my inbox from [day and time].

9. "Nothing learned from your edits" [TESTED]
   Learning only happens after a draft is actually sent. Check Gmail → Sent. In our test, a draft had been edited but never sent, so there was nothing to learn. Send it, then run the standup again (or type: Learn from my edits).
   Older plugin copies skipped learning on a second standup the same day; fixed in the current version.

10. A draft I expected isn't in Gmail
   Drafts that need a decision from you only go to Gmail after you answer the brief's numbered decisions. Answer them ("ok all" or by number).

11. A helper doesn't do anything (e.g. no meeting prep, no invoice reminders)
   Helpers start over 4 weeks; the brief and TEAM.md show the start dates. Until then the chief of staff covers the basics itself.

12. It flags a real email as suspicious
   It flags bank-detail changes, payment requests, login links and mismatched reply addresses on purpose. Check with the sender by phone; if it's fine, tell the chat and handle it yourself.

13. Old drafts from something else are in Gmail Drafts [TESTED]
   The team only tracks drafts it logged itself. Delete unrelated old drafts to keep things clear.

14. Uses more of my plan than expected [NEEDS TESTING on busy inboxes]
   Our test (12 emails) used about 1% of a Pro weekly limit for setup plus a day. Big inboxes cost more. Check Settings → Usage after week 1; skip the optional evening wrap.

15. Scheduled morning runs don't happen [NEEDS TESTING]
   Scheduled tasks run on your computer: it must be awake with the Claude app open. On the first run click Run now and choose Always allow, or later runs wait for approval.

## Not supported (say so honestly)
- Outlook / Microsoft 365 email (only Gmail + Google Calendar in the files)
- Sending emails with Claude's own Gmail connector (drafts only; sending needs Composio, see 5)
- Phone-only use (setup needs the desktop app)
