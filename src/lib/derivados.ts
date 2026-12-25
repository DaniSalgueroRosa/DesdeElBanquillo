// Datos derivados de la ficha del club: cifras, títulos, línea del tiempo y preguntas frecuentes.
// Todo se calcula a partir de lo que ya hay en la ficha (data/clubes/<slug>.ts); aquí no se escribe ningún dato de un club.
import type { FichaClub, GrupoPalmares, Jugador, Posicion } from '../data/clubes/tipos';
import { edad, nacionalidad, fechaLarga, numero } from '../data/clubes/utils';

const media = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
export const decimal = (n: number) => new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
const anioDe = (t: string) => parseInt(t.slice(0, 4), 10);

/** Artículo del club para frases en español: «la Real Sociedad», «la UD Las Palmas», «el Athletic Club». */
const FEMENINO = /^(UD|SD|AD) |^Real Sociedad/;
export const elClub = (n: string) => `${FEMENINO.test(n) ? 'la' : 'el'} ${n}`;
export const delClub = (n: string) => (FEMENINO.test(n) ? `de la ${n}` : `del ${n}`);
const mayus = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/* ───── Títulos ───── */
const GRUPOS_PRINCIPALES: GrupoPalmares['id'][] = ['liga', 'copas', 'supercopas', 'europa', 'internacional'];
export const titulosPorGrupo = (f: FichaClub) =>
  (f.palmares ?? [])
    .filter((g) => GRUPOS_PRINCIPALES.includes(g.id))
    .map((g) => ({ id: g.id, nombre: g.nombre, total: g.competiciones.filter((c) => c.cuenta).reduce((s, c) => s + c.titulos, 0) }));
export const totalTitulos = (f: FichaClub) => titulosPorGrupo(f).reduce((s, g) => s + g.total, 0);

/* ───── Plantilla en cifras ───── */
export interface CifrasPlantilla {
  n: number;
  porPosicion: Record<Posicion, number>;
  edadMedia: number;
  mayor: { nombre: string; edad: number };
  menor: { nombre: string; edad: number };
  noEspanoles: number;
  nacionalidades: number;
  canteranos: number | null;      // null si la ficha no marca a ningún canterano (dato desconocido, no cero)
  alturaMedia: number | null;      // solo si hay altura de al menos la mitad de la plantilla
  contratoEn2027: { n: number; de: number } | null;
  capitan?: string;
}
export function cifrasPlantilla(f: FichaClub): CifrasPlantilla | null {
  const p: Jugador[] = f.plantilla ?? [];
  if (p.length === 0) return null;
  const edades = p.map((j) => ({ nombre: j.nombre, edad: edad(j.nacimiento) }));
  const mayor = edades.reduce((a, b) => (b.edad > a.edad ? b : a));
  const menor = edades.reduce((a, b) => (b.edad < a.edad ? b : a));
  const alturas = p.filter((j) => j.alturaCm).map((j) => j.alturaCm as number);
  const conContrato = p.filter((j) => j.contrato);
  return {
    n: p.length,
    porPosicion: { POR: p.filter((j) => j.posicion === 'POR').length, DEF: p.filter((j) => j.posicion === 'DEF').length, MED: p.filter((j) => j.posicion === 'MED').length, DEL: p.filter((j) => j.posicion === 'DEL').length },
    edadMedia: media(edades.map((x) => x.edad)),
    mayor, menor,
    noEspanoles: p.filter((j) => j.nacionalidad !== 'ESP').length,
    nacionalidades: new Set(p.map((j) => j.nacionalidad)).size,
    canteranos: p.some((j) => j.canterano) ? p.filter((j) => j.canterano).length : null,
    alturaMedia: alturas.length >= p.length / 2 ? media(alturas) : null,
    contratoEn2027: conContrato.length > 0 ? { n: conContrato.filter((j) => j.contrato === 2027).length, de: conContrato.length } : null,
    capitan: p.find((j) => j.capitan)?.nombre,
  };
}

