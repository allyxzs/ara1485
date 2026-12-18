import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
let proc: ChildProcess;
before(async () => { proc = spawn("node", ["src/main.ts", "serve"], { stdio: "ignore" });
  for (let i = 0; i < 50; i++) { try { const r = await fetch("http://127.0.0.1:14850/api/health"); if (r.ok) return; } catch {}
    await new Promise(r => setTimeout(r, 100)); } throw new Error("server did not start"); });
after(() => proc.kill());
test("health, demo, analyze and page", async () => {
  const h = await (await fetch("http://127.0.0.1:14850/api/health")).json();
  assert.deepEqual(h, { ok: true, agente: "ara1485", porta: 14850 });
  const d = await (await fetch("http://127.0.0.1:14850/api/demo")).json();
  assert.equal(d.items.length, 8);
  const a = await (await fetch("http://127.0.0.1:14850/api/analyze", { method: "POST",
    body: JSON.stringify([{ name: "Eq", country: "X", lat: 0, lon: 0 }]) })).json();
  assert.equal(a.sites[0].bonusMs, 465);
  const page = await (await fetch("http://127.0.0.1:14850/")).text();
  assert.match(page, /data-lang="pt"/); assert.match(page, /localStorage/);
});
