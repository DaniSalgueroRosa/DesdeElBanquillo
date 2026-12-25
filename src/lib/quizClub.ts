// Quiz por club (/juegos/quiz/<club>/). Las preguntas de cada club salen SOLO de su ficha; las respuestas falsas, de las fichas de otros clubes
// o de otros datos de la misma ficha. Si la ficha no tiene un dato (o avisa de que las fuentes discrepan), esa pregunta no se genera:
// nunca se inventa nada. Todo es determinista: la misma ficha produce las mismas preguntas.
import { CLUBES } from '../data/clubes';
import type { FichaClub, Jugador } from '../data/clubes/tipos';
import { EQUIPOS, equipo } from '../data/equipos';
import { POSICION, nacionalidad, numero, fechaLarga } from '../data/clubes/utils';
import { elClub, delClub } from './derivados';
import { DATOS_AL, norm, rngDe, mezclar, otros, anio, apodoValido, filtraNombre } from './juegos';

export interface PreguntaClub {
  id: string;
  /** Categoría (para repartir las preguntas de cada partida y mostrar el resumen). */
  c: string;
  q: string;
  ok: string;
  ko: string[];
  /** Explicación que se muestra al responder. */
  e: string;
  /** Grupo: dos preguntas del mismo grupo no salen en la misma partida (una delataría la otra). */
  g?: string;
}
export interface QuizClub { slug: string; nombre: string; preguntas: PreguntaClub[]; categorias: Record<string, number> }

/** Mínimo de preguntas para ofrecer el quiz de un club. */
export const MIN_PREGUNTAS = 8;
export const PREGUNTAS_POR_PARTIDA = 10;
/** Máximo de preguntas de cada categoría en una partida (el script lo relaja solo si no llega a 10). */
export const TOPE_CATEGORIA: Record<string, number> = { Historia: 2, Estadio: 2, 'El club': 2, 'Palmarés': 3, Goleadores: 3, Plantilla: 4, 'Equipación': 1 };

const TODOS = EQUIPOS.map((e) => ({ e, f: (CLUBES[e.slug] ?? {}) as FichaClub }));
const unicos = (xs: string[]) => [...new Map(xs.map((x) => [norm(x), x])).values()];
const estadios = unicos(TODOS.flatMap((x) => (x.f.estadio?.nombre ? [x.f.estadio.nombre] : [])));
const ciudades = unicos(TODOS.flatMap((x) => (x.f.ciudad ? [x.f.ciudad] : [])));
const entrenadores = unicos(TODOS.flatMap((x) => (x.f.entrenador?.nombre ? [x.f.entrenador.nombre] : [])));
const capacidades = TODOS.flatMap((x) => (x.f.estadio?.capacidad ? [{ s: x.e.slug, c: x.f.estadio.capacidad }] : []));
const apodoSimple = (ap: string, nombre: string) => ap.length <= 28 && apodoValido(ap, nombre);
const apodosLiga = TODOS.flatMap((x) => (x.f.apodos ?? []).filter((ap) => apodoSimple(ap, x.e.nombre)).map((ap) => ({ s: x.e.slug, ap })));
const frase = (c: string) => c.charAt(0).toUpperCase() + c.slice(1).toLowerCase();
const colorSimple = (c?: string) => (c && /^[A-Za-zÁÉÍÓÚÜáéíóúüñÑ ]{4,34}$/.test(c) && / y /i.test(c) ? frase(c) : null);
const clave = (c: string) => norm(c).split(' ').filter((t) => t !== 'y').sort().join(' ');
const coloresLiga = unicos(TODOS.flatMap((x) => { const c = colorSimple(x.f.colores); return c ? [c] : []; }));
const fabricantes = unicos(TODOS.flatMap((x) => { const k = x.f.equipaciones?.find((q) => q.tipo === 'local'); return k?.fabricante ? [k.fabricante] : []; }));
const nacionalidades = unicos(TODOS.flatMap((x) => (x.f.plantilla ?? []).map((j) => nacionalidad(j.nacionalidad))));
const procedencias = unicos(TODOS.flatMap((x) => (x.f.plantilla ?? []).flatMap((j) => (j.procedencia && j.procedencia.length <= 32 ? [j.procedencia] : []))));
const topsLiga = TODOS.flatMap((x) => {
  const g = [...(x.f.goleadores ?? [])].filter((y) => !y.golesTexto && !y.nota).sort((a, b) => b.goles - a.goles)[0];
  return g ? [{ s: x.e.slug, n: g.nombre }] : [];
});

