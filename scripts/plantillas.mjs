// Carga las plantillas de LALIGA EA SPORTS desde football-data.org y las escribe en src/data/clubes/<slug>.ts.
// Uso:  npm run plantillas            (todas las fichas con la plantilla aún pendiente)
//       npm run plantillas -- osasuna  (solo ese club; admite varios slugs)
// Necesita FOOTBALL_DATA_TOKEN en .env. Una sola consulta (/v4/competitions/PD/teams) trae los 20 equipos con su plantilla;
// la respuesta se guarda en _api-cache/ para no repetirla (borra el archivo para volver a descargar).
// Del plan gratuito solo llegan nombre, posición, fecha de nacimiento y nacionalidad: SIN dorsal, contrato, cedidos ni capitán.
// LALIGA HYPERMOTION no está en el plan gratuito. No se descarga ni se guarda ninguna foto de personas.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const RAIZ = new URL('../', import.meta.url);
const CLUBES = new URL('src/data/clubes/', RAIZ);
const CACHE = new URL('_api-cache/', RAIZ);

// Código de tres letras del equipo en football-data.org → slug de la ficha
export const SLUG = {
  ATH: 'athletic', ATL: 'atletico', OSA: 'osasuna', ESP: 'espanyol', FCB: 'barcelona', GET: 'getafe', MAL: 'malaga',
  RMA: 'real-madrid', RAY: 'rayo', LEV: 'levante', BET: 'betis', RSO: 'real-sociedad', VIL: 'villarreal', VAL: 'valencia',
  ALA: 'alaves', ELC: 'elche', CEL: 'celta', SEV: 'sevilla', DEP: 'deportivo', SAN: 'racing',
};
// Nombre de país en inglés (como lo da la API) → código de NACIONALIDAD (src/data/clubes/utils.ts)
export const PAIS = {
  Spain: 'ESP', France: 'FRA', Greece: 'GRE', Senegal: 'SEN', Chile: 'CHI', Brazil: 'BRA', Portugal: 'POR', Georgia: 'GEO',
  Switzerland: 'SUI', Scotland: 'SCO', Nigeria: 'NGA', Mali: 'MLI', Croatia: 'CRO', Paraguay: 'PAR', Morocco: 'MAR',
  Argentina: 'ARG', Austria: 'AUT', Colombia: 'COL', Mexico: 'MEX', Ghana: 'GHA', 'Guinea-Bissau': 'GNB', Slovenia: 'SVN',
  Slovakia: 'SVK', USA: 'USA', 'South Korea': 'KOR', Denmark: 'DEN', Norway: 'NOR', Canada: 'CAN', Romania: 'ROU', Uruguay: 'URU',
  Poland: 'POL', Ukraine: 'UKR', Serbia: 'SRB', Philippines: 'PHI', Italy: 'ITA', Hungary: 'HUN', Cameroon: 'CMR',
  'Bosnia-Herzegovina': 'BIH', 'Bosnia and Herzegovina': 'BIH', Germany: 'GER', Netherlands: 'NED', England: 'ENG', Belgium: 'BEL',
  Peru: 'PER', Venezuela: 'VEN', Ecuador: 'ECU', 'Ivory Coast': 'CIV', Algeria: 'ALG', Turkey: 'TUR', Japan: 'JPN',
  Albania: 'ALB', Angola: 'ANG', Australia: 'AUS', 'Cape Verde Islands': 'CPV', 'Czech Republic': 'CZE', 'DR Congo': 'COD',
  'Dominican Republic': 'DOM', Egypt: 'EGY', Finland: 'FIN', Gabon: 'GAB', Guadeloupe: 'GLP', Guinea: 'GUI', Iceland: 'ISL',
  Indonesia: 'IDN', Ireland: 'IRL', Israel: 'ISR', Kazakhstan: 'KAZ', Kenya: 'KEN', Malaysia: 'MAS', 'North Macedonia': 'MKD',
  Russia: 'RUS', Sweden: 'SWE', Togo: 'TOG',
};

