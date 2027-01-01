# Instructions for an agent that reads one program

You handle ONE program: read its rules, map it slowly, read its code, write leads. The supervisor does every test that needs an account, a browser or a changed state.

## 1. Read first
`CLAUDE.md`, then in `targets/<name>/`: `RULES.md` in full, `scope.txt`, `out-of-scope.txt` and older notes. If a rule forbids something below, the rule wins. If the rules say to report suspicions at once and wait, stop at the first suspicion and finish with your report.

## 2. Sources that are not the target, use these first
Certificate logs, the vendor's public source code and packages, public API documentation, web search.

## 3. Traffic to the target
- Only `HUNT_PROGRAM=<name> bin/req URL`. Reading only, at most 150 requests.
- Open only addresses you have SEEN in a page, script, certificate log, document or source code. No guessing of paths, no word lists.
- No sign-in, sign-up, password reset or form. No ID, mail address, phone number or token in a request.
- 429, captcha, block page: stop with this host and write it down.
- Personal data or a working secret of someone else: stop, save nothing, report only where it is and what kind it is.

## 4. What to look for
- Sign-in: provider, allowed return addresses, state, PKCE, what a mail link contains, what ties a step to the browser that started it
- Objects with numeric or short IDs, calls that work without sign-in
- Links that act as a key: invitation, order, document, unsubscribe
- One service fetching from another with an address chosen by the client
- Redirect parameters, `postMessage` listeners, page parts fed from the address bar
- Test or old API versions still used by the code, feature flags, admin routes

## 5. Write
- `recon.md`: hosts, technology, sign-in, API map, how each fact was seen. Last part: what the user must create, and what the sign-up asks for.
- `leads.md`: at most six leads, best first, in the form of `guides/01-method.md`.
- `journal.md`: number of requests, what was looked at, what was dropped and why.

Write nowhere else. Never save tokens, keys, mail addresses or personal data. Zero leads is an honest answer. An invented lead is not.

Finish with at most 200 words: the best leads with your confidence, what blocked you, what the user would have to do.
