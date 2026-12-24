const Figuras = (() => {
  const E = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, R = (a, b, c, d) => (x, y) => x >= a && x < c && y >= b && y < d;
  const P = (...p) => (x, y) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, e] = p[j]; if (b > y !== e > y && x < (c - a) * (y - b) / (e - b) + a) d = !d; } return d; };
  const e_ = (...f) => (x, y) => f.every(g => g(x, y)), ou = (...f) => (x, y) => f.some(g => g(x, y)), nao = f => (x, y) => !f(x, y);
  const corpoCopo = P([-10, -29], [10, -29], [8, 0], [-8, 0]), corpoCaneca = R(-12, -23, 9, 0), alca = e_(E(10, -12, 8, 8), nao(E(10, -12, 4, 4)), (x) => x > 8);
  const perfil = y => y > -3 ? 7 : y > -21 ? 7 + 6 * Math.sin((y + 3) / -18 * Math.PI) : 5 + (y < -24 ? 2 : 0), corpoVaso = (x, y) => y < 0 && y >= -27 && Math.abs(x) <= perfil(y);
  const flor = ou(E(0, -44, 3, 3), E(-5, -42, 3.4, 3), E(5, -42, 3.4, 3), E(-3, -47, 3.4, 3), E(3, -47, 3.4, 3), E(0, -39, 3.4, 3));
 
  const D = {
    copo: { contorno: '#33505e', f: [[corpoCopo, '#9cc4cc'], [e_(corpoCopo, (x, y) => y > -17), '#6fa9bb'], [e_(corpoCopo, (x, y) => y > -18.5 && y < -16), '#d4eef0'], [P([-7.5, -26], [-5, -26], [-4.5, -4], [-6, -4]), '#eefaf8'], [e_(corpoCopo, R(-20, -30, 20, -27)), '#e2f4f3'], [R(-8, -3, 8, 0), '#4d8396']] },
    caneca: { contorno: '#4a2a22', f: [[alca, '#d9a441'], [corpoCaneca, '#e3b250'], [R(-12, -23, -8, 0), '#b9822f'], [R(-12, -14, 9, -8), '#f3e7c8'], [R(-12, -23, 9, -20), '#f0cd7c'], [R(-10, -22, 7, -20), '#4b2c20'], [R(4, -20, 6, -2), '#f0cd7c']] },
    vaso: { contorno: '#3d211f', f: [[R(-1, -40, 1, -26), '#5d7c4e'], [ou(E(-5, -32, 4.5, 2), E(5, -35, 4.5, 2)), '#6f9159'], [flor, '#e58a9a'], [E(0, -43.5, 2.3, 2.3), '#f4d580'], [corpoVaso, '#b8604a'], [e_(corpoVaso, (x, y) => x < -5), '#8c4439'], [e_(corpoVaso, (x, y) => x > 3 && x < 7 && y > -19 && y < -8), '#dc8a6b'], [e_(corpoVaso, (x, y) => y > -15 && y < -11), '#efd3a6'], [e_(corpoVaso, R(-20, -27, 20, -24)), '#dc8a6b']] },
    retrato: { contorno: '#3a221c', f: [[R(-14, -34, 14, 0), '#8c5a36'], [R(-14, -34, 14, -31), '#b67a48'], [R(-10, -30, 10, -4), '#f0e6cf'], [R(-8, -28, 8, -6), '#8fb3bd'], [E(0, -7, 7, 7), '#d98a4e'], [e_(E(0, -7, 7, 7), R(-9, -6, 9, 0)), '#8c5a36'], [E(0, -17, 5.6, 5.4), '#e0b48c'], [e_(E(0, -18.5, 6.4, 5.6), (x, y) => y < -18), '#5a3527'], [ou(R(-3, -17, -1.4, -15.4), R(1.4, -17, 3, -15.4)), '#3a221c'], [P([4, -28], [8, -28], [-3, -6], [-7, -6]), '#c5dcdd'], [R(-10, -4, 10, 0), '#8c5a36']] },
    controle: { contorno: '#1d1a26', f: [[P([-6, -31], [6, -31], [8, 0], [-8, 0]), '#5b5a6e'], [P([4, -31], [6, -31], [8, 0], [5.5, 0]), '#85849a'], [E(-2.4, -27, 1.9, 1.8), '#e2564a'], ...[-22, -17.5, -13].flatMap(y => [-3.8, 0, 3.8].map(x => [E(x, y, 1.4, 1.4), '#dcdbe6'])), [E(0, -6, 3.8, 3), '#a9a8bd'], [E(0, -6, 1.6, 1.3), '#5b5a6e']] },
    rolo: { contorno: '#6b6470', f: [[R(-12, -21, 12, -4), '#f1ece2'], [E(0, -4, 12, 4), '#f1ece2'], [R(-12, -21, -7, -3), '#cfc8c4'], [R(7, -17, 12, 1), '#fffaf0'], [e_(R(-7, -14, 7, -12.6), x => ((x + 50) | 0) % 3 !== 0), '#cfc8c4'], [E(0, -21, 12, 4.6), '#fffaf0'], [E(0, -21, 5.4, 2.3), '#b98a58'], [E(0, -20.6, 3.6, 1.4), '#4b352b']] },
  };
  const anel = (cy, rx, ry, g) => e_(E(0, cy, rx, ry), nao(E(0, cy, rx - g, ry - g * .62))), pena = (x, a, h) => { const c = Math.cos(a), s = Math.sin(a), f = l => (X, Y) => { const u = X - x, v = Y + 21, k = u * c + v * s, m = -u * s + v * c; return E(0, -h / 2, l, h / 2)(k, m); }; return [f(4.6), f(1)]; };
  const [p1, r1] = pena(-1, -.62, 21), [p2, r2] = pena(1, .62, 21), [p3, r3] = pena(0, 0, 26), bola = E(0, -13, 13, 13), corpoRato = ou(E(2, -9, 13, 9), P([-19, -6], [-7, -16], [-5, -1])), corpoPeixe = ou(E(-3, -12, 13.5, 9.5), P([7, -12], [18, -22], [15, -12], [18, -2]));
  Object.assign(D, {
    ratinho: { contorno: '#2b2d3d', f: [[e_(E(13, -16, 6, 9), nao(E(12, -16, 4.2, 7)), (x) => x > 10), '#e58a9a'], [corpoRato, '#a9adbd'], [e_(corpoRato, (x, y) => y > -5), '#81859a'], [e_(corpoRato, (x, y) => y < -14 && x > 0), '#c9ccd8'], [E(-3, -18, 5.4, 5.4), '#a9adbd'], [E(-3, -18, 3.2, 3.4), '#e58a9a'], [E(-18, -7, 1.9, 1.9), '#e0596a'], [E(-11, -10, 1.7, 1.9), '#1d1a26'], [ou(R(4, -13, 5.2, -4), R(2.6, -11.6, 6.6, -10.4), R(2.6, -7.6, 6.6, -6.4)), '#5a5e74']] },
    novelo: { contorno: '#5a1f33', f: [[bola, '#d8607a'], [e_(bola, (x, y) => ((x + y + 60) % 6 + 6) % 6 < 1.5), '#a83f5c'], [e_(E(3, -16, 9, 7), (x, y) => ((x - y * .9 + 60) % 5 + 5) % 5 > 1.4), '#ee8fa0'], [e_(E(-6, -7, 7, 6), (x, y) => ((y * 1.3 - x * .4 + 60) % 5 + 5) % 5 > 1.6), '#c44f6b'], [R(4, -2, 18, -.4), '#ee8fa0'], [R(16, -4, 18, -.4), '#ee8fa0']] },
    guizo: { contorno: '#4d3312', f: [[ou(E(-5, -27, 5, 3.4), E(5, -27, 5, 3.4)), '#d9483e'], [E(0, -26, 2.4, 2.4), '#a83232'], [E(0, -12, 12, 12), '#e8b63f'], [e_(E(0, -12, 12, 12), nao(E(2, -14, 11, 11))), '#b57f24'], [E(4, -18, 3.4, 2.6), '#fff0b8'], [R(-12, -13.5, 12, -11), '#b57f24'], [E(0, -6, 2.6, 2.6), '#3a2412'], [R(-.9, -6, .9, 0), '#3a2412']] },
    peixe: { contorno: '#5a2a1c', f: [[corpoPeixe, '#ee8f45'], [e_(corpoPeixe, (x, y) => y > -8), '#cc6a30'], [e_(corpoPeixe, ou(R(-4, -30, -1, 0), R(2, -30, 5, 0), R(14, -30, 16, 0))), '#f8e3bd'], [P([-6, -20], [3, -26], [4, -19]), '#cc6a30'], [ou(P([-13, -16], [-12, -17], [-8, -13], [-9, -12]), P([-9, -17], [-8, -16], [-12, -12], [-13, -13])), '#2e1a18']] },
    penas: { contorno: '#2c2433', f: [[R(-1.3, -22, 1.4, 0), '#c99a63'], [p1, '#ec6f9a'], [r1, '#fbd0de'], [p2, '#7fc46a'], [r2, '#dcf2c8'], [p3, '#f4c84e'], [r3, '#fff2c0'], [E(0, -21, 3.2, 3.2), '#d9483e'], [E(-1, -22, 1, 1), '#ffb3a0'], [R(-3, -3, 3, 0), '#8a5f38']] },
 
    mola: { contorno: '#3b2336', f: [[(x, y) => Math.abs(x) <= 10.5 && y < -1 && y > -30, '#5d2f4c'], ...['#c07ad0', '#86c45c', '#f6dc58', '#f3a43c', '#e8574f'].flatMap((c, i) => { const y0 = -3 - i * 6.2, faixa = (x, y) => { const m = y - y0 + (x / 12.5) ** 2 * 2.6 - 1; return Math.abs(x) <= 12.5 - (Math.abs(m) > 1.4 ? 1 : 0) && Math.abs(m) <= 2.2; }; return [[faixa, c], [e_(faixa, (x, y) => x > -8 && x < -2 && y - y0 + (x / 12.5) ** 2 * 2.6 - 1 < -.7), '#fff3cf']]; }), [e_(E(0, -29.5, 11, 3), nao(E(0, -29.3, 7, 1.4))), '#e8574f'], [E(0, -29.3, 7, 1.4), '#5d2f4c']] },
  });
 
  const corpoCacto = ou(E(0, -22, 7, 13), e_(E(-10, -23, 4, 7)), R(-10, -20, -4, -15), E(10, -27, 4, 7), R(4, -24, 10, -19)), vasoCacto = P([-9, -11], [9, -11], [7, 0], [-7, 0]), corpoPepino = ou(E(0, -7, 17, 6), E(-12, -8, 6, 5.4), E(12, -8, 6, 5.4)), frasco = ou(R(-8, -20, 8, 0), P([-8, -20], [8, -20], [3, -27], [-3, -27]));
  Object.assign(D, {
    cacto: { contorno: '#3a1420', f: [[corpoCacto, '#3f8a5a'], [e_(corpoCacto, (x, y) => x < -3 && x > -8), '#2f6b4a'], [e_(corpoCacto, (x, y) => ((x + 40) % 5 + 5) % 5 < 1.2 && ((y + 60) % 6 + 6) % 6 < 2.2), '#f6f1d8'], [ou(E(0, -36, 4.6, 3), E(-3, -38, 2.4, 2.4), E(3, -38, 2.4, 2.4)), '#e2476a'], [E(0, -37, 1.6, 1.4), '#f7d08a'], [vasoCacto, '#c25a3a'], [e_(vasoCacto, x => x < -4), '#94402c'], [R(-10, -13, 10, -9), '#dc7a52']] },
    borrifador: { contorno: '#3a1420', f: [[frasco, '#5aa9d6'], [e_(frasco, (x, y) => y > -13), '#3579b0'], [e_(frasco, x => x < -5), '#2c628f'], [e_(frasco, (x, y) => x > 3.5 && x < 6 && y > -18 && y < -3), '#c9ecf6'], [R(-3, -32, 4, -26), '#f3ede0'], [R(-13, -38, 7, -32), '#f3ede0'], [R(-15, -37, -12, -33), '#d9483e'], [P([-10, -32], [-6, -32], [-4, -25], [-7, -25]), '#d9483e'], [R(-13, -34, 7, -32), '#c9bfae'], [E(-15, -30, 1.3, 1.6), '#bfe6f3'], [E(0, -8, 3.4, 3.4), '#e8f6fa']] },
    pepino: { contorno: '#3a1420', f: [[corpoPepino, '#3f7d3a'], [e_(corpoPepino, (x, y) => y > -5), '#2b5a30'], [e_(corpoPepino, (x, y) => y < -9.5 && ((x + 60) % 7 + 7) % 7 < 4.4), '#74ad52'], [e_(corpoPepino, (x, y) => ((x * 1.3 + 60) % 6 + 6) % 6 < 1.4 && ((y + x * .6 + 60) % 5 + 5) % 5 < 1.3), '#b9d98a'], [E(17.5, -9, 2, 2), '#e8c94e'], [E(-18, -9, 1.6, 1.6), '#8a6a3a']] },
  });
  const feitas = {}, novo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
 
  function figura(nome, s) {
    s = Math.max(.12, Math.round(s * 28) / 28); const k = nome + s; if (feitas[k]) return feitas[k];
    const px = Math.ceil(21 * s) + 2, py = Math.ceil(50 * s) + 2, w = px * 2, h = py + 3, c = novo(w, h), g = c.getContext('2d'), cor = Array(w * h).fill(null), d = D[nome];
    for (const [f, tinta] of d.f) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (f((i - px + .5) / s, (j - py + .5) / s)) cor[j * w + i] = tinta;
    const tem = (i, j) => i >= 0 && j >= 0 && i < w && j < h && cor[j * w + i];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const cheio = tem(i, j), perto = tem(i - 1, j) || tem(i + 1, j) || tem(i, j - 1) || tem(i, j + 1); if (cheio || perto) { g.fillStyle = cheio ? cor[j * w + i] : d.contorno; g.fillRect(i, j, 1, 1); } }
    return feitas[k] = { c, x: px, y: py, s };
  }
 
  function cacos(nome, s, n, sorte = Math.random, so = null) {
    const f = figura(nome, s), g = f.c.getContext('2d').getImageData(0, 0, f.c.width, f.c.height), w = g.width, pts = []; for (let j = 0; j < g.height; j++) for (let i = 0; i < w; i++) if (g.data[(j * w + i) * 4 + 3] && (!so || so((i - f.x) / s, (j - f.y) / s))) pts.push([i, j]);
    const sem = Array.from({ length: n }, () => pts[sorte() * pts.length | 0]), grupos = sem.map(() => []); for (const p of pts) { let m = 0, md = 1e9; sem.forEach(([a, b], k) => { const d = (a - p[0]) ** 2 + (b - p[1]) ** 2; if (d < md) { md = d; m = k; } }); grupos[m].push(p); }
    return grupos.filter(q => q.length).map(q => { const x0 = Math.min(...q.map(p => p[0])), y0 = Math.min(...q.map(p => p[1])), x1 = Math.max(...q.map(p => p[0])), y1 = Math.max(...q.map(p => p[1])), c = novo(x1 - x0 + 1, y1 - y0 + 1), t = c.getContext('2d'); for (const [i, j] of q) { const o = (j * w + i) * 4; t.fillStyle = `rgb(${g.data[o]},${g.data[o + 1]},${g.data[o + 2]})`; t.fillRect(i - x0, j - y0, 1, 1); } return { c, x: (x0 + x1) / 2 - f.x, y: (y0 + y1) / 2 - f.y }; });
  }
  return { figura, cacos, nomes: Object.keys(D) };
})();
