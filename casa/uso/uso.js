(raiz => {
 
const DIAS = [[4, 'sofa'], [7, 'almofada'], [20, 'sofa'], [45, 'sofa']];
const marcas = dias => { const m = { sofa: 0, almofada: 0 }; for (const [d, k] of DIAS) if (dias >= d) m[k]++; return m; };
 
 
const PECA = {
  sofa: { camada: 'poltrona', tinta: /^col/, canto: 'braco', letras: { l: 'colL', c: 'col', e: 'colE' }, so: /^(col|par|rod)/ }, 
  almofada: { camada: 'poltrona', tinta: /^tap/, canto: 'direita', letras: { l: 'tapL', c: 'tap', e: 'tapE' }, so: /^tap[EL]?$/ },
};
const MARCAS = {
  sofa: [ 
    [[-9, 29, ['...l.....', '...l.....', '...l.....', '....l....', '....l....', '....e....']]],
    [[-9, 23, ['.......l.', '.......l.', '.......l.', '.......l.']], [-9, 29, ['.....l...', '.....l...', '......l..', '......l..', '......l..', '......l..', '......e..']]],
    [[-9, 16, ['.....l...', '.....l...', '....l....', '....l....']], [-9, 29, ['.l.......', '.l.......', '.l.......', '.l.......', '..l......', '..l......', '..e......']]],
  ],
  almofada: [[[-17, 7, ['......cccccc', '...cccccccccc', '..ccccccccccc', '.....cccccccc'].map(l => l.padEnd(13, '.'))]]],
};
const cantos = new WeakMap();
 
function cantoDe(c, k) { let g = cantos.get(c.cam); if (!g) cantos.set(c.cam, g = {}); if (g[k]) return g[k]; const P = PECA[k], a = c.cam[P.camada]; let x0 = 1e9, x1 = -1, y0 = 1e9; for (let i = 0; i < a.length; i += 2) if (P.tinta.test(c.nomes[a[i + 1]])) { const x = a[i] % c.W, y = a[i] / c.W | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); }
  if (P.canto === 'braco') { y0 = 1e9; for (let i = 0; i < a.length; i += 2) if (P.tinta.test(c.nomes[a[i + 1]]) && a[i] % c.W > x1 - 5) y0 = Math.min(y0, a[i] / c.W | 0); } return g[k] = [P.canto === 'esquerda' ? x0 : x1, y0]; }
 
function marca(e, c) {
  const m = marcas(e.uso.dias), sem = new Set(e.sem || []);
  for (const k in PECA) { if (!m[k] || sem.has(PECA[k].camada)) continue;
    const P = PECA[k], [X, Y] = cantoDe(c, k); for (const grupo of MARCAS[k].slice(0, m[k])) for (const [dx, dy, linhas] of grupo) linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) { if (l[x] === '.') continue; const px = X + dx + x, p = (Y + dy + y) * c.W + px; if (px >= 0 && px < c.W && P.so.test(c.nomes[c.mat[p]])) c.mat[p] = c.idx[P.letras[l[x]]]; } }); }
}
 
const TOCA = { quadro: ['fundo', /^mad/], disco: ['toca0'], planta: ['areca'], pote: ['potefrente'], abajur: ['abajur'], sofa: ['poltrona', /^col/], bolinha: ['bola'], janela: ['fundo', /^(ceu|cid|jan)\d/], saco: ['saco'], folhinha: [null, null, /^folhinha/], maleta: [null, null, /^maleta$/] }; 
const ESPERA = [9400, 12600, 10800, 13700, 9900, 11900, 13100, 10300, 14000, 11300], VOLTA = ESPERA.reduce((a, b) => a + b, 0), DURA = 560;
 
