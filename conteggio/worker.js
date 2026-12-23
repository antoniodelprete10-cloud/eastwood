/* Conteggio voti Radar: Cloudflare Worker + database D1 (binding DB) + limite di frequenza (binding LIMITE)
   Ogni browser ha un codice casuale: il database accetta una sola scheda per codice e per sala,
   quindi doppi clic, reinvii e richieste simultanee contano una volta. Non salva IP, nomi o cookie */
const ORIGINE = "https://antoniodelprete10-cloud.github.io";
const SONDAGGIO = "eastwood-2026";
const FILM = {
  attore: ["pugno","buono","callaghan","alcatraz","spietati","ponti","million","torino","mirino","texano","dollaro"],
  regista: ["spietati","ponti","million","torino","bird","mystic","iwo","giurato","texano","sniper"]
};
const SCHEDA = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const H = { "Access-Control-Allow-Origin": ORIGINE, "Vary": "Origin", "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: H });
async function totali(db) {
  const { results } = await db.prepare("SELECT sala, film, voti FROM voti WHERE sondaggio = ?").bind(SONDAGGIO).all();
  const t = { attore: {}, regista: {} };
  for (const r of results) if (t[r.sala]) t[r.sala][r.film] = r.voti;
  return t;
}
export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...H, "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Allow-Headers": "Content-Type" } });
    if (req.method === "GET") return json(await totali(env.DB));
    if (req.method !== "POST") return json({ errore: "metodo non ammesso" }, 405);
    if (req.headers.get("Origin") !== ORIGINE) return json({ errore: "origine non ammessa" }, 403);
    let d;
    try { d = JSON.parse((await req.text()).slice(0, 500)); } catch { return json({ errore: "voto non valido" }, 400); }
    if (!d || d.sondaggio !== SONDAGGIO || !Object.hasOwn(FILM, d.sala) || !FILM[d.sala].includes(d.film) || !SCHEDA.test(d.scheda)) return json({ errore: "voto non valido" }, 400);
    if (env.LIMITE) {
      const { success } = await env.LIMITE.limit({ key: req.headers.get("CF-Connecting-IP") || "ignoto" });
      if (!success) return json({ errore: "troppi voti, riprova tra un minuto" }, 429);
    }
    const id = d.scheda.toLowerCase();
    await env.DB.prepare("INSERT INTO schede (sondaggio, sala, scheda, film) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING").bind(SONDAGGIO, d.sala, id, d.film).run();
    const { results } = await env.DB.prepare("SELECT film FROM schede WHERE sondaggio = ? AND sala = ? AND scheda = ?").bind(SONDAGGIO, d.sala, id).all();
    return json({ ...(await totali(env.DB)), votato: results[0].film });
  }
};
