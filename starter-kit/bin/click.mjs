// Usage: node bin/click.mjs A|B "exact text" [wait_ms]   Clicks a visible element in the first tab; logs API calls and body field names.
const [who, text, wait = "8000"] = process.argv.slice(2), port = {A: 9301, B: 9302, C: 9303}[who];
const t = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(x => x.type === "page");
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}, info = {}; const call = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({id, method, params})) });
const shape = s => { try { return JSON.stringify(JSON.parse(s), (k, v) => typeof v === "string" ? "<str>" : v).slice(0, 200) } catch { return s ? `<${s.length}b>` : "" } };
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) return pend[d.id]?.(d.result ?? d.error); const p = d.params;
  if (d.method === "Network.requestWillBeSent") info[p.requestId] = p.request;
  if (d.method === "Network.responseReceived" && ["XHR", "Fetch"].includes(p.type)) { const q = info[p.requestId]; const u = new URL(p.response.url); console.log(q?.method, p.response.status, u.origin + u.pathname, [...u.searchParams.keys()].join("&"), q?.method !== "GET" ? shape(q?.postData) : "") } };
await call("Network.enable");
const r = await call("Runtime.evaluate", {returnByValue: true, expression: `(()=>{const all=[];const w=n=>{for(const e of n.querySelectorAll("*")){all.push(e);if(e.shadowRoot)w(e.shadowRoot)}};w(document);const c=all.filter(e=>(e.innerText||e.value||"").trim()===${JSON.stringify(text)}&&e.getClientRects().length).pop();if(!c)return "not found";c.scrollIntoView({block:"center"});const b=c.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]})()`});
const p = r.result?.value; if (!Array.isArray(p)) { console.log(p) } else { for (const type of ["mousePressed", "mouseReleased"]) await call("Input.dispatchMouseEvent", {type, x: p[0], y: p[1], button: "left", clickCount: 1}); await new Promise(z => setTimeout(z, +wait)) }
ws.close();