const ESTRELA = [[70, ['.....', '.....', '..a..', '.....', '.....']], [150, ['.....', '..b..', '.bab.', '..b..', '.....']], [260, ['..b..', '.bab.', 'baaab', '.bab.', '..b..']], [380, ['..b..', '.aba.', 'bbabb', '.aba.', '..b..']], [470, ['..b..', '..a..', 'baaab', '..a..', '..b..']], [DURA - 40, ['.....', '..b..', '.bab.', '..b..', '.....']], [DURA, ['.....', '.....', '..a..', '.....', '.....']]], TINTA = { a: [255, 250, 236], b: [222, 142, 40] };
function brilho(ms, responde) { let n = Math.floor(ms / VOLTA) * ESPERA.length, t = ms % VOLTA; for (const e of ESPERA) { if (t < e) break; t -= e; n++; } const u = t - (ESPERA[n % ESPERA.length] - DURA); return u < 0 ? null : { n, fase: ESTRELA.findIndex(([ate]) => u < ate), responde }; }
 
const tocou = (e, k) => { if (!(k in TOCA)) return false; if (!e.tocou || typeof e.tocou !== 'object' || Array.isArray(e.tocou)) e.tocou = {}; if (e.tocou[k]) return false; e.tocou[k] = 1; return true; };
let achado = { n: -1, cam: null, p: -1 };
 
function acha(e, c) {
  const { W, M, cam, nomes, mat, solto } = c, lista = [];
  for (const k in TOCA) {
    if (k === 'janela' && e.visita && e.visita.quadro) continue; 
    const [camada, tinta, posto] = TOCA[k], da = new Map();
    if (posto) { for (const q of e.presentes) if (posto.test(q.id)) { const a = solto[q.id]; for (let i = 0; i < a.length; i += 3) if (a[i + 2] !== 1) da.set((a[i + 1] + q.y) * W + a[i] + q.x + M, a[i + 2]); } }
    else { const a = cam[camada]; if (!a || (e.sem || []).includes(camada)) continue; for (let i = 0; i < a.length; i += 2) if (a[i + 1] !== 1 && (!tinta || tinta.test(nomes[a[i + 1]]))) da.set(a[i], a[i + 1]); }
    if (k === 'saco' && (e.saco.qual !== 'saco' || e.saco.x || e.saco.y)) continue; const solta = k === 'saco' || k === 'pote', ve = p => da.has(p) && (solta || mat[p] === da.get(p)) && !c.gato.has(p), longeDele = p => { for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) if (c.gato.has(p + y * W + x)) return false; return true; }; let melhor = -1, nota = -1e9;
    for (const p of da.keys()) { const x = p % W - M, y = p / W | 0; if (x < 2 || x > 127 || x * 1.5 - y <= nota) continue; if (!ve(p) || !ve(p + 1) || !(ve(p - W) || ve(p + W)) || !longeDele(p) || !e.brilho.responde(k, x, y)) continue; melhor = p; nota = x * 1.5 - y; }
    if (melhor >= 0) lista.push([k, melhor]);
  }
  return lista.length ? lista[e.brilho.n % lista.length] : [null, -1];
}
function brilha(saida, e, c) {
  if (achado.n !== e.brilho.n || achado.cam !== c.cam) achado = { n: e.brilho.n, cam: c.cam, l: acha(e, c) }; const [k, p] = achado.l; Uso.ultimo = k; if (p < 0 || !e.brilho.responde(k, p % c.W - c.M, p / c.W | 0)) return;
  ESTRELA[e.brilho.fase][1].forEach((l, y) => [...l].forEach((v, x) => { const i = p + (y - 2) * c.W + x - 2; if (TINTA[v] && i >= 0 && !c.gato.has(i)) TINTA[v].forEach((t, j) => saida[i * 4 + j] = t); }));
}
const chave = e => (e.uso ? '|' + Object.values(marcas(e.uso.dias)) : '');
 
