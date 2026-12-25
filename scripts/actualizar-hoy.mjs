// Actualiza los partidos durante la jornada con Highlightly y publica solo en tres momentos: INICIO, DESCANSO y FINAL.
// Uso:  node scripts/actualizar-hoy.mjs              (lo lanza GitHub Actions cada 15 minutos; fuera de ventana no gasta peticiones)
//       node scripts/actualizar-hoy.mjs --reaplicar  (sin API: vuelve a poner los resultados provisionales sobre un partidos.json recién
//                                                     generado desde Wikipedia y quita los que Wikipedia ya confirma; va tras `npm run partidos`)
//       --forzar  mira hoy aunque no haya partido en ventana · --seco  no escribe nada (ensayo)
// Necesita HIGHLIGHTLY_API_KEY (solo para consultar la API). Plan gratuito: 100 peticiones al día; una por liga y fecha en cada pasada.
//
// Cómo decide:
//  · Ventanas por partido (minutos desde el inicio previsto): inicio −5…+25, descanso +45…+75, final +100…+170. Un partido ya empezado sin
//    final se sigue mirando hasta +240. Fuera de esas ventanas no hay peticiones.
//  · Transiciones que se publican: programado → en juego → descanso → finalizado (se admite saltarse pasos si una pasada se pierde).
//    No se publica el arranque de la segunda parte ni los goles sueltos; en juego no lleva marcador (para no enseñar uno desfasado).
//  · El resultado final de la API es PROVISIONAL (provisional: true) hasta que `npm run partidos` lo confirma con Wikipedia.
//    Los estados y resultados provisionales se guardan en src/data/provisional.json para no perderse en esa regeneración.
//  · Al finalizar un partido se suma a la clasificación y se reordena (scripts/lib/clasificacion.mjs).
//  · Si el estado de la API no se reconoce, no cambia nada y se avisa (los textos vistos quedan en _api-cache/highlightly-estados-vistos.json).
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { RAIZ, LIGAS, TEMPORADA, cliente, equiposNuestros, estadoDe, golesDe } from './lib/highlightly.mjs';
import { aplicarPartido, ordenar } from './lib/clasificacion.mjs';

const ARGS = new Set(process.argv.slice(2));
const AHORA = process.env.AHORA ? new Date(process.env.AHORA) : new Date(); // AHORA solo se usa en las pruebas
const VENTANAS = [[-5, 25], [45, 75], [100, 170]];
const ABIERTO_HASTA = 240;
const ORDEN = { programado: 0, 'en-juego': 1, descanso: 2, finalizado: 3 };
const RUTA_PARTIDOS = new URL('src/data/partidos.json', RAIZ);
const RUTA_PROV = new URL('src/data/provisional.json', RAIZ);
const CACHE = new URL('_api-cache/', RAIZ);

const aviso = (t) => console.log(`::warning::${t}`);
const nota = (t) => console.log(`::notice::${t}`);
const minutos = (p) => (AHORA - new Date(p.fecha)) / 60000;
const fechaMadrid = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date(iso));

const textoPartidos = await readFile(RUTA_PARTIDOS, 'utf8');
const terminaEnSaltoDeLinea = textoPartidos.endsWith('\n');
const datos = JSON.parse(textoPartidos);
const prov = existsSync(RUTA_PROV) ? JSON.parse(await readFile(RUTA_PROV, 'utf8')) : { _nota: '', partidos: {} };
prov.partidos ??= {};
const { slugDe, nombreDe, sinReconocer } = await equiposNuestros();
const porId = new Map(datos.partidos.map((p) => [p.id, p]));
const porPareja = new Map(datos.partidos.map((p) => [`${p.competicion}|${p.local}|${p.visitante}`, p]));
const nombre = (p) => `${nombreDe(p.local)} – ${nombreDe(p.visitante)}`;
const eventos = [];
const ligasConFinal = new Set();

function ponerEstado(p, estado, goles, extra = {}) {
  p.estado = estado;
  p.golesLocal = goles ? goles[0] : null;
  p.golesVisitante = goles ? goles[1] : null;
  if (estado === 'finalizado') p.provisional = true; else delete p.provisional;
  p.actualizado = extra.actualizado ?? AHORA.toISOString();
}
function guardarProvisional(p) {
  prov.partidos[p.id] = { estado: p.estado, golesLocal: p.golesLocal, golesVisitante: p.golesVisitante, actualizado: p.actualizado, fuente: 'Highlightly' };
}
function sumarATabla(p, signo) {
  const filas = datos.clasificaciones?.[p.competicion];
  if (filas?.length) { aplicarPartido(filas, p, signo); ligasConFinal.add(p.competicion); }
}

