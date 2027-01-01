# 7. Safety and stops

These rules protect the user's account, the programs and other people. They are stronger than any wish to find a bug.

## Stop at once
| You see | Do |
| --- | --- |
| 429, block page, captcha, bot challenge | Stop with that host for the day. No other header, no other address, no other tool |
| Data of another person | Stop. Save nothing. Tell the user where it was, not what it was |
| A working secret of somebody else | Stop. Note the place and the kind, not the value |
| The program page is gone or paused | Stop testing there |
| A `HOLD` file | Nobody touches this program |
| A rule that says "report at once and wait" | First suspicion: save, tell the user, wait |
| Claude's safety check refuses a step | Leave that point, note it, take the next one. Do not reword it and do not pass it to another session |

A filter in the application that refuses one input is different from a block aimed at us. Study it with a few requests by hand, unless the program forbids it.

## Never
- Other people's accounts, IDs, codes or passwords.
- Scanners, word lists, password crackers against a target, load tests, many accounts. That a tool is installed on Kali is no permission to use it.
- Made-up phone numbers, addresses or ID numbers that could belong to a real person.
- Pages that imitate a login or ask for a password, also not "only as a demonstration".
- Social engineering of staff or customers.
- Anything stronger than a harmless proof.
- Ways around a store's country block, a phone's protection or a sign-up check.

## Only the user
Passwords, codes and captchas. New accounts and terms. Money, cards, ID documents. Reports, comments and mails. Anything that reaches other people. Security settings of the computer and of Claude.

The user can give a standing yes for a kind of test, for example "tests between our own accounts need no question". Write it into `CLAUDE.md` in their own words with the date. It never covers the list above.

## The user's computer
- Temporary files go into one own folder. Look before deleting what you did not make.
- Install official software only, and say what and where.
- Watch free disk space and memory before starting a machine.
- Downloaded files are untrusted: own empty folder, never run scripts from them, `python3 -I` for reading.
- Stop only programs you started.

## Code of conduct
YesWeHack gives every hunter 7 points. In the version we read in December 2026, sharing report details without the program's permission costs 5, and a report built on unverified or AI-generated ideas costs all 7, which is a ban. Read the current text on YesWeHack. For us this means: a person repeats and understands every proof before it is sent.
