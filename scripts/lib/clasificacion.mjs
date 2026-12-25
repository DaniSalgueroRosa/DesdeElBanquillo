// Clasificación de una liga: sumar o quitar un partido de una tabla y ordenarla.
// Desempate entre equipos con los mismos puntos: si ya se han jugado TODOS los partidos entre ellos (ida y vuelta de cada pareja),
// puntos y diferencia de goles de esos partidos; después (o si faltan partidos entre ellos) diferencia de goles general y goles a favor.
// Con este criterio se reproduce el orden de las tablas de Wikipedia de las dos ligas. No incluye el juego limpio, que no figura en los datos.

/** Suma (signo +1) o quita (signo -1) un partido finalizado de las filas de la tabla. Modifica las filas. */
export function aplicarPartido(filas, p, signo = 1) {
  const l = filas.find((f) => f.slug === p.local), v = filas.find((f) => f.slug === p.visitante);
  if (!l || !v) throw new Error(`Equipo sin fila en la tabla: ${p.local} / ${p.visitante}`);
  const [gl, gv] = [p.golesLocal, p.golesVisitante];
  const dar = (f, gf, gc) => {
    f.pj += signo; f.gf += signo * gf; f.gc += signo * gc;
    if (gf > gc) { f.g += signo; f.pts += 3 * signo; } else if (gf < gc) f.p += signo; else { f.e += signo; f.pts += signo; }
  };
  dar(l, gl, gv); dar(v, gv, gl);
}

/** ¿Se han jugado ya todos los partidos entre estos equipos (cada pareja, ida y vuelta)? */
function enfrentamientosCompletos(slugs, partidos) {
  const jugados = new Set(partidos.map((p) => `${p.local}|${p.visitante}`));
  return slugs.every((a) => slugs.every((b) => a === b || jugados.has(`${a}|${b}`)));
}

function miniTabla(slugs, partidos) {
  const set = new Set(slugs);
  const t = new Map(slugs.map((s) => [s, { pts: 0, dg: 0 }]));
  for (const p of partidos) {
    if (!set.has(p.local) || !set.has(p.visitante)) continue;
    const a = t.get(p.local), b = t.get(p.visitante), d = p.golesLocal - p.golesVisitante;
    a.dg += d; b.dg -= d;
    if (d > 0) a.pts += 3; else if (d < 0) b.pts += 3; else { a.pts += 1; b.pts += 1; }
  }
  return t;
}

/** Devuelve las filas ordenadas, con `pos` nueva y la `zona` (Champions, descenso…) siguiendo a la posición, no al equipo. `partidos`: los finalizados de esa liga. */
export function ordenar(filas, partidos) {
  const zonas = [...filas].sort((a, b) => a.pos - b.pos).map((f) => f.zona);
  const porPuntos = new Map();
  for (const f of filas) porPuntos.set(f.pts, [...(porPuntos.get(f.pts) ?? []), f]);
  const lista = [];
  for (const pts of [...porPuntos.keys()].sort((a, b) => b - a)) {
    const grupo = porPuntos.get(pts);
    if (grupo.length > 1) {
      const slugs = grupo.map((f) => f.slug);
      const mt = enfrentamientosCompletos(slugs, partidos) ? miniTabla(slugs, partidos) : null;
      const part = (f) => mt?.get(f.slug) ?? { pts: 0, dg: 0 };
      grupo.sort((a, b) => part(b).pts - part(a).pts || part(b).dg - part(a).dg
        || (b.gf - b.gc) - (a.gf - a.gc) || b.gf - a.gf || a.pos - b.pos);
    }
    lista.push(...grupo);
  }
  return lista.map((f, i) => {
    const { zona: _z, pos: _p, slug, ...resto } = f;
    return { pos: i + 1, slug, ...resto, ...(zonas[i] !== undefined ? { zona: zonas[i] } : {}) };
  });
}
