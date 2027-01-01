# 3. Testing

## Accounts
- At least A and B, in separate organisations. A third account C helps for guest and removed-member tests.
- Write a table: account, organisation, role in every other organisation. Old memberships make false results.
- Before every A/B test check who is signed in to which window.
- The user signs in. Claude never types, asks for or stores a password or code.

## Requests
- Scripts use `bin/req`, one address per call. Read the answer before sending the next one.
- Tokens go into `targets/<p>/secrets/` and are passed with `-H @file`. Never in the address, never on the command line, never in an answer to the user.
- Every request has a question and an expected answer. If you cannot say both, do not send it.
- Compare the content of answers, not only the status. A 200 can contain an error, and a 403 can leak.
- Some limits are very small: three tries per minute is common around sign-in. Space such tests one minute apart.

## The control
A control is the same test without the trick. Run it first.
- It must behave as expected, otherwise the test proves nothing.
- A detector needs a positive control too: show once that it can find what it looks for.
- Change one thing between test and control, not three.
- Restart the tested service before each control if it keeps state.

## Order
1. Read only.
2. Changes to our own objects.
3. Between our own accounts.
Before each delete, look at what the object is. An ID in a list may belong to the user's real phone or computer.

## Browser windows
- `bin/browsers` opens A, B and C with their own profiles. The guard does not see them: check the host by hand.
- Own extra browser: choose a free port, and after the start check at `/json/version` that it is yours.
- Do not touch the user's own tabs. Close tabs you opened when you are finished.

## Kali and Windows
- Kali does the work: Claude, `bin/`, Burp and the test windows A, B and C. Keep the project in the Linux home folder, not under `/mnt/c`: secret files need Linux file rights.
- Windows is for testing Windows programs, in a virtual machine and not on the user's own workstation.
- Kali brings many scanners and password tools. Here they stay unused. The guard refuses the common ones, and the rule also covers those it does not know.
- Work as a normal user, not as root.
- Evidence from a Windows test machine starts with these lines in PowerShell:
  ```
  Get-Date
  (Get-CimInstance Win32_OperatingSystem).Version
  (Get-CimInstance Win32_OperatingSystem).LastBootUpTime
  (Get-Item "C:\path\to\program.exe").VersionInfo.FileVersion
  Get-FileHash "C:\path\to\installer.exe"
  whoami
  ```
- Copy evidence to Kali with a shared folder or `scp`, into `targets/<p>/evidence/`, and compare the checksum after the copy.

## Virtual machines
- Keep one clean base machine and copy it for each product. Never install two products together.
- One machine at a time. Reserve it: `bin/hunt lock desk <program> && <start>`, so that a refused lock also stops the start.
- First lines of every run: date, system version, product version, checksum of the installer.
- A system update can restart the machine. Read the last boot time before a timed step.
- An account without a password may sign itself in after a restart. That ruins every "nobody was signed in" claim.
- Repeat a hit once from the clean copy.

## Phones and emulators
- Install only the official app, from the store or the vendor.
- Check first what the rules say about rooted phones, other installed apps and changed builds. Most programs exclude them.
- Apps can write tokens to the system log. Never save or show an unfiltered log.

## On another person's computer
Give them a step sheet: a check that all files are there, one action per step, what they should see, and what to do if they see something else. The first picture shows the version.

## Clean up
Write down every test object when you create it: what, where, how to remove it. Remove it after the test, and look at the list again to see that it is gone. Objects that a report needs as proof stay, and are marked so.
