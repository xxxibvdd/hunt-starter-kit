# Night protocol
Starts when the user says they go to sleep or writes "night protocol". Ends when they say it is over.

## Roles
- Main session = lead hunter: plans, starts and stops sessions, checks every result, keeps this file.
- `HUNT senior` on call: direction at the start, stuck leads, review of everything that looks proven.
- Program sessions, one per program, each with a clear job.

## What waits for the user
Reports, comments and mails; new accounts, sign-ins, passwords, codes, captchas; accepting terms; money and ID data; security settings; anything a program forbids or wants to confirm first. Never loosen permission settings to make a night easier.

## Before the user goes
- Computer on power, sleep off. Kali: `systemd-inhibit --what=idle:sleep sleep infinity` in its own terminal. If Kali runs inside Windows, Windows must not sleep either. On battery everything pauses below 10 percent.
- Test windows signed in, if tests with accounts are planned.
- Ask once for everything that is needed, in one short list.

## Order of work
First what could be worst for a customer: account takeover, data of other customers, code execution, skipped sign-in. Medium leads when nothing of that kind is open. Easy single gaps carry a high duplicate risk: prefer chains, new features and combinations of roles.

## Loop, every hour
1. `bin/hunt list`, the board, new messages. An idle session gets its next task in the same round, or is stopped and the next program takes its place. Waiting for the user is no reason to stand still.
2. Repeat every claimed hit: control first, saved evidence, then the Senior, then `ywh:triage`. Proven things wait for the user with the report text ready.
3. Before the first live request on a new program: rules read, report duty and cost compared with the user's credits.
4. A program is left only after three new leads from "what did the others probably miss?" and a corner list: tested, read only, not touched, why.
5. Mail with replies from programs: look every two hours.
6. Free disk space and memory. One virtual machine at a time.
7. One board line per hour, only if something changed.

## Timers
Two timers in the main session work well:
- every hour: the loop above
- every 10 minutes: only look for sessions that stopped at the usage limit, and tell them to continue where they stopped

Timers live only as long as the session. Set them again after a restart.

## Usage limit
When the limit is reached everything pauses. The first turn that works continues from the board. Do not start over. While a timed test is running, it comes first and reading jobs pause first.

## Stops
429, block page or bot challenge: that host is finished for the night. No second way in. A point refused by a safety check is noted and left.

## Morning list
`team/MORNING.md`, newest on top:
1. What is proven, in two sentences each, with score and cost.
2. What the user must do, as exact clicks, in order.
3. What was tested without result.
4. What the night cost: requests, sessions, pauses.

## Improvements
Add one line per night: what went wrong, what we do differently now.
