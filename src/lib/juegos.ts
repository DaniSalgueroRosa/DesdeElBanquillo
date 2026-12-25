// Datos de los juegos de fútbol (/juegos/). Todo sale de las fichas de los clubes (src/data/clubes): aquí no se escribe ningún dato de un club
// y solo se usa lo que la ficha tiene (si un dato falta, esa pregunta o pista no se genera: nunca se inventa).
// El azar de la generación es determinista (misma ficha, mismas preguntas); el orden en que se juega lo baraja el navegador.
import { CLUBES } from '../data/clubes';
import { EQUIPOS, equipo } from '../data/equipos';
import { COMPETICIONES } from '../data/competiciones';
import { totalTitulos } from './derivados';
import { POSICION, edad, nacionalidad, numero, fechaLarga } from '../data/clubes/utils';

/** Fecha de los datos de las fichas que alimentan los juegos. */
export const DATOS_AL = '2026-12-13';

export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
export function mulberry32(a: number) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function hash(s: string) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export const rngDe = (...partes: (string | number)[]) => mulberry32(hash(partes.join('|')));
export function mezclar<T>(a: T[], rnd: () => number): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
/** n valores distintos del correcto (y distintos entre sí); null si no hay suficientes. */
export function otros(valores: string[], correcto: string, n: number, rnd: () => number): string[] | null {
  const vistos = new Set([norm(correcto)]);
  const pool: string[] = [];
  for (const v of valores) { const k = norm(v); if (k && !vistos.has(k)) { vistos.add(k); pool.push(v); } }
  return pool.length >= n ? mezclar(pool, rnd).slice(0, n) : null;
}

