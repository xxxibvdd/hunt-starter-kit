# Checks taken from github.com/sanjarbiy/bugbountyrules (own words)
Use only inside a program's rules. CLAUDE.md always wins over this file. The full skill is in ~/.claude/skills/bugbountyrules.

## Finding bugs
- Read a project's security fixes first. A fix names the mistake this team makes: look for the same mistake next to it. Check that the program accepts incomplete-fix reports.
- With source: list dangerous operations, then trace which ones untrusted input really reaches. Newest code first.
- Authorization in another shape, own accounts A and B only: id as array, nested object, string instead of number, sent twice, moved between query, body and header.
- Two separate questions: can A reach B's object, and can a low role call an admin function?
- Send fields the client should not set (role, verified, ownerId, tenantId) and compare the object before and after.
- Older API versions and routes that only the app or old JavaScript still names.
- Redirect and origin allowlists: is every dot escaped, is the pattern anchored at both ends?
- Account linking: is `state` checked, and does the code belong to the session that started the flow?
- SAML: does it accept an assertion made for another service?
- Every small finding: what is missing to make it serious, and do we already have that piece in the ledger?

## Before calling it a finding
- Three passes: state it, try hard to kill it, then judge only the saved evidence like a tired triager.
- Who is the attacker, what do they do, what is the harm, why would the program pay?
- Repeat in a fresh session with a second own account.
- Lower the score for each condition that is not proven.

## Killed leads
Write down: what it was, why it looked real, the evidence against it, how long it took. Search this list before starting something familiar.

## NOT taken over
Bypassing WAFs, guessing codes or passwords, rotating IP headers against limits, "never stop, never ask", mass scanning, the skill rewriting itself.

## Client-side path traversal
A value from the address is glued into the path of an automatic request: `../` moves the request, with the victim's login, to another address on the same host. It goes around SameSite cookies and CSRF headers, because the genuine page sends it.
Search: `bin/cspt DIR 40` (offline). LINK hits first: verify, confirm, accept, invite, unsubscribe.
Then check: 1. is the value encoded or validated (uuid, digits)? 2. does the router decode %2F? 3. is the request sent without a click? 4. which address on the same host does harm with the same method and no body?
