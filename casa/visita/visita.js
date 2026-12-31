(function (raiz) {
const hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), mix = (a, b, u) => a + (b - a) * u;
const PEITORIL = 98; 
const OLHA = [92, 83]; 
const QUEIXO = { rajado: 26, laranja: 25, preto: 23, siames: 24, tricolor: 23, cinza: 25 }, queixoDe = g => g.novo ? 26 : QUEIXO[g.id]; 
 
const POTE = { x: 91, y: 90, cor: { z: '#fbf3df', b: '#e3d8c0', a: '#4f86a6', A: '#35627f', r: '#a8683f', R: '#cf8f55', e: '#7a4630', f: '#8f8878' }, linhas: [
  ['.................', '..zzzzzzzzzzzzz..', '.zffffffffffffbz.', '.zzbbbbbbbbbbbzz.', '..zbbbbbbbbbbbz..', '..AaaaaaaaaaaaA..', '...bbbbbbbbbbb...', '....AAAAAAAAA....'],
  ['.................', '..zzzzzzzzzzzzz..', '.zferrRrrerRrffz.', '.zzbbbbbbbbbbbzz.', '..zbbbbbbbbbbbz..', '..AaaaaaaaaaaaA..', '...bbbbbbbbbbb...', '....AAAAAAAAA....'],
  ['....rRrerRrrR....', '..rRrrRrerrRrre..', '.zerRrrerRrrRrez.', '.zzbbbbbbbbbbbzz.', '..zbbbbbbbbbbbz..', '..AaaaaaaaaaaaA..', '...bbbbbbbbbbb...', '....AAAAAAAAA....'] ] };
 
const s = (q, dy, pote, ms, dx = 0) => ['sentado-' + q, OLHA[0] + dx, OLHA[1] + dy, pote, ms];
const come = (q, dy, pote, ms) => ['sentado-' + q, ...OLHA, pote, ms, [0, dy]]; 
const vai = pote => [come('121', 1, pote, 90), come('121', 3, pote, 90), come('121', 5, pote, 90), come('121', 6, pote, 110)];
const volta = pote => vai(pote).reverse().map(f => [...f.slice(0, 4), 80, f[5]]);
const mastiga = (n, pote) => Array.from({ length: n }, (_, i) => come(...[['131', 8], ['121', 6], ['121', 7], ['121', 5]][i % 4], pote, i % 4 === 1 ? 190 : 150)); 
const pisca = pote => [s('121', 0, pote, 70), s('131', 0, pote, 90), s('121', 0, pote, 70)];
const FITA = [
  [null, 0, 0, 2, 900],
  s('111', 30, 2, 70), s('111', 27, 2, 70), s('111', 25, 2, 650), 
  s('111', 17, 2, 60), s('111', 11, 2, 60), s('111', 9, 2, 800), 
  s('111', 4, 2, 60), s('111', -2, 2, 80), s('111', 1, 2, 70), s('111', 0, 2, 900), ...pisca(2), s('111', 0, 2, 500),
  ...vai(2), ...mastiga(9, 2), ...mastiga(5, 1), ...volta(1),
  s('111', 0, 1, 700), s('112', 0, 1, 500), ...pisca(1), s('211', 0, 1, 900), ...pisca(1), s('111', 0, 1, 300), 
  ...vai(1), ...mastiga(9, 1), ...mastiga(3, 0), ...volta(0),
  s('111', 0, 0, 900), ...pisca(0), s('111', 0, 0, 500),
  s('111', -2, 0, 90), s('111', 5, 0, 60), s('111', 9, 0, 450), s('111', 17, 0, 60), s('111', 25, 0, 60), s('111', 30, 0, 60),
  [null, 0, 0, 0, 1200]];
const DURA = FITA.reduce((a, f) => a + f[4], 0), PARADO = 0 + FITA.findIndex(f => f[1] === OLHA[0] && f[2] === OLHA[1] && f[4] === 900);
const feito = (f, gato) => ({ gato, quadro: f[0], x: f[1], y: f[2], pote: f[3], cabeca: f[5] || null });
 
function em(ms, gato, quieto) { if (quieto) return feito(FITA[PARADO], gato); let i = 0; while (i < FITA.length - 1 && ms >= FITA[i][4]) ms -= FITA[i++][4]; return feito(FITA[i], gato); }
const vazio = pote => ({ gato: null, quadro: null, x: 0, y: 0, pote });
const chave = v => v ? [v.gato && v.gato.id, v.quadro, v.x, v.y, v.pote, v.cabeca].join() : '';
 
const OLHO = 'ygIJB', guarda = new Map();
const lab = ([r, g, b]) => { const f = v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }, h = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, R = f(r), G = f(g), B = f(b), X = h((.4124 * R + .3576 * G + .1805 * B) / .95047), Y = h(.2126 * R + .7152 * G + .0722 * B), Z = h((.0193 * R + .1192 * G + .9505 * B) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
const longe = (a, b) => { const p = lab(a), q = lab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
function tinta(L, ab) { const n = ab * (L.expo > .6 ? 1 : 0), ar = L.ceu[2]; return (h, olho) => hx(h).map((v, i) => { let f = L.gato[i] * (1 - .16 * n) + [.32, .22, .10][i] * n; if (olho) f = Math.max(f, .86); return mix(v * f, ar[i], olho ? .03 : .08); }); }
function nariz(q) { let r = guarda.get(q); if (r) return r; let n = 0, X = 0, y0 = 99; q.linhas.forEach((l, y) => { for (let x = 26 - q.x; x < l.length; x++) if (l[x] === 'n' && y > 12) { X += x; n++; y0 = Math.min(y0, y); } }); r = [Math.round(X / n), y0 + 1]; guarda.set(q, r); return r; }
 
const cabecas = new Map(); function cabecaDe(gato, q) { let r = cabecas.get(q); if (r) return r; r = new Map(); const [nx, ny] = nariz(q), fila = [[nx, ny]]; while (fila.length) { const [x, y] = fila.pop(), c = (q.linhas[y] || '')[x]; if (!c || c === '.' || y > queixoDe(gato) || r.has(y * 99 + x)) continue; r.set(y * 99 + x, c); fila.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); } cabecas.set(q, r); return r; }
 
function rabo(q) { const de = q.linhas.findIndex(l => /[^.]/.test(l.slice(0, 20))); return [q, ...[2.6, -2.6].map(k => ({ ...q, linhas: q.linhas.map((l, y) => { const n = Math.round(k * Math.max(0, 1 - (y - de) / 7)); if (y < de || !n) return l; const r = l.slice(0, 20); return (n > 0 ? '.'.repeat(n) + r.slice(0, 20 - n) : r.slice(-n) + '.'.repeat(-n)) + l.slice(20); }) }))]; }
 
function dentro(q) {
  const sem = q.linhas.map(l => '.'.repeat(20) + l.slice(20) + '..'), y0 = sem.findIndex(l => /[^.]/.test(l)), larg = sem[0].length, orelha = (l, dir) => { const m = l.match(dir ? /[^.]+(?=\.*$)/ : /[^.]+/); return m && [m.index, m[0]]; };
  let k = 0; while (k < 4 && /[^.]\.{3,}[^.]/.test(sem[y0 + k + 1])) k++; 
  const mexe = dir => { const l = [...sem], poe = (y, x, s) => { l[y] = l[y].slice(0, x) + s + l[y].slice(x + s.length); }; for (let i = 0; i <= k; i++) { const o = orelha(sem[y0 + i], dir); poe(y0 + i, o[0], '.'.repeat(o[1].length)); } for (let i = 0; i < k; i++) { const [x, s] = orelha(sem[y0 + i], dir); poe(y0 + i + 1, Math.max(0, Math.min(larg - s.length, x + (dir ? 1 : -1))), s); } return l; };
  return [sem, mexe(0), mexe(1)].map(linhas => ({ ...q, linhas }));
}
 
function lugar(pecas, q) { if (!pecas.includes('caixa')) return null; const l = raiz.LUGARES.caixa; let a = 99, b = 0; q.linhas.slice(0, 30).forEach(s => { for (let x = 20; x < s.length; x++) if (s[x] !== '.') { a = Math.min(a, x); b = Math.max(b, x); } }); return { dx: Math.round(l.cx - q.x - (a + b) / 2), dy: l.pe - q.y - q.linhas.length, frente: l.frente }; }
 
const ABANO = [[0, 2300], [1, 260], [0, 120], [2, 300], [0, 3100], [2, 220], [0, 110], [1, 240], [0, 110], [2, 420]], VOLTA_RABO = ABANO.reduce((a, f) => a + f[1], 0);
 
const ABANO_NOVO = [[0, 2300], [1, 130], [2, 330], [1, 130], [0, 3100], [1, 130], [2, 260], [1, 130], [2, 330], [1, 130]], VOLTA_NOVO = ABANO_NOVO.reduce((a, f) => a + f[1], 0);
const vigia = (ms, quieto, novo) => { if (quieto) return 0; ms = Math.max(0, ms) % (novo ? VOLTA_NOVO : VOLTA_RABO); for (const [n, d] of novo ? ABANO_NOVO : ABANO) { if (ms < d) return n; ms -= d; } return 0; };
 
function pinta(saida, livre, W, M, e) {
  const v = e.visita, cor = tinta(e.L, e.ab), pal = {}, corpo = new Map(), noVidro = (x, y) => y < PEITORIL && livre[y * W + x + M] === 1;
  if (v.gato && v.quadro) { const q = v.gato.quadros[v.quadro], [nx, ny] = nariz(q); q.linhas.forEach((l, y) => { const Y = v.y - ny + y; if (Y < 0) return; for (let x = 0; x < l.length; x++) { const c = l[x], X = v.x - nx + x; if (c !== '.' && noVidro(X, Y) && !(v.cabeca && cabecaDe(v.gato, q).has(y * 99 + x))) corpo.set(Y * W + X + M, c); } });
    if (v.cabeca) for (const [n, c] of cabecaDe(v.gato, q)) { const X = v.x - nx + n % 99 + v.cabeca[0], Y = v.y - ny + (n / 99 | 0) + v.cabeca[1]; if (noVidro(X, Y)) corpo.set(Y * W + X + M, c); } }
 
  const muda = [], some = new Map(), quem = [...corpo.keys()];
  for (const i of quem) { const c = corpo.get(i); if (OLHO.includes(c)) continue; const viz = [i + 1, i - 1, i - W].filter(j => !corpo.has(j) && livre[j] === 1); if (!viz.length) continue; const fundo = [0, 1, 2].map(k => viz.reduce((a, j) => a + saida[j * 4 + k], 0) / viz.length), f = lab(fundo); some.set(i, [longe(pal[c] ||= cor(v.gato.cor[c], false), fundo) < 18, f[0] < 50]); }
  for (const [i, [, escuro]] of some) { let n = 0, t = 0; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) { const o = some.get(i + y * W + x); if (o) { t++; n += o[0]; } } if (n * 2 > t) muda.push([i, escuro]); }
  for (const i of quem) { const c = corpo.get(i), p = pal[c] ||= cor(v.gato.cor[c], OLHO.includes(c)); for (let k = 0; k < 3; k++) saida[i * 4 + k] = p[k]; }
  for (const [i, escuro] of muda) for (let k = 0; k < 3; k++) saida[i * 4 + k] = escuro ? mix(saida[i * 4 + k], [178, 184, 214][k], .4) : saida[i * 4 + k] * [.7, .68, .7][k];
  for (const i of quem) if (((i % W) + (i / W | 0)) % 31 < 3 && !OLHO.includes(corpo.get(i))) for (let k = 0; k < 3; k++) saida[i * 4 + k] = mix(saida[i * 4 + k], [236, 240, 244][k], e.L.expo > .6 ? .07 : .16); 
  if (v.pote === null || v.pote === undefined) return; const P = POTE.linhas[v.pote]; P.forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.' && noVidro(POTE.x + x, POTE.y + y)) { const i = (POTE.y + y) * W + POTE.x + x + M, p = cor(POTE.cor[l[x]], false); for (let k = 0; k < 3; k++) saida[i * 4 + k] = p[k]; } });
}
 
const TROCAS = [
  ['molho: o.molho || 0', 'molho: o.molho || 0, visita: o.visita || null'],
  ['e.sala += [e.disco,', 'e.sala += [!!e.visita, e.disco,'],
  ['e.passaro && Object.values(e.passaro)];', 'e.passaro && Object.values(e.passaro), raiz.Visita && Visita.chave(e.visita)];'],
  ['livre.fill(0); if (e.chuva ||', 'livre.fill(0); if (e.visita || e.chuva ||'],
  ['    if (e.pingo >= 0) { agua(e);', '    if (e.visita) Visita.pinta(saida, livre, W, M, e);\n    if (e.pingo >= 0) { agua(e);']];
const liga = texto => TROCAS.reduce((t, [a, b]) => { if (t.split(a).length !== 2) throw Error('cena.js mudou: ' + a); return t.replace(a, () => b); }, texto);
raiz.Visita = { FITA, DURA, POTE, em, vazio, chave, pinta, rabo, dentro, lugar, vigia, TROCAS, liga };
})(typeof window !== 'undefined' ? window : globalThis);
