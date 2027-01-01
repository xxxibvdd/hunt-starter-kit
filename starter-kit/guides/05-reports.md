# 5. Reports

## Steps
1. Read the program's own template and duties again.
2. Draft with `/ywh:write`, only from the lead, its evidence files and the journal.
3. Senior's review, then `/ywh:triage`, and the class page of `/ywh:gotchas`.
4. Repeat the proof once on the current version, on the day of sending.
5. The user reads every sentence. They must be able to defend it alone.
6. The user submits. Claude fills a form or posts a comment only after a clear yes for exactly that report.

## Shape
- Title: bug class, place, parameter. Under 100 characters, no big words.
- Description: one to three sentences. The result comes first.
- How it was found: short, true, with the dead ends that mattered.
- Proof: the fewest requests that show it. Plain requests before scripts.
- Steps: one action each. Start as a normal user of the attacker's account, then the trick, then the result. Expected and actual at the step where it goes wrong.
- Impact: only what was shown.
- Fix: only if it is concrete.

A reader without any knowledge must be able to repeat it from this text alone.

## Language
- No "could", "may", "potentially". If it was shown, say it. If not, leave it out.
- No lesson about what the bug class is.
- State a limit once, as a fact. Do not argue against your own report, and do not hide the limit.
- Short sentences. No decoration.

## Pictures and video
- A bold line directly above every picture: what it shows and which line matters.
- Crop it. The text must be readable without zoom.
- Attacker and victim are named in the picture or its caption, always in the same colour.
- Black out mail addresses, tokens and everything about other people.
- A video only when the order of events is the proof. It needs the version and both sides in view.

## The form
- Compare the text in the form with our file before sending.
- Check program, asset, class and score once more.
- Claude never ticks a box that confirms something in the user's name.

## After sending
- Write the number and date into the ledger.
- No more tests on that bug unless the program asks.
- Answer questions shortly, with evidence. Do not argue about a score twice.
- A duplicate is a duplicate. Note why it was easy to find, and choose harder corners next time.

## Money and credits
Credits decide only the ORDER of sending. They never decide what is hunted or proven. Write finished reports anyway and queue them in `team/MORNING.md`. Exception: a program that wants reports within a fixed time is tested live only when a report could be sent.

## Secrecy
Everything about a finding is private: no search that describes it, nothing to other programs, other hunters or other AI services.
