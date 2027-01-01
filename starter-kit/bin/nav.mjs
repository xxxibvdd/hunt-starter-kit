// Usage: node bin/nav.mjs A|B URL [wait_ms]   Opens URL in a new tab, prints redirect hops and API calls (no query values), closes it.
import {execFileSync} from "child_process"; import path from "path"; import {fileURLToPath} from "url";
const [who, url, wait = "9000"] = process.argv.slice(2), port = {A: 9301, B: 9302, C: 9303}[who];
const here = path.dirname(fileURLToPath(import.meta.url));
const [ok, why] = JSON.parse(execFileSync("python3", ["-c", "import sys,json;sys.path.insert(0,sys.argv[1]);import scope;print(json.dumps(scope.check(sys.argv[2])))", here, url]));
if (!ok) { console.error("BLOCKED:", why); process.exit(2) }
const clean = u => { try { const x = new URL(u); return x.origin + x.pathname + ([...x.searchParams.keys()].length ? "?" + [...x.searchParams.keys()].join("&") : "") } catch { return u.slice(0, 80) } };
const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {method: "PUT"})).json();
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}, info = {};
const call = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({id, method, params})) });
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) return pend[d.id]?.(d.result ?? d.error);
  const p = d.params;
  if (d.method === "Network.requestWillBeSent") { info[p.requestId] = p;
    if (p.type === "Document") console.log((p.redirectResponse ? p.redirectResponse.status + " ->" : "GET   "), clean(p.request.url)) }
  if (d.method === "Network.responseReceived" && ["XHR", "Fetch"].includes(p.type)) console.log("  api", info[p.requestId]?.request.method, p.response.status, clean(p.response.url)) };
await call("Network.enable"); await call("Page.enable"); await call("Page.navigate", {url}); await new Promise(r => setTimeout(r, +wait));
const r = await call("Runtime.evaluate", {expression: "location.href", returnByValue: true}); console.log("FINAL ", clean(r.result?.value ?? "?"));
ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${t.id}`);
