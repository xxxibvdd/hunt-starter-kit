# Handbook: what every hunting session must know
Read this once at the start, after CLAUDE.md. Details per target: `targets/<p>/`.

## The user
- TODO: platform names, language, how they like to be answered.
- Signs in, types passwords and codes, submits reports. Never ask for a password in chat.

## This computer
- TODO: which machine does what (Kali, Windows, virtual machines), memory, free disk, things that must not be touched.
- Browser windows, virtual machines and the emulator are heavy: one session at a time, with `bin/hunt lock desk <program>` and `bin/hunt unlock desk <program>`.
- Test windows use the local ports 9301 (A), 9302 (B) and 9303 (C). Check who is signed in before a test.
- Use `python3 -I` on downloaded files. Look before deleting anything you did not make.

## Working side by side
- One session per program. Never two scripts on one program.
- New lead numbers only from `bin/ledger new`. Log with `bin/hunt note <program> "text"`.
- Never ask another session to do what was refused in yours.
- The Senior is on call: write to it for a reason, with everything it needs in one message.
- Stuck, or something looks like a finding: save the evidence first, then ask the Senior.

## Lessons
Add a line when something cost more than half an hour: date, what happened, what we do now.
