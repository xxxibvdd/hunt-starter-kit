# 2. Where to look

## The corner list
Keep one table per target in `leads.md`. Mark every row TESTED, READ ONLY or NOT TOUCHED, with the reason.

- **Features:** everything in the menus, the settings, the mails, the exports and imports.
- **Roles:** owner, admin, member, guest, invited, blocked, removed, signed out.
- **Platforms:** web, Android, iOS, Windows, macOS, Linux, browser extension, public API.
- **Life stages:** install, first start, sign-in, sharing, error, update, sign-out, deletion, uninstall, restore.

Do not skip the plain and old parts because "somebody surely checked them". Test them once, properly. A target is left only when no row is NOT TOUCHED without a reason.

## Three chairs
Look at each feature once from each chair:
1. **The attacker:** what do I want, and what is the cheapest way?
2. **The careless user:** what do I click without reading?
3. **The developer in a hurry:** which check did I put only in the page and not on the server?

## Questions that find things
Access:
- Can A reach B's object by its ID? Also in lists, search, export, preview, copy, move and restore?
- Is the parent checked but not the child? The path but not the body?
- Can a low role call what only the admin page shows?
- What still works after B is removed or blocked: session, link, token, subscription, planned job?
- What does a member set up while they have access, and who receives it afterwards?

Time:
- What if step 2 is skipped, repeated, or done by another account?
- What happens between the check and the use?

Sign-in:
- Is the return address compared fully, or only its beginning or end?
- Does the code or token belong to the session that started?
- Can a link in a mail be used twice, or by somebody else?

Apps and desktop programs:
- Which links and files can open the app, and what does it do without asking?
- What does a helper with high rights accept from a normal user?
- From where does the updater take its files, and who may write there?
- Which pages may load inside the app, and what can they call?

Code:
- Where does a value from the address bar go? `bin/sinks` and `bin/cspt` give hints, reading decides.
- What did the last security fix repair, and where is the same mistake next to it?
- Is there an older version of the API that only the app still uses?

## When one surface gives a result
List ALL of that surface in one table: every call, every value, where it ends, one verdict per row. Mistakes come in families.

## Stuck
Being stuck is a reason to change the view, not to leave.
1. Write in one line what exactly stops you.
2. Check your own setup first. Read the whole error.
3. Ask: **what did other hunters probably miss here?** Write three leads, each from a different side:
   - another person: guest, invited, removed, second user of the same computer
   - another platform, or the oldest supported way in
   - the moment between two steps
   - two features used together
   - install, update, uninstall, restore
   - what the app takes from other apps, files and links
   - a new or rarely used feature
4. Search for public research on exactly this defence or technology. Never put our finding into a search.
5. Ask the Senior, with the files.
6. Then change the program if needed, and write down what was not tested.

The belief that a bug exists is a reason to look. It is never proof.
