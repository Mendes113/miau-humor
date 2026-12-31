(raiz => {
const L = 57, C = 28, MAIS = { v: '#fff8d4', b: '#fdf8ec', p: '#f6f0e2' };
const ler = s => s.trim().split(/\s+/), hexa = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), claro = c => { const [r, g, b] = hexa(c); return (r * .3 + g * .59 + b * .11) / 255; };
const mistura = (a, b, f) => { const q = hexa(b); return '#' + hexa(a).map((v, i) => Math.round(v + (q[i] - v) * f).toString(16).padStart(2, '0')).join(''); };
 
const LARGO = {
  c1: [8, 34, '..kkkkkkkkk.... .kkggkkkkggkk.. kkyykkkkkkyykk. .kyykkkkkkyyyk. .kyykkkkkkyyyyk ..kyykkkkyyyykk ...kyyyyyyyykkk ....kkkkkkkk.kk'],
  c2: [8, 32, '....kkkkkk..... ..kkgkkkkgkk... .kyykkkkkkyyk.. kkykkkkkkkkyyk. kkykkkkkkkkyyk. .kykkkkkkkkyyk. .kykkkkkkkkyykk ..kykkkkkkyyykk ..kyykkkkyyykkk ...kkyyyyyykkkk .....kkkkkk.kkk'],
  b0: [7, 31, '.....kkkkkk..... ...kkkkkkkgkk... ..kgkkkkkkkgyk.. .kykkkkkkkkkyyk. kkykkkkkkkkkyyk. kkykkkkkkkkkyyk. .kykkkkkkkkkyyk. .kykkkkkkkkkyykk ..kykkkkkkkyyykk ..kyykkkkkyyykkk ...kyyyyyyyykkkk ....kkyyyyykkkkk ......kkkkkk.kkk'],
  p0: [7, 33, '.....kkkkkkk.... ..kkkkkkkkkkkk.. kkykkkkkkkkkyyk. .kykkkkkkkkkyyk. .kykkkkkkkkkyykk ..kykkkkkkkyyykk ..kykkkkkkkyyykk ..kyykkkkkyyykkk ...kyyyyyyyykkkk ....kkyyyyykkkkk ......kkkkkk.kkk'],
  p2: [8, 39, 'kk............. .kkkk.........k ...kkkkkkkkkkkk ......kkkkkk...'],
}, LUZ_LARGO = { c1: [16, 37, 1, 1, 14.5], c2: [16, 35, 1, 2, 14.5], b0: [15, 34, 2, 2, 14.5], b1: [15, 35, 2, 2, 14.5], p0: [15, 35, 2, 2, 14.5] };
 
const MENOR = {
  c1: [0, 2, '...kkkkkkk... .kkggkkkggkk. kkyykkkkkyyk. .kykkkkkkkyyk .kyykkkkkyyyk ..kyykkkyykkk ...kyyyyykkkk ....kkkkk.kkk'],
  c2: [0, 0, '...kkkkkk.... ..kkgkkkgkk.. .kyykkkkkyyk. kkykkkkkkkyk. kkykkkkkkkyyk .kykkkkkkkyyk .kyykkkkkyyyk ..kyykkkyykkk ...kyyyyykkkk ....kkkkk.kkk'],
  b0: [-1, -1, '....kkkkkk.... ..kkgkkkkgkk.. .kyykkkkkkyyk. kkykkkkkkkkyk. kkykkkkkkkkyyk .kykkkkkkkkyyk .kykkkkkkkkyyk ..kykkkkkkyyyk ..kyykkkkyykkk ...kyyyyyykkkk ....kkyyyykkkk ......kkkk.kkk'],
  p0: [-1, 1, '....kkkkkkk... ..kkkkkkkkkkk. kkykkkkkkkkyyk .kykkkkkkkkyyk .kykkkkkkkkyyk ..kykkkkkkyyyk ..kyykkkkyykkk ...kyyyyyykkkk ....kkyyyykkkk ......kkkk.kkk'],
  p2: [0, 6, 'kk........... .kkkk.......k ...kkkkkkkkkk .....kkkkkk..'],
}, LUZ_MENOR = { c1: [7, 4, 1, 1, 6], c2: [7, 3, 1, 2, 6], b0: [6, 2, 2, 2, 5.5], b1: [6, 3, 2, 2, 5.5], p0: [6, 3, 2, 2, 5.5] };
for (const k in MENOR) MENOR[k][2] = ler(MENOR[k][2]); for (const k in LARGO) LARGO[k][2] = ler(LARGO[k][2]);
 
const Q_LARGO = { c1: [1, 1, '..kkkk.. .dkkkkd. dykkkkyd dykkkkyd .dykkyyd .dyyyydd ..dddd..'], b0: [0, 0, '...kkkk.. ..dkkkdd. .dkkkkkd. dykkkkkyd dykkkkkyd .dykkkyyd .dyyyyydd ...dddd..'], p2: [1, 5, 'kk...... .kkkkkkk'] };
const Q_MENOR = { c1: [0, 2, '..kkk.. .kkkkk. dykkkyd dyykyyd .ddddd.'], b0: [0, 0, '..kkk.. .dkkkd. dkkkkkd dykkkyd dykkkyd .dyyyd. ..ddd..'], p2: [0, 4, 'k.....k .kkkkk.'] };
const Q_ESTREITO = { c1: [0, 2, '..kkk. .kkkkk dykkyd dyyyyd .dddd.'], b0: [0, 0, '..kkk. .dkkkd dkkkkd dykkyd dykkyd .dyyyd ..ddd.'], p2: [0, 4, 'k..... .kkkk.'] };
for (const T of [Q_LARGO, Q_MENOR, Q_ESTREITO]) for (const k in T) T[k][2] = ler(T[k][2]);
 
const GATO = {
  rajado: { tira: [28, 34, 9, 24, { p: 'm', l: 'm' }], tons: ['c', 'p', 'l'], risco: ['d', 'd', 's'], olho: [16, 23, 14, 19], q: [Q_LARGO, 15, 12, 51, 20, 14], boca: [26, 24] },
  siames: { em: [11, 36], estreito: true, tons: ['m', 'z', 'z'], risco: ['v', 'v', 'v'], olho: [20, 25, 15, 18], q: [Q_ESTREITO, 20, 13, 54, 22, 15], boca: [27, 23] },
  preto: { em: [10, 37], tira: [33, 37, 8, 25, { l: 'm' }], tons: ['w', 'l', 'l'], risco: ['k', 'd', 'd'], olho: [18, 23, 13, 16], q: [Q_MENOR, 18, 11, 54, 21, 13], boca: [27, 22] },
  laranja: { em: [9, 34], tira: [29, 34, 7, 24, { l: 'm' }], olho: [22, 27, 14, 16], q: [Q_MENOR, 21, 11, 64, 24, 13], boca: [32, 23] },
  tricolor: { em: [11, 38], estreito: true, tira: [34, 39, 9, 24, { j: 'p', l: 'm' }], olho: [17, 22, 12, 15], q: [Q_ESTREITO, 18, 10, 50, 20, 12], boca: [25, 21] },
  cinza: { em: [8, 35], tira: [30, 35, 7, 23, { l: 'm' }], olho: [26, 32, 13, 15], q: [Q_MENOR, 26, 10, 72, 29, 12], boca: [36, 22] },
};
 
function volume(l) {
  const m = l.map(r => [...r]), eh = c => c === 'y' || c === 'g', ys = m.flatMap((r, y) => r.some(eh) ? [y] : []); if (!ys.length) return m; const a = ys[0], n = ys.at(-1) - a + 1;
  for (const y of ys) { const xs = m[y].flatMap((c, x) => eh(c) ? [x] : []), inteira = xs.length > 1 && xs.length === xs.at(-1) - xs[0] + 1; for (const x of xs) m[y][x] = y === a && n > 7 ? 'I' : y - a < Math.ceil(n * .45 - .5) ? 'g' : inteira ? 'J' : 'y'; } return m;
}
 
const risca_ = cor => cor.D || cor.k, FRACO = .58, FORCA = u => Math.min(.85, .24 + Math.max(0, claro(u) - .21) * 1.5);
function tintas(cor) {
  const de = new Map(), alvo = mistura(cor.h, MAIS.p, .3), fundo = cor.d || risca_(cor); let n = 0xe000; const nova = (chave, faz) => { if (!de.has(chave)) { const c = String.fromCharCode(n++); cor[c] = faz(); de.set(chave, c); } return de.get(chave); };
  return {
    luz: (c, forte) => nova(c + forte, () => mistura(cor[c], alvo, FORCA(cor[c]) * (forte ? 1 : FRACO))),
    sombra: (c, f) => claro(cor[c]) > .7 ? c : nova(c + 's' + f, () => mistura(cor[c], fundo, f)), 
    fio: c => nova(c + 'f', () => mistura(cor[c], cor.e, .22)),
    lingua: () => nova('t', () => mistura(cor.t, cor.k, .25)),
    contorno: c => nova(c + 'd', () => mistura(cor.k, cor[c], .3 + .4 * Math.max(0, claro(cor[c]) - .5))),
  };
}
const SOBE = { '-3': 'p', '-2': 'pp', '-1': 'pp', 0: 'cpp', 1: 'ccp', 2: 'ccp', 3: 'ccp', 4: 'cp', 5: 'c', 6: 'p' };
raiz.poeCaraDePidao = (G, montado = false) => {
  const Q = G.quadros, F = G.rosto, D = GATO[G.id]; if (F.pidao && Q['sentado-pidao-1b01']) return; const cor = F.cor; for (const c of new Set([cor, G.cor])) Object.assign(c, { I: mistura(c.k, c.g, .5), J: mistura(c.y, MAIS.v, .36), B: MAIS.b });
  const fixo = !montado && D.tons, T = tintas(cor), TQ = G.cor === cor ? T : tintas(G.cor);
 
  const [ex, ey] = D.em || [0, 0], olho = k => { const [x, y, l] = (D.em ? MENOR : LARGO)[k]; return D.estreito && x < 0 ? [ex, ey + y, l.map(r => r.slice(1))] : [ex + x, ey + y, l]; };
  const olhos = k => {
    const a = F.camadas['boca-fechada'].map(() => Array(L).fill('.')), [x, y, l] = olho(k === 'b1' ? 'b0' : k), luz = (D.em ? LUZ_MENOR : LUZ_LARGO)[k]; volume(l).forEach((r, j) => r.forEach((c, i) => { if (c !== '.') a[y + j][x + i] = c; })); volume(l).forEach((r, j) => r.forEach((c, i) => { if (c !== '.') a[y + j][2 * C - x - i] = c; }));
    if (luz) { const [lx, ly, w, h, meio] = luz, X = ex + lx, M = ex + meio; for (const x0 of [X, Math.round(X + 2 * C - 2 * M)]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) a[ey + ly + j][x0 + i] = 'B'; } return a;
  };
  const cabeca = meio => {
    const a = F.camadas.cabeca.map(r => [...r]), [x, y, l] = olho('b0'), W = l[0].length, n = l.length, fim = l.map(r => r.replace(/\.+$/, '').length - 1);
    if (D.tira) { const [y0, y1, x0, x1, troca] = D.tira; for (let Y = y0; Y < y1; Y++) for (let X = x0; X < x1; X++) for (const q of [X, 2 * C - X]) { let c = a[Y][q]; for (let j = Y; j > 12 && c === 'G'; j--) c = a[j][q]; if (c !== '.') a[Y][q] = troca[c] || c; } } 

    const era = a.map(r => [...r]), poe = (X, Y, qual) => { for (const q of [X, 2 * C - X]) { const c = era[Y][q]; if ('k.D'.includes(c)) continue; if (qual === 'f') { if (claro(cor[c]) > .78) a[Y][q] = T.fio(c); continue; } a[Y][q] = fixo ? { c: D.tons[0], p: D.tons[1], l: D.tons[2], 1: D.risco[0], 2: D.risco[1], 3: D.risco[2] }[qual] : qual === 'c' ? T.luz(c, true) : 'pl'.includes(qual) ? T.luz(c, false) : T.sombra(c, qual === '3' ? .35 : .6); } };
    for (const j of [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6]) { if (meio && j < 2) continue; const b = x + (j >= 0 ? fim[j] : fim[1] + (j < -2)) + 1; [...SOBE[j]].forEach((c, k) => { if (b + k <= x + W + 1) poe(b + k, y + j, c); }); if (!fixo && !(b + SOBE[j].length > x + W + 2)) poe(b + SOBE[j].length, y + j, 'f'); }
    if (!meio) for (let X = 4; X < W - 3; X++) { let f = 0; l.forEach((r, j) => { if (r[X] !== '.') f = j; }); poe(x + X, y + f + 1, 'l'); }
    const t = x + W - 1; poe(t, y + n, '1'); poe(t + 1, y + n, '2'); poe(t + 1, y + n + 1, '2'); poe(t + 1, y + n + 2, '3'); return a;
  };
  const texto = a => a.map(r => r.join('')); F.pidao = { 'cabeca-1': texto(cabeca(true)), 'cabeca-2': texto(cabeca(false)) }; for (const k of ['c1', 'c2', 'b0', 'b1', 'p0', 'p2']) F.pidao['olhos-' + k] = texto(olhos(k));
  if (Q['sentado-pidao-1b01']) return; 
 
  const [OLHO, qx, qy, soma, lx, ly] = D.q, [bx, by] = D.boca, w = OLHO.b0[2][0].length, topo = l => l.findIndex(r => [...r].includes('y')), base = topo(Q['sentado-111'].linhas);
  const perto = (a, x, y, c) => { let n = 0; for (let j = -3; j < 4; j++) for (let i = -3; i < 4; i++) if (a[y + j][x + i] === c) n++; return n > 1; }; 
  for (const resp of [1, 2, 3]) for (const rabo of [1, 2, 3]) {
    const q = Q[`sentado-${resp}1${rabo}`], normal = q.linhas.map(r => [...r]), s = topo(normal) - base;
 
    const limpo = normal.map(r => [...r]), fecha = Q[`sentado-${resp}3${rabo}`].linhas, [ax, bx1, ay, by1] = D.olho;
    for (let y = ay + s; y <= by1 + s; y++) for (let x = ax; x <= bx1; x++) for (const [X, dentro] of [[x, 1], [soma + (D.em ? 0 : 1) - x, -1]]) if ('kyg'.includes(normal[y][X])) { const eh = c => c && !'kygD.'.includes(c); let c = D.em ? fecha[y][X] : 'm'; if (D.em && !perto(normal, X, y, c)) c = ''; for (let d = 1; d < 9 && !eh(c); d++) c = eh(normal[y][X + d * dentro]) ? normal[y][X + d * dentro] : normal[y][X - d * dentro]; limpo[y][X] = c; }
    for (const k of ['c1', 'b0', 'b1', 'p2', 'mia']) {
      const a = limpo.map(r => [...r]), qual = k === 'b1' || k === 'mia' ? 'b0' : k, [dx, dy, l] = OLHO[qual], v = qual === 'p2' ? l.map(r => [...r]) : volume(l), par = D.em || qual === 'b0' ? soma : 52, X = qx + dx, Y = qy + dy + s, r = qx + w - 1;
      const tom = (x, y, forte) => { for (const p of [x, soma + (D.em ? 0 : 1) - x]) { const c = limpo[y + s][p]; if (!'kD.'.includes(c)) a[y + s][p] = fixo ? D.tons[forte ? 0 : 1] : TQ.luz(c, forte); } };
      if (k !== 'c1') { tom(r, qy, false); tom(r, qy + 1, false); tom(r + 1, qy + 2, true); tom(r + 1, qy + 3, false); }
      if (!D.em) for (const p of [24, 28]) a[20 + s][p] = fixo ? 'd' : TQ.sombra(limpo[20 + s][p], .6);
      v.forEach((ln, j) => ln.forEach((c, i) => { if (c === '.') return; for (const p of [X + i, par - X - i]) a[Y + j][p] = c === 'd' ? D.em || montado ? TQ.contorno(limpo[Y + j][p]) : 'd' : c; }));
      if (qual === 'b0' || k === 'c1' && !D.em) { const m = D.em ? qx + (w === 7 ? 3 : 2.5) : k === 'c1' ? 19.5 : 19, y = ly + s + (k === 'b1'); for (const p of [lx, Math.round(lx + par - 2 * m)]) a[y][p] = 'B'; }
      if (k === 'mia') { for (const i of [-1, 0, 1]) { a[by + s][bx + i] = 'k'; a[by + 1 + s][bx + i] = i ? D.em || montado ? 'k' : 'd' : D.em ? TQ.lingua() : 'n'; } }
      Q[`sentado-pidao-${resp}${k}${rabo}`] = { ...q, linhas: Array.isArray(q.linhas[0]) ? a : texto(a) };
    }
  }
};
})(typeof window === 'undefined' ? globalThis : window);
