// ARA 1485 Launch Sites Atlas — core (zero dependencies).
export interface Site { name: string; country: string; lat: number; lon: number; operator?: string }
export interface SiteResult extends Site { bonusMs: number; minInclinationDeg: number; score: number }
const r2 = (x: number) => Math.round(x * 100) / 100;
export function analyzeSites(input: unknown) {
  const arr: unknown = Array.isArray(input) ? input : (input as any)?.sites;
  if (!Array.isArray(arr) || arr.length === 0) throw new Error("expected a non-empty array of sites or {sites:[...]}");
  const sites: SiteResult[] = arr.map((raw: any, i: number) => {
    if (!raw || typeof raw.name !== "string" || typeof raw.country !== "string") throw new Error(`site ${i}: name and country are required`);
    const lat = Number(raw.lat), lon = Number(raw.lon);
    if (!Number.isFinite(lat) || lat < -90 || lat > 90) throw new Error(`site ${i}: lat must be -90..90`);
    if (!Number.isFinite(lon) || lon < -180 || lon > 180) throw new Error(`site ${i}: lon must be -180..180`);
    const bonus = 465 * Math.cos(lat * Math.PI / 180);
    return { name: raw.name, country: raw.country, lat, lon, operator: raw.operator,
      bonusMs: r2(bonus), minInclinationDeg: r2(Math.abs(lat)), score: r2(bonus / 465 * 100) };
  }).sort((a, b) => b.score - a.score);
  const best = sites[0];
  const summary = { count: sites.length, bestSite: best.name, bestBonusMs: best.bonusMs,
    nearEquatorial: sites.filter(s => Math.abs(s.lat) < 10).length,
    countries: new Set(sites.map(s => s.country)).size };
  const items = sites.map(s => ({ title: s.name, subtitle: `${s.country}${s.operator ? " · " + s.operator : ""}`,
    metric: `${s.bonusMs} m/s`, detail: `lat ${s.lat}° · lon ${s.lon}° · min inclination ${s.minInclinationDeg}° · equatorial score ${s.score}/100`,
    x: r2((s.lon + 180) / 360 * 100), y: r2((90 - s.lat) / 180 * 100) }));
  return { summary, sites, items,
    summaryText: `${summary.count} sites · best rotational bonus: ${best.name} (${best.bonusMs} m/s) · near-equatorial: ${summary.nearEquatorial}` };
}
export const DEMO_SITES: Site[] = [{"name": "Alcântara", "country": "Brazil", "lat": -2.37, "lon": -44.4, "operator": "AEB"}, {"name": "Kourou (Guiana Space Centre)", "country": "French Guiana", "lat": 5.16, "lon": -52.65, "operator": "ESA/CNES"}, {"name": "Sriharikota (Satish Dhawan)", "country": "India", "lat": 13.72, "lon": 80.23, "operator": "ISRO"}, {"name": "Wenchang", "country": "China", "lat": 19.61, "lon": 110.95, "operator": "CNSA"}, {"name": "Cape Canaveral", "country": "USA", "lat": 28.49, "lon": -80.57, "operator": "NASA/USSF"}, {"name": "Tanegashima", "country": "Japan", "lat": 30.4, "lon": 130.97, "operator": "JAXA"}, {"name": "Mahia Peninsula", "country": "New Zealand", "lat": -39.26, "lon": 177.86, "operator": "Rocket Lab"}, {"name": "Baikonur", "country": "Kazakhstan", "lat": 45.92, "lon": 63.31, "operator": "Roscosmos"}];
export function demo() { return analyzeSites(DEMO_SITES); }
export function chartSvg(): string {
  const d = demo(); const rows = d.sites.map((s, i) => {
    const w = Math.round(s.score * 6);
    return `<text x="20" y="${58 + i * 34}" fill="#e5e7eb" font-size="15" font-family="sans-serif">${s.name}</text>` +
      `<rect x="300" y="${44 + i * 34}" width="${w}" height="18" rx="6" fill="#fb923c"/>` +
      `<text x="${312 + w}" y="${58 + i * 34}" fill="#fda4af" font-size="14" font-family="sans-serif">${s.bonusMs} m/s</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="${70 + d.sites.length * 34}" viewBox="0 0 980 ${70 + d.sites.length * 34}"><rect width="100%" height="100%" fill="#0b1220"/><text x="20" y="30" fill="#fb923c" font-size="20" font-family="sans-serif">ARA 1485 · rotational bonus by launch site (m/s)</text>\n${rows}\n</svg>\n`;
}
