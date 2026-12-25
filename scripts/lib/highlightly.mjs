// Piezas comunes de los scripts de Highlightly: cliente con control del cupo diario, nombres de equipos y estados de partido.
import { readFile } from 'node:fs/promises';

export const RAIZ = new URL('../../', import.meta.url);
export const BASE = process.env.HIGHLIGHTLY_BASE ?? 'https://soccer.highlightly.net/'; // HIGHLIGHTLY_BASE solo se usa en las pruebas
export const TEMPORADA = 2026; // temporada 2026-27 (Highlightly usa el año en que empieza)
export const LIGAS = { laliga: 119924, hypermotion: 120775 }; // leagueId de "La Liga" y "Segunda División" (España) en Highlightly
export const RESERVA = 10; // peticiones del día que no se tocan (plan gratuito: 100 al día)
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

/** Cliente de la API. `restante` es el cupo que queda hoy (null hasta la primera respuesta); `plan` el plan que dice la API. */
export function cliente(key) {
  const c = {
    restante: null,
    plan: null,
    async pedir(ruta, params = {}) {
      if (c.restante !== null && c.restante <= RESERVA) throw new Error(`Quedan ${c.restante} peticiones hoy: me paro para no agotar el plan.`);
      const url = new URL(ruta, BASE);
      for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
      for (let intento = 1; intento <= 3; intento++) {
        const res = await fetch(url, { headers: { 'x-rapidapi-key': key }, signal: AbortSignal.timeout(30000) });
        const r = Number(res.headers.get('x-ratelimit-requests-remaining'));
        if (Number.isFinite(r)) c.restante = r;
        if (res.status === 429 && intento < 3) { await espera(5000 * intento); continue; }
        if (!res.ok) throw new Error(`${res.status} en ${ruta}: ${(await res.text()).slice(0, 200)}`);
        const json = await res.json();
        c.plan = json.plan?.tier ?? c.plan;
        return json;
      }
    },
  };
  return c;
}

// --- nombres de Highlightly → slug de nuestros equipos
const STOP = new Set(['fc', 'cf', 'ud', 'cd', 'sd', 'rcd', 'ca', 'ad', 'bp', 'ce', 'club', 'de', 'la', 'el', 'del', 'sad']);
export const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ')
  .split(/\s+/).filter((w) => w && !STOP.has(w)).join(' ');
const ALIAS = { 'sporting gijon': 'sporting', 'celta vigo ii': 'celta-fortuna' }; // nombre normalizado de Highlightly → slug, solo para los que no coincidan solos

export async function equiposNuestros() {
  const ts = await readFile(new URL('src/data/equipos.ts', RAIZ), 'utf8');
  const indice = new Map();
  const nombres = new Map();
  for (const [, slug, nombre] of ts.matchAll(/\be\('([^']+)', '([^']+)', '[^']+'/g)) {
    indice.set(norm(nombre), slug);
    indice.set(norm(slug.replace(/-/g, ' ')), slug);
    nombres.set(slug, nombre);
  }
  const sinReconocer = new Set();
  const slugDe = (nombre) => {
    const s = ALIAS[norm(nombre)] ?? indice.get(norm(nombre));
    if (!s) sinReconocer.add(nombre);
    return s ?? null;
  };
  return { slugDe, nombreDe: (slug) => nombres.get(slug) ?? slug, sinReconocer };
}

// --- estado del partido: texto de la API (state.description) → nuestro estado
// null = no se reconoce o no interesa (aplazado, suspendido…). El orden de las comprobaciones importa ("Not started" contiene "started").
export function estadoDe(descripcion) {
  const t = String(descripcion ?? '').toLowerCase();
  if (!t) return null;
  if (/postpon|cancel|abandon|suspend|interrupt|delay|awarded|walkover/.test(t)) return null;
  if (/half[\s-]*time|\bht\b|\bbreak\b|interval/.test(t) && !/extra/.test(t)) return 'descanso';
  if (/finish|full[\s-]*time|\bft\b|\bended\b|after (extra|pen)|\baet\b/.test(t)) return 'finalizado';
  if (/not started|scheduled|\bns\b|upcoming/.test(t)) return 'programado';
  if (/first half|1st half|second half|2nd half|\blive\b|in[\s-]*play|extra time|penalt|progress|started/.test(t)) return 'en-juego';
  return null;
}

/** Marcador actual de un partido de la API ("2 - 1") como [local, visitante], o null si no hay. */
export function golesDe(m) {
  const x = /(\d+)\s*-\s*(\d+)/.exec(m.state?.score?.current ?? '');
  return x ? [Number(x[1]), Number(x[2])] : null;
}
