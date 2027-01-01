# 4. Proof and escalation

## Save first
The moment something works: save the raw request and answer, the time from `date`, the version, and a picture. Then think.

## Three passes
1. **State it.** One sentence: who does what, and what do they get that they should not have?
2. **Kill it.** Try honestly:
   - Is this intended, documented, or the same right in another form?
   - Was our own setup the cause: an old membership, a cached answer, a wrong window?
   - Is there an ID or token the attacker could not get?
   - Does the control really fail?
   - Does a rule close it? Would one fix close it together with an earlier report?
3. **Judge only the saved files**, like a tired reader who does not know us.

An agent's or session's claim stays AGENT-CLAIM until the supervisor has repeated it.

## What counts as proof
| Claim | Needed |
| --- | --- |
| Reading another customer's data | B's marked test data in A's answer, and a refusal for the control |
| Changing another customer's data | before and after, seen from B's side |
| Taking over an account | A signed in to our own test account B |
| Running code | harmless output such as `id` or `whoami`, and with whose rights |
| Script in a page | it runs on the target's own origin, in a normal browser, with the site's protections on |
| Secret in an app | that it is valid and what it opens, and that it is not meant to be public |
| Race between requests | a saved state that cannot happen one by one |

## Escalation
After the first proof and before the report, write a part `Escalation` under the lead: at least three concrete ways up. Test the best ones. Note what each gave, also when it failed.
- Less from the victim: no click instead of one, no sign-in, no special setting.
- More data: from one file to all files, from names to contents.
- More rights: from guest to member, from member to owner.
- More people: from one organisation to every organisation.
- A chain: with a second weakness of the same program.
- Another platform or the newest version.

An idea that was not proven stays out of the report.

## Where to stop
Own accounts only. Harmless proof only. No hidden sign-in forms, no copied login pages, no page that asks for a password. A proof page says "test page" in large letters. If data of other people appears: stop, save nothing, tell the user.

## Score
CVSS 3.1, base metrics only, one reason per metric, each from something we saw. When unsure, take the lower value. A score that is too high costs trust.
- A condition on the victim's side is user interaction or high complexity. Say so.
- An ID that cannot be guessed makes the attack complex, unless we show where it leaks.

## Before it goes to the user
Send it to the Senior with file paths. The answer is PROVEN, NOT PROVEN with a list, or KILLED with a reason. Then `05-reports.md`.