/** Palabras (4+ letras, no genéricas) que dos textos comparten: si la ciudad comparte alguna con el club, la pregunta «¿en qué ciudad juega…?» se delataría sola. */
const GENERICAS = new Set(['estadio', 'municipal', 'nuevo', 'campo', 'ciudad', 'deportiva', 'club', 'real', 'futbol', 'sociedad', 'deportivo', 'union']);
const trozos = (t: string) => norm(t).split(' ').filter((x) => x.length >= 4 && !GENERICAS.has(x));
const delata = (texto: string, nombre: string) => { const b = new Set(trozos(nombre)); return trozos(texto).some((x) => b.has(x)); };
/** Dos nombres de persona se consideran el mismo si comparten alguna palabra de 4 letras o más. */
const mismaPersona = (a: string, b: string) => { const ta = new Set(norm(a).split(' ').filter((t) => t.length >= 4)); return norm(b).split(' ').some((t) => t.length >= 4 && ta.has(t)); };
function enteros(v: number, n: number, rnd: () => number): string[] | null {
  const paso = Math.max(1, Math.round(v * 0.08));
  const c = new Set<number>();
  for (const k of [-4, -3, -2, -1, 1, 2, 3, 4, 5]) { const x = v + k * paso; if (x >= 1 && x !== v) c.add(x); }
  return c.size >= n ? mezclar([...c], rnd).slice(0, n).map((x) => numero(x)) : null;
}
function anios(v: number, n: number, rnd: () => number, excluir: Set<number>, max: number, sep = 1, tope = 2026, piso = 1850): number[] | null {
  const c: number[] = [];
  for (let d = sep; d <= max; d++) for (const s of [-1, 1]) { const y = v + s * d; if (y >= piso && y <= tope && !excluir.has(y)) c.push(y); }
  return c.length >= n ? mezclar(c, rnd).slice(0, n) : null;
}
function aforos(slug: string, v: number, rnd: () => number): string[] | null {
  const c = capacidades.filter((x) => x.s !== slug && Math.abs(x.c - v) / v > 0.04).sort((a, b) => Math.abs(a.c - v) - Math.abs(b.c - v)).slice(0, 10);
  const u = [...new Set(c.map((x) => x.c))];
  return u.length >= 3 ? mezclar(u, rnd).slice(0, 3).map((x) => numero(x)) : null;
}
/** Una nota del palmarés solo es inocua si habla de subcampeonatos, ascensos o récords; si avisa de cifras discutidas, pendientes o que no suman, no se pregunta. */
const notaLimpia = (n?: string) => !n || (/^(Subcampe[óo]n|Campe[óo]n|Récord absoluto)/i.test(n) && !/pendiente|\bseg[úu]n\b|\bcuenta\b|no suma|\bcifra\b|discrep/i.test(n));
const enumera = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}` : xs[0] ?? '');
const registro = (f: FichaClub, titulo: string) => {
  const r = f.records?.find((x) => x.titulo === titulo);
  if (!r) return null;
  const m = r.valor.match(/^\s*([\d.]+)\s*·\s*(.+)$/);
  return m ? { n: parseInt(m[1].replace(/\./g, ''), 10), nombre: m[2].trim() } : { n: null as number | null, nombre: r.valor.trim() };
};

function generar(slug: string): PreguntaClub[] {
  const e = equipo(slug); const f = (CLUBES[slug] ?? {}) as FichaClub;
  const n = e.nombre, el = elClub(n), del = delClub(n);
  const rnd = rngDe(slug, 'quiz-club');
  const P: PreguntaClub[] = [];
  const add = (c: string, k: string, q: string, ok: string, ko: string[] | null, ex: string, g?: string) => {
    if (!ko || ko.length < 3) return;
    const opts = [ok, ...ko.slice(0, 3)];
    if (new Set(opts.map(norm)).size !== 4 || opts.some((o) => !o || /undefined|NaN/.test(o)) || /undefined|NaN|\[object/.test(q + ex)) return;
    P.push({ id: `${slug}-${k}`, c, q, ok, ko: ko.slice(0, 3), e: ex, g });
  };
  const sede = f.estadio?.nombre;
  /** «el estadio «Camp Nou»» / «el «Estadio de la Cerámica»» (sin repetir la palabra estadio). */
  const est = sede ? (/estadio|stadium|campo|arena/i.test(sede) ? `«${sede}»` : `estadio «${sede}»`) : '';
  const datos = `datos a ${fechaLarga(DATOS_AL)}`;

  /* Historia */
  const a = anio(f.fundacion);
  if (a) {
    const ko = anios(+a, 3, rnd, new Set(), 30, 2);
    const completa = /^\d{4}-\d{2}-\d{2}$/.test(f.fundacion ?? '');
    add('Historia', 'fundacion', `¿En qué año se fundó ${el}?`, a, ko?.map(String) ?? null, `${n} se fundó ${completa ? `el ${fechaLarga(f.fundacion!)}` : `en ${a}`}, según su ficha.`);
  }
  const ini = f.estadio?.inauguracion?.match(/^\d{4}/)?.[0];
  if (sede && ini) {
    const ko = anios(+ini, 3, rnd, new Set(), 25, 2);
    add('Historia', 'inauguracion', `¿En qué año se inauguró el estadio ${del}?`, ini, ko?.map(String) ?? null, `El ${est} ${del} se inauguró en ${ini}, según su ficha.`, 'estadio');
  }

  /* Estadio y ciudad */
  if (sede && filtraNombre(sede, n)) add('Estadio', 'estadio', `¿Cómo se llama el estadio ${del}?`, sede, otros(estadios, sede, 3, rnd), `${n} juega en «${sede}».`, 'estadio');
  const cap = f.estadio?.capacidad;
  if (sede && cap) add('Estadio', 'aforo', `¿Cuál es el aforo del estadio ${del}, según su ficha?`, numero(cap), aforos(slug, cap, rnd), `El ${est} ${del} tiene un aforo de ${numero(cap)} espectadores, según su ficha.`, 'estadio');
  if (f.ciudad) {
    if (filtraNombre(f.ciudad, n) && !delata(f.ciudad, n)) add('Estadio', 'ciudad', `¿En qué ciudad juega ${el}?`, f.ciudad, otros(ciudades, f.ciudad, 3, rnd), `${n} tiene su sede en ${f.ciudad}.`);
    else if (sede && !norm(sede).includes(norm(f.ciudad)) && !delata(f.ciudad, sede)) add('Estadio', 'ciudad', `¿En qué ciudad está el ${est}?`, f.ciudad, otros(ciudades, f.ciudad, 3, rnd), `El ${est} está en ${f.ciudad}.`, 'estadio');
  }

  /* El club */
  const propios = (f.apodos ?? []).filter((ap) => apodoSimple(ap, n));
  mezclar(propios, rnd).slice(0, 2).forEach((ap, i) => {
    const ko = otros(apodosLiga.filter((x) => x.s !== slug && !propios.some((p) => norm(p) === norm(x.ap))).map((x) => x.ap), ap, 3, rnd);
    add('El club', `apodo-${i}`, `¿Cuál de estos es un apodo ${del}?`, ap, ko, propios.length > 1 ? `«${ap}» es uno de los apodos ${del}, junto con ${enumera(propios.filter((p) => p !== ap).map((p) => `«${p}»`))}.` : `«${ap}» es un apodo ${del}, según su ficha.`, 'apodo');
  });
  if (f.entrenador?.nombre) add('El club', 'entrenador', `¿Quién es el entrenador ${del}?`, f.entrenador.nombre, otros(entrenadores, f.entrenador.nombre, 3, rnd), `${f.entrenador.nombre} es el entrenador ${del} según su ficha (${datos}).`);
  const col = colorSimple(f.colores);
  if (col) add('El club', 'colores', `¿Cuáles son los colores ${del}?`, col, otros(coloresLiga.filter((x) => clave(x) !== clave(col)), col, 3, rnd), `Los colores ${del} son ${col.toLowerCase()}, según su ficha.`);

  /* Palmarés: solo competiciones sin aviso de discrepancia y con al menos un título */
  const comps = (f.palmares ?? []).flatMap((g) => g.competiciones.map((k) => ({ ...k, grupo: g.id }))).filter((k) => k.titulos >= 1 && notaLimpia(k.nota));
  const orden = [...comps].sort((x, y) => Number(!!y.cuenta) - Number(!!x.cuenta) || y.titulos - x.titulos);
  orden.slice(0, 4).forEach((k, i) => {
    const ko = enteros(k.titulos, 3, rnd);
    add('Palmarés', `titulos-${i}`, `¿Cuántos títulos de «${k.nombre}» tiene ${el} en su palmarés?`, numero(k.titulos), ko, `El palmarés ${del} recoge ${k.titulos} ${k.titulos === 1 ? 'título' : 'títulos'} de «${k.nombre}».`);
  });
  const conAnios = orden.filter((k) => k.temporadas.length === k.titulos && k.temporadas.every((t) => /^\d{4}(-\d{2})?$/.test(t)));
  conAnios.slice(0, 2).forEach((k, i) => {
    const inicios = k.temporadas.map((t) => +t.slice(0, 4)).sort((x, y) => x - y);
    const tipoAnio = /^\d{4}$/.test(k.temporadas[0]);
    const fmt = (y: number) => (tipoAnio ? String(y) : `${y}-${String((y + 1) % 100).padStart(2, '0')}`);
    const excl = new Set(inicios);
    const palabra = tipoAnio ? 'año' : 'temporada';
    const primero = inicios[0], ultimo = inicios[inicios.length - 1];
    const ko1 = anios(primero, 3, rnd, excl, 12, 1, 2026, 1880);
    add('Palmarés', `primero-${i}`, `¿En qué ${palabra} ganó ${el} su primer título de «${k.nombre}»?`, fmt(primero), ko1?.map(fmt) ?? null, `El primer título de «${k.nombre}» ${del} en su ficha es de ${fmt(primero)}.`, `pal-${i}`);
    if (k.titulos >= 2) {
      const ko2 = anios(ultimo, 3, rnd, excl, 12, 1, 2026, 1880);
      add('Palmarés', `ultimo-${i}`, `¿En qué ${palabra} fue el último título de «${k.nombre}» que recoge la ficha ${del}?`, fmt(ultimo), ko2?.map(fmt) ?? null, `El último título de «${k.nombre}» que figura en la ficha ${del} es de ${fmt(ultimo)}.`, `pal-${i}`);
    }
  });

  /* Goleadores y récords */
  const lista = [...(f.goleadores ?? [])].filter((g) => !g.golesTexto && !g.nota).sort((x, y) => y.goles - x.goles);
  const top = lista[0];
  if (lista.length >= 4 && top.goles > lista[1].goles) {
    add('Goleadores', 'maximo', `¿Quién es el máximo goleador histórico ${del}, según su ficha?`, top.nombre, lista.slice(1, 4).map((g) => g.nombre), `${top.nombre} marcó ${numero(top.goles)} goles con ${el}, según su ficha.`, 'maximo');
    add('Goleadores', 'goles', `¿Cuántos goles marcó ${top.nombre} con ${el}, según la ficha?`, numero(top.goles), enteros(top.goles, 3, rnd), `${top.nombre} suma ${numero(top.goles)} goles con ${el}, según su ficha.`, 'maximo');
    if (lista[1].goles > lista[2].goles) add('Goleadores', 'segundo', `¿Quién es el segundo máximo goleador histórico ${del}?`, lista[1].nombre, [lista[0].nombre, lista[2].nombre, lista[3].nombre], `${lista[1].nombre} es el segundo, con ${numero(lista[1].goles)} goles; el primero es ${top.nombre} (${numero(top.goles)}).`, 'maximo');
  } else {
    const r = registro(f, 'Máximo goleador histórico');
    if (r?.nombre) {
      const ko = topsLiga.filter((x) => x.s !== slug && !mismaPersona(x.n, r.nombre)).map((x) => x.n);
      add('Goleadores', 'maximo', `¿Quién es el máximo goleador histórico ${del}, según su ficha?`, r.nombre, otros(ko, r.nombre, 3, rnd), `${r.nombre} es el máximo goleador histórico ${del}${r.n ? ` con ${numero(r.n)} goles` : ''}, según su ficha.`, 'maximo');
    }
  }
  const nombresGol = (f.goleadores ?? []).map((g) => g.nombre);
  const partidos = registro(f, 'Jugador con más partidos');
  if (partidos?.nombre) {
    const ko = nombresGol.filter((x) => !mismaPersona(x, partidos.nombre));
    add('Goleadores', 'partidos', `¿Quién es el jugador con más partidos con la camiseta ${del}, según su ficha?`, partidos.nombre, otros(ko, partidos.nombre, 3, rnd), `${partidos.nombre} es el jugador con más partidos${partidos.n ? ` (${numero(partidos.n)})` : ''} según la ficha ${del}.`, 'partidos');
    if (partidos.n) add('Goleadores', 'partidos-n', `¿Cuántos partidos jugó ${partidos.nombre} con ${el}, según la ficha?`, numero(partidos.n), enteros(partidos.n, 3, rnd), `${partidos.nombre} jugó ${numero(partidos.n)} partidos con ${el}, según su ficha.`, 'partidos');
  }
  const temporada = registro(f, 'Máximo goleador en una temporada');
  if (temporada?.nombre && temporada.n) {
    const ko = [...nombresGol, ...(partidos ? [partidos.nombre] : [])].filter((x) => !mismaPersona(x, temporada.nombre));
    add('Goleadores', 'temporada', `¿Quién marcó más goles en una sola temporada con ${el}, según su ficha?`, temporada.nombre, otros(unicos(ko), temporada.nombre, 3, rnd), `${temporada.nombre} marcó ${numero(temporada.n)} goles en una temporada, el récord que recoge la ficha ${del}.`, 'temporada');
  }

  /* Plantilla (solo los clubes con plantilla cargada) */
  const pl = (f.plantilla ?? []).filter((j): j is Jugador & { dorsal: number } => j.dorsal != null);
  if (pl.length >= 12) {
    const usados = new Set<string>();
    const libres = () => mezclar(pl.filter((j) => !usados.has(j.nombre)), rnd);
    const nombres = pl.map((j) => j.nombre);
    const unico = (d: number) => pl.filter((j) => j.dorsal === d).length === 1;
    const iconicos = mezclar([1, 7, 9, 10, 11].filter(unico), rnd).slice(0, 2);
    const resto = mezclar(pl.map((j) => j.dorsal).filter((d) => unico(d) && !iconicos.includes(d)), rnd).slice(0, 2);
    [...iconicos, ...resto].forEach((d) => {
      const j = pl.find((x) => x.dorsal === d)!; usados.add(j.nombre);
      add('Plantilla', `dorsal-${d}`, `¿Quién lleva el dorsal ${d} ${del} en la plantilla de su ficha?`, j.nombre, otros(nombres, j.nombre, 3, rnd), `${j.nombre} lleva el ${d} en la plantilla ${del} (${datos}).`);
    });
    libres().slice(0, 3).forEach((j) => {
      usados.add(j.nombre);
      add('Plantilla', `numero-${j.dorsal}`, `¿Qué dorsal lleva ${j.nombre} en ${el}?`, String(j.dorsal), otros(pl.map((x) => String(x.dorsal)), String(j.dorsal), 3, rnd), `${j.nombre} lleva el ${j.dorsal}, según la plantilla ${del} (${datos}).`);
    });
    libres().slice(0, 3).forEach((j) => {
      usados.add(j.nombre);
      const ok = POSICION[j.posicion].una;
      add('Plantilla', `pos-${norm(j.nombre).replace(/ /g, '-')}`, `¿En qué posición juega ${j.nombre}, según la plantilla ${del}?`, ok, Object.values(POSICION).map((p) => p.una).filter((x) => x !== ok), `${j.nombre} figura como ${ok.toLowerCase()} en la plantilla ${del}.`);
    });
    libres().slice(0, 3).forEach((j) => {
      usados.add(j.nombre);
      const ok = nacionalidad(j.nacionalidad);
      add('Plantilla', `pais-${norm(j.nombre).replace(/ /g, '-')}`, `¿De qué país es ${j.nombre}, según su ficha?`, ok, otros(nacionalidades, ok, 3, rnd), `${j.nombre} figura con nacionalidad ${ok} en la plantilla ${del}.`);
    });
    libres().slice(0, 3).forEach((j) => {
      usados.add(j.nombre);
      const y = +j.nacimiento.slice(0, 4);
      const ko = anios(y, 3, rnd, new Set(), 6, 1, 2011, 1970);
      add('Plantilla', `nac-${norm(j.nombre).replace(/ /g, '-')}`, `¿En qué año nació ${j.nombre}?`, String(y), ko?.map(String) ?? null, `${j.nombre} nació el ${fechaLarga(j.nacimiento)}.`);
    });
    const porEdad = [...pl].sort((x, y) => x.nacimiento.localeCompare(y.nacimiento));
    const dias = (x: string, y: string) => Math.abs(+new Date(x) - +new Date(y)) / 86400000;
    if (dias(porEdad[0].nacimiento, porEdad[1].nacimiento) >= 180) add('Plantilla', 'veterano', `¿Quién es el jugador de más edad de la plantilla ${del} que recoge su ficha?`, porEdad[0].nombre, otros(nombres, porEdad[0].nombre, 3, rnd), `${porEdad[0].nombre} nació el ${fechaLarga(porEdad[0].nacimiento)}: es el más veterano de los ${pl.length} jugadores de la plantilla de la ficha.`);
    const ult = porEdad.length - 1;
    if (dias(porEdad[ult].nacimiento, porEdad[ult - 1].nacimiento) >= 180) add('Plantilla', 'joven', `¿Quién es el jugador más joven de la plantilla ${del} que recoge su ficha?`, porEdad[ult].nombre, otros(nombres, porEdad[ult].nombre, 3, rnd), `${porEdad[ult].nombre} nació el ${fechaLarga(porEdad[ult].nacimiento)}: es el más joven de los ${pl.length} jugadores de la plantilla de la ficha.`);
    mezclar(pl.filter((j) => j.procedencia && j.procedencia.length <= 32), rnd).slice(0, 2).forEach((j) => {
      add('Plantilla', `proc-${norm(j.nombre).replace(/ /g, '-')}`, `¿De qué club procede ${j.nombre}, según la plantilla de su ficha?`, j.procedencia!, otros(procedencias.filter((x) => norm(x) !== norm(n)), j.procedencia!, 3, rnd), `La plantilla ${del} indica que ${j.nombre} procede de ${j.procedencia}.`);
    });
    const cap1 = pl.filter((j) => j.capitan);
    if (cap1.length === 1 && !/capitanes/.test(norm(f.notaPlantilla ?? ''))) add('Plantilla', 'capitan', `¿Quién es el capitán ${del}, según su ficha?`, cap1[0].nombre, otros(nombres, cap1[0].nombre, 3, rnd), `${cap1[0].nombre} es el capitán ${del} según su ficha.`);
  }

  /* Equipación local (solo si la ficha no la marca como pendiente o filtrada) */
  const kit = f.equipaciones?.find((k) => k.tipo === 'local');
  if (kit?.fabricante && !kit.nota) add('Equipación', 'fabricante', `¿Qué marca fabrica la equipación local ${del} en la temporada ${kit.temporada}?`, kit.fabricante, otros(fabricantes, kit.fabricante, 3, rnd), `Según su ficha, la camiseta local ${kit.temporada} ${del} es de ${kit.fabricante}.`);

  return P;
}

const cache = new Map<string, QuizClub | null>();
export function quizDeClub(slug: string): QuizClub | null {
  if (cache.has(slug)) return cache.get(slug)!;
  const preguntas = generar(slug);
  const categorias: Record<string, number> = {};
  for (const p of preguntas) categorias[p.c] = (categorias[p.c] ?? 0) + 1;
  const q = preguntas.length >= MIN_PREGUNTAS ? { slug, nombre: equipo(slug).nombre, preguntas, categorias } : null;
  cache.set(slug, q);
  return q;
}
/** Clubes que tienen quiz, en el orden de EQUIPOS. */
export const clubesConQuiz = () => EQUIPOS.flatMap((e) => { const q = quizDeClub(e.slug); return q ? [q] : []; });
