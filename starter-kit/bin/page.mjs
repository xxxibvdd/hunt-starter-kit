// Usage: node bin/page.mjs A|B text|shot|eval [arg]   Drives the first tab of a dedicated hunting browser.
import fs from "fs";
const [who, act, arg] = process.argv.slice(2), port = {A: 9301, B: 9302, C: 9303}[who];
const t = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(x => x.type === "page");
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
const call = (method, params = {}) => new Promise(r => { ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id === 1) r(d.result ?? d.error) }; ws.send(JSON.stringify({id: 1, method, params})) });
if (act === "shot") { const r = await call("Page.captureScreenshot"); fs.writeFileSync(arg, Buffer.from(r.data, "base64")); console.log("saved", arg) }
else { const js = act === "text" ? "location.origin+location.pathname+'\\n'+document.body.innerText" : arg;
  const r = await call("Runtime.evaluate", {expression: js, returnByValue: true, awaitPromise: true}); console.log(r.result?.value ?? JSON.stringify(r)) }
ws.close();
