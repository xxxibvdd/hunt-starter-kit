// Usage: node bin/ab.mjs A|B ORIGIN file.json|- [start-path]   Runs requests inside that account's logged-in browser, 1.8s apart.
// Input: [{"l":"label","u":"/path","m":"GET","b":{...}}]. Prints status and response SHAPE; add "v":["field"] to print chosen fields.
import {execFileSync} from "child_process"; import fs from "fs"; import path from "path"; import {fileURLToPath} from "url";
const [who, origin, f, start = "/favicon.ico"] = process.argv.slice(2), port = {A: 9301, B: 9302, C: 9303}[who], here = path.dirname(fileURLToPath(import.meta.url));
const reqs = JSON.parse(fs.readFileSync(f === "-" ? 0 : f, "utf8"));
for (const r of reqs) { const full = new URL(r.u, origin); if (full.origin !== origin) { console.error("BLOCKED cross-origin", r.u); process.exit(2) }
  const [ok, why] = JSON.parse(execFileSync("python3", ["-c", "import sys,json;sys.path.insert(0,sys.argv[1]);import scope;print(json.dumps(scope.check(sys.argv[2])))", here, full.href]));
  if (!ok) { console.error("BLOCKED:", why); process.exit(2) } }
const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {method: "PUT"})).json();
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}; ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) pend[d.id]?.(d.result ?? d.error) };
const call = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({id, method, params})) });
await call("Page.enable"); await call("Page.navigate", {url: origin + start}); await new Promise(r => setTimeout(r, start === "/favicon.ico" ? 2500 : 8000));
const run = async r => { const c = r.x === false ? null : document.cookie.match(/(?:^|; )([\w-]*XSRF-TOKEN)=([^;]+)/); const h = {Accept: "application/json, text/plain, */*"};
  if (c && r.m && r.m !== "GET") h["X-XSRF-TOKEN"] = decodeURIComponent(c[2]); if (r.b !== undefined) h["Content-Type"] = "application/json";
  let x; try { x = await fetch(r.u, {method: r.m || "GET", headers: h, body: r.b === undefined ? undefined : JSON.stringify(r.b), redirect: "manual"}) } catch (e) { return {s: "fetch-error " + e.message} }
  const raw = await x.text(); if (r.f) return {s: x.status, d: `${raw.length}b ${x.headers.get("content-type")} markers: ` + r.f.map(k => k + "=" + raw.includes(k)).join(" ") + (x.status >= 400 ? " " + raw.slice(0, 160) : "")}; let j; try { j = JSON.parse(raw) } catch { return {s: x.status, d: `non-json ${raw.length}b ${x.headers.get("content-type")}`} }
  const d = j && j.data !== undefined ? j.data : j, e = j?.error; const one = v => v && typeof v === "object" ? "{" + Object.keys(v).slice(0, 18).join(",") + "}" : typeof v;
  const pick = {}; for (const k of r.v || []) pick[k] = k.split(".").reduce((a, b) => a?.[b], d);
  if (r.raw) return {s: x.status, d: raw.replace(/[\w.+-]+@[\w.-]+/g, "<email>").slice(0, 700)};
  return {s: x.status, d: j?.result === "error" || e || x.status >= 400 ? "ERR " + JSON.stringify(e?.code || j.message || e || Object.keys(j)).slice(0, 110) : Array.isArray(d) ? `array(${d.length})${d.length ? " of " + one(d[0]) : ""}` : one(d), pick} };
for (const r of reqs) { const o = (await call("Runtime.evaluate", {expression: `(${run})(${JSON.stringify(r)})`, awaitPromise: true, returnByValue: true})).result?.value ?? {s: "eval-error"};
  console.log(`${(r.l || "").padEnd(6)} ${o.s} ${r.m || "GET"} ${r.u.split("?")[0]}  ${o.d || ""} ${r.v ? JSON.stringify(o.pick) : ""}`);
  if (o.s === 429) { console.log("STOP: 429"); break } await new Promise(z => setTimeout(z, 1800)) }
ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${t.id}`);