// ───────────────────────── --reaplicar (sin API) ─────────────────────────
if (ARGS.has('--reaplicar')) {
  for (const [id, o] of Object.entries(prov.partidos)) {
    const p = porId.get(id);
    if (!p) { aviso(`El partido provisional ${id} ya no está en partidos.json: se descarta.`); delete prov.partidos[id]; continue; }
    if (p.estado === 'finalizado') { // Wikipedia ya lo da por jugado: se confirma o se avisa
      if (o.estado === 'finalizado' && (p.golesLocal !== o.golesLocal || p.golesVisitante !== o.golesVisitante)) {
        aviso(`Discrepancia en ${nombre(p)}: Wikipedia ${p.golesLocal}-${p.golesVisitante}, Highlightly ${o.golesLocal}-${o.golesVisitante}. Se queda el de Wikipedia; comprobar el acta.`);
      }
      delete prov.partidos[id];
      continue;
    }
    if (o.estado !== 'finalizado' && AHORA - new Date(o.actualizado) > 12 * 3600e3) { delete prov.partidos[id]; continue; } // en juego caducado
    p.estado = o.estado; p.golesLocal = o.golesLocal; p.golesVisitante = o.golesVisitante; p.actualizado = o.actualizado;
    if (o.estado === 'finalizado') { p.provisional = true; sumarATabla(p, +1); }
    eventos.push(`Se mantiene provisional: ${nombre(p)}`);
  }
}

// ───────────────────────── modo normal: mirar hoy en la API ─────────────────────────
const vistos = new Set();
if (!ARGS.has('--reaplicar')) {
  const enVentana = (p) => {
    if (p.estado === 'finalizado') return false;
    const m = minutos(p);
    if (p.estado === 'en-juego' || p.estado === 'descanso') return m >= -5 && m <= ABIERTO_HASTA;
    return VENTANAS.some(([a, b]) => m >= a && m <= b);
  };
  const activos = datos.partidos.filter((p) => ARGS.has('--forzar') ? fechaMadrid(p.fecha) === fechaMadrid(AHORA) && p.estado !== 'finalizado' : enVentana(p));
  const consultas = new Map(); // "liga|fecha" → partidos nuestros
  for (const p of activos) { const k = `${p.competicion}|${fechaMadrid(p.fecha)}`; consultas.set(k, [...(consultas.get(k) ?? []), p]); }

  if (consultas.size === 0) {
    console.log(`Sin partidos en ventana (${AHORA.toISOString()}): no se gasta ninguna petición.`);
  } else {
    const KEY = process.env.HIGHLIGHTLY_API_KEY;
    if (!KEY) { console.error('Falta HIGHLIGHTLY_API_KEY'); process.exit(1); }
    const cl = cliente(KEY);
    for (const [clave, nuestros] of consultas) {
      const [liga, fecha] = clave.split('|');
      let r;
      try { r = await cl.pedir('matches', { leagueId: LIGAS[liga], season: TEMPORADA, date: fecha, timezone: 'Europe/Madrid', limit: 40 }); }
      catch (e) { aviso(`No se pudo consultar ${liga} ${fecha}: ${e.message}`); continue; }
      console.log(`${liga} ${fecha}: ${r.data.length} partidos en la API (quedan ${cl.restante} peticiones hoy)`);
      const encontrados = new Set();
      for (const m of r.data) {
        const desc = m.state?.description ?? '';
        vistos.add(desc);
        const nuevo = estadoDe(desc);
        const p = porPareja.get(`${liga}|${slugDe(m.homeTeam?.name ?? '')}|${slugDe(m.awayTeam?.name ?? '')}`);
        if (!p) continue;
        encontrados.add(p.id);
        if (!nuevo) { aviso(`Estado de la API sin reconocer en ${nombre(p)}: «${desc}». No se cambia nada.`); continue; }
        const goles = golesDe(m);

        if (p.estado === 'finalizado') {
          if (nuevo === 'finalizado' && goles && (goles[0] !== p.golesLocal || goles[1] !== p.golesVisitante)) {
            if (p.provisional) { // corrección de un resultado provisional
              sumarATabla(p, -1); ponerEstado(p, 'finalizado', goles); sumarATabla(p, +1); guardarProvisional(p);
              eventos.push(`Corrección: ${nombre(p)} ${goles[0]}-${goles[1]}`);
            } else aviso(`Discrepancia en ${nombre(p)}: Wikipedia ${p.golesLocal}-${p.golesVisitante}, Highlightly ${goles[0]}-${goles[1]}. Sin cambios; comprobar el acta.`);
          }
          continue;
        }
        if (nuevo === p.estado || ORDEN[nuevo] < ORDEN[p.estado]) continue; // sin cambio, o la API "retrocede" (segunda parte): no se publica
        if (nuevo === 'finalizado' && !goles) { aviso(`${nombre(p)} figura como finalizado sin marcador: sin cambios.`); continue; }
        ponerEstado(p, nuevo, nuevo === 'en-juego' ? null : goles);
        if (nuevo === 'finalizado') sumarATabla(p, +1);
        guardarProvisional(p);
        eventos.push({ 'en-juego': `Inicio: ${nombre(p)}`, descanso: `Descanso: ${nombre(p)} ${p.golesLocal}-${p.golesVisitante}`, finalizado: `Final: ${nombre(p)} ${p.golesLocal}-${p.golesVisitante}` }[nuevo]);
      }
      for (const p of nuestros) if (!encontrados.has(p.id)) aviso(`Sin coincidencia en la API para ${p.id} (¿fecha distinta en Highlightly?).`);
    }
    if (sinReconocer.size) aviso(`Nombres de Highlightly sin equipo nuestro (añadir a ALIAS en scripts/lib/highlightly.mjs): ${[...sinReconocer].join(' | ')}`);
    if (cl.restante !== null && cl.restante <= 25) aviso(`Quedan ${cl.restante} peticiones hoy.`);
  }
}

