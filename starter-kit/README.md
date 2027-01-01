# Hunt starter kit

Our bug hunting workspace for YesWeHack, without any of our findings, targets or accounts. Use it only on programs you are allowed to test, with your own accounts.

## You need
- Linux, best Kali, as a normal user with a desktop. A Windows computer beside it is useful for Windows apps
- Claude Code, signed in to your own account
- Python 3.10 or newer, Node 22 or newer, `curl`, Chrome or Chromium
- Optional: Burp Suite (listening on 127.0.0.1:8080, or set `HUNT_BURP=host:port`), `adb`, `jadx`, `apktool`

## Set up
1. Put this folder where you want to work and open a terminal in it.
2. Start `claude` in the folder and accept the folder. It then reads `CLAUDE.md` and turns on the scope guard.
3. Install the two skills we use: the YesWeHack plugin `ywh`, and https://github.com/sanjarbiy/bugbountyrules (read a skill before you install it).
4. Fill in the lines marked TODO in `CLAUDE.md`.

## The guides
`guides/` holds our method, written for Claude: how to find leads, test, prove, report, work in a team and when to stop. `CLAUDE.md` tells Claude when to read which page.

## First program
1. `bin/new-target <slug from the YesWeHack address> <short name>` creates `targets/<short name>/`.
2. Read `RULES.md` in full. Complete `out-of-scope.txt` by hand.
3. Open `program.json`. If the User-Agent contains a placeholder for your user name, fill it in.
4. Delete the `HOLD` file when the rules are checked. Until then every request is refused.
5. Write the short name into `targets/.active`.
6. `bin/browsers` opens windows A and B. Sign in to your two test accounts yourself.
7. `bin/hunt start <short name>` starts a hunting session, or just talk to Claude in the folder.

## Check that the guard works
`bin/req https://example.com/` must answer "BLOCKED": the example program is on hold.

## Good to know
- `bin/req` is the only way a script may contact a target. The guard does not see requests made inside the browser windows or inside other scripts.
- `bin/ab.mjs` runs requests inside a signed-in window. It checks the scope first and stops at a 429.
- Session tokens belong in `targets/<name>/secrets/`. Never share that folder.
- The sessions use your own Claude plan. Six at once use a lot of it; change `MAX` in `bin/hunt`.