const TROCAS = [
  ['cena.js', 'molho: o.molho || 0', 'uso: raiz.Uso && o.uso || null, brilho: raiz.Uso && o.brilho || null, molho: o.molho || 0'],
  ['cena.js', 'e.chave = e.sala + [', "if (e.uso) e.sala += Uso.chave(e); e.chave = e.sala + [e.brilho && [e.brilho.n, e.brilho.fase], "],
  ['cena.js', '    livre.fill(0); if (', '    if (e.uso) Uso.marca(e, { W, cam, nomes, idx, mat });   // as marcas de uso: ../casa/uso/uso.js\n    livre.fill(0); if ('],
  ['cena.js', 'if (e.sache) poeSache(e.sache, poe); return saida;', 'if (e.sache) poeSache(e.sache, poe); if (e.brilho) Uso.brilha(saida, e, { W, M, cam, nomes, mat, solto, gato: letrasDoGato(e.quadro, e.lugar ? e.lugar.dx : 0, e.lugar ? e.lugar.dy : 0) }); return saida;'],
  ['casa.js', 'const temPassaro = ', `// ---- as marcas de uso e o brilho do que se toca: ../casa/uso/uso.js. Os dias sao os que a pessoa veio
const usoDaCasa = () => deProva || !window.Uso || !Avanco.A ? null : { dias: Avanco.A.conf.e.dias };
// a peca brilha so onde o dedo vale para ela agora, e fora das placas do alto. Parado com "reduzir movimento", com ele falando, no flagra e com papel na frente
const jaTocou = k => !!(Avanco.A && Avanco.A.conf.e.tocou && Avanco.A.conf.e.tocou[k]), tocouEm = k => { if (window.Uso && Avanco.A && Uso.tocou(Avanco.A.conf.e, k)) Avanco.A.guarda('conf'); };   // o que a pessoa ja tocou nao brilha mais
const respondeEm = (k, qx, qy) => { const p = { x: qx + ox + M, y: qy + oy, qx, qy }; return p.y > (lado ? 2 : lugarRonrom().y + 17) && p.y < H - 3 && !jaTocou(k) && !dentro(toqueSom(), p.x, p.y) && !dentro(toqueJogos(), p.x, p.y) && (noToqueCasa(p) || alvo(p)) === k; };
const brilhoDaCasa = () => deProva || !window.Uso || quieto || !casa || !v || v.fala || flagra || ganho || dono !== null || papelDoArco() ? null : Uso.brilho(relogio, respondeEm);
const temPassaro = `],
  ['casa.js', "const daCasa = () => ({ ", "const daCasa = () => ({ uso: usoDaCasa(), "],
  ['index.html', 'sala.estado({ ...o, ...v, ...TelaAv.semEle() })', 'sala.estado({ ...o, ...v, ...TelaAv.semEle(), brilho: brilhoDaCasa() })'],
  ['index.html', 'jogo.aperta(onde, onde === ', 'tocouEm(onde); jogo.aperta(onde, onde === '],
  ['index.html', "jogo.aperta(a, 'cabeca'); jogo.solta(); };", "tocouEm(a); jogo.aperta(a, 'cabeca'); jogo.solta(); };"],
  ['index.html', "$('bquadro').onclick = () => abreAlbum();", "$('bquadro').onclick = () => { tocouEm('quadro'); abreAlbum(); };"],
  ['quarto.js', 'function fazCasa(onde) {', 'function fazCasa(onde) {\n  tocouEm(onde);'],
  ['index.html', '<script src="casa.js?v=6"', '<script src="../casa/uso/uso.js?v=1" onerror="deNovo()"></script>\n<script src="casa.js?v=7"'],
  ['index.html', '<script src="quarto.js?v=16"', '<script src="quarto.js?v=17"'],
  ['index.html', '<script src="cena.js?v=10"', '<script src="cena.js?v=11"'],
];
const liga = (arquivo, texto) => TROCAS.filter(t => t[0] === arquivo).reduce((s, [, a, b]) => { if (s.includes(b)) return s; if (s.split(a).length !== 2) throw Error(arquivo + ' mudou: ' + a); return s.replace(a, () => b); }, texto);
const Uso = raiz.Uso = { DIAS, marcas, MARCAS, PECA, marca, TOCA, brilho, brilha, chave, DURA, TROCAS, liga, tocou, ESTRELA, ultimo: null };
})(typeof window !== 'undefined' ? window : globalThis);