// ───────────────────────── escribir ─────────────────────────
if (ligasConFinal.size) {
  for (const liga of ligasConFinal) {
    const fin = datos.partidos.filter((p) => p.competicion === liga && p.estado === 'finalizado');
    datos.clasificaciones[liga] = ordenar(datos.clasificaciones[liga], fin);
  }
  // «destacado»: último partido jugado de LALIGA EA SPORTS (como lo marca scripts/partidos-wikipedia.py)
  const fin = datos.partidos.filter((p) => p.competicion === 'laliga' && p.estado === 'finalizado');
  if (fin.length) {
    const ultimo = fin.reduce((a, b) => (new Date(b.fecha) > new Date(a.fecha) ? b : a));
    for (const p of datos.partidos) delete p.destacado;
    ultimo.destacado = true;
  }
}
const eventosTexto = eventos.filter(Boolean);
if (vistos.size) {
  const archivo = new URL('highlightly-estados-vistos.json', CACHE);
  const previo = existsSync(archivo) ? JSON.parse(await readFile(archivo, 'utf8')) : {};
  for (const d of vistos) previo[d] = { veces: (previo[d]?.veces ?? 0) + 1, ultima: AHORA.toISOString(), nuestro: estadoDe(d) };
  if (!ARGS.has('--seco')) { await mkdir(CACHE, { recursive: true }); await writeFile(archivo, JSON.stringify(previo, null, 2)); }
}
if (eventosTexto.length === 0) {
  console.log(ARGS.has('--reaplicar') ? 'Sin resultados provisionales que mantener.' : 'Sin transiciones que publicar.');
  if (ARGS.has('--reaplicar') && !ARGS.has('--seco')) await writeFile(RUTA_PROV, JSON.stringify(prov, null, 1) + '\n'); // por si se han descartado entradas
  process.exit(0);
}
for (const e of eventosTexto) nota(e);
if (ARGS.has('--seco')) { console.log('(ensayo: no se escribe nada)'); process.exit(0); }
datos.actualizadoEnVivo = AHORA.toISOString();
prov._nota = 'Estados y resultados provisionales de Highlightly (inicio, descanso y final) que aún no confirma Wikipedia. Lo gestiona scripts/actualizar-hoy.mjs; no editar a mano.';
await writeFile(RUTA_PARTIDOS, JSON.stringify(datos, null, 1) + (terminaEnSaltoDeLinea ? '\n' : ''));
await writeFile(RUTA_PROV, JSON.stringify(prov, null, 1) + '\n');
await mkdir(CACHE, { recursive: true });
await writeFile(new URL('commit-msg.txt', CACHE), `Partidos: ${eventosTexto.slice(0, 4).join('; ')}${eventosTexto.length > 4 ? `; y ${eventosTexto.length - 4} más` : ''}\n`);
console.log(`Escrito partidos.json y provisional.json (${eventosTexto.length} cambios).`);
