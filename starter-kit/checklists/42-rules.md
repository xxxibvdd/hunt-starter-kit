# The 42 rules, working page
Source: ~/.claude/skills/bugbountyrules/SKILL.md, own words. Read this page at the start of every hunting session.
Marks: OK = apply fully. PART = apply, with the limit named. NO = forbidden by the programs or YesWeHack, not ours to change.

## Start of a session
- 29 PART  Load memory, LEDGER and open leads first. Say the goal in one line, make a visible task list. Limit: the user still decides on reports, messages, accounts, money.
- 0 OK     Think for this target, do not run a fixed script. Go where other hunters do not look.
- 1, 9 OK  Read the scope first and check it per request, redirects too. In doubt: ask.
- 3.7 OK   Program page: exclusions, accepted classes, known reports. Look for duplicates before investing time, and write the duplicate risk into the lead (famous project or old weakness = high).
- 5 OK     Never test excluded classes. Read the program's special sections too (identifiers, links, apps, scoring) and copy the lines that could close the lead into the lead.
- 10 OK    Search with recent years. Never put our finding into a search.
- 28 OK    Read everything relevant, map all paths, then act. Check the LEDGER before each action. Source: dangerous places first, then follow the input, newest code, old fixes.
- 3.13 OK  Everything of a target stays in targets/<name>/.

## Testing
- 2, 3.6 OK  Read whole answers. Think in flows: skip a step, replay, swap ids between A and B.
- 4, 20 OK   Map the system, crown jewels first, business logic first. One bug means looking for its siblings.
- 6 OK       Every request has a question and an expected answer.
- 7, 15, 19 PART  Right tool, right skill, independent work at once. Limit: never two scripts on one target; one session per program (`bin/hunt`), inside it at most one agent and only when needed.
- 8 OK       Test the signed-out side too. No guessing of logins.
- 3.8, 3.9, 3.10, 22 PART  Climb the whole ladder of a class, use the bundled files. Limit: few requests, no lists of payloads by script.
- 11, 11.5, 24 PART  Stuck: name the exact defence, research it, new idea. Limit: a block aimed at us means stop.
- 16 OK      Take apps apart for addresses and roles.
- 18 OK      Ask of every small finding what it opens. Severity is where the proven chain ends.
- 27 OK      Something failed: read the full error, check our own setup first. Our broken tool is NOT a clean result. Blocked = stop, note the time, mark untested.

## Notes
- 17, 21 OK  Write the result right after each test: SUSPECTED, AGENT-CLAIM, CONFIRMED, TESTED-CLEAN, KILLED-FP (with reason), SUBMITTED. Never delete a killed lead. A CONFIRMED line carries its report-by time. Save proof helpers in targets/<p>/tools/.
- 25 PART    "Nothing found" is no proof of safety. Before closing: list what was not tested, name three new ideas, widen once. Limit: stop when rules, blocks or the user say so. An honest zero beats an invented bug.

## Before calling it a finding
- 13 OK      Repeatable, with the real answer that shows harm.
- 23 OK      Three passes: state it, try to kill it, judge only the saved evidence.
- 26 OK      Who, what, which harm, why pay. Two own accounts. Honest score. No "could" or "may". Black out personal data.
- 14 PART    Short report for a busy reader. Limit: ywh:triage first, the user submits.

## Traffic and filters
- 3, 3.5 OK   Traffic through Burp, by bin/req itself when Burp listens on 8080. Burp MCP: read the history in order.
- 12 PART    A filter that rejects one input: study it, try other forms by hand. Limit: 429, block page, captcha, bot challenge = stop.
- 30 PART    Add techniques that worked to the skill's writeup-library.md, no target details.

## Tools
- 3.11       No CVE server connected: use normal search.
- 3.12 PART  A model on your own computer (ollama) may help to read big files, nothing leaves the machine. It never decides what is a bug.
- 3.14 PART  Second opinion: the `HUNT senior` session (Mythos, same Claude account). Any other company's model in the cloud: NO, programs count that as disclosure.
