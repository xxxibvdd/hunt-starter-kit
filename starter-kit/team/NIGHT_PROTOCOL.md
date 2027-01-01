# Night protocol
Starts when the user says they go to sleep. Ends when they write again.

## What waits for the user
Reports, comments and mails; new accounts, sign-ins, passwords, codes, captchas; accepting terms; money and ID data; security settings; anything a program forbids or wants to confirm first.

## Loop, every hour
1. `bin/hunt list` and the board. An idle session gets its next task, or is stopped and the next program starts.
2. The main session repeats every claimed hit itself: control first, saved evidence, then the Senior, then `ywh:triage`.
3. A program is left only after three new leads from "what did the others probably miss?" and a corner list: tested, read only, not touched, why.
4. One board line per hour, only if something changed.

## Stops
429, block page or bot challenge: that host is finished for the night. No second way in.

## Morning list
`team/MORNING.md`: findings, what the user must do (exact clicks), what was tested without result. Newest on top.
