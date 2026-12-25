// Descarga resultados, próximos partidos y clasificaciones desde API-Football
// y los guarda en src/data/partidos.json. Si algo falla, conserva los datos anteriores.
import { readFile, writeFile } from 'node:fs/promises';

const COMPETICIONES = [
  { slug: 'laliga', nombre: 'LaLiga', id: 140 },
  { slug: 'hypermotion', nombre: 'Hypermotion', id: 141 },
  { slug: 'champions', nombre: 'Champions', id: 2 },
];
const DIAS_ATRAS = 8;
const DIAS_ADELANTE = 10;
const ARCHIVO = new URL('../src/data/partidos.json', import.meta.url);
const CLAVE = process.env.API_FOOTBALL_KEY;

if (!CLAVE) {
  console.error('Falta API_FOOTBALL_KEY (en el archivo .env o en los secretos de GitHub). No se cambia nada.');
  process.exit(0);
}

const anterior = JSON.parse(await readFile(ARCHIVO, 'utf8'));
const esEjemplo = !!anterior._nota?.includes('EJEMPLO');
const hoy = new Date();
const temporada = hoy.getUTCMonth() >= 6 ? hoy.getUTCFullYear() : hoy.getUTCFullYear() - 1;
const iso = (d) => d.toISOString().slice(0, 10);
const desde = iso(new Date(hoy.getTime() - DIAS_ATRAS * 864e5));
const hasta = iso(new Date(hoy.getTime() + DIAS_ADELANTE * 864e5));

async function api(ruta, params) {
  const url = `https://v3.football.api-sports.io/${ruta}?${new URLSearchParams(params)}`;
  const r = await fetch(url, { headers: { 'x-apisports-key': CLAVE } });
  if (!r.ok) throw new Error(`${ruta}: HTTP ${r.status}`);
  const j = await r.json();
  const errores = Array.isArray(j.errors) ? j.errors : Object.values(j.errors ?? {});
  if (errores.length) throw new Error(`${ruta}: ${errores.join(', ')}`);
  console.log(`  ${ruta} ok · quedan ${r.headers.get('x-ratelimit-requests-remaining') ?? '?'} consultas hoy`);
  return j.response;
}

const FIN = ['FT', 'AET', 'PEN'];
const VIVO = ['1H', 'HT', '2H', 'ET', 'BT', 'P', 'LIVE', 'INT'];
const APLAZADO = ['PST', 'CANC', 'ABD', 'AWD', 'WO', 'SUSP'];
const estado = (s) => (FIN.includes(s) ? 'finalizado' : VIVO.includes(s) ? 'en-juego' : APLAZADO.includes(s) ? 'aplazado' : 'programado');
function jornada(round = '') {
  const n = round.match(/(\d+)\s*$/)?.[1];
  if (/regular season/i.test(round)) return n ? `Jornada ${n}` : 'Jornada';
  if (/league stage/i.test(round)) return n ? `Fase de liga · J${n}` : 'Fase de liga';
  return round
    .replace(/round of 16/i, 'Octavos de final').replace(/quarter-finals/i, 'Cuartos de final')
    .replace(/semi-finals/i, 'Semifinales').replace(/^final$/i, 'Final').replace(/play-offs?/i, 'Eliminatoria');
}

const partidos = [];
const clasificaciones = {};
const avisos = [];

for (const c of COMPETICIONES) {
  console.log(`${c.nombre} (temporada ${temporada})`);
  try {
    const fx = await api('fixtures', { league: c.id, season: temporada, from: desde, to: hasta, timezone: 'Europe/Madrid' });
    for (const f of fx) {
      partidos.push({
        id: `af-${f.fixture.id}`,
        competicion: c.slug,
        jornada: jornada(f.league.round),
        fecha: f.fixture.date,
        estadio: f.fixture.venue?.name ?? 'Por confirmar',
        local: f.teams.home.name,
        visitante: f.teams.away.name,
        golesLocal: f.goals.home,
        golesVisitante: f.goals.away,
        estado: estado(f.fixture.status.short),
      });
    }
  } catch (e) {
    avisos.push(`${c.nombre}, partidos: ${e.message}`);
    if (!esEjemplo) partidos.push(...anterior.partidos.filter((p) => p.competicion === c.slug));
  }
  try {
    const st = await api('standings', { league: c.id, season: temporada });
    const grupo = st?.[0]?.league?.standings?.[0] ?? [];
    clasificaciones[c.slug] = grupo.map((t) => ({
      pos: t.rank, equipo: t.team.name, pj: t.all.played, g: t.all.win, e: t.all.draw, p: t.all.lose,
      gf: t.all.goals.for, gc: t.all.goals.against, pts: t.points,
    }));
  } catch (e) {
    avisos.push(`${c.nombre}, clasificación: ${e.message}`);
    if (!esEjemplo && anterior.clasificaciones?.[c.slug]) clasificaciones[c.slug] = anterior.clasificaciones[c.slug];
  }
}

if (partidos.length === 0 && Object.keys(clasificaciones).length === 0) {
  console.error('No ha llegado ningún dato. Se conservan los anteriores.');
  avisos.forEach((a) => console.error('  - ' + a));
  process.exit(1);
}

// Partido destacado: el último terminado de la primera competición que tenga resultados.
const terminados = partidos.filter((p) => p.estado === 'finalizado').sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
const dest = COMPETICIONES.map((c) => terminados.find((p) => p.competicion === c.slug)).find(Boolean);
if (dest) dest.destacado = true;

const salida = {
  _nota: 'Generado por "npm run datos" desde API-Football. No editar a mano.',
  actualizado: new Date().toISOString(),
  competiciones: COMPETICIONES.map(({ slug, nombre }) => ({ slug, nombre })),
  partidos,
  clasificaciones,
};
await writeFile(ARCHIVO, JSON.stringify(salida, null, 2) + '\n');
console.log(`Guardado: ${partidos.length} partidos y ${Object.keys(clasificaciones).length} clasificaciones.`);
if (avisos.length) { console.warn('Avisos:'); avisos.forEach((a) => console.warn('  - ' + a)); }
