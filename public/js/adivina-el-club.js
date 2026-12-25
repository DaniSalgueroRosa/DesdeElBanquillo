/* Adivina el club: pistas que van de lo más difícil a lo más fácil; cada fallo destapa una más. Club del día (misma semilla para todos) o al azar. */
(function () {
  var J = window.DEBJ; if (!J) return;
  var clubes = J.datos('jg-datos'); if (!clubes || !clubes.length) return;
  var cont = document.getElementById('jg-juego'); if (!cont) return;
  var st = null;
  /* El enlace a la ficha sale de un <a> oculto que genera el servidor (vale también abriendo web/ desde el disco). */
  function fichaHref(slug) { var a = document.querySelector('a[data-ficha-base]'); return a ? a.getAttribute('href').replace('barcelona/', slug + '/') : '#'; }

  function menu() {
    J.vaciar(cont);
    var r = J.leer('club', { jugadas: 0, ganadas: 0, diario: {} });
    var hoy = J.hoy(), h = r.diario && r.diario[hoy];
    cont.appendChild(J.el('p', { class: 'jg-r' }, ['Partidas: ' + r.jugadas + ' · Acertadas: ' + r.ganadas]));
    cont.appendChild(J.el('p', { class: 'jg-txt', text: 'Te damos una pista y tienes que adivinar el club. Cada fallo destapa otra pista más fácil. Cuantas menos uses, mejor.' }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn', type: 'button', text: h ? 'Club del día (' + h + ')' : 'Club del día', onclick: function () { empezar(true); } }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn jg-btn--sec', type: 'button', text: 'Club al azar', onclick: function () { empezar(false); } }));
  }

  function empezar(diario) {
    var c = diario ? clubes[J.hash('club|' + J.hoy()) % clubes.length] : clubes[Math.floor(Math.random() * clubes.length)];
    st = { c: c, diario: diario, n: 1, fallos: [], fin: false };
    pintar();
  }

  function pintar(msg) {
    J.vaciar(cont);
    var c = st.c, max = c.p.length;
    cont.appendChild(J.el('p', { class: 'jg-prog', text: (st.diario ? 'Club del día · ' : '') + 'Pista ' + Math.min(st.n, max) + ' de ' + max }));
    var ul = J.el('ul', { class: 'jg-pistas' });
    for (var i = 0; i < Math.min(st.n, max); i++) ul.appendChild(J.el('li', {}, [J.el('span', { class: 'jg-pt', text: c.p[i].t }), J.el('strong', { text: c.p[i].v })]));
    cont.appendChild(ul);
    if (st.fin) return final();
    var dl = J.el('datalist', { id: 'jg-lista' });
    clubes.map(function (x) { return x.n; }).sort().forEach(function (n) { dl.appendChild(J.el('option', { value: n })); });
    var inp = J.el('input', { id: 'jg-in', class: 'jg-in', type: 'text', list: 'jg-lista', placeholder: 'Escribe el nombre del club', autocomplete: 'off', 'aria-label': 'Tu respuesta' });
    var f = J.el('form', { class: 'jg-form' }, [inp, dl, J.el('button', { class: 'boton jg-btn', type: 'submit', text: 'Probar' })]);
    f.addEventListener('submit', function (ev) { ev.preventDefault(); probar(inp.value); });
    cont.appendChild(f);
    if (st.fallos.length) cont.appendChild(J.el('p', { class: 'jg-txt', text: 'Ya has probado: ' + st.fallos.join(', ') + '.' }));
    cont.appendChild(J.el('p', { class: 'jg-fb jg-fb--ko', 'aria-live': 'polite', text: msg || '' }));
    cont.appendChild(J.el('button', { class: 'jg-link', type: 'button', text: 'Me rindo', onclick: function () { st.fin = 'rendido'; pintar(); } }));
    inp.focus();
  }

  function probar(txt) {
    var v = J.norm(txt); if (!v) return;
    if (st.c.a.indexOf(v) >= 0) { st.fin = 'ok'; return pintar(); }
    var otro = clubes.filter(function (x) { return x.a.indexOf(v) >= 0; })[0];
    if (!otro) { return pintar('No encuentro ese club en la lista. Elige uno de los que te sugiere el cuadro.'); }
    st.fallos.push(otro.n);
    if (st.n >= st.c.p.length) { st.fin = 'fallo'; return pintar(); }
    st.n++; pintar('No es ' + otro.n + '. Te damos otra pista.');
  }

  function final() {
    var c = st.c, ok = st.fin === 'ok';
    var r = J.leer('club', { jugadas: 0, ganadas: 0, diario: {} });
    r.jugadas++; if (ok) r.ganadas++;
    if (st.diario && r.diario[J.hoy()] == null) r.diario[J.hoy()] = ok ? 'acertado en ' + st.n + (st.n === 1 ? ' pista' : ' pistas') : 'no acertado';
    J.guardar('club', r);
    cont.appendChild(J.el('div', { class: 'jg-final' }, [J.img(c.s, 96), J.el('div', {}, [
      J.el('h2', { class: 'jg-q', text: ok ? '¡Sí, es ' + c.n + '!' : 'Era ' + c.n }),
      J.el('p', { class: 'jg-txt', text: ok ? 'Lo has sacado con ' + st.n + (st.n === 1 ? ' pista.' : ' pistas.') : 'Se acabaron las pistas. A la próxima.' }),
      J.el('a', { class: 'jg-link', href: fichaHref(c.s), text: 'Ver la ficha del club' })
    ])]));
    cont.appendChild(J.el('button', { class: 'boton jg-btn', type: 'button', text: 'Otro club', onclick: function () { empezar(false); } }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn jg-btn--sec', type: 'button', text: 'Volver al menú', onclick: menu }));
  }
  menu();
})();
