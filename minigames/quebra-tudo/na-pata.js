const NaPata = (() => {
  const LARGO = 110, tela = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  const acaso = (i, l) => { const v = Math.sin(i * 127.1 + l * 311.7) * 43758.5; return v - Math.floor(v); };
  let de = null, guarda = {};
 
  function beirada(patas, k) {
    if (de !== patas) { de = patas; guarda = {}; } if (guarda['b' + k]) return guarda['b' + k];
    const p = tela(LARGO, LARGO).getContext('2d', { willReadFrequently: true }); p.drawImage(patas, k * 156, 0, LARGO, LARGO, 0, 0, LARGO, LARGO); const d = p.getImageData(0, 0, LARGO, LARGO).data;
    const cheio = (x, y) => x >= 0 && y >= 0 && x < LARGO && y < LARGO && d[(y * LARGO + x) * 4 + 3] > 99, cor = (x, y) => { const i = (y * LARGO + x) * 4; return `rgb(${d[i]},${d[i + 1]},${d[i + 2]})`; };
    const V = [[-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1]], P = []; let y = 92, x = 0, volta = 0; while (x < LARGO && !cheio(x, y)) x++;
    for (let n = 0; n < 600 && !(P.length > 40 && y >= 92 && x > 52); n++) { P.push([x, y]); for (let i = 0; i < 8; i++) { const j = (volta + i) % 8; if (cheio(x + V[j][0], y + V[j][1])) { x += V[j][0]; y += V[j][1]; volta = (j + 5) % 8; break; } } }
    const risco = new Set(); for (let y = 28; y < 42; y++) for (let x = 36; x < 68; x++) { const e = cor(x, y); if (e === cor(x, y - 1) && e === cor(x, y + 1) && e !== cor(x - 1, y) && cor(x - 1, y) === cor(x + 1, y)) risco.add(e); } 
    return guarda['b' + k] = Object.assign(P.map(([x, y], i) => {
      const a = P[Math.max(0, i - 4)], b = P[Math.min(P.length - 1, i + 4)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / h, ny = (a[0] - b[0]) / h, linha = cor(x, y), conta = {};
      for (let r = 2; r < 7; r++) for (let e = -2; e < 3; e++) { const ix = Math.round(x - nx * r - ny * e), iy = Math.round(y - ny * r + nx * e); if (cheio(ix, iy)) { const c = cor(ix, iy); if (c !== linha && !risco.has(c)) conta[c] = (conta[c] || 0) + 1; } }
      return { x, y, nx, ny, linha, pelo: Object.keys(conta).sort((a, b) => conta[b] - conta[a])[0] };
    }), { cheio });
  }
 
  const SOBRA = 8, mistura = (a, b) => { const x = a.match(/\d+/g), y = b.match(/\d+/g); return `rgb(${x.map((v, i) => Math.round(v * .62 + y[i] * .38))})`; };
  function tufos(patas, k, l, n) {
    const B = beirada(patas, k), nome = `t${k}${l}${n}`; if (guarda[nome]) return guarda[nome]; const c = guarda[nome] = tela(LARGO + 2 * SOBRA, LARGO + 2 * SOBRA), p = c.getContext('2d'), F = new Map(), riscos = [], pinta = (x, y, v) => { p.fillStyle = v; p.fillRect(x + SOBRA, y + SOBRA, 1, 1); };
    for (let i = 5, j = 0; i < B.length - 5; j++, i += 4 + Math.floor(acaso(j, l + 3) * 4)) { const o = B[i], v = B[i - 2]; if (!o.pelo || o.y > 50) continue; 
      const alto = (2.2 + acaso(j, l) * 3.4) * n / 3, cai = (acaso(j, l + 7) - .5) * .9, dx = o.nx - cai * o.ny, dy = o.ny + cai * o.nx - .25, h = Math.hypot(dx, dy);
      for (const [m, f, larg] of [[0, 1, 1], [acaso(j, l + 5) > .5 ? 2 : -2, .55, .6]]) for (let s = -1; s <= alto * f; s += .5) { const w = s > alto * f * .5 ? 0 : larg; for (let e = -w; e <= w; e += .5) { const x = Math.round(B[i + m].x + dx / h * s - dy / h * e), y = Math.round(B[i + m].y + dy / h * s + dx / h * e); F.set(x + ',' + y, [x, y, o]); } }
      if (n > 1 && v.pelo) for (let r = 1; r < 2 + acaso(j, l + 9) * 3; r++) riscos.push([Math.round(v.x - v.nx * r), Math.round(v.y - v.ny * r), mistura(v.pelo, v.linha)]); }
    for (const [x, y, o] of F.values()) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!F.has(`${x + i},${y + j}`) && !B.cheio(x + i, y + j)) pinta(x + i, y + j, o.linha); 
    for (const [x, y, o] of F.values()) pinta(x, y, o.pelo); for (const r of riscos) pinta(...r); return c;
  }
  const ESPINHOS = [[[27, -.8, 6], [34, -.15, 4], [46, .3, 7], [56, -.45, 5], [61, .05, 7], [65, .6, 4], [76, .85, 6]], [[25, -.95, 5], [41, -.5, 6], [46, 0, 8], [50, .45, 4], [61, .25, 6], [71, .1, 4], [77, .7, 7]]]; 
  const GOTAS = [['.c.', 'cwc', 'cbc', '.c.'], ['..c..', '..c..', '.cwc.', '.cbc.', 'cwbbc', 'cbbdc', '.ccc.'], ['...c...', '...c...', '..cwc..', '..cbc..', '.cwbbc.', '.cwbbc.', 'cwbbbdc', 'cwbbbdc', 'cbbbddc', '.cdddc.', '..ccc..']].map(L => { const COR = { c: '#2c6d99', b: '#76c8ec', d: '#4a9fd0', w: '#eefbff' }, c = tela(L[0].length, L.length), p = c.getContext('2d'); L.forEach((r, y) => [...r].forEach((v, x) => { if (v !== '.') { p.fillStyle = COR[v]; p.fillRect(x, y, 1, 1); } })); return c; });
  const ESCORRE = [[[45, 27, 2, .02, 26], [74, 36, 1, .3, 17], [28, 40, 0, .12, 15]], [[59, 26, 2, .1, 27], [30, 36, 1, 0, 18], [47, 29, 0, .42, 20]]]; 
  const PINGA = [[[24, 58, .08, 1], [81, 58, .3, 0]], [[24, 58, .3, 0], [81, 58, .06, 1]]]; 
  function fica(q, patas, k, X, Y, tipo, l, seg, calmo) {
    const v = seg - .1; if (v < 0 || v > 1.05) return; const bate = k === 1, px = x => Math.round(52 + (x - 52) * (bate ? 1.17 : 1)), py = y => y + (bate ? 4 : 0), R = (c, x, y) => { q.fillStyle = c; q.fillRect(x, y, 1, 1); }; 
    if (tipo === 'pepino') { if (v < .95) q.drawImage(tufos(patas, k, l, calmo ? 3 : v < .05 ? 1 : v < .1 ? 2 : v < .62 ? 3 : v < .8 ? 2 : 1), X - SOBRA, Y - SOBRA); return; }
    if (tipo === 'cacto') { const B = beirada(patas, k); ESPINHOS[l].forEach(([x, a, c], i) => { 
        const cai = v - .62 - (i * 3 % 7) * .05; if (cai > .3 || calmo && v > .95) return; const s = calmo ? 0 : Math.max(0, cai), b = B.reduce((m, o) => o.y < 60 && Math.abs(o.x - px(x)) < Math.abs(m.x - px(x)) ? o : m, B[B.length >> 1]), x0 = X + b.x + Math.round(Math.sign(a || 1) * 46 * s), y0 = Y + b.y + Math.round(420 * s * s - 40 * s);
        if (!s) { R(b.linha, X + b.x, Y + b.y + 2); R(b.linha, X + b.x + 1, Y + b.y + 2); }
        for (let j = -1; j < c; j++) { const x = x0 + Math.round(Math.sin(a) * j), y = y0 - Math.round(Math.cos(a) * j); if (j < c * .45) R('#a37b3c', x + 1, y); q.globalAlpha = j === c - 1 ? .6 : 1; R(j > c - 3 ? '#fff3c9' : j < 1 ? '#c9a052' : '#ecd08a', x, y); q.globalAlpha = 1; } }); return; }
    if (v < .95) for (const [x, y, g, quando, ate] of ESCORRE[l]) { const w = v - quando; if (w < 0) continue; const G = GOTAS[g], c = calmo ? ate / 2 : Math.min(ate, 6 * w + 46 * w * w), gx = X + px(x), gy = Y + py(y) + Math.round(c) - (G.height >> 1);
      for (let j = 1; j < 10 && j < c; j++) { q.globalAlpha = .5 * (1 - j / 10); R('#d9f3fd', gx, gy - j); } q.globalAlpha = Math.min(1, (.95 - v) * 8); q.drawImage(G, gx - (G.width >> 1), gy); }
    q.globalAlpha = 1; for (const [x, y, quando, g] of PINGA[l]) for (const outra of [0, .5]) { const w = v - quando - outra; if (w < 0 || w > .5 || calmo && outra) continue; const G = GOTAS[calmo || w > .16 ? g : 0], s = calmo ? 0 : Math.max(0, w - .24); q.drawImage(G, X + px(x) - (G.width >> 1), Y + y + Math.round(520 * s * s)); }
  }
  return { fica };
})();
if (typeof module === 'object') module.exports = NaPata;
