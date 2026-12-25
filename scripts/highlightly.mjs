// Descarga de Highlightly (https://highlightly.net): resúmenes en vídeo y resultados de LALIGA EA SPORTS y LALIGA HYPERMOTION.
// Uso:  npm run highlightly                 (reutiliza la caché de menos de 6 horas)
//       npm run highlightly -- --refrescar  (vuelve a descargarlo todo)
// Necesita HIGHLIGHTLY_API_KEY en .env (clave directa de Highlightly, cabecera x-rapidapi-key). La clave solo se usa aquí: nunca va al navegador.
// Plan gratuito (BASIC): 100 peticiones al día y 40 resultados por página. El script se para si quedan RESERVA peticiones o menos.
// Escribe src/data/highlightly.json (solo los resúmenes: enlace, enlace de inserción, canal y partido; sin miniaturas ni imágenes) y deja
// los partidos en _api-cache/ para compararlos con src/data/partidos.json (la comparación se imprime y se guarda en _api-cache/).
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { RAIZ, TEMPORADA, LIGAS, cliente, equiposNuestros, golesDe as goles } from './lib/highlightly.mjs';

const CACHE = new URL('_api-cache/', RAIZ);
const SALIDA = new URL('src/data/highlightly.json', RAIZ);
const POR_PAGINA = 40; // máximo permitido en el plan gratuito
const HORAS_CACHE = 6;
const refrescar = process.argv.includes('--refrescar');

const KEY = process.env.HIGHLIGHTLY_API_KEY;
if (!KEY) { console.error('Falta HIGHLIGHTLY_API_KEY en .env'); process.exit(1); }
const cl = cliente(KEY);

async function todos(ruta, params, nombre) {
  const archivo = new URL(`highlightly-${nombre}.json`, CACHE);
  if (!refrescar && existsSync(archivo)) {
    const { mtimeMs } = await stat(archivo);
    if (Date.now() - mtimeMs < HORAS_CACHE * 3600e3) {
      const c = JSON.parse(await readFile(archivo, 'utf8'));
      cl.plan = c.plan ?? cl.plan;
      console.log(`  ${nombre}: ${c.data.length} (caché)`);
      return c.data;
    }
  }
  const datos = [];
  let offset = 0, total = Infinity;
  while (offset < total) {
    const r = await cl.pedir(ruta, { ...params, limit: POR_PAGINA, offset });
    total = r.pagination?.totalCount ?? 0;
    if (!r.data?.length) break;
    datos.push(...r.data);
    offset += r.data.length;
  }
  await mkdir(CACHE, { recursive: true });
  await writeFile(archivo, JSON.stringify({ descargado: new Date().toISOString(), plan: cl.plan, total: datos.length, data: datos }));
  console.log(`  ${nombre}: ${datos.length} (API; quedan ${cl.restante} peticiones hoy)`);
  return datos;
}

const { slugDe, sinReconocer } = await equiposNuestros();
const finalizado = (m) => /finished/i.test(m.state?.description ?? '');

const partidosNuestros = JSON.parse(await readFile(new URL('src/data/partidos.json', RAIZ), 'utf8')).partidos;
const porPareja = new Map(partidosNuestros.map((p) => [`${p.competicion}|${p.local}|${p.visitante}`, p]));

const salida = { _nota: '', actualizado: new Date().toISOString(), plan: null, ligas: {}, resumenes: [] };
const comparacion = {};
console.log(`Highlightly, temporada ${TEMPORADA}-${String(TEMPORADA + 1).slice(2)}`);
for (const [liga, leagueId] of Object.entries(LIGAS)) {
  const base = { leagueId, season: TEMPORADA };
  const partidos = await todos('matches', base, `partidos-${liga}`);
  const resumenes = await todos('highlights', base, `resumenes-${liga}`);

  for (const h of resumenes) {
    const local = slugDe(h.match?.homeTeam?.name ?? ''), visitante = slugDe(h.match?.awayTeam?.name ?? '');
    salida.resumenes.push({
      id: h.id, liga, partidoId: porPareja.get(`${liga}|${local}|${visitante}`)?.id ?? null,
      partidoHighlightly: h.match?.id ?? null, fecha: h.match?.date ?? null,
      local: h.match?.homeTeam?.name ?? null, visitante: h.match?.awayTeam?.name ?? null,
      titulo: h.title, tipo: h.type, categoria: h.category, canal: h.channel, fuente: h.source, url: h.url, embedUrl: h.embedUrl,
    });
  }

  // Comparación de resultados con src/data/partidos.json (Wikipedia)
  const c = { enApi: partidos.length, finalizadosApi: 0, coinciden: 0, golesDistintos: [], faltanEnNuestros: [], faltanEnApi: [] };
  const vistos = new Set();
  for (const m of partidos) {
    if (!finalizado(m)) continue;
    c.finalizadosApi++;
    const local = slugDe(m.homeTeam.name), visitante = slugDe(m.awayTeam.name);
    const nuestro = porPareja.get(`${liga}|${local}|${visitante}`);
    const g = goles(m);
    const etiqueta = `${m.round}: ${m.homeTeam.name} ${g ? g.join('-') : '?'} ${m.awayTeam.name} (${m.date.slice(0, 10)})`;
    if (!nuestro || nuestro.estado !== 'finalizado') { c.faltanEnNuestros.push(etiqueta); continue; }
    vistos.add(nuestro.id);
    if (g && g[0] === nuestro.golesLocal && g[1] === nuestro.golesVisitante) c.coinciden++;
    else c.golesDistintos.push(`${etiqueta} · nuestros datos: ${nuestro.golesLocal}-${nuestro.golesVisitante} (${nuestro.id})`);
  }
  for (const p of partidosNuestros) if (p.competicion === liga && p.estado === 'finalizado' && !vistos.has(p.id)) c.faltanEnApi.push(p.id);
  comparacion[liga] = c;
  salida.ligas[liga] = { leagueId, temporada: TEMPORADA, partidosEnApi: partidos.length, resumenes: resumenes.length };
}

salida.plan = cl.plan;
salida._nota = 'Resúmenes en vídeo de Highlightly (highlightly.net). Solo enlaces e inserciones oficiales; no se guardan miniaturas. Generado con npm run highlightly.';
await writeFile(SALIDA, JSON.stringify(salida, null, 2) + '\n');
await mkdir(CACHE, { recursive: true });
await writeFile(new URL('highlightly-comparacion.json', CACHE), JSON.stringify(comparacion, null, 2));

console.log(`\nPlan ${cl.plan}. ${cl.restante === null ? 'Todo salió de la caché: no se gastó ninguna petición.' : `Quedan ${cl.restante} peticiones hoy.`} Resúmenes guardados: ${salida.resumenes.length}.`);
for (const [liga, c] of Object.entries(comparacion)) {
  console.log(`\n${liga}: ${c.enApi} partidos en la API, ${c.finalizadosApi} finalizados; ${c.coinciden} coinciden con partidos.json`);
  for (const t of c.golesDistintos) console.log('  ≠ goles:', t);
  if (c.faltanEnNuestros.length) console.log(`  En la API y no en nuestros finalizados (${c.faltanEnNuestros.length}):`, c.faltanEnNuestros.slice(0, 8).join(' | '));
  if (c.faltanEnApi.length) console.log(`  Finalizados nuestros que la API no trae (${c.faltanEnApi.length}):`, c.faltanEnApi.slice(0, 8).join(' | '));
}
if (sinReconocer.size) console.log('\nNombres de Highlightly sin equipo nuestro (añadir a ALIAS):', [...sinReconocer].join(' | '));
