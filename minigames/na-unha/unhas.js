const Unhas = (() => {
 
  function tres({ trechos, passada: p }, f) {
    const nx = -Math.sin(p.rumo), ny = Math.cos(p.rumo), em = Math.abs(Math.cos(p.rumo)) > .7;
    for (const [a, b] of trechos) for (const k of [-1, 0, 1]) { const antes = p.unhas?.[k + 1] || [a[0] + nx * 5 * k + Math.cos(p.rumo) * (k ? 4 : 0), a[1] + ny * 5 * k + Math.sin(p.rumo) * (k ? 4 : 0)], ja = [b[0] + nx * 5 * k, b[1] + ny * 5 * k]; (p.unhas ||= [])[k + 1] = ja; linha(...antes, ...ja, (x, y) => { x = Math.round(x); y = Math.round(y); if (y >= -6) f(x, y, em, k); }); }
  }
  const risco = (fundo, luz, dentro, chance) => r => tres(r, (x, y, em) => { marca(fundo, x, y, em ? 1 : 2, em ? 2 : 1); const s = sorte(); if (s < .8) marca(luz, em ? x : x + 2, em ? y + 2 : y); if (s < .1) marca(dentro, x, y, 2, 1); else if (s > .96) marca(luz, x + (s > .98 ? 2 : -2), y - 1, 1, 2); chance?.(x, y); });
  const cruz = (cor, x, y, n = 1) => { marca(cor, x - n, y, n * 2 + 1, 1); marca(cor, x, y - n, 1, n * 2 + 1); };
 
  function meio({ trechos, passada: p }, f) { for (const [a, b] of trechos) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d); for (let i = 1; i <= n; i++) { p.corrido = (p.corrido || 0) + d / n; f(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, p.corrido, p); } } }
  const FIO_LA = ['#f08d72', '#d9483e'], noFio = (x, y, d) => { marca('#5b1a1f', x + 1, y + 2, 2, 1); marca(FIO_LA[(d / 4 | 0) % 2], x, y, 2, 2); };
 
  function pata(x, y, rumo, lado, f, cresce = 1) {
    const c = Math.cos(rumo), s = Math.sin(rumo), ox = x - s * 5 * lado, oy = y + c * 5 * lado, D = [[-2.8, 0, 3.4, 4.6], [1.6, -6.4, 2, 1.6], [5.4, -2.6, 2.3, 1.7], [5.4, 2.6, 2.3, 1.7], [1.6, 6.4, 2, 1.6]];
    for (let j = -11; j <= 11; j++) for (let i = -11; i <= 11; i++) { const u = i * c + j * s, v = -i * s + j * c; let m = 9; for (const [a, b, r, q] of D) m = Math.min(m, ((u - a) / (r * cresce)) ** 2 + ((v - b) / (q * cresce)) ** 2); if (m < 1) f(m, Math.round(ox) + i, Math.round(oy) + j); }
  }
  const SECO = ['#6b4529', '#4a2f1d'];
  function pegada(x, y, rumo, lado) { pata(x, y, rumo, lado, (m, a, b) => marca(m < .3 ? SECO[0] : SECO[1], a, b)); const ox = x - Math.sin(rumo) * 5 * lado, oy = y + Math.cos(rumo) * 5 * lado; for (let i = 0; i < 3; i++) marca('#5c3b25', ox + entre(-9, 9), oy + entre(-9, 9), 1 + (sorte() * 2 | 0), 1); }
 
  let frescas = []; const SECA = .7, MOLHADO = [['#a8713f', '#6e4526', '#e9c79a'], ['#8f5f37', '#5d3a21', '#c99d6c'], ['#7c5130', '#52341f', null]];
  function pisa(p, x, y, some) { if (p.dx !== undefined) p.rumoPe = Math.atan2(y - p.dy, x - p.dx); const rumo = some ? p.rumoPe ?? Math.PI / 2 : p.rumo; p.lado = -(p.lado || 1); if (!some) pegada(x, y, rumo, p.lado); frescas.push({ x, y, rumo, lado: p.lado, some, t: 0, gotas: Array.from({ length: 5 }, (_, i) => [rumo + (i - 2) * 1.15 + entre(-.4, .4), entre(9, 17), i % 2 + 1]) }); if (frescas.length > 40) frescas.shift(); }
  function pegadasFrescas(g) {
    for (const p of frescas) { const k = p.t / SECA, tom = MOLHADO[k < .35 ? 0 : k < .7 ? 1 : 2], ox = p.x - Math.sin(p.rumo) * 5 * p.lado, oy = p.y + Math.cos(p.rumo) * 5 * p.lado; if (p.some) q.globalAlpha = Math.min(1, (1 - k) * 2);
      pata(p.x, p.y, p.rumo, p.lado, (m, a, b) => R(m < .42 ? tom[0] : tom[1], cx0 + a, cy0 + b, 1, 1), p.t < .06 ? 1.25 : 1); if (tom[2]) { R(tom[2], Math.round(cx0 + ox) - 1, Math.round(cy0 + oy) - 2, 2, 1); R(tom[2], Math.round(cx0 + ox) - 2, Math.round(cy0 + oy) - 1, 1, 1); }
      if (k < .8) for (const [a, r, l] of p.gotas.slice(0, 3 + g)) { const e = Math.min(1, p.t / .14), v = 4 + (r + g - 4) * (1 - (1 - e) ** 2); R(tom[1], Math.round(cx0 + ox + Math.cos(a) * v), Math.round(cy0 + oy + Math.sin(a) * v), l, l); } q.globalAlpha = 1; }
  }
 
  function trilha(rastro, f) { for (let i = 1; i < rastro.length; i++) { const a = rastro[i - 1], b = rastro[i]; if (a.p !== b.p) continue; const n = i + 1 < rastro.length && rastro[i + 1].p === b.p ? rastro[i + 1] : b, m = i > 1 && rastro[i - 2].p === a.p ? rastro[i - 2] : a; f(a, b, Math.atan2(b.y - m.y, b.x - m.x), Math.atan2(n.y - a.y, n.x - a.x), 1 - b.t / VIDA_RASTRO); } }
  const garras = (borda, forte, fraco, extra) => (rastro, g) => {
    for (const fundo of [true, false]) trilha(rastro, (a, b, u, v, f) => { const largo = (f > .55 ? 2 : 1) + (f > .25 ? g >> 1 : 0) + (g > 2 && f > .6 ? 1 : 0); for (const k of [-1, 0, 1]) { const o = (5 + g * .7) * k * (.55 + .45 * f); q.globalAlpha = fundo ? .55 * f : 1; linha(cx0 + a.x - Math.sin(u) * o, cy0 + a.y + Math.cos(u) * o, cx0 + b.x - Math.sin(v) * o, cy0 + b.y + Math.cos(v) * o, (x, y) => R(fundo ? borda : f > .35 ? forte : fraco, Math.round(x) + (fundo ? 1 : 0), Math.round(y) + (fundo ? 2 : 0), largo, largo)); } });
    q.globalAlpha = 1; extra?.(rastro, g);
  };
  const faisca = (cor, x, y, n) => { R(cor, x - n, y, n * 2 + 1, 1); R(cor, x, y - n, 1, n * 2 + 1); };
  const L = {
    casa: { sons: ['unha1', 'unha2', 'unha3'], marca: risco('#33454f', '#c3d2cf', '#efe4cb'), rastro: garras('#2e2320', '#ffffff', '#cfe0df') },
    esmalte: { sons: ['esmalte'], marca: risco('#a8305f', '#ffb7d0', '#ffe3ec', (x, y) => { if (sorte() < .018) cruz('#ffffff', x, y); }),
      rastro: garras('#6e1c40', '#ff7fb0', '#f9b9d0', rastro => trilha(rastro, (a, b, u, v, f) => { const k = (b.x * 7 + b.y * 3 | 0) % 5; if (k < 2 && f > .2) faisca('#ffffff', Math.round(cx0 + b.x + (k ? 6 : -6)), Math.round(cy0 + b.y - 3), f > .6 ? 2 : 1); })) },
    la: { sons: ['la'], marca: r => meio(r, (x, y, d, p) => { const v = d * .42, nx = -Math.sin(p.rumo), ny = Math.cos(p.rumo), w = 5 * Math.min(1, d / 14), X = x + nx * Math.sin(v) * w + Math.cos(p.rumo) * Math.cos(v) * w, Y = y + ny * Math.sin(v) * w + Math.sin(p.rumo) * Math.cos(v) * w; if (p.fioEm) linha(...p.fioEm, X, Y, (a, b) => noFio(a, b, d)); p.fioEm = [X, Y]; }),
      solta(p) { if (!p.fioEm) return; const [x, y] = p.fioEm, n = Math.min(entre(20, 44), cA - 4 - y); for (let i = 0; i < n; i++) noFio(x + Math.sin(i * .22) * Math.min(3, i * .2), y + i, i); if (n > 8) for (const k of [-2, 0, 2]) marca(FIO_LA[0], x + Math.sin(n * .22) * 3 + k, y + n, 1, 3); }, 
      rastro(rastro, g) { for (const fundo of [true, false]) { let d = 0, antes = null, dono = null; trilha(rastro, (a, b, u, v, f) => { if (dono !== b.p) { dono = b.p; antes = null; d = 0; } const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2)); for (let i = 1; i <= n; i++) { d += 2; const w = (5 + g) * (.4 + .6 * f), X = cx0 + a.x + (b.x - a.x) * i / n - Math.sin(v) * Math.sin(d * .42) * w + Math.cos(v) * Math.cos(d * .42) * w, Y = cy0 + a.y + (b.y - a.y) * i / n + Math.cos(v) * Math.sin(d * .42) * w + Math.sin(v) * Math.cos(d * .42) * w; if (antes) linha(...antes, X, Y, (x, y) => R(fundo ? '#5b1a1f' : FIO_LA[(d / 6 | 0) % 2], Math.round(x) + (fundo ? 1 : 0), Math.round(y) + (fundo ? 2 : 0), 2 + (g > 1), 2 + (g > 1))); antes = [X, Y]; } }); } } },
    barro: { sons: ['barro'], marca: r => meio(r, (x, y, d, p) => { if (d >= (p.pe || 3)) { p.pe = (p.pe || 3) + 17; pisa(p, x, y); } }),
      noPapel(p, x, y) { if (p.dx === undefined) { p.dx = x; p.dy = y; } if (Math.hypot(x - p.dx, y - p.dy) > 17) { pisa(p, x, y, true); p.dx = x; p.dy = y; } },
      vivo: () => frescas.length > 0, passa(s) { for (const p of frescas) p.t += s; frescas = frescas.filter(p => p.t < SECA); }, limpa() { frescas = []; }, rastro: (rastro, g) => pegadasFrescas(g) },
    laser: { sons: ['chispa'], marca: r => meio(r, (x, y, d, p) => { 
        x = Math.round(x); y = Math.round(y); const l = 2 + (sorte() * 3 | 0); marca('#7d6450', x - l, y - l + 1, l * 2 + 1, l * 2 - 1); marca('#4f382c', x - 2, y - 2, 5, 4); (p.queima ||= []).push([x, y]); const q0 = p.queima; for (const [a, b] of q0.slice(-6)) marca('#1f1716', a - 1, b - 1, 3, 2);
        const b = q0.at(-8); if (b && q0.length % 3 === 0) { marca('#e8602c', b[0], b[1]); if (sorte() < .4) marca('#ffc46b', b[0] + 1, b[1]); } if (sorte() < .12) marca('#5b463a', x + entre(-7, 7), y + entre(-7, 7), 2, 1); }),
      rastro(rastro, g) { for (const [c, w] of [['#7a1016', 3], ['#ff3a34', 2], ['#ffe2d2', 0]]) trilha(rastro, (a, b, u, v, f) => { const k = w ? Math.max(1, Math.round((w + g * .6) * f)) : f > .3 ? 1 + (g > 2) : 0; if (k) linha(cx0 + a.x, cy0 + a.y, cx0 + b.x, cy0 + b.y, (x, y) => R(c, Math.round(x) - (k >> 1), Math.round(y) - (k >> 1), k, k)); }); const u = rastro.at(-1); if (u && u.t < .06) ponto(cx0 + u.x, cy0 + u.y, 5 + g); } },
    madrugada: { sons: ['madruga'], marca: risco('#1c2150', '#6f7cc9', '#2f387c', (x, y) => { const s = sorte(); if (s < .03) cruz('#ffeeb0', x + entre(-5, 5), y + entre(-5, 5)); else if (s < .07) marca('#ffeeb0', x + entre(-6, 6), y + entre(-6, 6)); }),
      rastro: garras('#0f1233', '#3b479f', '#7683cf', (rastro, g) => trilha(rastro, (a, b, u, v, f) => { const k = (b.x * 13 + b.y * 7 | 0) % 7; if (k < 3 + g) faisca(k % 2 ? '#ffffff' : '#ffe79a', Math.round(cx0 + b.x + (k - 3) * 4), Math.round(cy0 + b.y + (1 - f) * 34 + (k % 3) * 3), f > .4 ? 1 : 0); })) },
  };
  function ponto(x, y, r) { x = Math.round(x); y = Math.round(y); for (const [c, k, a] of [['#ff5a4a', r + 4, .22], ['#ff4238', r + 1, .4], ['#ff2b2b', r - 2, 1], ['#fff0e6', Math.max(1, r - 4), 1]]) { q.globalAlpha = a; for (let j = -k; j <= k; j++) { const w = Math.round(Math.sqrt(k * k - j * j)); R(c, x - w, y + j, w * 2 + 1, 1); } } q.globalAlpha = 1; }
 
  const tresMini = (x, y, a, b) => { for (const k of [0, 5, 10]) for (let i = 0; i < 12; i++) { const X = x + k + 2 - (i >> 2), Y = y + 1 + i; R(b, X + 1, Y + 1, 2, 1); R(a, X, Y, i > 1 && i < 10 ? 2 : 1, 1); } };
  const MINI = {
    casa: (x, y) => tresMini(x, y, '#ffffff', '#33454f'), esmalte: (x, y) => { tresMini(x, y, '#ff7fb0', '#6e1c40'); faisca('#ffffff', x + 12, y + 3, 1); faisca('#ffffff', x + 2, y + 11, 1); },
    la: (x, y) => { for (const f of [1, 0]) for (let i = 0; i < 44; i++) { const v = i * .36, X = Math.round(x + 1 + i * .25 + Math.sin(v) * 2.4), Y = Math.round(y + 6 + Math.cos(v) * 4 + i * .04); R(f ? '#5b1a1f' : FIO_LA[(i >> 2) % 2], X + f, Y + f, 2, 2); } },
    barro: (x, y) => { for (const [a, b, r, s] of [[7, 10, 4, 3.4], [2, 6, 1.8, 2.1], [5.4, 3, 1.8, 2.2], [9, 3, 1.8, 2.2], [12.4, 6, 1.8, 2.1]]) for (let j = 0; j < 15; j++) for (let i = 0; i < 15; i++) if (((i - a) / r) ** 2 + ((j - b) / s) ** 2 <= 1.05) R(j > b ? '#5c3b25' : '#8f6240', x + i, y + j, 1, 1); },
    laser: (x, y) => { for (let i = 0; i < 10; i++) { R('#241a18', x + i, y + 13 - i, 2, 2); if (i % 4 === 1) R('#ff8a4a', x + i, y + 13 - i, 1, 1); } for (const [c, k] of [['#b3202a', 4], ['#ff3a34', 3], ['#fff0e6', 1]]) for (let j = -k; j <= k; j++) { const w = Math.round(Math.sqrt(k * k - j * j)); R(c, x + 10 - w, y + 4 + j, w * 2 + 1, 1); } },
    madrugada: (x, y) => { tresMini(x, y, '#3b479f', '#0f1233'); faisca('#ffe79a', x + 3, y + 3, 1); faisca('#ffffff', x + 12, y + 8, 1); R('#ffe79a', x + 7, y + 12, 1, 1); },
  };
  return { L, MINI, ponto, faisca };
})();
const VIDA_RASTRO = .15;
