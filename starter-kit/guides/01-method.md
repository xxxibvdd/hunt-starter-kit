# 1. Method

## The loop
1. **Learn the feature as a normal user.** What should happen, who may do it, what is saved? Record the requests.
2. **Write the lead.** No lead, no test.
3. **Check it against the rules**, before any download and before any request.
4. **Write the duplicate risk** in one line.
5. **Test**, reading first, changing later, always with a control.
6. **Write the verdict at once**, also when it is a miss.
7. On a hit: `04-proof-and-escalation.md`.

## The form of a lead
```
## L<number> <one line: who gets what they should not have>
Seen:       the exact fact, with file or address. Mark each statement SEEN or GUESS.
Suspected:  what could be wrong, and why a developer would make this mistake.
Rules:      the line that makes it qualify, and the line that could close it. Quote both.
Duplicate:  low / medium / high, and why.
Test:       numbered steps.
Control:    the same steps without the trick. What must happen?
Kill if:    the result that ends this lead.
```
Good leads have a clear end. If "kill if" cannot be written, the idea is not ready.

## The rule check
Read "Not qualifying" AND the special sections. They decide more reports than the general list:
- identifiers: must an ID be guessable or exposed?
- links and redirects: which kinds count?
- apps: does an attack from the same computer or from another installed app count?
- scoring: is there a cap for this class?
- "one fix, one reward": would one repair close this and an earlier report?

Do this check first, also when you are sure. We once read and downloaded for a lead that one line of the rules had already closed.

## Duplicate risk
Ask: who else reads this page or code, how old is the weakness, how easy was it to find?
- High: famous open-source projects, a single missing check on an obvious address, anything a scanner finds.
- Lower: a chain of two features, a combination of roles, a new feature, an old client version, a life stage nobody tests.

High risk means: prove it fast or drop it.

## The ledger
`team/LEDGER.md` is the memory. `bin/ledger new` gives the number and prints older leads that look alike. Read them: a new number for an old idea costs hours.

| Status | Use it when |
| --- | --- |
| SUSPECTED | written, not decided |
| AGENT-CLAIM | an agent or session says it works. Not a finding |
| CONFIRMED | the supervisor or the user repeated it |
| TESTED-CLEAN | tested with a working control, nothing found |
| KILLED-FP | not a bug, or excluded. Keep the reason |
| SUBMITTED | sent |

A lead that waits says for whom or what it waits.

## What is not a result
- "Our tool failed" is not "clean". Repair the tool or write "not tested".
- "Blocked" is not "clean". Write the time and stop.
- "Nothing found" is an honest result. "Secure" is never written.

## Order of work
First what could be worst for the customer: taking over an account, reading another customer's data, running code, skipping the sign-in. Then the medium things. Do not ignore a medium finding that is in front of you.