const clubes = EQUIPOS.map((e) => ({ e, f: CLUBES[e.slug] ?? {} }));
/** Primera palabra significativa del nombre: sirve para no dar el nombre del club en sus propias pistas. */
const raiz = (nombre: string) => norm(nombre.replace(/^(Real |RCD |CD |UD |SD |CA |CE |FC |Club |Deportivo de |Deportivo )/i, '')).split(' ')[0];
/** La pista no debe contener el nombre del club ni su raíz (p. ej. «Oviedista» delata a «Real Oviedo»). */
export const filtraNombre = (texto: string, nombre: string) => { const r = raiz(nombre); return !norm(texto).includes(r.slice(0, Math.max(4, r.length - 2))); };
/** Apodos que valen para varios clubes o delatan el nombre («Deportivo», «Azulgranas», «Unión Deportiva»): no se usan en las preguntas. */
export const APODOS_AMBIGUOS = new Set(['deportivo', 'azulgrana', 'azulgranas', 'la union deportiva', 'union deportiva', 'unionistas']);
/** Un apodo sirve de pista si no delata al club, no es ambiguo y se lee como un solo apodo (sin comillas ni «X y Y»). */
export const apodoValido = (ap: string, nombre: string) => filtraNombre(ap, nombre) && !APODOS_AMBIGUOS.has(norm(ap)) && !/["«»]/.test(ap) && !/ y /i.test(ap);
export const anio = (f?: string) => (f && /^\d{4}/.test(f) ? f.slice(0, 4) : null);

/* ───────────── Quiz ───────────── */
export interface PreguntaQuiz {
  id: string;
  /** Categoría (para filtrar). */
  c: string;
  q: string;
  /** Respuesta correcta y tres incorrectas (el navegador baraja las cuatro). */
  ok: string;
  ko: string[];
  /** Explicación que se muestra al responder. */
  e: string;
  /** Slug del club para mostrar su escudo en la explicación. */
  s?: string;
}

export function preguntasQuiz(): PreguntaQuiz[] {
  const P: PreguntaQuiz[] = [];
  const add = (p: Omit<PreguntaQuiz, 'id'>, k: string) => P.push({ id: `${p.c.slice(0, 3).toLowerCase()}-${k}`, ...p });
  const estadios = clubes.filter((x) => x.f.estadio?.nombre).map((x) => x.f.estadio!.nombre);
  const ciudades = clubes.filter((x) => x.f.ciudad).map((x) => x.f.ciudad!);
  const años = clubes.map((x) => anio(x.f.fundacion)).filter(Boolean) as string[];
  const entrenadores = clubes.filter((x) => x.f.entrenador?.nombre).map((x) => x.f.entrenador!.nombre);
  const nombres = clubes.map((x) => x.e.nombre);

  for (const { e, f } of clubes) {
    const rnd = rngDe(e.slug, 'quiz');
    const sede = f.estadio?.nombre;
    // Estadios (en un sentido o en el otro, según el club)
    if (sede) {
      if (rnd() < 0.5) {
        const ko = otros(estadios, sede, 3, rnd);
        if (ko) add({ c: 'Estadios', q: `¿Cómo se llama el estadio de ${e.nombre}?`, ok: sede, ko, e: `${e.nombre} juega en ${sede}${f.ciudad ? ` (${f.ciudad})` : ''}.`, s: e.slug }, e.slug);
      } else if (filtraNombre(sede, e.nombre) && !clubes.some((o) => o.e.slug !== e.slug && o.f.estadio?.nombre && norm(o.f.estadio.nombre) === norm(sede))) {
        const ko = otros(nombres, e.nombre, 3, rnd);
        if (ko) add({ c: 'Estadios', q: `¿Qué club juega en ${sede}?`, ok: e.nombre, ko, e: `${sede} es el estadio de ${e.nombre}${f.ciudad ? ` (${f.ciudad})` : ''}.`, s: e.slug }, e.slug);
      }
    }
    // Ciudades
    if (f.ciudad) {
      const ko = otros(ciudades, f.ciudad, 3, rnd);
      if (ko) add({ c: 'Ciudades', q: `¿En qué ciudad juega ${e.nombre}?`, ok: f.ciudad, ko, e: `${e.nombre} tiene su sede en ${f.ciudad}.`, s: e.slug }, e.slug);
    }
    // Fundación: los años falsos se eligen cerca del verdadero para que sea una duda razonable
    const a = anio(f.fundacion);
    if (a) {
      const cercanos = años.filter((x) => x !== a && Math.abs(+x - +a) <= 25);
      const ko = otros(cercanos.length >= 3 ? cercanos : años, a, 3, rnd);
      if (ko) add({ c: 'Fundación', q: `¿En qué año se fundó ${e.nombre}?`, ok: a, ko, e: `${e.nombre} se fundó en ${a}, según su ficha.`, s: e.slug }, e.slug);
    }
    // Apodos: solo uno que no sea de otro club y que no delate el nombre
    const propios = (f.apodos ?? []).filter((ap) => apodoValido(ap, e.nombre) && !clubes.some((o) => o.e.slug !== e.slug && (o.f.apodos ?? []).some((x) => norm(x) === norm(ap))));
    if (propios.length > 0) {
      const ap = propios[Math.floor(rnd() * propios.length)];
      const ko = otros(nombres, e.nombre, 3, rnd);
      if (ko) add({ c: 'Apodos', q: `¿Qué club es conocido como «${ap}»?`, ok: e.nombre, ko, e: `«${ap}» es uno de los apodos de ${e.nombre}.`, s: e.slug }, e.slug);
    }
    // Entrenadores
    if (f.entrenador?.nombre) {
      const ko = otros(entrenadores, f.entrenador.nombre, 3, rnd);
      if (ko) add({ c: 'Entrenadores', q: `¿Quién entrena a ${e.nombre}?`, ok: f.entrenador.nombre, ko, e: `${f.entrenador.nombre} es el entrenador de ${e.nombre} según su ficha (datos a ${fechaLarga(DATOS_AL)}).`, s: e.slug }, e.slug);
    }
    // Máximo goleador histórico, con los siguientes del mismo club como alternativas
    const g = [...(f.goleadores ?? [])].filter((x) => !x.golesTexto).sort((x, y) => y.goles - x.goles);
    if (g.length >= 4 && g[0].goles > g[1].goles && !g[0].nota) {
      const ko = g.slice(1, 4).map((x) => x.nombre);
      add({ c: 'Goleadores', q: `¿Quién es el máximo goleador histórico de ${e.nombre}, según nuestra ficha?`, ok: g[0].nombre, ko, e: `${g[0].nombre} suma ${numero(g[0].goles)} goles (${g[0].temporadas}), según el anexo de goleadores citado en la ficha.`, s: e.slug }, e.slug);
    }
    // Dorsales: números «de leyenda» que lleve un solo jugador; las alternativas son compañeros de plantilla
    const pl = (f.plantilla ?? []).filter((j) => j.dorsal != null);
    if (pl.length >= 8) {
      const numeros = mezclar([1, 7, 9, 10, 11].filter((n) => pl.filter((j) => j.dorsal === n).length === 1), rnd).slice(0, 2);
      for (const n of numeros) {
        const j = pl.find((x) => x.dorsal === n)!;
        const ko = otros(pl.map((x) => x.nombre), j.nombre, 3, rnd);
        if (ko) add({ c: 'Dorsales', q: `¿Quién lleva el dorsal ${n} de ${e.nombre} en la plantilla de su ficha?`, ok: j.nombre, ko, e: `${j.nombre} lleva el ${n} en ${e.nombre} (según la plantilla de su ficha).`, s: e.slug }, `${e.slug}-${n}`);
      }
    }
    // Palmarés
    const t = f.palmares ? totalTitulos(f) : 0;
    if (t >= 3) {
      const cand = [t - 3, t - 2, t - 1, t + 1, t + 2, t + 3].filter((x) => x > 0).map(String);
      const ko = otros(cand, String(t), 3, rnd);
      if (ko) add({ c: 'Palmarés', q: `¿Cuántos títulos suma ${e.nombre} en el palmarés de su ficha?`, ok: String(t), ko, e: `El palmarés de la ficha de ${e.nombre} suma ${t} títulos entre los que cuenta como principales.`, s: e.slug }, e.slug);
    }
  }
  // Aforo: ¿qué estadio tiene más? (solo si la diferencia es clara)
  const conAforo = clubes.filter((x) => x.f.estadio?.capacidad);
  const rnd = rngDe('aforo');
  for (let i = 0; i < 12; i++) {
    const c4 = mezclar(conAforo, rnd).slice(0, 4).sort((x, y) => y.f.estadio!.capacidad! - x.f.estadio!.capacidad!);
    if (c4[0].f.estadio!.capacidad! - c4[1].f.estadio!.capacidad! < 3000) continue;
    const lista = c4.map((x) => `${numero(x.f.estadio!.capacidad!)} espectadores en ${x.f.estadio!.nombre} (${x.e.nombre})`).join('; ');
    add({ c: 'Aforo', q: `¿Cuál de estos estadios tiene más aforo?`, ok: c4[0].f.estadio!.nombre, ko: c4.slice(1).map((x) => x.f.estadio!.nombre), e: `Según las fichas: ${lista}.`, s: c4[0].e.slug }, String(i));
  }
  return P;
}
export const CATEGORIAS_QUIZ = ['Estadios', 'Ciudades', 'Fundación', 'Apodos', 'Entrenadores', 'Goleadores', 'Dorsales', 'Palmarés', 'Aforo'];

/* ───────────── Más o menos ───────────── */
export interface ItemMom { n: string; s: string; v: number; /** texto extra bajo el nombre */ x?: string }
export interface ModoMom { id: string; titulo: string; /** Plantilla de la pregunta: {a} es el club que se ve y {b} el que hay que adivinar. */ q: string; unidad: string; arriba: string; abajo: string; items: ItemMom[] }
export function modosMom(): ModoMom[] {
  const base = (id: string, titulo: string, q: string, unidad: string, arriba: string, abajo: string, items: ItemMom[]): ModoMom => ({ id, titulo, q, unidad, arriba, abajo, items });
  return [
    base('aforo', 'Aforo del estadio', '¿El estadio de {b} tiene más o menos aforo que el de {a}?', 'espectadores', 'Más aforo', 'Menos aforo',
      clubes.filter((x) => x.f.estadio?.capacidad).map((x) => ({ n: x.e.nombre, s: x.e.slug, v: x.f.estadio!.capacidad!, x: x.f.estadio!.nombre }))),
    base('titulos', 'Títulos del palmarés', '¿{b} tiene más o menos títulos en su palmarés que {a}?', 'títulos', 'Más títulos', 'Menos títulos',
      clubes.filter((x) => x.f.palmares && x.f.palmares.length > 0).map((x) => ({ n: x.e.nombre, s: x.e.slug, v: totalTitulos(x.f) }))),
    base('goles', 'Goles del máximo goleador', '¿El máximo goleador histórico de {b} marcó más o menos goles que el de {a}?', 'goles', 'Más goles', 'Menos goles',
      clubes.flatMap((x) => {
        const g = [...(x.f.goleadores ?? [])].filter((y) => !y.golesTexto).sort((a, b) => b.goles - a.goles)[0];
        return g && !g.nota ? [{ n: x.e.nombre, s: x.e.slug, v: g.goles, x: g.nombre }] : [];
      })),
    base('fundacion', 'Año de fundación', '¿{b} se fundó antes o después que {a}?', '', 'Se fundó después', 'Se fundó antes',
      clubes.flatMap((x) => { const a = anio(x.f.fundacion); return a ? [{ n: x.e.nombre, s: x.e.slug, v: +a }] : []; })),
  ];
}

/* ───────────── Adivina el club ───────────── */
export interface ClubJuego { n: string; s: string; /** nombres válidos, ya normalizados */ a: string[]; /** pistas, de la más difícil a la más fácil */ p: { t: string; v: string }[] }
export function clubesJuego(): ClubJuego[] {
  const comp = (slug: string) => COMPETICIONES.find((c) => c.slug === slug)!.nombre;
  return clubes.flatMap(({ e, f }) => {
    const p: { t: string; v: string }[] = [{ t: 'Competición', v: comp(e.competicion) }];
    const a = anio(f.fundacion);
    if (a) p.push({ t: 'Año de fundación', v: a });
    if (f.ciudad && filtraNombre(f.ciudad, e.nombre)) p.push({ t: 'Ciudad', v: f.ciudad });
    const ap = (f.apodos ?? []).filter((x) => apodoValido(x, e.nombre)).slice(0, 3);
    if (ap.length) p.push({ t: ap.length > 1 ? 'Apodos' : 'Apodo', v: ap.join(', ') });
    if (f.estadio?.nombre && filtraNombre(f.estadio.nombre, e.nombre)) p.push({ t: 'Estadio', v: f.estadio.nombre + (f.estadio.capacidad ? ` (${numero(f.estadio.capacidad)} espectadores)` : '') });
    if (f.entrenador?.nombre) p.push({ t: 'Entrenador', v: f.entrenador.nombre });
    if (p.length < 5) return [];
    const corto = e.nombre.replace(/^(Real |RCD |CD |UD |SD |CA |CE |FC |Club )/i, '').replace(/ (CF|FC|UD)$/i, '');
    return [{ n: e.nombre, s: e.slug, a: [...new Set([norm(e.nombre), norm(corto), norm(e.corto)])], p }];
  });
}

/* ───────────── Adivina el jugador ───────────── */
export interface JugadorJuego { n: string; s: string; pos: string; nac: string; ed: number; d: number; pr?: string; /** palabras del nombre que solo tiene este jugador (valen como respuesta) */ u: string[] }
export function jugadoresJuego(): JugadorJuego[] {
  const lista: JugadorJuego[] = [];
  const freq = new Map<string, number>();
  const tokens = (n: string) => norm(n).split(' ').filter((t) => t.length >= 4);
  const todos = clubes.flatMap(({ e, f }) => (f.plantilla ?? []).filter((j) => j.dorsal != null && !j.cedidoA).map((j) => ({ e, j })));
  for (const { j } of todos) for (const t of new Set(tokens(j.nombre))) freq.set(t, (freq.get(t) ?? 0) + 1);
  for (const { e, j } of todos) {
    lista.push({
      n: j.nombre, s: e.slug, pos: POSICION[j.posicion].una, nac: nacionalidad(j.nacionalidad), ed: edad(j.nacimiento, new Date(`${DATOS_AL}T12:00:00`)),
      d: j.dorsal as number, pr: j.procedencia && filtraNombre(j.procedencia, e.nombre) ? j.procedencia : undefined,
      u: [...new Set(tokens(j.nombre))].filter((t) => freq.get(t) === 1),
    });
  }
  return lista;
}
export const clubesConPlantilla = () => clubes.filter((x) => (x.f.plantilla ?? []).length > 0).map((x) => ({ s: x.e.slug, n: x.e.nombre }));
export { equipo };