export function posicion(p) {
  if (!p) return null;
  if (/goalkeeper/i.test(p)) return 'POR';
  if (/defen[cs]e|back/i.test(p)) return 'DEF';
  if (/midfield/i.test(p)) return 'MED';
  if (/offen[cs]e|forward|winger|striker/i.test(p)) return 'DEL';
  return null;
}
const comillas = (t) => `'${t.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

/** Convierte la plantilla de la API. Se omiten (y se cuentan) los jugadores sin posición o sin fecha de nacimiento. */
export function construirPlantilla(squad) {
  const jugadores = [], avisos = [];
  let omitidos = 0;
  const vistos = new Set();
  for (const s of squad ?? []) {
    const pos = posicion(s.position);
    if (!pos || !s.dateOfBirth || !s.name) { omitidos++; continue; }
    const clave = `${s.name}|${s.dateOfBirth}`;
    if (vistos.has(clave)) continue;
    vistos.add(clave);
    const nac = PAIS[s.nationality] ?? s.nationality ?? '';
    if (s.nationality && !PAIS[s.nationality]) avisos.push(`${s.name}: nacionalidad «${s.nationality}» sin código en PAIS`);
    jugadores.push({ nombre: s.name.trim(), posicion: pos, nacionalidad: nac, nacimiento: s.dateOfBirth.slice(0, 10) });
  }
  const orden = { POR: 0, DEF: 1, MED: 2, DEL: 3 };
  jugadores.sort((a, b) => orden[a.posicion] - orden[b.posicion] || a.nombre.localeCompare(b.nombre, 'es'));
  return { jugadores, omitidos, avisos };
}

export function bloqueTs(jugadores, omitidos, fecha) {
  const nota = `Plantilla 2026/27 según football-data.org (descargada el ${fecha}): nombre, posición, fecha de nacimiento y nacionalidad, tal como figuran en la fuente. No incluye dorsales, contratos, cedidos ni capitán, y puede faltar algún jugador o sobrar alguno. ${omitidos > 0 ? `Se ${omitidos === 1 ? 'ha omitido 1 jugador' : `han omitido ${omitidos} jugadores`} sin posición o sin fecha de nacimiento en la fuente. ` : ''}Pendiente de contrastar con la web oficial del club.`;
  return [
    `  notaPlantilla: ${comillas(nota)},`,
    '  plantilla: [',
    ...jugadores.map((j) => `    J(${comillas(j.nombre)}, null, '${j.posicion}', ${comillas(j.nacionalidad)}, '${j.nacimiento}'),`),
    '  ],',
    '  cedidos: [],',
  ].join('\n');
}

const PENDIENTE = /^ *\/\/ plantilla: \[\], cedidos: \[\], notaPlantilla: '',.*$/m;

/** Escribe la plantilla en la ficha: sustituye la línea comentada, añade el helper J, la fuente y ajusta la nota del club. */
export function aplicarAFicha(texto, bloque, fecha) {
  if (!PENDIENTE.test(texto)) return null;
  let t = texto.replace(PENDIENTE, bloque);
  if (!/const J = /.test(t)) {
    t = t.replace("import type { FichaClub } from './tipos';",
      "import type { FichaClub, Jugador } from './tipos';\n\nconst J = (nombre: string, dorsal: number | null, posicion: Jugador['posicion'], nacionalidad: string, nacimiento: string, extra: Partial<Jugador> = {}): Jugador =>\n  ({ nombre, dorsal, posicion, nacionalidad, nacimiento, ...extra });");
  }
  t = t.replace('La plantilla, la clasificación y los partidos se publicarán al conectar la fuente de datos.', 'La clasificación y los partidos se publicarán al conectar la fuente de datos.');
  t = t.replace(/(\n  fuentes: \[\n)/, `$1    { nombre: 'football-data.org: LaLiga 2026-27 (equipos y plantillas)', url: 'https://www.football-data.org/', usado: 'plantilla: nombre, posición, fecha de nacimiento y nacionalidad (descargada el ${fecha})' },\n`);
  return t;
}

async function principal() {
  const TOKEN = process.env.FOOTBALL_DATA_TOKEN;
  if (!TOKEN) { console.error('Falta FOOTBALL_DATA_TOKEN en .env. No se cambia nada.'); process.exit(0); }
  await mkdir(CACHE, { recursive: true });
  const archivo = new URL('pd-teams.json', CACHE);
  let datos;
  if (existsSync(archivo)) datos = JSON.parse(await readFile(archivo, 'utf8'));
  else {
    const r = await fetch('https://api.football-data.org/v4/competitions/PD/teams', { headers: { 'X-Auth-Token': TOKEN } });
    if (!r.ok) { console.error(`football-data.org: HTTP ${r.status}. No se cambia nada.`); process.exit(1); }
    datos = await r.json();
    await writeFile(archivo, JSON.stringify(datos));
    console.log('Descargado /competitions/PD/teams');
  }
  const fecha = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' }).format(new Date());
  const pedidos = process.argv.slice(2);
  const hechos = [], ya = [];
  for (const t of datos.teams) {
    const slug = SLUG[t.tla];
    if (!slug) { console.log(`Sin slug para ${t.name} (${t.tla}): añádelo a SLUG`); continue; }
    if (pedidos.length && !pedidos.includes(slug)) continue;
    const ruta = new URL(`${slug}.ts`, CLUBES);
    const texto = await readFile(ruta, 'utf8');
    if (!PENDIENTE.test(texto)) { ya.push(slug); continue; }
    const { jugadores, omitidos, avisos } = construirPlantilla(t.squad);
    avisos.forEach((a) => console.log(`  ⚠ ${slug}: ${a}`));
    if (jugadores.length < 11) { console.log(`${slug}: solo ${jugadores.length} jugadores válidos; no se escribe`); continue; }
    await writeFile(ruta, aplicarAFicha(texto, bloqueTs(jugadores, omitidos, fecha), fecha));
    hechos.push(`${slug} (${jugadores.length}${omitidos ? `, ${omitidos} omitidos` : ''})`);
  }
  console.log(`\nPlantillas escritas: ${hechos.length ? hechos.join(', ') : 'ninguna'}\nYa rellenas, sin tocar: ${ya.join(', ') || 'ninguna'}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await principal();
