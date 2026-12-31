(raiz => {
const hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), cap = v => Math.max(0, Math.min(255, Math.round(v))), rampa = (h, a, b) => Math.max(0, Math.min(1, (h - a) / (b - a)));
const LUZ = {
  dia: { amb: [1.02, 1.01, .98], sol: [.19, .145, .055], lava: [210, 202, 188, .08], gato: [1.01, 1.005, 1], expo: 0, ceu: ['#b9dbe6', '#cfe6e4', '#e9eedc', '#f8ecd0'], cid: ['#bccdcd', '#a5bbbd'], astro: 0 },
  tarde: { amb: [.84, .71, .74], sol: [.24, .12, .02], lava: [158, 122, 126, .16], gato: [1.0, .89, .83], expo: .42, ceu: ['#a98199', '#cf9390', '#eda980', '#f9c884'], cid: ['#a8707c', '#7d566c'], astro: 0 },
  noite: { amb: [.36, .42, .60], sol: [0, 0, 0], lava: [70, 66, 104, .10], gato: [.52, .53, .66], expo: 1, ceu: ['#1d2442', '#242d4e', '#2e385b', '#3b4567'], cid: ['#2a3252', '#1b2139'], astro: 1 },
};
const HORAS = Object.keys(LUZ), ABAJUR = [.68, .33, 0], NO_GATO = [.50, .34, .13], NIVEL = [0, .15, .30, .45, .57, .69], B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const curva = (d, m) => { let i = 0; while (i < m.length - 2 && d > m[i + 1][0]) i++; const [a, u] = m[i], [b, v] = m[i + 1]; return u + (v - u) * rampa(d, a, b); };
 
function acende(C, folha, hora, xMin = -1e9, xMax = 1e9) {
  const L = LUZ[hora], f = tela(folha.width, folha.height), p = f.getContext('2d', { willReadFrequently: true }); p.drawImage(folha, 0, 0); const F = p.getImageData(0, 0, f.width, f.height).data, r = {}, forca = L.expo;
  const propria = {}, noite = L.astro; L.ceu.forEach((c, i) => propria['ceu' + (i + 1)] = hx(c)); L.cid.forEach((c, i) => propria['cid' + (i + 1)] = hx(c)); for (const j of [0, 1]) propria['astro' + (j + 1)] = hx(L.ceu[j]).map((v, i) => v + ([222, 214, 190][i] - v) * noite * .8);
  for (let i = 0; i < 8; i++) propria['jan' + i] = noite ? [240, 197, 114] : hx(L.cid[i < 3 ? 0 : 1]); const aceso = hora === 'dia' ? 0 : 1, apag = c => hx(c).map((v, i) => v * L.amb[i]);
  for (const [n, off, on] of [['cup', '#e4cfa4', '#eab56c'], ['cupL', '#e9d7b2', '#f7d08a'], ['cupB', '#b98f5c', '#c98a4a']]) propria[n] = aceso ? hx(on) : apag(off);
  const nomes = C.mats.map(m => m[0]), base = C.mats.map(m => m[1] ? hx(m[1]) : null), pega = C.mats.map(m => m[2]); nomes.forEach((n, i) => { if (/^luz\d/.test(n)) propria[n] = aceso ? hx(+n.slice(3) % 3 === 1 ? '#ffc27a' : '#ffe3a0') : apag('#d9c79f'); });
  const prop = nomes.map(n => propria[n] || null), [lx, ly] = C.lampada, [lr, lg, lb, lf] = L.lava, lav = [lr, lg, lb], tab = new Map(), chao = C.chao;
 
  const nivel = (x, y) => { const v = y < chao ? curva(Math.hypot((x - lx) / 1.12, y - ly), [[0, 5], [15, 5], [34, 3], [64, 3], [118, 0]]) : curva(Math.hypot((x - (lx + 64) / 2) / 2.3, y - chao - 17), [[0, C.poca], [21, 3], [C.poca > 3 ? 62 : 46, 0]]); return Math.floor(v + (B4[(y & 3) * 4 + (x & 3)] + .5) / 16); };
  const dentro = (q, x, y) => { let d = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if (q[i][1] > y !== q[j][1] > y && x < (q[j][0] - q[i][0]) * (y - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) d = !d; return d; }, sois = C.sol[hora] || [];
  const cor = (m, n, s) => { const id = m * 16 + n * 2 + s; let c = tab.get(id); if (!c) tab.set(id, c = base[m].map((v, i) => cap(v * (L.amb[i] + (s ? L.sol[i] * C.forca : 0) + ABAJUR[i] * NIVEL[n] * forca) * (1 - lf) + lav[i] * lf))); return c; };
  for (const k in C.camadas) {
    const [x0, y0, w, h, ax, ay] = C.camadas[k], c = tela(w, h), t = c.getContext('2d'), im = t.createImageData(w, h), a = im.data;
    for (let y = 0; y < h; y++) for (let x = Math.max(0, xMin - x0); x < Math.min(w, xMax - x0 + 1); x++) {
      const m = F[((y + ay) * f.width + x + ax) * 4], j = (y * w + x) * 4; if (!m) continue; if (m === 1) { a[j] = 24; a[j + 1] = 14; a[j + 2] = 26; a[j + 3] = 46; continue; }
      const X = x + x0, Y = y + y0, v = prop[m] || cor(m, forca ? Math.max(0, Math.min(5, nivel(X, Y))) : 0, pega[m] && sois.some(q => dentro(q, X + .5, Y + .5)) ? 1 : 0); a[j] = v[0]; a[j + 1] = v[1]; a[j + 2] = v[2]; a[j + 3] = 255;
    }
    t.putImageData(im, 0, 0); r[k] = { c, x: x0, y: y0, w, h, a };
  }
  return r;
}

 
const RAMPA = { 
  rajado: { corpo: 'smlh', rabo: 'smlh', anel: 'k', passo: 6.5, ponta: 6, mao: 'mlhh', risca: 'd', dedo: 'd', g: 5 }, laranja: { corpo: 'smlh', rabo: 'smlh', anel: 'f', passo: 6, ponta: 0, mao: 'lhhw', risca: 'f', dedo: 's', g: 6 },
  preto: { corpo: 'smlh', rabo: 'smlh', mao: 'mlwh', dedo: 'k', g: 5 }, siames: { corpo: 'zmlh', rabo: 'uvfx', mao: 'uvfx', dedo: 'k', g: 4.4 },
  tricolor: { corpo: 'cwhh', rabo: 'kpjj', raiz: 'fmll', mao: 'cwhh', dedo: 's', g: 4.6 }, cinza: { corpo: 'smlh', rabo: 'smlh', fecha: 9, mao: 'mlwh', dedo: 'd', g: 8 },
};
const rampaDe = (G, d) => G.novo && RAMPA[d].raiz ? { ...RAMPA[d], raiz: null } : RAMPA[d]; 
const curvaDe = (p, n = 16) => { p = [p[0], ...p, p.at(-1)]; const r = []; for (let i = 0; i + 3 < p.length; i++) { const [a, b, c, d] = p.slice(i, i + 4); for (let j = 0; j < n; j++) { const t = j / n; r.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } } r.push(p.at(-1)); return r; };
class Folha { constructor() { this.m = new Map(); } poe(x, y, l) { this.m.set(x + ',' + y, [x, y, l]); } tem(x, y) { return this.m.has(x + ',' + y); } }
function cano(F, pts, g0, g1, cor, fecha = 0) { 
  const c = curvaDe(pts), ac = [0]; for (let i = 1; i < c.length; i++) ac.push(ac[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const T = ac.at(-1), xs = c.map(p => p[0]), ys = c.map(p => p[1]), G = Math.max(g0, g1);
  for (let y = Math.floor(Math.min(...ys) - G); y <= Math.max(...ys) + G; y++) for (let x = Math.floor(Math.min(...xs) - G); x <= Math.max(...xs) + G; x++) {
    let b = 1e9, k = 0; for (let i = 0; i < c.length; i++) { const d = (c[i][0] - x) ** 2 + (c[i][1] - y) ** 2; if (d < b) { b = d; k = i; } } const r = (g0 + (g1 - g0) * ac[k] / T) / 2 * (ac[k] < fecha ? 1 - .24 * (1 - ac[k] / fecha) ** 2 : 1); if (b > r * r) continue;
    const a = c[Math.max(0, k - 1)], e = c[Math.min(c.length - 1, k + 1)], tx = e[0] - a[0], ty = e[1] - a[1], n = Math.hypot(tx, ty) || 1, lado = Math.abs(ty) > Math.abs(tx) ? (x - c[k][0]) : -(y - c[k][1]); F.poe(x, y, cor(ac[k], lado / r, T, n));
  }
}
const medida = r => { const q = r.linhas, olho = []; q.forEach((l, i) => { if (/[yg]/.test(l)) olho.push(i); }); let a = 99, b = 0; for (let i = 0; i <= olho[0]; i++) for (let j = 0; j < q[i].length; j++) if (q[i][j] !== '.') { a = Math.min(a, j); b = Math.max(b, j); } return [a, b, olho[0], olho.at(-1)]; };
const pedacos = {
 
  rabo(G, d, { pts, g = 1 }) { const R = rampaDe(G, d), F = new Folha(), l = r => v => v < -.45 ? r[0] : v > .62 ? r[3] : v > .1 ? r[2] : r[1], claro = l(R.rabo), raiz = l(R.raiz || R.rabo); cano(F, pts, R.g * g * .92, R.g * g, (t, v) => R.anel && (t < R.ponta || (t - R.ponta) % R.passo > R.passo * .58) ? R.anel : R.raiz && t > 15 ? raiz(v) : claro(v), R.fecha); return F; },
 
  cabeca(G, d, { x, y, ate = 'olhos', olho: base, quadro = 'sentado-111' }) {
    const r = G.quadros['sentado-111'], v = G.quadros[quadro], F = new Folha(), [a, b, o0, o1] = medida(r), fim = ate === 'olhos' ? o1 + 3 : ate === 'orelhas' ? o0 - 1 : fimDa(G, d), X = Math.round(x - (a + b) / 2) + v.x - r.x, Y = (base === undefined ? y - fim : base - o1) + v.y - r.y, dx = v.x - r.x, dy = v.y - r.y;
    v.linhas.forEach((l, i) => { if (i + dy < fim) for (let j = Math.max(0, a - 3 - dx); j <= Math.min(l.length - 1, b + 3 - dx); j++) if (l[j] !== '.') F.poe(X + j, Y + i, l[j]); }); return F;
  },
 
  corpo(G, d, { x, y, beira = 1e9, quadro = 'sentado-111' }) { const r = G.quadros['sentado-111'], v = G.quadros[quadro], F = new Folha(), [a, b] = medida(r), X = Math.min(Math.round(x - (a + b) / 2), beira + 1 - Math.max(...r.linhas.map(l => l.replace(/\.+$/, '').length))) + v.x - r.x, Y = y - r.linhas.length + 1 + v.y - r.y; v.linhas.forEach((l, i) => [...l].forEach((c, j) => { if (c !== '.' && (i < fimDa(G, d) || j >= a - 6)) F.poe(X + j, Y + i, c); })); return F; },
 
  bola(G, d, { x, y, rx, ry, quina = 2, branco, olho = 0 }) {
    const R = rampaDe(G, d), F = new Folha(), dentro = (a, b) => Math.abs(a / (rx + .3)) ** quina + Math.abs(b / (ry + .3)) ** quina, chato = ry < 6;
    for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) {
      const X = Math.round(x + i), Y = Math.round(y + j), a = X - x, b = Y - y, r = dentro(a, b); if (r > 1) continue; const f = (p, q) => dentro(a + p, b + q) > 1; let c = f(-1, 0) || f(0, 1) ? R.corpo[0] : f(1, 0) || f(0, -1) ? R.corpo[3] : b < -ry * .25 ? R.corpo[2] : R.corpo[1];
      if (d === 'tricolor') { if (a < -rx * .25 && b < ry * .4) c = 'p'; else if (a > rx * .15 && b < 0) c = f(1, 0) || f(0, -1) ? 'l' : 'm'; }
      if (R.risca && b < ry * .35 && !f(0, 1)) { const u = chato ? a + b * .4 : Math.atan2(b, a) * Math.max(rx, ry) * .8; if (((u % 4.5) + 4.5) % 4.5 < 1.5 && Math.hypot(a / rx, b / ry) > .35) c = R.risca; }
      const naCauda = b > ry * (chato ? .3 : .38) && Math.hypot(a / rx, b / ry) > (chato ? .2 : .62) && a > -rx * .82; if (naCauda) { const t = rx * .9 - a; c = R.anel && (t < 3 || t % R.passo > R.passo * .58) ? R.anel : R.raiz && t > rx ? (f(0, 1) ? R.raiz[0] : R.raiz[1]) : f(0, 1) ? R.rabo[0] : R.rabo[2]; } else if (!chato && !f(0, 1) && b > ry * .24 && b <= ry * .38 + .5 && a > -rx * .7) c = d === 'preto' ? 'k' : R.corpo[0];
      F.poe(X, Y, c);
    }
    const ex = Math.round(x + rx * .42), ey = Math.round(y - ry * (chato ? .15 : .1)), ot = Math.round(y - ry * (chato ? 1 : .86)); for (const [k, l] of [[0, 0], [5, 1]]) { F.poe(ex + k - 2, ot, d === 'siames' ? 'v' : R.corpo[l * 3]); F.poe(ex + k - 1, ot, d === 'siames' ? 'v' : 'e'); F.poe(ex + k - 1, ot - 1, d === 'siames' ? 'u' : R.corpo[l * 3]); F.poe(ex + k, ot, d === 'siames' ? 'u' : R.corpo[3]); } 
    const fio = G.cor.k; for (const k of [-2, 3]) for (let i = 0; i < 2; i++) F.poe(ex + k + i, ey, olho ? 'y' : d === 'preto' ? 'h' : 'k'); return F;
  },
  patas(G, d, { x, x2, y, de, branco, sobe = 0 }) { const A = pedacos.pata(G, d, { de: [x, de], x, y, branco }), B = pedacos.pata(G, d, { de: [x2, de], x: x2, y: y - sobe, branco }); for (const [k, v] of B.m) A.m.set(k, v); return A; },
 
  pata(G, d, { de, x, y, branco }) {
    const R = RAMPA[d], F = new Folha(), M = branco >= 2 ? 'CWWH' : R.mao, c = R.corpo; if (de) cano(F, [[x, y], de], 7.4, 8, (t, v) => R.risca && t > 6 && (t - 6) % 5 < 1.6 ? R.risca : (d === 'siames' && t < 12 ? 'uvfx' : branco >= 2 && t < 8 ? 'CWWH' : c)[v < -.5 ? 0 : v > .7 ? 3 : v > .15 ? 2 : 1]);
    const rx = 6, ry = 4; for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i / (rx + .3)) ** 2 + (j / (ry + .3)) ** 2 <= 1) { const fora = (a, b) => (a / (rx + .3)) ** 2 + (b / (ry + .3)) ** 2 > 1; F.poe(x + i, y + j, fora(i - 1, j) || fora(i, j + 1) ? M[0] : fora(i, j - 1) || fora(i + 1, j - 1) ? M[3] : j > 1 ? M[1] : M[2]); }
    for (const i of [-2, 2]) for (let j = 0; j <= ry; j++) if (F.tem(x + i, y + j)) F.poe(x + i, y + j, branco >= 2 ? 'A' : R.dedo); return F;
  },
};
const CABECA = { rajado: 26, laranja: 26, preto: 23, siames: 23, tricolor: 22, cinza: 28 }, fimDa = (G, d) => G.novo ? 27 : CABECA[d]; 
 
function pintaPedaco(F, G, hora, { escuro = 0, perto = 1 } = {}) {
  const L = LUZ[hora], f1 = L.expo ** 1.2 * perto; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of F.m.values()) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const c = tela(x1 - x0 + 1, y1 - y0 + 1), t = c.getContext('2d'), tab = {}, cor = l => tab[l] ||= 'rgb(' + hx(G.cor[l]).map((v, i) => { const olho = l === 'y' || l === 'g', borda = l === 'h' || l === 'q'; let f = L.gato[i] + NO_GATO[i] * f1 * (borda ? 1.25 : 1); if (olho) return cap(v * Math.max(f, .95)); return cap(Math.min(v * f, Math.max(v, [250, 226, 190][i])) * (1 - escuro) + [22, 18, 30][i] * escuro); }) + ')';
  for (const [x, y, l] of F.m.values()) { t.fillStyle = cor(l); t.fillRect(x - x0, y - y0, 1, 1); } return { c, x: x0, y: y0 };
}
raiz.CenaCade = { HORAS, LUZ, acende, pedacos, pintaPedaco, tela, RAMPA };
})(window);
