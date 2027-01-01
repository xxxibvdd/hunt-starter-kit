# Access control: organisation A vs organisation B
- [ ] Each request carrying an object or organisation ID, replayed as B with A's ID (read first)
- [ ] Mixed IDs: own organisation in the path, other organisation's object in the body, and the reverse
- [ ] Nested objects: parent is checked, is the child?
- [ ] Bulk, export, search, copy, move, restore and preview versions of the same object
- [ ] Same object through another door: web API, public API, mobile API, sync
- [ ] After removal: does a removed member's session, token or link still work?
- [ ] Compare response content, not only the status code
