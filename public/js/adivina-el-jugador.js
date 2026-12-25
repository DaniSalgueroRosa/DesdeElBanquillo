/* Adivina el jugador: datos de las plantillas de LALIGA EA SPORTS. Pistas de la menos a la más reveladora; el club va al final. */
(function () {
  var J = window.DEBJ; if (!J) return;
  var D = J.datos('jg-datos'); if (!D || !D.jugadores || !D.jugadores.length) return;
  var jug = D.jugadores, nombreClub = D.clubes;
  var cont = document.getElementById('jg-juego'); if (!cont) return;
  var st = null;

  function pistas(j) {
    var p = [{ t: 'Posición y nacionalidad', v: j.pos + ' · ' + j.nac }, { t: 'Edad', v: j.ed + ' años' }, { t: 'Dorsal', v: String(j.d) }];
    if (j.pr) p.push({ t: 'Procedencia', v: j.pr });
    p.push({ t: 'Club', v: nombreClub[j.s] || j.s });
    return p;
  }
  function menu() {
    J.vaciar(cont);
    var r = J.leer('jugador', { jugadas: 0, ganadas: 0, diario: {} });
    var hoy = J.hoy(), h = r.diario && r.diario[hoy];
    cont.appendChild(J.el('p', { class: 'jg-r', text: 'Partidas: ' + r.jugadas + ' · Acertadas: ' + r.ganadas }));
    cont.appendChild(J.el('p', { class: 'jg-txt', text: 'Un jugador de las plantillas de LALIGA EA SPORTS 2026/27. Empiezas con su posición y nacionalidad, y cada fallo destapa otra pista; la última es su club.' }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn', type: 'button', text: h ? 'Jugador del día (' + h + ')' : 'Jugador del día', onclick: function () { empezar(true); } }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn jg-btn--sec', type: 'button', text: 'Jugador al azar', onclick: function () { empezar(false); } }));
  }
  function empezar(diario) {
    var j = diario ? jug[J.hash('jugador|' + J.hoy()) % jug.length] : jug[Math.floor(Math.random() * jug.length)];
    st = { j: j, p: pistas(j), diario: diario, n: 1, fallos: 0, fin: false };
    pintar();
  }
  function acierta(txt, j) {
    var v = J.norm(txt); if (!v) return false;
    var nom = J.norm(j.n); if (v === nom) return true;
    var tn = nom.split(' '), tv = v.split(' ');
    if (tv.length === 1) return j.u.indexOf(v) >= 0;
    return tv.every(function (t) { return t.length >= 3 && tn.indexOf(t) >= 0; }) && tv.length >= 2;
  }
  function pintar(msg) {
    J.vaciar(cont);
    var p = st.p, max = p.length;
    cont.appendChild(J.el('p', { class: 'jg-prog', text: (st.diario ? 'Jugador del día · ' : '') + 'Pista ' + Math.min(st.n, max) + ' de ' + max }));
    var ul = J.el('ul', { class: 'jg-pistas' });
    for (var i = 0; i < Math.min(st.n, max); i++) ul.appendChild(J.el('li', {}, [J.el('span', { class: 'jg-pt', text: p[i].t }), J.el('strong', { text: p[i].v })]));
    cont.appendChild(ul);
    if (st.fin) return final();
    var dl = J.el('datalist', { id: 'jg-lista' });
    jug.map(function (x) { return x.n; }).sort().forEach(function (n) { dl.appendChild(J.el('option', { value: n })); });
    var inp = J.el('input', { id: 'jg-in', class: 'jg-in', type: 'text', list: 'jg-lista', placeholder: 'Apellido o nombre completo', autocomplete: 'off', 'aria-label': 'Tu respuesta' });
    var f = J.el('form', { class: 'jg-form' }, [inp, dl, J.el('button', { class: 'boton jg-btn', type: 'submit', text: 'Probar' })]);
    f.addEventListener('submit', function (ev) { ev.preventDefault(); probar(inp.value); });
    cont.appendChild(f);
    cont.appendChild(J.el('p', { class: 'jg-fb jg-fb--ko', 'aria-live': 'polite', text: msg || '' }));
    cont.appendChild(J.el('button', { class: 'jg-link', type: 'button', text: 'Me rindo', onclick: function () { st.fin = 'rendido'; pintar(); } }));
    inp.focus();
  }
  function probar(txt) {
    if (!J.norm(txt)) return;
    if (acierta(txt, st.j)) { st.fin = 'ok'; return pintar(); }
    st.fallos++;
    if (st.n >= st.p.length) { st.fin = 'fallo'; return pintar(); }
    st.n++; pintar('Ese no es. Te damos otra pista.');
  }
  function final() {
    var j = st.j, ok = st.fin === 'ok';
    var r = J.leer('jugador', { jugadas: 0, ganadas: 0, diario: {} });
    r.jugadas++; if (ok) r.ganadas++;
    if (st.diario && r.diario[J.hoy()] == null) r.diario[J.hoy()] = ok ? 'acertado en ' + st.n + (st.n === 1 ? ' pista' : ' pistas') : 'no acertado';
    J.guardar('jugador', r);
    cont.appendChild(J.el('div', { class: 'jg-final' }, [J.img(j.s, 96), J.el('div', {}, [
      J.el('h2', { class: 'jg-q', text: ok ? '¡Sí, es ' + j.n + '!' : 'Era ' + j.n }),
      J.el('p', { class: 'jg-txt', text: (nombreClub[j.s] || '') + ' · ' + j.pos + ' · dorsal ' + j.d + (ok ? ' · Lo has sacado con ' + st.n + (st.n === 1 ? ' pista.' : ' pistas.') : '') })
    ])]));
    cont.appendChild(J.el('button', { class: 'boton jg-btn', type: 'button', text: 'Otro jugador', onclick: function () { empezar(false); } }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn jg-btn--sec', type: 'button', text: 'Volver al menú', onclick: menu }));
  }
  menu();
})();
