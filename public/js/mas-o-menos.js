/* Más o menos: se enseña el dato de un club y hay que decir si el siguiente es mayor o menor. Se acaba al fallar; la mejor racha se guarda por modo. */
(function () {
  var J = window.DEBJ; if (!J) return;
  var modos = J.datos('jg-datos'); if (!modos) return;
  var cont = document.getElementById('jg-juego'); if (!cont) return;
  var fmt = function (m, v) { return m.id === 'fundacion' ? String(v) : new Intl.NumberFormat('es-ES', { useGrouping: 'always' }).format(v); };
  var st = null;

  function menu() {
    J.vaciar(cont);
    var r = J.leer('mom', {});
    cont.appendChild(J.el('p', { class: 'jg-txt', text: 'Elige qué comparar. Acierta cuántas veces seguidas puedes: el juego termina con el primer fallo.' }));
    var g = J.el('div', { class: 'jg-modos' });
    modos.forEach(function (m) {
      if (m.items.length < 6) return;
      g.appendChild(J.el('button', { class: 'jg-modo', type: 'button', onclick: function () { empezar(m); } }, [
        J.el('strong', { text: m.titulo }), J.el('span', { text: 'Mejor racha: ' + (r[m.id] || 0) })
      ]));
    });
    cont.appendChild(g);
  }

  function siguiente() {
    /* Un club distinto al actual y con un valor distinto (sin empates). */
    var cand = st.m.items.filter(function (x) { return x.s !== st.a.s && x.v !== st.a.v && st.vistos.indexOf(x.s) < 0; });
    if (!cand.length) { st.vistos = [st.a.s]; cand = st.m.items.filter(function (x) { return x.s !== st.a.s && x.v !== st.a.v; }); }
    st.b = cand[Math.floor(Math.random() * cand.length)];
    st.vistos.push(st.b.s);
  }

  function empezar(m) {
    st = { m: m, racha: 0, a: m.items[Math.floor(Math.random() * m.items.length)], vistos: [], b: null };
    st.vistos.push(st.a.s); siguiente(); pintar(null);
  }

  function tarjeta(item, m, mostrar, extra) {
    var c = J.el('div', { class: 'jg-duelo' + (extra ? ' ' + extra : '') }, [
      J.img(item.s, 72),
      J.el('strong', { class: 'jg-dn', text: item.n }),
      item.x ? J.el('span', { class: 'jg-dx', text: item.x }) : null,
      J.el('span', { class: 'jg-dv', text: mostrar ? fmt(m, item.v) + (m.unidad ? ' ' + m.unidad : '') : '?' })
    ]);
    return c;
  }

  function pintar(res) {
    J.vaciar(cont);
    var m = st.m, r = J.leer('mom', {});
    cont.appendChild(J.el('p', { class: 'jg-prog', text: m.titulo + ' · Racha: ' + st.racha + ' · Mejor: ' + (r[m.id] || 0) }));
    var par = J.el('div', { class: 'jg-par' }, [tarjeta(st.a, m, true, ''), J.el('span', { class: 'jg-vs', 'aria-hidden': 'true', text: 'VS' }), tarjeta(st.b, m, res != null, res == null ? '' : (res ? 'jg-duelo--ok' : 'jg-duelo--ko'))]);
    cont.appendChild(par);
    cont.appendChild(J.el('h2', { class: 'jg-q', text: m.q.replace('{a}', st.a.n).replace('{b}', st.b.n) }));
    var acc = J.el('div', { class: 'jg-ops jg-ops--2', role: 'group' });
    if (res == null) {
      [[true, m.arriba], [false, m.abajo]].forEach(function (o) {
        acc.appendChild(J.el('button', { class: 'jg-op', type: 'button', text: o[1], onclick: function () { responder(o[0]); } }));
      });
    }
    cont.appendChild(acc);
  }

  function responder(mayor) {
    var ok = mayor ? st.b.v > st.a.v : st.b.v < st.a.v;
    var m = st.m;
    pintar(ok);
    var caja = J.el('div', { class: 'jg-resp', 'aria-live': 'polite' });
    if (ok) {
      st.racha++;
      var r = J.leer('mom', {}); if (st.racha > (r[m.id] || 0)) { r[m.id] = st.racha; J.guardar('mom', r); }
      caja.appendChild(J.el('p', { class: 'jg-fb jg-fb--ok' }, [J.el('strong', { text: '¡Correcto! ' }), st.b.n + ': ' + fmt(m, st.b.v) + (m.unidad ? ' ' + m.unidad : '') + '.']));
      var b = J.el('button', { class: 'boton jg-btn', type: 'button', text: 'Siguiente', onclick: function () { st.a = st.b; siguiente(); pintar(null); } });
      caja.appendChild(b); cont.appendChild(caja); b.focus();
    } else {
      var rr = J.leer('mom', {}); if (st.racha > (rr[m.id] || 0)) { rr[m.id] = st.racha; J.guardar('mom', rr); }
      caja.appendChild(J.el('p', { class: 'jg-fb jg-fb--ko' }, [J.el('strong', { text: 'Has fallado. ' }), st.b.n + ': ' + fmt(m, st.b.v) + (m.unidad ? ' ' + m.unidad : '') + '. Racha final: ' + st.racha + '.']));
      var b2 = J.el('button', { class: 'boton jg-btn', type: 'button', text: 'Jugar otra vez', onclick: function () { empezar(m); } });
      var b3 = J.el('button', { class: 'boton jg-btn jg-btn--sec', type: 'button', text: 'Cambiar de modo', onclick: menu });
      caja.appendChild(b2); caja.appendChild(b3); cont.appendChild(caja); b2.focus();
    }
  }
  menu();
})();