/* ───── Línea del tiempo ───── */
export interface Hito { anio: number; etiqueta: string; texto: string; tipo: 'club' | 'titulo' | 'estadio' | 'hito' }
export function hitosDe(f: FichaClub, nombreCorto: string): Hito[] {
  const h: Hito[] = [];
  if (f.fundacion) h.push({ anio: anioDe(f.fundacion), etiqueta: f.fundacion.slice(0, 4), texto: `Fundación de ${f.nombreOficial ?? nombreCorto}.`, tipo: 'club' });
  for (const g of f.palmares ?? []) {
    for (const c of g.competiciones) {
      if (!c.cuenta || c.temporadas.length === 0) continue;
      const orden = [...c.temporadas].sort((a, b) => anioDe(a) - anioDe(b));
      const primero = orden[0], ultimo = orden[orden.length - 1];
      if (c.titulos === 1 || orden.length === 1) h.push({ anio: anioDe(primero), etiqueta: primero, texto: `Título de ${c.nombre}.`, tipo: 'titulo' });
      else {
        h.push({ anio: anioDe(primero), etiqueta: primero, texto: `Primer título de ${c.nombre}.`, tipo: 'titulo' });
        h.push({ anio: anioDe(ultimo), etiqueta: ultimo, texto: `Último título registrado de ${c.nombre} (${c.titulos} en total).`, tipo: 'titulo' });
      }
    }
  }
  if (f.estadio?.inauguracion) h.push({ anio: anioDe(f.estadio.inauguracion), etiqueta: f.estadio.inauguracion.slice(0, 4), texto: `Inauguración del ${f.estadio.nombre}, el estadio actual.`, tipo: 'estadio' });
  for (const x of f.hitos ?? []) h.push({ anio: anioDe(x.anio), etiqueta: x.anio, texto: x.texto, tipo: 'hito' });
  return h.sort((a, b) => a.anio - b.anio);
}

/* ───── Preguntas frecuentes (solo con lo que ya se muestra en la página) ───── */
export interface Pregunta { q: string; a: string }
export function preguntasDe(f: FichaClub, nombre: string, competicion: string, rivalNombre?: string): Pregunta[] {
  const out: Pregunta[] = [];
  const el = elClub(nombre), del = delClub(nombre), El = mayus(el);
  if (f.entrenador) out.push({ q: `¿Quién es el entrenador ${del}?`, a: `${f.entrenador.nombre} es el entrenador ${del} en la temporada 2026/27.` });
  if (f.presidente) out.push({ q: `¿Quién es el presidente ${del}?`, a: `El presidente ${del} es ${f.presidente}.` });
  if (f.estadio) {
    const e = f.estadio;
    out.push({ q: `¿En qué estadio juega ${el}?`, a: `${nombre} juega como local en ${e.nombre}${f.ciudad ? `, en ${f.ciudad}` : ''}${e.capacidad ? `, con capacidad para ${numero(e.capacidad)} espectadores` : ''}${e.inauguracion ? `. Se inauguró el ${fechaLarga(e.inauguracion)}` : ''}.` });
  }
  if (f.fundacion) out.push({ q: `¿Cuándo se fundó ${el}?`, a: `${f.nombreOficial ?? nombre} se fundó ${/^\d{4}$/.test(f.fundacion) ? `en ${f.fundacion}` : `el ${fechaLarga(f.fundacion)}`}.` });
  out.push({ q: `¿En qué categoría juega ${el} en 2026/27?`, a: `En la temporada 2026/27 ${el} compite en ${competicion}.` });
  const grupos = titulosPorGrupo(f).filter((g) => g.total > 0);
  const total = grupos.reduce((s, g) => s + g.total, 0);
  if (total > 0) out.push({ q: `¿Cuántos títulos tiene ${el}?`, a: `${El} suma ${total} títulos oficiales en las competiciones principales (${grupos.map((g) => `${g.nombre.toLowerCase()}: ${g.total}`).join('; ')}). El detalle y las notas de cada cifra están en el apartado de palmarés.` });
  const top = [...(f.goleadores ?? [])].sort((a, b) => b.goles - a.goles)[0];
  if (top) out.push({ q: `¿Quién es el máximo goleador histórico ${del}?`, a: `Según la tabla de goleadores históricos de esta página, ${top.nombre}, con ${top.golesTexto ?? top.goles} goles (${top.temporadas}).` });
  if (rivalNombre) out.push({ q: `¿Cuál es el rival histórico ${del}?`, a: `${rivalNombre} figura como el rival histórico ${del}.` });
  const cap = (f.plantilla ?? []).find((j) => j.capitan);
  if (cap) out.push({ q: `¿Quién es el capitán ${del}?`, a: `${cap.nombre} figura como capitán en la plantilla 2026/27.` });
  const c = cifrasPlantilla(f);
  if (c) out.push({ q: `¿Cuántos jugadores tiene ${el}?`, a: `La plantilla de 2026/27 que muestra esta página tiene ${c.n} jugadores del primer equipo, con una edad media de ${decimal(c.edadMedia)} años. Puede cambiar con el mercado de fichajes.` });
  return out;
}

export { nacionalidad };
