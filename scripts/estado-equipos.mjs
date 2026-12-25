// Tablero de revisión de las fichas de club: qué tiene cada una y qué falta.
//   npm run estado          → tabla en la consola
//   npm run estado -- --md  → además escribe ESTADO-EQUIPOS.md en la raíz del proyecto
// Lee los archivos de src/data/clubes/<slug>.ts como texto (no necesita compilar nada).
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const dir = join(raiz, 'src/data/clubes');
const equiposTs = await readFile(join(raiz, 'src/data/equipos.ts'), 'utf8');
const creditos = JSON.parse(await readFile(join(dir, 'creditos.json'), 'utf8'));

const clubes = [...equiposTs.matchAll(/e\('([a-z0-9-]+)', '([^']+)', '[A-Z0-9]+', '(laliga|hypermotion)'/g)]
  .map(([, slug, nombre, liga]) => ({ slug, nombre, liga }));
const orden = { laliga: 0, hypermotion: 1 };
clubes.sort((a, b) => orden[a.liga] - orden[b.liga] || a.nombre.localeCompare(b.nombre, 'es'));

const tiene = (lineas, clave) => lineas.some((l) => new RegExp(`^\\s*${clave}:\\s*[\\[{'\`]`).test(l) && !/^\s*[a-z]+:\s*\[\s*\]/.test(l));
const archivos = new Set(await readdir(dir));
const filas = [];
for (const c of clubes) {
  if (!archivos.has(`${c.slug}.ts`)) { filas.push({ ...c, estado: 'sin archivo' }); continue; }
  const txt = await readFile(join(dir, `${c.slug}.ts`), 'utf8');
  const lineas = txt.split('\n').filter((l) => !l.trim().startsWith('//'));
  const estado = /estado:\s*'([a-z-]+)'/.exec(txt)?.[1] ?? 'pendiente';
  const jugadores = lineas.filter((l) => /^\s*J\(/.test(l)).length;
  filas.push({
    ...c, estado,
    frase: tiene(lineas, 'frase'), plantilla: jugadores, palmares: tiene(lineas, 'palmares'), goleadores: tiene(lineas, 'goleadores'),
    records: tiene(lineas, 'records'), noticias: tiene(lineas, 'noticias'),
    estadio: lineas.some((l) => /foto:\s*\{\s*base/.test(l)),
    equipaciones: lineas.filter((l) => /tipo:\s*'(local|visitante|tercera)'/.test(l)).length,
  });
}

const si = (v) => (v ? '✔' : '·');
const cab = ['#', 'Club', 'Liga', 'Estado', 'Frase', 'Plant.', 'Palm.', 'Gol.', 'Rec.', 'Not.', 'Estadio', 'Equip.'];
const celdas = filas.map((f, i) => [String(i + 1), f.nombre, f.liga === 'laliga' ? 'EA SPORTS' : 'HYPERMOTION', f.estado, si(f.frase), f.plantilla ? String(f.plantilla) : '·',
  si(f.palmares), si(f.goleadores), si(f.records), si(f.noticias), si(f.estadio), f.equipaciones ? `${f.equipaciones}/3` : '·']);
const ancho = cab.map((h, i) => Math.max(h.length, ...celdas.map((c) => c[i].length)));
const fila = (c) => c.map((x, i) => x.padEnd(ancho[i])).join('  ');
console.log([fila(cab), ancho.map((a) => '-'.repeat(a)).join('  '), ...celdas.map(fila)].join('\n'));
const cuenta = (e) => filas.filter((f) => f.estado === e).length;
console.log(`\ncompletas: ${cuenta('completa')} · en revisión: ${cuenta('en-revision')} · pendientes: ${cuenta('pendiente')} · total: ${filas.length}`);

if (process.argv.includes('--md')) {
  const md = [`# Estado de las fichas de club`, '', `Generado con \`npm run estado -- --md\`. Orden de trabajo: LALIGA EA SPORTS y luego HYPERMOTION, por orden alfabético.`, '',
    `| ${cab.join(' | ')} |`, `| ${cab.map(() => '---').join(' | ')} |`, ...celdas.map((c) => `| ${c.join(' | ')} |`), '',
    `Completas: ${cuenta('completa')} · en revisión: ${cuenta('en-revision')} · pendientes: ${cuenta('pendiente')} · total: ${filas.length}`, ''].join('\n');
  await writeFile(join(raiz, 'ESTADO-EQUIPOS.md'), md);
  console.log('Escrito ESTADO-EQUIPOS.md');
}
