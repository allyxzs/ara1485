import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { analyzeSites, chartSvg, demo } from "./core.ts";
import { PAGINA } from "./pagina.ts";
const PORT = 14850;
const args = process.argv.slice(2).filter(a => !a.startsWith("--lang"));
const json = process.argv.includes("--json");
function printDemo() {
  const d = demo();
  console.log("ARA 1485 Launch Sites Atlas — demo (fixed illustrative set, 2026)");
  console.log(d.summaryText);
  for (const s of d.sites) console.log(`  ${s.name.padEnd(34)} lat ${String(s.lat).padStart(7)}  bonus ${s.bonusMs} m/s  min-incl ${s.minInclinationDeg}°  score ${s.score}`);
}
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1485 1.0.0");
else if (cmd === "demo") { if (json) console.log(JSON.stringify(demo(), null, 2)); else printDemo(); }
else if (cmd === "grafico") process.stdout.write(chartSvg());
else if (cmd === "analyze") {
  if (!args[1]) { console.error("usage: ara1485 analyze <sites.json> [--json]"); process.exit(2); }
  const r = analyzeSites(JSON.parse(readFileSync(args[1], "utf8")));
  if (json) console.log(JSON.stringify(r, null, 2));
  else { console.log(r.summaryText); for (const s of r.sites) console.log(`  ${s.name} — ${s.bonusMs} m/s, score ${s.score}`); }
} else if (cmd === "serve") {
  createServer((req, res) => {
    const send = (code: number, type: string, body: string) => { res.writeHead(code, { "Content-Type": type }); res.end(body); };
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1485", porta: PORT }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(demo()));
    if (req.url === "/api/analyze" && req.method === "POST") {
      let body = ""; req.on("data", c => body += c);
      req.on("end", () => { try { send(200, "application/json", JSON.stringify(analyzeSites(JSON.parse(body)))); }
        catch (e: any) { send(400, "application/json", JSON.stringify({ error: String(e.message ?? e) })); } });
      return;
    }
    if (req.url === "/") return send(200, "text/html; charset=utf-8", PAGINA);
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  }).listen(PORT, "127.0.0.1", () => console.log(`ARA 1485 at http://127.0.0.1:${PORT}`));
} else { console.error(`unknown command: ${cmd}`); process.exit(2); }
