window.Porta = (() => {
const LARGA = 54, PAREDE = 100, ELE = 25, FOLGA_ = 43; 
const base = n => n === 'quarto' ? 200 : 216, B4_ = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const cor = n => LuzDoQuarto.hx(n), agora = o => PassagemDaCasa.agora(o.h, o.chuva), cap = v => Math.max(0, Math.min(255, Math.round(v)));
 
const naLuz = (c, { L, ab }, n = .15) => 'rgb(' + cor(c).map((v, i) => cap(v * (L.amb[i] + LuzDoQuarto.ABAJUR[i] * ab * L.expo * n) * (1 - L.lava[3]) + L.lava[i] * L.lava[3])) + ')';

 
const LADOS = {
  quarto: { alto: '#a9bcc0', rod: '#dfe0d3', rodE: '#7f979f', piso: '#a5673f', pisoE: '#8f5535', linhas: [209, 221, 237, 258], tabua: true },
  cozinha: { alto: '#dcd3b0', azulejo: [124, 164, 8, '#9dbfb5', '#7ba79c', '#b9d2c8'], faixa: [122, 123, '#c9b98c'], rod: '#dfe0d3', rodE: '#7f979f', piso: '#d9b98a', piso2: '#b5805a' },
  banheiro: { alto: '#dcd3b0', azulejo: [108, 208, 10, '#d9b9b8', '#c09a9c', '#e6cdca'], faixa: [104, 107, '#6f93ad'], rod: '#dfe0d3', rodE: '#7f979f', piso: '#d8d6cc', piso2: '#6f7f8a' },
  lavanderia: { alto: '#cdb794', azulejo: [124, 208, 8, '#a8c3bd', '#86a5a1', '#c3d8d0'], faixa: [121, 123, '#b87448'], rod: '#dfe0d3', rodE: '#7f979f', piso: '#8d9ba0', pisoE: '#728087', pisoL: '#a3b0b2', lajota: 17 }, varanda: { alto: '#efe1c6', rod: '#cfcabd', rodE: '#8c8a88', piso: '#a9774f', pisoE: '#7d5236', linhas: [216, 223, 232, 243, 257, 274], tabua: true },
};
const LAJE = [216, 224, 235, 250, 270, 290], paredes = new Map();
function materiais(n) { const m = window.ComodosDaCasa && window.FICHAS && FICHAS[n]; return k => { const v = m && m.mats.find(a => a[0] === k); return v && v[1]; }; }
 
function lado(n) { const l = { ...LADOS[n] }, m = n === 'quarto' ? () => null : materiais(n); if (n === 'cozinha') { l.alto = m('cparS') || l.alto; l.azulejo = [124, 164, 8, m('lazu') || l.azulejo[3], m('lazuE') || l.azulejo[4], m('lazuL') || l.azulejo[5]]; l.faixa = [122, 123, m('cparE') || l.faixa[2]]; l.piso = m('ch1') || l.piso; l.piso2 = m('ch2') || l.piso2; } if (n === 'banheiro') { l.alto = m('cparS') || m('cpar') || l.alto; l.azulejo = [108, 208, 10, m('bpar') || l.azulejo[3], m('bparE') || l.azulejo[4], m('bparL') || l.azulejo[5]]; l.faixa = [104, 107, m('azul') || l.faixa[2]]; l.piso = m('bchao') || l.piso; l.piso2 = m('bchao2') || l.piso2; } if (n === 'lavanderia') { l.alto = m('lparS') || l.alto; l.azulejo = [124, 208, 8, m('lazu') || l.azulejo[3], m('lazuE') || l.azulejo[4], m('lazuL') || l.azulejo[5]]; l.faixa = [121, 123, m('madL') || l.faixa[2]]; l.pisoL = m('lchaoL') || l.pisoL; l.piso = m('lchao') || l.piso; l.pisoE = m('lchaoE') || l.pisoE; } return l; }
function parede(n, x0, o) { 
  const { L, ab, chave } = agora(o), k = [n, x0, chave].join(); let c = paredes.get(k); if (c) return c; if (paredes.size > 9) paredes.clear();
  const l = lado(n), B = base(n), w = PAREDE, h = 282; c = novo(w, h); const p = c.getContext('2d'), luz = {}, tinta = v => luz[v] ||= naLuz(v, { L, ab }), R_ = (v, x, y, a, b) => { p.fillStyle = tinta(v); p.fillRect(x, y, a, b); }, mod = (v, m) => (v % m + m) % m;
  R_(l.alto, 0, 0, w, B); if (l.faixa) R_(l.faixa[2], 0, l.faixa[0], w, l.faixa[1] - l.faixa[0] + 1);
  if (l.azulejo) { const [a, b, t, c1, cE, cL] = l.azulejo; for (let y = a; y <= b; y++) for (let x = 0; x < w; x++) { const gx = mod(x + x0 - 1, t), gy = (y - a) % t; R_(!gx || gy === t - 1 ? cE : !gy || mod(Math.floor((x + x0 - 1) / t) * 7 + Math.floor((y - a) / t) * 13, 6) === 0 ? cL : c1, x, y, 1, 1); } }
  R_(l.rod, 0, B - 7, w, 7); R_(l.rodE, 0, B - 7, w, 1); R_(l.rodE, 0, B - 1, w, 1);
  if (l.piso2) for (let y = B; y < h; y++) { let i = 0; while (y >= LAJE[i + 1]) i++; const f = .72 + (y - 216) / 150; for (let x = 0; x < w; x++) R_((Math.floor((x + x0 - 64) / f / 18) + i) % 2 ? l.piso2 : l.piso, x, y, 1, 1); }
  else if (l.lajota) for (let y = B; y < h; y++) { let i = 0; while (y >= LAJE[i + 1]) i++; const f = .72 + (y - 216) / 150, qual = x => Math.floor(((x + x0 - 64) / f + 8 * (i % 2)) / l.lajota); for (let x = 0; x < w; x++) { const k = qual(x); R_(y === LAJE[i] || k !== qual(x - 1) ? l.pisoE : mod(k * 5 + i * 3, 7) ? l.piso : l.pisoL, x, y, 1, 1); } } 
  else { R_(l.piso, 0, B, w, h - B); for (const y of l.linhas) R_(l.pisoE, 0, y, w, 1); if (l.tabua) l.linhas.forEach((y, i) => { const b = l.linhas[i + 1] || h; for (let x = 0; x < w; x++) if (mod(x + x0 + i * 37, 61) === 0) R_(l.pisoE, x, y, 1, b - y); }); }
  p.globalAlpha = .16; p.fillStyle = '#180e1a'; p.fillRect(0, B, w, 1); p.globalAlpha = 1; paredes.set(k, c); return c;
}
 
function poeAlto(q, c, x, { oy, H }) { const w = c.width, h = c.height; q.drawImage(c, x, oy); if (oy > 0) q.drawImage(c, 0, 0, w, 1, x, 0, w, oy); if (oy + h < H) q.drawImage(c, 0, h - 1, w, 1, x, oy + h, w, H - oy - h); }

 
const COLUNA = 9; function coluna(q, x, n, o) {
  const { L, ab, chave } = agora(o), k = 'col' + n + chave; let c = paredes.get(k); if (!c) { const l = lado(n), B = base(n) + 7, h = 282; c = novo(COLUNA + 3, h); const p = c.getContext('2d'), luz = v => naLuz(v, { L, ab }, .28), claro = LuzDoQuarto.mixv(cor(l.alto), [255, 250, 235], .22), hex = '#' + claro.map(v => Math.round(v).toString(16).padStart(2, '0')).join(''), escuro_ = '#' + LuzDoQuarto.mixv(cor(l.alto), [70, 50, 60], .4).map(v => Math.round(v).toString(16).padStart(2, '0')).join(''); p.fillStyle = 'rgba(24,14,26,.2)'; p.fillRect(COLUNA, 0, 3, B); p.fillStyle = luz(hex); p.fillRect(0, 0, COLUNA, B); p.fillStyle = luz(escuro_); p.fillRect(0, 0, 1, B); p.fillRect(COLUNA - 1, 0, 1, B); p.fillStyle = luz(l.rod); p.fillRect(-1, B - 8, COLUNA + 1, 8); p.fillStyle = luz(l.rodE); p.fillRect(0, B - 8, COLUNA, 1); p.fillRect(0, B - 1, COLUNA, 1); p.clearRect(0, B, COLUNA + 3, h - B); paredes.set(k, c); }
  q.drawImage(c, x, o.oy); if (o.oy > 0) q.drawImage(c, 0, 0, COLUNA + 3, 1, x, 0, COLUNA + 3, o.oy);
}
 
const RISCOS = [[8, 173, 4, 11], [14, 180, 4, 11], [8, 187, 4, 9], [18, 170, 4, 9], [20, 188, 4, 8]]; 
function fechada(q, x, n, o, extra = {}) {
  const { treme = 0, pronta = false, riscos = 0, espelho = false, rua = false, vidro = null } = extra; if (vidro) return deVidro(q, x, n, o, extra);
  const c = novo(LARGA + 2, 212), p = c.getContext('2d'); PassagemDaCasa.porta(p, 0, { de: n, h: o.h, chuva: o.chuva, W: o.W, oy: 200 - base(n), m: o.m - x, pronta });
 
  if (rua) { const L_ = agora(o), T = (k, x_, y_, w_, h_) => { p.fillStyle = naLuz(k, L_, .3); p.fillRect(x_, y_, w_, h_); }; p.fillStyle = 'rgba(28,14,30,.42)'; p.fillRect(6, 64, LARGA - 12, 134); T('#e0a94a', 25, 91, 5, 5); T('#2a1c24', 26, 92, 3, 3); T('#cfd8dc', 26, 92, 1, 1); T('#e0a94a', 44, 116, 3, 4); T('#7a5520', 45, 117, 1, 2); }
  const l = agora(o), clara = naLuz('#c08a5c', l, .3), funda = naLuz('#4f2c20', l, .2); for (const [a, y, w, h] of RISCOS.slice(0, riscos)) for (const k of [0, 3, 6]) for (let j = 0; j < h - k % 2 * 2; j++) { const X = (espelho ? LARGA - 1 - a : a) + (espelho ? -1 : 1) * (k + Math.floor(j / h * w * .5)); p.fillStyle = clara; p.fillRect(X, y + j, 1, 1); if (j % 3) { p.fillStyle = funda; p.fillRect(X + 1, y + j, 1, 1); } }
 
  const y0 = o.oy + base(n) - 200; q.drawImage(c, x, y0); if (treme) q.drawImage(c, 6, 64, LARGA - 12, 136, x + 6 + treme, y0 + 64, LARGA - 12, 136);
}
 
const VAO = [4, 62, LARGA - 8, 138];
 
 
const ALUMINIO = { alu: '#dfe3dc', aluE: '#8196a0', aluL: '#f3f2e6', mold: '#efe1c6', moldE: '#b8937a', moldL: '#f6eacb', pedra: '#cfcabd', pedraE: '#8c8a88', pedraL: '#e8e3d3', preto: '#4b4149', ceu: '#a9c4cc' }, VAO_VIDRO = [4, 62, LARGA - 8, 154], FOLHA = 24;
let folhas = { chave: '' }; function folhaDeVidro(l, corre) {
  if (folhas.chave !== l.chave) folhas = { chave: l.chave }; if (folhas[corre]) return folhas[corre]; const c = folhas[corre] = novo(FOLHA, VAO_VIDRO[3]), p = c.getContext('2d'), h = c.height, T = (k, x, y, w, h_, a = 1) => { p.globalAlpha = a; p.fillStyle = naLuz(ALUMINIO[k], l, .3); p.fillRect(x, y, w, h_); p.globalAlpha = 1; };
  T('aluL', 3, 5, FOLHA - 6, h - 16, .1); for (let y = 6; y < h - 12; y++) for (let x = 3; x < FOLHA - 3; x++) { const k = (y + 62 + x * 2) % 92; if (k < 9 || k > 11 && k < 14) T('aluL', x, y, 1, 1, .26); } 
  T('alu', 0, 0, FOLHA, 5); T('aluE', 0, 0, FOLHA, 1); T('aluE', 0, 4, FOLHA, 1); T('alu', 0, h - 11, FOLHA, 11); T('aluL', 0, h - 10, FOLHA, 1); T('aluE', 0, h - 11, FOLHA, 1); T('aluE', 0, h - 1, FOLHA, 1);
  for (const x of [0, FOLHA - 3]) { T('alu', x, 0, 3, h); T('aluL', x + 1, 1, 1, h - 2); T('aluE', x ? x : x + 2, 5, 1, h - 16); } T('aluE', 0, 0, 1, h); T('aluE', FOLHA - 1, 0, 1, h);
  if (corre) { T('preto', FOLHA - 3, 74, 2, 17); T('aluL', FOLHA - 3, 75, 1, 2); } return c;
}
function deVidro(q, x, n, o, { vidro, treme = 0, pronta = false, riscos = 0, espelho = false, abre = 0 }) {
  const l = agora(o), Y = o.oy, [a, b, w, h] = VAO_VIDRO, lado_ = (X, w_) => x + (espelho ? LARGA - X - w_ : X), T = (k, X, y, w_, h_) => { q.fillStyle = naLuz(ALUMINIO[k], l, .3); q.fillRect(lado_(X, w_), Y + y, w_, h_); }, poe = (c, X) => { const x_ = lado_(X, FOLHA); q.save(); if (espelho) { q.translate(x_ + FOLHA, 0); q.scale(-1, 1); } else q.translate(x_, 0); q.drawImage(c, 0, Y + b); q.restore(); };
  q.fillStyle = 'rgba(24,14,26,.2)'; q.fillRect(x + LARGA, Y + 59, 2, 157);
  q.save(); q.beginPath(); q.rect(x + a, Y + b, w, h); q.clip(); if (vidro.vista) q.drawImage(vidro.vista, x + a, Y + b); else T('ceu', a, b, w, h); if (vidro.atras) vidro.atras(q, x, Y);
  poe(folhaDeVidro(l, false), a + treme); for (const [X, y, w_, h_] of RISCOS.slice(0, riscos)) for (const k of [0, 3, 6]) for (let j = 0; j < h_ - k % 2 * 2; j++) { q.globalAlpha = .7; T('aluL', X + k + Math.floor(j / h_ * w_ * .5), y + 5 + j, 1, 1); } q.globalAlpha = 1;
  poe(folhaDeVidro(l, true), a + w - FOLHA - Math.round((w - FOLHA) * abre) + treme); q.restore();
  const [g, gE, gL] = n === 'varanda' ? ['alu', 'aluE', 'aluL'] : ['mold', 'moldE', 'moldL']; for (const X of [0, LARGA - 4]) { T(g, X, 57, 4, 159); T(gE, X, 57, 1, 159); T(gE, X + 3, 61, 1, 155); T(gL, X + 1, 58, 1, 158); T(gE, X, 208, 4, 1); } T('alu', 0, 57, LARGA, 5); T('aluL', 0, 58, LARGA, 1); T('aluE', 0, 57, LARGA, 1); T('aluE', 0, 61, LARGA, 1);
  T('pedra', 3, 216, LARGA - 6, 3); T('pedraL', 3, 216, LARGA - 6, 1); T('pedraE', 3, 219, LARGA - 6, 1);
  if (pronta) for (const [X, y, w_, h_, u, k] of [[5, 215, LARGA - 10, 1, 1, '#ffd98a'], [LARGA - 5, 62, 1, 154, 1, '#ffd98a'], [4, 216, LARGA - 8, 3, .2 + .25 * l.L.expo, '#ffcf7a'], [1, 220, LARGA - 2, 3, .2 + .25 * l.L.expo, '#ffcf7a']]) { q.globalAlpha = u; q.fillStyle = k; q.fillRect(x + X, Y + y, w_, h_); } q.globalAlpha = 1;
}
 
function gira(q, x, n, o, u, atras, dobra, extra) {
  if (extra && extra.vidro) return deVidro(q, x, n, o, { ...extra, treme: 0, abre: u < 1 ? 1 - (1 - u) ** 2 : 1 });
  const y0 = o.oy + base(n) - 200, c = novo(LARGA + 2, 212), p = c.getContext('2d'); fechada(p, 0, n, { ...o, oy: 200 - base(n), m: o.m - x }, extra); q.drawImage(c, x, y0); const [a, b, w, h] = VAO; q.save(); q.beginPath(); q.rect(x + a, y0 + b, w, h); q.clip(); atras(x + a, y0 + b, w, h);
  const lw = Math.max(5, Math.round(w * (1 - u))), X = dobra < 0 ? x + a : x + a + w - lw, sobe = Math.round(5 * Math.sin(u * Math.PI / 2)); for (let i = 0; i < lw; i++) { const s = Math.floor(i / lw * (w - 4)) + 2, longe = dobra < 0 ? i / lw : 1 - i / lw, d = Math.round(sobe * longe); q.drawImage(c, a + s, b + 2, 1, h - 2, X + i, y0 + b + d, 1, h - 2 * d + (d ? d : 0)); } q.fillStyle = 'rgba(24,14,26,' + (.34 * u).toFixed(2) + ')'; q.fillRect(X, y0 + b, lw, h); q.restore();
}
 
function quina(q, x, F, n, o, dobra) {
  const l = agora(o), y0 = o.oy + 62, h = base(n) - 62, X = dobra < 0 ? x + 5 : x + F - 10, R_ = (c, a, b, w, k) => { q.fillStyle = naLuz(c, l, .3); q.fillRect(a, b, w, k); };
  R_('#4a2a22', X, y0, 5, h); R_('#8a5636', X + 1, y0 + 1, 3, h - 2); R_('#a56a44', dobra < 0 ? X + 3 : X + 1, y0 + 1, 1, h - 2); R_('#6d4029', dobra < 0 ? X + 1 : X + 3, y0 + 1, 1, h - 2); R_('#d9a441', dobra < 0 ? X + 4 : X - 1, y0 + 78, 2, 5); R_('#a5762c', dobra < 0 ? X + 4 : X - 1, y0 + 82, 2, 1);
}

 
const virados = new WeakMap();
 
function olhando(gato, quadro, dx) {
  if (!dx || !/^sentado-\d1\d$/.test(quadro)) return quadro; const id = quadro + (dx < 0 ? '-esq' : '-dir'); if (gato.quadros[id]) return id; const k = gato.quadros[quadro], OLHO = /([yg]+)(k{1,4})([yg]+)/g; if (!k) return quadro;
  const linhas = k.linhas.map(l => /[yg]k{1,4}[yg]/.test(l) ? l.replace(OLHO, (_, a, m, b) => { const T = a + b, i = Math.max(0, Math.min(T.length, a.length + (m.length > 1 ? 2 : 1) * Math.sign(dx))); return T.slice(0, i) + m + T.slice(i); }) : l); gato.quadros[id] = { ...k, linhas }; return id;
}
let feitos = new Map();
function ele(q, gato, quadro, X, pe, o, { some = 1, perto = .5, chao = true } = {}) { 
  const k = gato.quadros[quadro]; if (!k) return null; const w = k.linhas[0].length, h = k.linhas.length, p0 = gato.quadros[quadro.replace(/^(sentado|orelha).*/, 'sentado-111')] || k, x = Math.round(X - p0.linhas[0].length / 2) + (k.x - p0.x), y = pe - p0.linhas.length + (k.y - p0.y), { L, ab, chave } = o.luz || agora(o), f1 = ab * L.expo * L.expo ** .2 * perto, id = [quadro, chave, o.onde, x - (o.solta || 0), pe - o.oy, some].join(), dele = feitos.get(gato) || {}; if (!feitos.has(gato)) { feitos = new Map([[gato, dele]]); }
  let g = dele[id]; if (!g) {
    if (Object.keys(dele).length > 80) for (const a in dele) delete dele[a]; const tab = {}, corDe = n => tab[n] ||= cor(gato.cor[n]).map((v, i) => { const olho = 'ygIJB'.includes(n); let c = L.gato[i] + LuzDoQuarto.NO_GATO[i] * f1 * (n === 'h' || n === 'q' ? 1.25 : 1); if (olho) return cap(v * Math.max(c, .95)); return cap(Math.min(v * c, Math.max(v, [250, 226, 190][i]))); });
    const c = novo(w, h), t = c.getContext('2d'), im = t.createImageData(w, h), pes = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = k.linhas[j][i]; if (n === '.') continue; if (j >= h - 4) pes[i] = 1; if (some < 1 && (B4_[(j & 3) * 4 + (i & 3)] + .5) / 16 > some) continue; const v = corDe(n), b = (j * w + i) * 4; im.data[b] = v[0]; im.data[b + 1] = v[1]; im.data[b + 2] = v[2]; im.data[b + 3] = 255; }
    if (some >= 1 && window.FioDeLuz && x >= 1 && x + w < q.canvas.width - 1) { const f = q.getImageData(x - 1, y - 1, w + 2, h + 2).data; FioDeLuz(im.data, w, h, { letra: (i, j) => (k.linhas[j] || '')[i] || '.', atras: (i, j) => { if (i < -1 || j < -1 || i > w || j > h) return null; const b = ((j + 1) * (w + 2) + i + 1) * 4; return [f[b], f[b + 1], f[b + 2]]; }, coberto: () => false, lado: 1, f1 }); }
    t.putImageData(im, 0, 0); g = { c, pes }; if (x >= 1 && x + w < q.canvas.width - 1 || some < 1) dele[id] = g;
  }
  if (chao) { q.globalAlpha = .34 * some; q.fillStyle = '#180e1a'; let a = -1; for (let i = 0; i <= w; i++) if (g.pes[i]) { if (a < 0) a = i; } else if (a >= 0) { q.fillRect(x + a - 1, pe, i - a + 2, 1); q.fillRect(x + a + 1, pe + 1, Math.max(0, i - a - 2), 1); a = -1; } q.globalAlpha = 1; }
  q.drawImage(g.c, x, y); return { x0: x, y0: y, x1: x + w, y1: y + h };
}

 
const PATA_MAX = 10; let pedaco = null, deQuem = null;
function pata(q, x, n, o, gato, quem, { sai = 1, t = 0 } = {}) { 
  if (!window.PedacoDele || sai <= 0) return; if (deQuem !== gato) { deQuem = gato; pedaco = PedacoDele(gato, quem); } const B = base(n), y = Math.round((1 - sai) * -PATA_MAX), bate = Math.sin(t * 7) > .55 ? 1 : 0, cx = 27 + Math.round(3 * Math.sin(t * 2.1)), { L, ab, chave } = agora(o);
  const c = { id: 'porbaixo' + cx, pedaco: 'pata', de: [cx, B - 9], x: cx, y: B + 4, recorte: [cx - 8, B, cx + 8, B + PATA_MAX] }; q.save(); q.beginPath(); q.rect(x + 6, o.oy + B, LARGA - 12, PATA_MAX + 1); q.clip(); q.fillStyle = 'rgba(24,14,26,.30)'; if (sai > .5) q.fillRect(x + cx - 6, o.oy + B + 8 + y - bate, 13, 2); pedaco.poe(q, x, o.oy + y - bate, c, { t: 0, quieto: true, luz: { L, forca: ab * L.expo * .5, chave } }); q.restore();
}

 
const CORPO = { rajado: .87, laranja: .84, preto: .76, siames: 1.3, tricolor: 1.14, cinza: .91, 'rajado-novo': 1, 'rajado-velho': .8 }, miados = {};
const motor = () => Sons.ligado && Sons.motor && !document.hidden ? Sons.motor : null;
function passa(m, { lado: s = 0, abafado = false, volume = 1 }) { const c = m.ctx, g = c.createGain(); g.gain.value = volume; let fim = g; if (abafado) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 620; f.Q.value = .5; fim.connect(f); fim = f; } if (s && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = .7 * s; fim.connect(p); fim = p; } fim.connect(m.saida); return g; }
function mia(o) { const m = motor(); if (!m || !Sons.canal('voz')) return false; const c = m.ctx, n = o.arq || 'miado-b'; miados[n] ||= fetch(new URL(`../som/arquivos/${n}.m4a`, location.href.replace(/[^/]*$/, ''))).then(r => r.arrayBuffer()).then(b => c.decodeAudioData(b)).catch(() => { delete miados[n]; }); miados[n].then(b => { if (!b) return; const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = o.arq ? 1 : Math.sqrt(CORPO[o.voz] || 1); s.connect(passa(m, { ...o, volume: (o.volume || 1) * (o.ganho || 1) * (o.abafado ? 1.5 : 1) })); s.start(); }); return true; }
let chiado = null; function arranha(o) {
  const m = motor(); if (!m || !Sons.canal('sons')) return; const c = m.ctx, t0_ = c.currentTime + .01; if (!chiado) { chiado = c.createBuffer(1, c.sampleRate * .5, c.sampleRate); const d_ = chiado.getChannelData(0); for (let i = 0; i < d_.length; i++) d_[i] = Math.random() * 2 - 1; }
  const para = passa(m, { ...o, volume: .5 * (o.volume || 1) }); for (let i = 0; i < 3; i++) { const t = t0_ + i * .13, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = chiado; f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.setValueAtTime(2600 - i * 250, t); f.frequency.linearRampToValueAtTime(1500, t + .1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.8, t + .012); g.gain.exponentialRampToValueAtTime(.01, t + .105); s.connect(f).connect(g).connect(para); s.start(t, i * .1, .12); }
  const b = c.createOscillator(), g = c.createGain(); b.frequency.setValueAtTime(130, t0_); b.frequency.exponentialRampToValueAtTime(70, t0_ + .08); g.gain.setValueAtTime(.5, t0_); g.gain.exponentialRampToValueAtTime(.01, t0_ + .1); b.connect(g).connect(para); b.start(t0_); b.stop(t0_ + .12);
}
return { LARGA, PAREDE, ELE, FOLGA: FOLGA_, VAO, VAO_VIDRO, PATA_MAX, base, naLuz, agora, parede, coluna, poeAlto, fechada, gira, quina, olhando, ele, pata, mia, arranha };
})();
