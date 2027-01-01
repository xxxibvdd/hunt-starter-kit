# Bug hunting with Claude Code: a guide for your own project

This repository helps you set up your own bug bounty project for YesWeHack, in the way ours works. Claude reads, tests and writes. You sign in, decide and submit.

- This page is the guide.
- [`starter-kit/`](starter-kit/) is the workspace you copy: tools, agents, checklists and empty templates.
- [`starter-kit/guides/`](starter-kit/guides/) are the guides for your Claude: our method, rules and protocols.

This repository is public. There are no findings, targets or accounts of ours in here, and yours must not come in either. Keep your hunting folder outside this repository.

## Contents
1. [What you need](#1-what-you-need)
2. [Set up, about one hour](#2-set-up-about-one-hour)
3. [Choose a first program](#3-choose-a-first-program)
4. [Add the program](#4-add-the-program)
5. [Your first hunt](#5-your-first-hunt)
6. [From an idea to a proof](#6-from-an-idea-to-a-proof)
7. [Write and send the report](#7-write-and-send-the-report)
8. [What to say to Claude](#8-what-to-say-to-claude)
9. [Several sessions, and nights](#9-several-sessions-and-nights)
10. [Hunting side by side with us](#10-hunting-side-by-side-with-us)
11. [Rules that protect you](#11-rules-that-protect-you)
12. [When something does not work](#12-when-something-does-not-work)
13. [The guides for your Claude](#13-the-guides-for-your-claude)

## 1. What you need

| Thing | Note |
| --- | --- |
| A Mac with Google Chrome | We only use it on a Mac. On Linux `bin/browsers` does not work, the rest is untested |
| Claude Code and your own Claude plan | Several sessions at once use a lot of a plan. Start with one |
| Python 3.10+, Node 22+, `curl`, `jq` | `brew install python node jq` |
| A YesWeHack account | Reports cost credits, so read the cost before you choose a program |
| Two mail addresses for test accounts | Call them A and B. Many programs ask for your YesWeHack alias address |
| Optional: Burp Suite | If it listens on 127.0.0.1:8080, `bin/req` uses it by itself |
| Optional: `adb`, `jadx`, `apktool` | For Android apps |

## 2. Set up, about one hour

1. Copy the kit to its own folder, so that nothing you find can be pushed to this repository:
   ```sh
   git clone https://github.com/xxxibvdd/hunt-starter-kit.git
   cp -R hunt-starter-kit/starter-kit ~/hunt
   cd ~/hunt
   ```
2. Look through the files before you run them, above all `bin/req`, `bin/scope.py` and `.claude/settings.json`. They are short.
3. Start Claude in the folder with `claude`, and accept the folder when it asks. Claude now reads `CLAUDE.md`, and the scope guard checks every shell command.
4. Install YesWeHack's own plugin. Type these two lines inside Claude:
   ```
   /plugin marketplace add yeswehack/claude-kit
   /plugin install ywh@yeswehack
   ```
5. Install the hunting skill:
   ```sh
   git clone https://github.com/sanjarbiy/bugbountyrules ~/.claude/skills/bugbountyrules
   ```
   It is written in a very pushy style ("never stop, never ask"). Our `CLAUDE.md` and `checklists/42-rules.md` set the limits, and they come first.
6. Fill in the TODO lines in `CLAUDE.md` and `team/HANDBOOK.md`. Never write a password there.
7. Test the guard:
   ```sh
   bin/req https://example.com/
   ```
   The answer must contain `BLOCKED`. If a page comes back instead, stop and find out why.

The agents name the models Opus 5.6 and, for the Senior, Mythos 5.2. If your plan does not have one of them, change `model:` in `.claude/agents/program-hunter.md` and `senior-hunter.md`, and the model names in `bin/hunt`.

## 3. Choose a first program

Good signs:
- You can sign up for free, twice, without a card or an ID document.
- It has accounts that share things with each other: organisations, teams, invitations, roles. Access mistakes live there.
- The apps are in scope too, best with public source code.
- The report cost fits your credits.

Bad signs:
- A famous open-source project. We got duplicates there.
- The sign-up wants a phone number or ID from another country.
- It wants every suspicion reported within 24 hours, and you have no credits left.

Ask Claude to compare programs for you: see [the sentences below](#8-what-to-say-to-claude).

## 4. Add the program

1. Take the last part of the program's address on YesWeHack. That is the slug.
2. Create the folder:
   ```sh
   bin/new-target the-slug shortname
   ```
   It reads only YesWeHack, never the target.
3. Read `targets/shortname/RULES.md` from top to bottom yourself. Look for:
   - duties: report at once, wait for an answer, record a video
   - the list "Not qualifying"
   - special sections about links, identifiers, apps and scoring
4. Complete `out-of-scope.txt`. The tool finds only part of it.
5. Open `program.json` and fill in your user name if the User-Agent has a placeholder.
6. Delete `targets/shortname/HOLD`. Until then every request is refused.
7. Write `shortname` into `targets/.active`.

## 5. Your first hunt

1. `bin/browsers` opens two Chrome windows, A and B. Sign in to your two test accounts yourself.
2. Use the product like a normal customer for half an hour. Create things, share them, invite B, remove B again. You cannot find what is wrong before you know what is normal.
3. Tell Claude what you did and let it list the requests behind it.
4. Write down three ideas as leads, in `targets/shortname/leads.md`:

   ```
   ## L2 Removed member can still open a shared folder
   Seen:      B opens the folder with a link token. The token does not change when B is removed.
   Suspected: the token stays valid after removal.
   Rules:     access control qualifies. Nothing under "Not qualifying" fits.
   Duplicate: medium, it is a plain test that others may have done.
   Test:      A shares, B opens, A removes B, B opens again with the old token.
   Control:   B opens a folder that was never shared. Must be refused.
   Kill if:   B gets a refusal after the removal.
   ```
   This example is invented. It only shows the form.
5. Get a number for each lead with `bin/ledger new "lead" "SUSPECTED" "next step"`. It also shows older leads that look alike.
6. Test one lead at a time. Read first, change things later, and only in your own accounts.
7. Write the result at once, also when nothing was found. End the day with a line in `journal.md`.

Places that others often skip: install, update and uninstall steps; guests and removed members; share menus and links between apps; old versions of an API that only the mobile app still uses.

## 6. From an idea to a proof

A proof has four parts:
1. **The attack works**, and you can repeat it from the start.
2. **The control fails.** The same steps without the trick must be refused.
3. **The harm is visible**: B's data on A's screen, or a change A should not be able to make.
4. **The attacker can really get what is needed.** If it needs a secret ID, say where the attacker gets it.

Then judge it three times: say what it is, try hard to destroy it, and look only at the saved evidence as a tired reader would.

Before you write the report, try at least three ways to make it stronger: fewer steps for the victim, more data, more rights. Report only what worked.

Stop at a harmless proof. `whoami` is enough. Never open data of other people. If you see some by accident, stop, save nothing, and tell the program.

## 7. Write and send the report

1. Let Claude draft with `/ywh:write`, only from your saved evidence.
2. Check it with `/ywh:triage`, and repair everything it finds.
3. Repeat the proof once on the current version.
4. Read every sentence yourself. You must be able to defend it without Claude.
5. Submit it yourself.

What made our reports easier to read:
- The result comes first, then the steps.
- Above every picture stands one bold line that says what it shows and which line matters.
- Pictures are cropped and readable.
- No "could" or "may". Only what was shown.
- The score follows the proof, not the hope.

## 8. What to say to Claude

| You want | Say |
| --- | --- |
| A program | "Use the scout agent. Compare these three programs for me: free sign-up, two accounts, report cost, duties. Quote the rules." |
| To understand the rules | "Read RULES.md of shortname in full. List every duty and every exclusion that could close a report." |
| Ideas | "I just shared a folder from A to B. Read the requests and write three leads with test, control and kill condition. Test nothing yet." |
| A test | "Test L2. Control first. Stop at the first 429 or block page." |
| Doubt | "Try to kill L2. What else could explain this result?" |
| More weight | "Give me three ways to make L2 stronger, and test the best one in our own accounts." |
| A new view | "We are stuck. What did other hunters probably miss here? Three leads from three different sides." |
| A report | "Draft the report for L2 with ywh:write. Use only the files in evidence/." |
| The end of a day | "Write the journal entry, update the ledger, and list what was not tested." |

Claude can be wrong and sound sure. Ask for the file or the answer behind a claim, and repeat every hit yourself.

## 9. Several sessions, and nights

Begin with one session. When that feels easy:
- `bin/hunt start shortname` starts a session for one program. One program never gets two sessions.
- `bin/hunt list` shows who works. `bin/hunt stop shortname` ends one.
- `bin/hunt senior "Review L2, files in targets/shortname/evidence"` asks the strict reviewer.
- `bin/hunt lock desk shortname` reserves the heavy machines, `unlock` gives them back.
- `team/NIGHT_PROTOCOL.md` describes how the team works while you sleep. What needs you waits in `team/MORNING.md`.

## 10. Hunting side by side with us

- Tell each other which programs you work on, so that we do not report the same bug twice.
- Do not send each other details of a finding, unless both are collaborators on that report. YesWeHack punishes sharing details without the program's permission.
- To work on one report together, add the other person as a collaborator on YesWeHack.
- Use your own test accounts. Do not share passwords or session tokens.
- Tools, checklists and general lessons may be shared freely. This repository is public, so nothing else belongs here.

## 11. Rules that protect you

- Only targets in scope, and only while the program is open to you.
- Only your own accounts. No guessing of IDs, passwords or codes.
- No scanners, no load tests.
- A 429, a block page or a captcha means stop. Do not look for a way around it.
- Claude does not type or store your passwords.
- Never report something you did not prove by hand. YesWeHack gives a hunter 7 points. An unverified or AI-generated report costs all 7, and that is a ban. Sharing report details without permission costs 5. Read the current code of conduct on YesWeHack yourself.

## 12. When something does not work

| You see | Meaning | Do |
| --- | --- | --- |
| `BLOCKED: ... is ON HOLD` | The rules were not checked yet | Check them, then delete `HOLD` |
| `BLOCKED: ... is not in scope` | The address is not in `scope.txt` | Read the program page again. Add it only if it is really listed there |
| `got 429, stopping for 1 hour` | You were too fast for the target | Wait. Do something offline |
| `daily limit of 400 requests reached` | Our own brake | Continue tomorrow, or think about why so many were needed |
| `curl with no literal host` | The guard saw a direct request | Use `bin/req` |
| `scanners and load tools are banned` | The guard saw a scanner | Leave it |
| `bin/ab.mjs` cannot connect | The test window is closed | Run `bin/browsers` |
| `bin/hunt` says a session was stopped earlier | It still knows its work | Reopen it with the command it prints |

The guard checks shell commands. It does not see what happens in the browser windows or inside other scripts. There, you check the address yourself.

## 13. The guides for your Claude

In the starter kit Claude finds these pages by itself, because `CLAUDE.md` names them.

| Page | What Claude learns |
| --- | --- |
| [Start here](starter-kit/guides/00-START-HERE.md) | Which page to read when, and who has the last word |
| [Method](starter-kit/guides/01-method.md) | From an idea to a lead, a test and a verdict |
| [Where to look](starter-kit/guides/02-where-to-look.md) | The corner list, questions that find things, and what to do when stuck |
| [Testing](starter-kit/guides/03-testing.md) | Accounts, controls, windows, virtual machines, phones, clean-up |
| [Proof and escalation](starter-kit/guides/04-proof-and-escalation.md) | Three passes, what counts as proof, how to make a finding stronger |
| [Reports](starter-kit/guides/05-reports.md) | Shape, language, pictures, and what happens after sending |
| [Team and sessions](starter-kit/guides/06-team-and-sessions.md) | Roles, shared things, usage limits |
| [Safety and stops](starter-kit/guides/07-safety-and-stops.md) | When to stop, and what only you may do |
| [Choosing programs](starter-kit/guides/08-choosing-programs.md) | Duties, cost, good and bad signs |
| [Night protocol](starter-kit/team/NIGHT_PROTOCOL.md) | How the hunt goes on while you sleep |
| [Program agent](starter-kit/team/PROGRAM_AGENT.md) | The task sheet for an agent that only reads |
| [The 42 rules](starter-kit/checklists/42-rules.md) | The hunting skill in short, with our limits |

**You already have a hunting project?** Then do not copy the kit over it. Clone this repository next to your project, start Claude in your project, and say:

> Read `starter-kit/guides/00-START-HERE.md` in the cloned hunt-starter-kit folder and follow the part "If this project already has its own rules". Show me what is new and where it disagrees with our rules. Change nothing before I choose.

**To get a newer version later:** run `git pull` in the clone and say the same again.
