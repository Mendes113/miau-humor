(raiz => {
const L = 57, A = 74, vazio = () => Array.from({ length: A }, () => Array(L).fill('.')), texto = a => a.map(r => r.join(''));
 
const poe = (a, x, y, linhas) => { linhas.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') a[y + j][x + i] = c; })); return a; }, espelho = l => l.map(r => [...r].reverse().join(''));
 
const ABERTO = [
  '......kkkkkkk....',
  '....kkkkkkkkkkk..',
  '..kkkkkkkkkkkkkk.',
  'kkkyyyykkkkkyykkk',
  '.kkyyyykkkkkyyyyk',
  '..kyyyykkkkkyyyyk',
  '..kyyyykkkkkyyyyk',
  '..kyyyykkkkkyyyyk',
  '..syyyykkkkkyyyys',
  '..syyyykkkkkyyyys',
  '..sgyyykkkkkyyygs',
  '...sggykkkkkyggs.',
  '....sgggggggggs..',
  '.....sssssssss...',
], MEIO = [
  '...lllllllll...',
  '...............',
  '...............',
  '.kkkkkkkkkkkkk.',
  'kkkkkkkkkkkkkkk',
  'kyyyykkkkkyyyyk',
  '.syyykkkkkyyys.',
  '.sggykkkkkyggs.',
  '..sgggkkkgggs..',
  '...ssgggggss...',
  '.....sssss.....',
], FECHADO = [
  '....lllllll....',
  '...............',
  'kk...........kk',
  '.kkk.......kkk.',
  '...kkkkkkkkk...',
  '.....sssss.....',
];
 
const DESDEM = [
  ['..lllllllllll..', '...............', '...............', 'kkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkk', 'kykkkkkyyyyyyyk', 'sykkkkkyyyyyyys', '.skkkkkyyyyygs.', '..sgkkkyygggs..', '...ssgggggss...', '.....sssss.....'],
  ['..lllllllllll..', '...............', '...............', 'kkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkk', 'kykkkkkyyyyyyyk', 'sykkkkkyyyyyyys', '.skkkkkyyyyygs.', '..sgkkkyygggs..', '...ssgggggss...', '.....sssss.....'],
], DESDEM_MEIO = ['..lllllllllll..', '...............', '...............', '...............', '...............', 'kkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkk', '.skkkkkyyyyygs.', '..sgkkkyygggs..', '...ssgggggss...', '.....sssss.....'],
DESDEM_FECHADO = ['..lllllllllll..', '...............', '...............', '...............', '...............', '...............', 'kkkkkkkkkkkkkkk', '.kkkkkkkkkkkkk.', '...sssssssss...'];
 
const SONO = ['...llllllll....', '..llllllllll...', '...............', 'kk.............', 'kkkkkkkkkkkkk..', '.kkkkkkkkkkkkkk', '..yyykkkkkyyyyk', '..sggkkkkkgggs.', '....ssssssss...'];
const SONO_MEIO = ['...llllllll....', '..llllllllll...', '...............', '...............', 'kk.............', 'kkkkkkkkkkkkk..', '.kkkkkkkkkkkkkk', '...ggkkkkkggg..', '....ssssssss...'];
const CONTENTE = ['....kkkkkkk....', '..kkkkkkkkkkk..', '.kkyykkkkkyykk.', 'kk.sggkkkggs.kk', 'k.............k'], CONTENTE_MEIO = ['...............', '....kkkkkkk....', '..kkkkkkkkkkk..', '.kksgkkkkkgskk.', 'kk...........kk', 'k.............k'];
const CONTENTE_FECHADO = ['...............', '...............', '....kkkkkkk....', '..kkkkkkkkkkk..', '.kkk.......kkk.', 'kk...........kk'];
const SUSTO = ['.....kkkkkkk.....', '...kkkkkkkkkkk...', '..kkyyyyyyyyykk..', '.kkyyyyyyyyyyykk.', '.kyyyyyyyyyyyyyk.', 'kyyyyykkkkkyyyyyk', 'kyyyykkkkkkkyyyyk', 'kyyyykkkkkkkyyyyk', 'kyyyykkkkkkkyyyyk', 'kyyyykkkkkkkyyyyk', 'kyyyykkkkkkkyyyyk', '.kyyyykkkkkyyyyk.', '.syyyyyyyyyyyyys.', '..sggyyyyyyyggs..', '...ssgggggggss...', '.....sssssss.....'];
 
const MENOR = {
  aberto: ['.....kkkkkkk...', '...kkkkkkkkkk..', '.kkkkkkkkkkkkk.', 'kkyyyykkkkyyykk', '.kyyyykkkkyyyyk', '.kyyyykkkkyyyyk', '.kyyyykkkkyyyyk', '.kyyyykkkkyyyyk', '.syyyykkkkyyyys', '.sgyyykkkkyyygs', '..sggykkkkyggs.', '...sggggggggs..', '....ssssssss...'],
  meio: ['..lllllllll..', '.............', '.............', '.kkkkkkkkkkk.', 'kkkkkkkkkkkkk', 'kyyykkkkyyyyk', 'syyykkkkyyys.', '.sggkkkkyggs.', '..sggggggss..', '....ssssss...'],
  fechado: ['...lllllll...', '.............', 'kk.........kk', '.kkk.....kkk.', '...kkkkkkk...', '....sssss....'],
  desdem: ['..lllllllll..', '.............', '.............', 'kkkkkkkkkkkkk', 'kkkkkkkkkkkkk', 'kykkkkyyyyyyk', 'sykkkkyyyyyys', '.skkkkyyyygs.', '..sgkkyyggs..', '...ssgggss...', '.....sss.....'],
  desdemMeio: ['..lllllllll..', '.............', '.............', '.............', '.............', 'kkkkkkkkkkkkk', 'kkkkkkkkkkkkk', '.skkkkyyyygs.', '..sgkkyyggs..', '...ssgggss...', '.....sss.....'],
  desdemFechado: ['..lllllllll..', '.............', '.............', '.............', '.............', '.............', 'kkkkkkkkkkkkk', '.kkkkkkkkkkk.', '...sssssss...'],
  sono: ['...llllll....', '..llllllll...', '.............', 'kk...........', 'kkkkkkkkkkk..', '.kkkkkkkkkkkk', '..yykkkkyyyyk', '..sgkkkkgggs.', '....ssssss...'],
  sonoMeio: ['...llllll....', '..llllllll...', '.............', '.............', 'kk...........', 'kkkkkkkkkkk..', '.kkkkkkkkkkkk', '...gkkkkggg..', '....ssssss...'],
  contente: ['....kkkkk....', '..kkkkkkkkk..', '.kkykkkkyykk.', 'kk.gkkkkgg.kk', 'k...........k'], contenteMeio: ['.............', '....kkkkk....', '..kkkkkkkkk..', '.kkgkkkkggkk.', 'kk.........kk', 'k...........k'],
  contenteFechado: ['.............', '.............', '....kkkkk....', '..kkkkkkkkk..', '.kkk.....kkk.', 'kk.........kk'],
  susto: ['.....kkkkkk....', '...kkkkkkkkkk..', '..kkyyyyyyyykk.', '.kkyyyyyyyyyykk', '.kyyyyyyyyyyyyk', '.kyyyykkkkyyyyk', '.kyyykkkkkkyyyk', '.kyyykkkkkkyyyk', '.kyyykkkkkkyyyk', '.kyyykkkkkkyyyk', '.kyyyykkkkyyyyk', '.syyyyyyyyyyyys', '..sggyyyyyyggs.', '...ssggggggss..', '.....ssssss....'],
}, LARGO = { aberto: ABERTO, meio: MEIO, fechado: FECHADO, desdem: DESDEM[0], desdemMeio: DESDEM_MEIO, desdemFechado: DESDEM_FECHADO, sono: SONO, sonoMeio: SONO_MEIO, contente: CONTENTE, contenteMeio: CONTENTE_MEIO, contenteFechado: CONTENTE_FECHADO, susto: SUSTO };
for (const T of [LARGO, MENOR]) T.pede = T.aberto.map((r, j) => j > 3 && j < T.aberto.length - 4 ? r.replace(/([yg])(k{4,5})([yg])/, (_, a, k) => 'k' + k + 'k') : r); 
for (const T of [LARGO, MENOR]) T.sustoMeio = T.susto.map((r, j) => j < 6 ? '.'.repeat(r.length) : j < 8 ? r.replace(/[yg]/g, 'k') : r); 
 
const ORELHA = [
  'sss................',
  'smms...............',
  'smmms..............',
  'smmmms.............',
  'smemmms............',
  'smeemmms...........',
  'smeeemmms..........',
  'smeeeemmms.........',
  'smeeeeemms.........',
  'smeeeeeemms........',
  'smeeeeeeemms.......',
  'smeeeeeeemmms......',
  'smeeeeeeeemmms.....',
  'smeeeeeeeemmms.....',
  'smeeeeeeeeemmms....',
  'smeeeeeeeeemmms....',
  'smeeeeeeeeeemmms...',
  'smeeeeeeeeeemmmms..',
  'smeeeeeeeeeeemmms..',
  'smeeeeeeeeeeemmmms.',
  'smeeleeeeeeeemmmms.',
  'smeelleeeeeeemmmms.',
  'smeelleeeeeeemmmms.',
  'smeellleeeeeemmmms.',
  'smmellleeeeeemmmms.',
  'smmelllleeeemmmmms.',
  'ssmmllllleeemmmmms.',
  '.ssmmmmmmmmmmmmmss.',
], ORELHA_FINA = [ 
  'ss.............',
  'sms............',
  'smms...........',
  'smmms..........',
  'smemms.........',
  'smeemms........',
  'smeeemms.......',
  'smeeeemms......',
  'smeeeemms......',
  'smeeeeemms.....',
  'smeeeeeemms....',
  'smeeeeeemms....',
  'smeeeeeeemms...',
  'smeeeeeeemmms..',
  'smeeeeeeeemms..',
  'smeeeeeeeemmms.',
  'smeeeeeeeeemms.',
  'smeeeeeeeeemmms',
  'smeeeeeeeeemmms',
  'smeeeeeeeeemmms',
  'smmeeeeeeeemmms',
  'smmmeeeeeemmmms',
  'ssmmmeeeemmmmms',
  '.ssmmmmmmmmmss.',
], LUZ = { s: 'q', m: 'l', e: 'o', l: 'h' };
 
 
const C = 28, MAIS = { v: '#fff8d4', b: '#fdf8ec', p: '#f6f0e2' };
const ler = s => s.trim().split(/\s+/), hexa = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), claro = c => { const [r, g, b] = hexa(c); return (r * .3 + g * .59 + b * .11) / 255; };
const mistura = (a, b, f) => { const q = hexa(b); return '#' + hexa(a).map((v, i) => Math.round(v + (q[i] - v) * f).toString(16).padStart(2, '0')).join(''); };
const P_LARGO = {
  c2: [7, 31, '.....kkkkkk..... ...kkggggggkk... ..kggkkkkkggyk.. .kyykkkkkkkyyyk. kkyykkkkkkkyyyk. kkyykkkkkkkyyyk. .kyykkkkkkkyyyk. .kyykkkkkkkyyykk ..kyykkkkkyyyykk ..kyyykkkyyyykkk ...kyyyyyyykkkk. ....kkyyyykkkkk. ......kkkkkk.kkk'],
  b0: [7, 31, '.....kkkkkk..... ...kkkkkkkgkk... ..kgkkkkkkkgyk.. .kykkkkkkkkkyyk. kkykkkkkkkkkyyk. kkykkkkkkkkkyyk. .kykkkkkkkkkyyk. .kykkkkkkkkkyykk ..kykkkkkkkyyykk ..kyykkkkkyyykkk ...kyyyyyyyykkkk ....kkyyyyykkkkk ......kkkkkk.kkk'],
  p0: [7, 33, '.....kkkkkkk.... ..kkkkkkkkkkkk.. kkykkkkkkkkkyyk. .kykkkkkkkkkyyk. .kykkkkkkkkkyykk ..kykkkkkkkyyykk ..kykkkkkkkyyykk ..kyykkkkkyyykkk ...kyyyyyyyykkkk ....kkyyyyykkkkk ......kkkkkk.kkk'],
  p2: [8, 39, 'kk............. .kkkk.........k ...kkkkkkkkkkkk ......kkkkkk...'],
}, LUZ_LARGO = { c1: [16, 37, 1, 1, 14.5], c2: [16, 35, 1, 2, 14.5], b0: [15, 34, 2, 2, 14.5], b1: [15, 35, 2, 2, 14.5], p0: [15, 35, 2, 2, 14.5] };
const P_MENOR = {
  c2: [-1, -1, '....kkkkkk.... ..kkggggggkk.. .kyygkkkkgyyk. kkyykkkkkkyyk. kkyykkkkkkyyyk .kyykkkkkkyyyk .kyykkkkkkyyyk ..kyykkkkyyyyk ..kyyykkyyykkk ...kyyyyyykkkk ....kkyyyykkkk ......kkkk.kkk'],
  b0: [-1, -1, '....kkkkkk.... ..kkgkkkkgkk.. .kyykkkkkkyyk. kkykkkkkkkkyk. kkykkkkkkkkyyk .kykkkkkkkkyyk .kykkkkkkkkyyk ..kykkkkkkyyyk ..kyykkkkyykkk ...kyyyyyykkkk ....kkyyyykkkk ......kkkk.kkk'],
  p0: [-1, 1, '....kkkkkkk... ..kkkkkkkkkkk. kkykkkkkkkkyyk .kykkkkkkkkyyk .kykkkkkkkkyyk ..kykkkkkkyyyk ..kyykkkkyykkk ...kyyyyyykkkk ....kkyyyykkkk ......kkkk.kkk'],
  p2: [0, 6, 'kk........... .kkkk.......k ...kkkkkkkkkk .....kkkkkk..'],
}, LUZ_MENOR = { c1: [7, 4, 1, 1, 6], c2: [7, 3, 1, 2, 6], b0: [6, 2, 2, 2, 5.5], b1: [6, 3, 2, 2, 5.5], p0: [6, 3, 2, 2, 5.5] };
for (const T of [P_LARGO, P_MENOR]) for (const k in T) T[k][2] = ler(T[k][2]);
const PIDAO = {
  rajado: { em: [0, 0], tira: [28, 34, 9, 24, { p: 'm', l: 'm' }], tons: ['c', 'p', 'l'], risco: ['d', 'd', 's'] },
  laranja: { em: [0, -1], tira: [29, 34, 7, 24, { l: 'm' }] },
  preto: { em: [2, 2], tira: [33, 37, 8, 25, { l: 'm' }], tons: ['w', 'l', 'l'], risco: ['k', 'd', 'd'] },
  siames: { em: [11, 36], menor: true, tons: ['m', 'z', 'z'], risco: ['v', 'v', 'v'] },
  tricolor: { em: [11, 37], menor: true, tira: [34, 39, 9, 24, { j: 'p', l: 'm' }] },
  cinza: { em: [1, -1], tira: [30, 35, 7, 23, { l: 'm' }] },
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
function pidao(id, F, cor, montado) {
  const D = PIDAO[id]; Object.assign(cor, { I: mistura(cor.k, cor.g, .5), J: mistura(cor.y, MAIS.v, .36), B: MAIS.b });
  const fixo = !montado && D.tons, T = tintas(cor), [ex, ey] = D.em, olho = k => { const [x, y, l] = (D.menor ? P_MENOR : P_LARGO)[k]; return D.menor && x < 0 ? [ex, ey + y, l.map(r => r.slice(1))] : [ex + x, ey + y, l]; };
  const olhos = k => {
    const a = F.camadas['boca-fechada'].map(() => Array(L).fill('.')), [x, y, l] = olho(k === 'b1' ? 'b0' : k), luz = (D.menor ? LUZ_MENOR : LUZ_LARGO)[k]; volume(l).forEach((r, j) => r.forEach((c, i) => { if (c !== '.') a[y + j][x + i] = c; })); volume(l).forEach((r, j) => r.forEach((c, i) => { if (c !== '.') a[y + j][2 * C - x - i] = c; }));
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
  const sai = { 'cabeca-1': texto(cabeca(true)), 'cabeca-2': texto(cabeca(false)) }; for (const k of ['c2', 'b0', 'b1', 'p0', 'p2']) sai['olhos-' + k] = texto(olhos(k)); return sai;
}
const daDireita = l => l.map(r => [...r].reverse().map(c => LUZ[c] || c).join(''));
const desce = (linhas, dy, dx) => { const a = vazio(); linhas.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.' && a[y + dy]?.[x + dx] !== undefined) a[y + dy][x + dx] = c; })); return texto(a); };
 
 
const GATO = {
  rajado: { x: 7, y: 31, orelha: [3, 0], testa: [28, 33, 9, 24, 'pl', 3], canto: true, l: true },
  laranja: { x: 7, y: 30, orelha: [5, 3], testa: [30, 33, 9, 22, 'l', 3], l: true, bochecha: true },
  preto: { x: 9, y: 33, orelha: [8, 9], fina: true, testa: [33, 37, 10, 25, 'l', 3], l: true, sombra: ['k', 'k'], fio: ['h', 'h'] },
  siames: { x: 11, y: 34, menor: true, testa: [33, 37, 11, 23, '', 3], sombra: ['u', 'u'] },
  tricolor: { x: 11, y: 35, menor: true, orelha: [9, 11], fina: true, testa: [34, 40, 12, 24, 'jl', 4], sombra: ['p', 'c'], manchado: 's' },
  cinza: { x: 8, y: 30, orelha: [6, 2], testa: [31, 36, 8, 22, 'l', 4], l: true, bochecha: true },
};
const tem = l => l && l.some(r => /[^.]/.test(r));
 
function troca(velha, nova) {
  if (!velha || !nova || velha === nova) return c => c; const onde = {}; velha.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.') (onde[c] ||= []).push([y, x, nova[y][x]]); }));
  return (c, y, x) => { let m = 1e9, s = c; for (const [a, b, n] of onde[c] || []) { const d = (a - y) ** 2 + (b - x) ** 2; if (d < m) { m = d; s = n; } } return s; };
}
const pinta = (l, f) => l.map((r, y) => [...r].map((c, x) => c === '.' ? c : f(c, y, x)).join(''));
const rostoNovo = raiz.rostoNovo = gato => {
  const G = typeof gato === 'string' ? raiz.GATOS[gato] : gato; if (G.rosto.novo) return G.rosto; 
  const id = G.id, D = GATO[id], F = G.rosto, VG = raiz.GATOS?.[id]?.rosto || F, V = VG.antes || VG, H = F.camadas, HV = V.camadas, T = D.menor ? MENOR : LARGO, y = D.y;
  const cor = { ...F.cor }, C = { ...H }, ex = { ...F.expressoes }, E = {}, deFabrica = !('G' in F.cor); 
 
  const [y0, y1, x0, x1, quais, sobe] = D.testa, manchas = quais + 'G', plano = { rajado: 'm', laranja: 'm', preto: 'm', cinza: 'm', tricolor: 'pm', siames: 'zmx' }[id];
  const testa = l => {
    const a = l.map(r => [...r]), sai = []; for (let j = y0; j < y1 + 3; j++) for (let i = x0; i < x1; i++) for (const q of [i, L - 1 - i]) { const c = l[j][q]; if (c === 'G' || j < y1 && quais.includes(c) && (D.canto || manchas.includes(l[j][L - 1 - q]))) sai.push([q, j, c]); }
    for (const [q, j, c] of sai) { let n = c === 'j' ? 'p' : 'm'; if (c === 'G' && D.menor) for (let k = j; k > 20; k--) if (plano.includes(l[k][q])) { n = l[k][q]; break; } a[j][q] = n; }
    for (const [q, j, c] of sai) { const n = a[j - sobe][q]; if (plano.includes(n)) a[j - sobe][q] = c === 'G' || id !== 'tricolor' ? c : n === 'p' ? 'j' : 'l'; } return texto(a);
  };
 
  const baixo = testa(H.cabeca), canto = []; if (D.canto) for (const [j, de, ate] of [[37, 5, 8], [38, 2, 5]]) for (let i = de; i <= ate; i++) for (const q of [i, L - 1 - i]) canto.push([j, q, baixo[j][q]]);
  const alto = baixo.map(r => [...r]); for (const [j, q] of canto) alto[j][q] = 'm'; for (const [j, q, c] of canto) alto[j - 3][q] = c; C.cabeca = texto(alto);
  const desceCanto = l => { const m = l.map(r => [...r]); for (const [j, q, c] of canto) { m[j - 3][q] = 'm'; if (m[j][q] === '.') m[j][q] = c; } return texto(m); };
  const sobeCanto = l => { const m = l.map(r => [...r]); for (const [j, q, c] of canto) { if (m[j][q] === '.') m[j][q] = 'm'; if (m[j - 3][q] === '.') m[j - 3][q] = c; } return texto(m); };
 
  const sombra = troca(HV['olhos-1'], H['olhos-1']), linha = troca(V.expressoes?.sono?.['olhos-1'], F.expressoes?.sono?.['olhos-1']), W = D.menor ? 13 : 15;
  const noEscuro = (Y, X) => claro(cor[H.cabeca[Y][X]] || cor.p) < .3;
  const olhos = (o, dy, { reto, fio, fecha, bochecha } = {}) => {
    const a = vazio(), l = T[o], w = l[0].length;
    [[l, D.x + W - w], [reto ? l : espelho(l), L - D.x - W]].forEach(([d, x], lado) => {
      const risca = fio && (D.fio?.[lado] || D.manchado), some = fecha && D.manchado;
      d.forEach((r, j) => [...r].forEach((c, i) => { const Y = y + dy + j, X = x + i; if (c === '.' || c === 'l' && !D.l || c === 's' && some || H.cabeca[Y][X] === '.') return; a[Y][X] = c === 's' ? sombra(D.sombra ? D.sombra[lado] : 's', Y, X) : c === 'k' && some && noEscuro(Y, X) ? some : c; }));
      if (risca) for (let i = 0; i < w; i++) { const X = x + i, Y = a.findIndex(r => r[X] === 'k'); if (Y > 0 && (a[Y - 1][X] === '.' || a[Y - 1][X] === 'l')) { if (!D.manchado) a[Y - 1][X] = linha(risca, Y - 1, X); else if (!some && noEscuro(Y - 1, X)) a[Y - 1][X] = risca; } }
      if (bochecha && D.bochecha) for (let i = 3; i < 12; i++) a[y + 12][x + i] = 'l';
    }); return texto(a);
  };
  C['olhos-1'] = olhos('aberto', 0); C['olhos-2'] = desceCanto(olhos('meio', 3)); C['olhos-3'] = desceCanto(olhos('fechado', D.menor ? 5 : 6, { fecha: true }));
 
  const nE = 'orelha-esquerda', nD = 'orelha-direita-1', alta = !D.menor && !D.fina && raiz.ORELHAS_ALTAS;
  if (D.orelha) {
    const M = D.fina ? ORELHA_FINA : ORELHA, w = M[0].length, [ox, oy] = D.orelha, tr = { rajado: null, laranja: null, cinza: null, preto: null, tricolor: { s: 'k', m: 'p', q: 'f', l: 'm' } }[id], letra = c => tr?.[c] || c, tE = troca(HV[nE], H[nE]), tD = troca(HV[nD], H[nD]);
    C[nE] = pinta(texto(poe(vazio(), ox, oy, M)), (c, j, i) => tE(letra(c), j, i)); C[nD] = pinta(texto(poe(vazio(), L - ox - w, oy, daDireita(M))), (c, j, i) => tD(letra(c), j, i));
    if (alta) {
 
      const pega = (e, k) => { const n = alta.em[e][k], [cx, cy, ls] = alta.desenhos[n], dir = k.includes('direita'), dx = ox - 3; return pinta(texto(poe(vazio(), 0, 0, desce(texto(poe(vazio(), cx, cy, ls)), oy, dir ? -dx : dx))), (c, j, i) => (dir ? tD : tE)(c, j, i)); };
      const pe = l => l.map((r, j) => j < oy + 20 ? r : [...r].map((c, i) => C[nD][j][i] === '.' ? c : C[nD][j][i]).join(''));
      for (const n of [2, 3]) if (H['orelha-direita-' + n]) C['orelha-direita-' + n] = pe(pega('normal', 'orelha-direita-' + n));
      E.orelhas = e => { const o = {}; for (const k in alta.em[e]) o[k] = e === 'desdem' && k.startsWith(nE) ? C[nE] : pega(e, k); return o; };
    }
  }
  const orelhas = (e, X) => { if (E.orelhas) return E.orelhas(e); const o = {}; for (const k in X) if (k.startsWith('orelha')) o[k] = X[k]; if (D.fina && e === 'desdem') for (const k in o) if (k.startsWith(nE)) o[k] = C[nE]; return o; };
 
  const cara = (e, X, o) => { ex[e] = { ...X, ...orelhas(e, X), cabeca: testa(X.cabeca || H.cabeca), ...o }; };
  if (ex.sono) cara('sono', ex.sono, { 'olhos-1': olhos('sono', 4, { fio: true }), 'olhos-2': olhos('sonoMeio', 4, { fio: true }), 'olhos-3': olhos('fechado', 6, { fio: true, fecha: true }) });
  if (ex.desdem) { const R = { reto: true, fio: true }; cara('desdem', ex.desdem, { 'olhos-1': olhos('desdem', 3, R), 'olhos-2': olhos('desdemMeio', 3, R), 'olhos-3': olhos('desdemFechado', 3, { ...R, fecha: true }) }); }
  if (ex.contente) { const R = { fio: true, bochecha: true }; cara('contente', ex.contente, { 'olhos-1': olhos('contente', 4, R), 'olhos-2': olhos('contenteMeio', 4, R), 'olhos-3': olhos('contenteFechado', 4, { ...R, fecha: true }) }); }
  const S = ex.susto || deFabrica && raiz.SUSTOS?.[id]?.susto || ex.sono && Object.fromEntries(Object.entries(F.expressoes.sono).filter(([k]) => k.startsWith('orelha')));
  if (S) cara('susto', S, { 'olhos-1': olhos('susto', -1, { fio: true }), 'olhos-2': olhos('sustoMeio', -1, { fio: true }), 'olhos-3': olhos('fechado', 6, { fio: true, fecha: true }) });
  const N = { ...F, novo: true, antes: F, cor, camadas: C, expressoes: ex }; for (const k in C) C[k] = C[k].slice(0, H.cabeca.length); 
  if (F.expressoes) { const P = N.pidao = pidao(id, F, cor, !deFabrica); P['olhos-c1'] = sobeCanto(olhos('pede', 0)); if (D.manchado) P['olhos-p2'] = pinta(P['olhos-p2'], (c, j, i) => c === 'k' && noEscuro(j, i) ? D.manchado : c); } return N;
};
 
raiz.rostoDoJogo = (F, id = 'rajado') => { const { desdem, susto } = F, N = rostoNovo({ id, rosto: { ...F, expressoes: F.expressoes || { ...(desdem && { desdem }), ...(susto && { susto }) } } }); return { ...N, desdem: N.expressoes.desdem, susto: N.expressoes.susto }; };
})(typeof window === 'undefined' ? globalThis : window);
