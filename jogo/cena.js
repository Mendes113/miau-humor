(function (raiz) {
const hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
 
 
const LUZ = {
  manha: { amb: [.95, .985, 1.04], sol: [.23, .16, .02], lava: [206, 216, 224, .10], gato: [1.02, 1.01, 1.0], expo: .25,
    ceu: ['#c3dbe1', '#d5e4e0', '#ebead8', '#f7e4c8'], cid: ['#bccdcd', '#a5bbbd'], astro: 0, parede: [[66, 88], [108, 126], [69, 193], [-9, 193]], chao: [[-9, 200], [69, 200], [7, 262], [-71, 262]] },
  tarde: { amb: [1.0, .985, .95], sol: [.21, .16, .06], lava: [206, 188, 170, .07], gato: [1, 1, 1], expo: .3,
    ceu: ['#f3e6bd', '#fbedc4', '#fbe7b2', '#f8dda0'], cid: ['#ecc98b', '#dcb37a'], astro: 0, parede: [[68, 66], [114, 82], [135, 193], [36, 193]], chao: [[36, 200], [135, 200], [105, 241], [6, 241]] },
  entardecer: { amb: [.84, .71, .74], sol: [.24, .12, .02], lava: [158, 122, 126, .16], gato: [1.0, .89, .83], expo: .42,
    ceu: ['#a98199', '#cf9390', '#eda980', '#f9c884'], cid: ['#a8707c', '#7d566c'], astro: 0, parede: [[66, 62], [112, 112], [87, 193], [-23, 193]], chao: [[-23, 200], [87, 200], [13, 274], [-97, 274]] },
  noite: { amb: [.36, .42, .60], sol: [0, 0, 0], lava: [70, 66, 104, .10], gato: [.52, .53, .66], expo: 1,
    ceu: ['#1d2442', '#242d4e', '#2e385b', '#3b4567'], cid: ['#2a3252', '#1b2139'], astro: 1, parede: [[66, 62], [112, 112], [87, 193], [-23, 193]], chao: [[-23, 200], [87, 200], [13, 274], [-97, 274]] },
};
const FIO = [232, 168, 112], CONFUNDE = 14; 
const ABAJUR = [.68, .33, .0], NO_GATO = [.50, .34, .13], LADO = [.12, .11, .07];
 
const NIVEL = [0, .15, .30, .45, .57, .69];
 
const MARCAS = [[0, 'noite'], [5, 'noite'], [7.2, 'manha'], [10, 'manha'], [13, 'tarde'], [15.4, 'tarde'], [17.6, 'entardecer'], [18.6, 'entardecer'], [20.4, 'noite'], [24, 'noite']], DEGRAUS = 36;
const HORA_DE = { manha: 8.5, tarde: 14, entardecer: 18.4, noite: 21.5 };
const rampa = (h, a, b) => Math.max(0, Math.min(1, (h - a) / (b - a)));
function acesos(h) { 
  const passo = v => Math.round(v * 10) / 10;
  return { abajur: h > 12 ? passo(rampa(h, 17.45, 17.65)) : 1 - rampa(Math.round((h - 5) / 2.2 * DEGRAUS), 12, 29), luz: (i, n) => h > 12 ? passo(rampa(h, 17.8 + .45 * i / n, 17.9 + .45 * i / n)) : 1 - passo(rampa(h, 6.3 + .45 * i / n, 6.4 + .45 * i / n)) };
}
const emLab = ([r, g, b]) => { const f = v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }, h = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, R = f(r), G = f(g), B = f(b), X = h((.4124 * R + .3576 * G + .1805 * B) / .95047), Y = h(.2126 * R + .7152 * G + .0722 * B), Z = h((.0193 * R + .1192 * G + .9505 * B) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
const longe = (a, b) => { const p = emLab(a), q = emLab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
const mix = (a, b, u) => a + (b - a) * u, mixv = (a, b, u) => a.map((v, i) => Array.isArray(v) ? mixv(v, b[i], u) : mix(v, b[i], u));
function luzDa(h) {
  h = (h % 24 + 24) % 24; let i = 0; while (i < MARCAS.length - 2 && MARCAS[i + 1][0] <= h) i++;
  const [ha, a] = MARCAS[i], [hb, b] = MARCAS[i + 1], u = a === b ? 0 : Math.round(rampa(h, ha, hb) * DEGRAUS) / DEGRAUS, A = LUZ[a], B = LUZ[b], r = {};
  for (const k of ['amb', 'sol', 'lava', 'gato']) r[k] = mixv(A[k], B[k], u);
 
  for (const k of ['parede', 'chao']) r[k] = a === 'noite' && b === 'manha' ? B[k] : mixv(A[k], B[k], u);
  r.expo = mix(A.expo, B.expo, u); r.astro = mix(A.astro, B.astro, u); r.ceu = A.ceu.map((c, j) => mixv(hx(c), hx(B.ceu[j]), u)); r.cid = A.cid.map((c, j) => mixv(hx(c), hx(B.cid[j]), u)); r.passo = [u, a, b];
  r.chave = a + b + u; return r;
}
 
const BRISAS = [4, 16.5, 27.5, 44.5, 54, 72, 85, 103, 112.5], VOLTA = 124;
const forte = [[0, 0], [.0, 1], [.28, 2], [.62, 3], [1.3, 2], [1.75, 1], [2.25, 0], [2.6, 4], [3.2, 0], [3.7, 1], [4.4, 0]], fraca = [[0, 1], [.35, 2], [1.0, 1], [1.6, 0], [2.0, 4], [2.6, 0]];
function cortina(t, lado) {
  t %= VOLTA; if (lado) t -= .45; 
  for (let i = 0; i < BRISAS.length; i++) { const e = t - BRISAS[i]; if (e < 0 || e > 5) continue; const s = (i % 3 === 1) !== (lado && i % 2 === 1) ? fraca : forte; let d = 0; for (const [q, v] of s) if (q <= e) d = v; return d; }
  return 0;
}
const PECAS = ['fundo', 'caneca', 'CE', 'CD', 'varao', 'cordao', 'prateleira', 'pendente', 'areca', 'poltrona', 'manta', 'movel', 'livros', 'TOCA', 'abajur', 'bola'], BASE_GATO = 234;
 
const MOVEIS = ['fiolargo', 'degraus', 'rede', 'manta', 'arranhador', 'fonte', 'casinha', 'caminha', 'caixa'], LUGARES = {
  prateleira: { cx: 29, pe: 66, poses: ['paozinho', 'enrolado'], frente: [] }, manta: { cx: 21, pe: 162, poses: ['cochilo'], frente: [] }, casinha: { cx: 94, pe: 227, poses: ['paozinho'], frente: [], vao: [109, 206, 14, 13] },
  caixa: { cx: 33, pe: 231, poses: ['paozinho', 'enrolado'], frente: ['caixafrente'] }, caminha: { cx: 59, pe: 253, poses: ['enrolado', 'paozinho'], frente: ['caminhafrente'] },
  arranhador: { cx: 78, pe: 152, poses: ['enrolado'], frente: ['arranhadorfrente'] }, rede: { cx: 89, pe: 116, poses: ['paozinho'], frente: ['redefrente'] },
};
 
function posicao(GATO, { nome, pose, peso = 0 }) { const l = LUGARES[nome], k = GATO.quadros[pose === 'sentado' ? 'sentado-111' : pose + '-1']; const nariz = l.vao ? k.linhas.flatMap(r => [...r].flatMap((c, x) => c === 'n' && x > 25 ? [x + k.x] : [])) : []; 
  return { dx: Math.round(nariz.length ? l.vao[0] + .5 - nariz.reduce((a, b) => a + b) / nariz.length : l.cx - k.x - k.linhas[0].length / 2), dy: l.pe - k.y - k.linhas.length + peso, frente: l.frente, vao: l.vao }; }
const SOL = new Set(['par', 'parL', 'rod', 'rodE', 'chao', 'chao2', 'chaoV', 'tpt', 'tptE', 'tptB']), NO_CHAO = 200;
 
const PEGA = new Set([...'col colE colT colL mad madE madL verde verdeE creme cremeE rosa tap tapE tapL tapB mel melE melL fol folE folL jarra jarraE metal discoB disco'.split(' '),
  ...'pap papE papL papM fita alm almE almL almS sis sisE sisL pel pelE pelL car carE carL fel felE felL felS cro croL croB croV croE lou louE louL louS agu aguL racao racaoL racaoE bra braE braS azu azuE azuL ama amaE amaL ver verE verL lat latE latL fse fseE fseL pen penE penL mal malE malL forr forrE bal balE balL eti etiE'.split(' ')]), NA_JANELA = [57, 126], NO_MOVEL = .45, NO_GATO_SOL = .30; 
 
const PAREDES = { azul: { par: '#a9bcc0', parL: '#b1c3c6', rodE: '#7f979f' }, salvia: { par: '#b3bb97', parL: '#bcc3a1', rodE: '#8a9170' }, pessego: { par: '#cbae9b', parL: '#d3b8a6', rodE: '#9d8070' } };
const TAPETES = { barro: { tpt: '#b0604a', tptE: '#7b3f38', tptB: '#dcd5bf' }, noite: { tpt: '#4a6484', tptE: '#2f425c', tptB: '#d9cfae' }, musgo: { tpt: '#6f8052', tptE: '#465435', tptB: '#e0cf9c' } }, DO_TAPETE = { tap: 'tpt', tapE: 'tptE', tapB: 'tptB' };
 
function molha(L) { const c = L.astro, cinza = [mixv([172, 184, 190], [44, 52, 74], c), mixv([140, 154, 163], [30, 37, 56], c)]; return { ...L, sol: [.04 * c, .10 * c, .15 * c], rua: c, amb: L.amb.map((v, i) => v * mix([.86, .92, .98][i], [.71, .86, 1][i], c)), lava: mixv(L.lava, [120, 140, 160, L.lava[3] + .03], .5), gato: L.gato.map((v, i) => v * [.93, .96, 1][i]), ceu: L.ceu.map((v, i) => mixv(v, cinza[0].map(x => x + i * 5 * (1 - c)), .82)), cid: L.cid.map(v => mixv(v, cinza[1], .72)), astro: 0, chave: L.chave + 'chuva' }; }

function Cena(D, GATO, MAIS = null) { 
  const { W, H, M } = D, N = W * H, nomes = ['', '-'], idx = {}; for (const v of Object.values(D.letras)) { idx[v] = nomes.length; nomes.push(v); }
  const corBase = { ...D.base, ...(MAIS ? MAIS.base : {}), ...TAPETES.barro }; for (const m in TAPETES.barro) { idx[m] = nomes.length; nomes.push(m); } if (MAIS) for (const m in MAIS.base) if (!(m in idx)) { idx[m] = nomes.length; nomes.push(m); }
  const cam = {}; for (const k in D.camadas) { const c = D.camadas[k], w = c.linhas[0].length, a = []; c.linhas.forEach((l, y) => { for (let x = 0; x < w; x++) { const v = l[x]; if (v !== '.') a.push((c.y + y) * W + c.x + x, v === '-' ? 1 : idx[D.letras[v]]); } }); cam[k] = a; }
  for (let i = 0, a = cam.fundo; i < a.length; i += 2) { const p = DO_TAPETE[nomes[a[i + 1]]]; if (p) a[i + 1] = idx[p]; } 
  const movel = {}, solto = {}, sache = {}; if (MAIS) for (const [de, para, m] of [[MAIS.pecas, movel, M], [MAIS.chao, solto, 0], [MAIS.sache || {}, sache, M]]) for (const k in de) { const p = de[k], a = para[k] = []; p.linhas.forEach((l, y) => l.forEach((v, x) => { if (v !== '.') a.push(p.x + m + x, p.y + y, v === '-' ? 1 : idx[v]); })); }
  const base = nomes.map(n => corBase[n] ? hx(corBase[n]) : null), recebe = nomes.map(n => SOL.has(n) ? 1 : PEGA.has(n) ? 2 : 0), nl = D.luzes.length;
 
  const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], curva = (d, m) => { let i = 0; while (i < m.length - 2 && d > m[i + 1][0]) i++; const [a, u] = m[i], [b, v] = m[i + 1]; return mix(u, v, rampa(d, a, b)); };
  const PAREDE = [[0, 5], [15, 5], [34, 3], [60, 3], [112, 0]], CHAO = [[0, 3], [21, 3], [44, 0]];
  const faz = dobra => { const a = new Uint8Array(N); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const X = x - M, v = y < NO_CHAO ? curva(Math.hypot((X - 116) / 1.12, y - 144) + dobra, PAREDE) : curva(Math.hypot((X - 76) / 2.9, (y - 219) / 1.4), CHAO); a[y * W + x] = Math.floor(v + (B4[(y & 3) * 4 + (x & 3)] + .5) / 16); } return a; };
  const poca = faz(0), dobras = { cort: faz(4), cortE: faz(20), cortL: faz(-8) }, pocaDe = nomes.map(n => dobras[n] || poca);
  const halo = D.luzes.map(([x, y]) => { const a = []; for (let v = -4; v <= 6; v++) for (let u = -4; u <= 5; u++) { const r = Math.hypot(u - .5, v - 1); if (r < 3.4 && x + u >= 0 && x + u < W && y + v >= 0) a.push((y + v) * W + x + u); } return a; });
  function dentro(p, y) { 
    const lado = (a, b) => { const u = (y - a[1]) / (b[1] - a[1]); return a[0] + (b[0] - a[0]) * u; };
    const xs = []; for (let i = 0; i < 4; i++) { const a = p[i], b = p[(i + 1) % 4], lo = Math.min(a[1], b[1]), hi = Math.max(a[1], b[1]); if (y >= lo && y <= hi && hi > lo) xs.push(lado(a, b)); } return xs.length < 2 ? null : [Math.round(Math.min(...xs)), Math.round(Math.max(...xs))];
  }
  const mat = new Uint8Array(N), somb = new Uint8Array(N), rgb = new Uint8ClampedArray(N * 4);
  const cola = (nome) => { const a = cam[nome]; for (let i = 0; i < a.length; i += 2) { if (a[i + 1] === 1) somb[a[i]] = 1; else { mat[a[i]] = a[i + 1]; somb[a[i]] = 0; } } };
  const colaPano = p => { for (const [x, y, l] of p.pontos) { const i = y * W + x + M; if (x + M >= 0 && x + M < W) { mat[i] = idx[l]; somb[i] = 0; } } }; 
  const TRONCO = 138, colaFora = (nome, dx) => { const a = cam[nome]; for (let i = 0; i < a.length; i += 2) { const y = a[i] / W | 0, x = a[i] % W, X = x + (nome === 'areca' && y >= TRONCO ? 0 : dx), p = y * W + X; if (X < 0 || X >= W) continue; if (a[i + 1] === 1) somb[p] = 1; else { mat[p] = a[i + 1]; somb[p] = 0; } } }; 
  const poeSolto = (a, dx, dy, noAr) => { for (let i = 0; i < a.length; i += 3) { const x = a[i] + dx, y = a[i + 1] + dy, p = y * W + x; if (x < 0 || x >= W || y < 0 || y >= H) continue; if (a[i + 2] === 1) { if (!noAr) somb[p] = 1; } else { mat[p] = a[i + 2]; somb[p] = 0; } } };
 
  const guardadas = {}; function letrasDoGato(nome, dx = 0, dy = 0) { if (!nome) return new Map(); const chave = [nome, dx, dy].join(); if (guardadas[chave]) return guardadas[chave]; const g = GATO.quadros[nome] || GATO.quadros['sentado-111'], a = new Map(); g.linhas.forEach((s, y) => { for (let x = 0; x < s.length; x++) if (s[x] !== '.') a.set((g.y + y + dy) * W + g.x + M + x + dx, s[x]); }); return guardadas[chave] = a; }
 
 
  function estado(o) {
    const t = o.t || 0, e = { quadro: o.quadro, pote: o.pote || 0, saco: o.saco || { qual: 'saco', x: 0, y: 0 }, graos: o.graos || [], frente: !!o.frente, pecas: o.pecas || [], cai: o.cai || null, presentes: o.presentes || [], chuva: !!o.chuva, cores: o.cores || {}, sem: o.sem || [], disco: o.disco !== false, passaro: o.passaro || null, lugar: o.lugar || null, peso: o.peso || 0, sache: o.sache || null, uso: raiz.Uso && o.uso || null, brilho: raiz.Uso && o.brilho || null, molho: o.molho || 0, visita: o.visita || null, mexe: o.mexe || {}, det: o.det || [] }; 
    e.pano = o.pano || null; e.ce = o.quieto ? 0 : cortina(t, false); e.cd = o.quieto ? 0 : cortina(t, true); e.toca = 0; e.gira = o.quieto || !e.disco ? 0 : Math.floor(t / .22) % 4; e.pingo = e.chuva ? o.quieto ? 7 : Math.floor(t * 12) : -1; e.agua = o.quieto || !e.pecas.includes('fonte') ? 0 : Math.floor(t / .16) % 4; e.apaga = t % 41 > 30 && t % 41 < 34.5;
    let L = e.chuva ? molha(luzDa(o.hora)) : luzDa(o.hora); for (const d of e.det) if (d.luz) L = d.luz(L); const a = acesos((o.hora % 24 + 24) % 24); e.L = L; e.ab = o.abajur ?? (e.chuva ? 1 : a.abajur); e.lz = D.luzes.map((_, i) => a.luz(i, D.nluz || nl));
    e.luz = [L.chave, e.ab, e.lz.join(''), e.cores.parede, e.cores.tapete].join(); e.sala = [e.luz, e.ce, e.cd, e.toca, e.apaga, e.quadro, e.pote, e.pecas, e.cai && [e.cai.peca, e.cai.dy], e.presentes.map(p => [p.id, p.x, p.y]), e.lugar && [e.lugar.dx, e.lugar.dy], e.peso].join(); e.sala += [!!e.visita, e.disco, e.sem, e.molho, e.mexe.areca || 0, e.mexe.bola || 0]; if (e.pano) e.sala += e.pano.id; if (e.uso) e.sala += Uso.chave(e); e.sala += e.det.map(d => d.vidro ? 'vidro' : d.chave); e.chave = e.sala + [e.det.map(d => d.chave), e.brilho && [e.brilho.n, e.brilho.fase], e.sache && Object.values(e.sache).join(), e.saco.qual, e.saco.x, e.saco.y, e.graos.join(), e.gira, e.pingo, e.agua, e.passaro && Object.values(e.passaro), raiz.Visita && Visita.chave(e.visita)]; return e;
  }
  const cap = v => Math.max(0, Math.min(255, Math.round(v)));
  const saida = new Uint8ClampedArray(N * 4); let feita = '', corDe = null;
 
  function pinta(e) {
    if (e.sala !== feita) { pintaSala(e); feita = e.sala; } saida.set(rgb); detalha(e, 'ceu'); vivos(e); detalha(e, 'vidro');
    const poe = (i, m) => { const c = corDe(m, i); saida[i * 4] = c[0]; saida[i * 4 + 1] = c[1]; saida[i * 4 + 2] = c[2]; }, a = cam[e.saco.qual], { x: sx, y: sy } = e.saco;
    if (a) for (let i = 0; i < a.length; i += 2) { const p = a[i], x = p % W + sx, y = (p / W | 0) + sy; if (a[i + 1] === 1) { if (!sx && !sy) for (let c = 0; c < 3; c++) saida[p * 4 + c] *= .82; } else if (x >= 0 && x < W && y >= 0 && y < H) poe(y * W + x, a[i + 1]); }
    for (const [x, y, w] of e.graos) for (let k = 0; k < w; k++) poe(y * W + x + M + k, nomes.indexOf(k ? 'racao' : 'racaoL'));
    if (e.sache) poeSache(e.sache, poe); if (e.brilho) Uso.brilha(saida, e, { W, M, cam, nomes, mat, solto, gato: letrasDoGato(e.quadro, e.lugar ? e.lugar.dx : 0, e.lugar ? e.lugar.dy : 0) }); detalha(e, 'fim'); return saida;
  }
 
  function detalha(e, fase) { for (const d of e.det) if (d[fase]) d[fase](saida, e, { W, H, M, livre, pelo: GATO ? GATO.cor : {}, soVidro: i => livre[i] === 1 && DO_VIDRO.test(nomes[mat[i]]), noCeu: i => livre[i] === 1 && /^(ceu|astro)/.test(nomes[mat[i]]), cor: (m, i) => corDe(idx[m], i), gato: () => letrasDoGato(e.quadro, e.lugar ? e.lugar.dx : 0, e.lugar ? e.lugar.dy : 0) }); }
 
  function poeSache(s, poe) {
    const um = (a, dx, dy) => { for (let i = 0; i < a.length; i += 3) { const x = a[i] + dx, y = a[i + 1] + dy; if (x >= 0 && x < W && y >= 0 && y < H) poe(y * W + x, a[i + 2]); } };
    if (s.noChao) for (let x = -2; x < 10; x++) { const p = ((s.y + s.noChao) * W + s.x + M + x) * 4; if (s.x + M + x < W) for (let c = 0; c < 3; c++) saida[p + c] *= .8; }
    for (const [x, y, claro] of s.cai || []) for (let k = 0; k < 6; k++) if (k !== 5 || claro) poe((y + (k / 3 | 0)) * W + x + M + k % 3, idx[k < 2 && claro ? 'polpaL' : k === 5 ? 'polpaE' : 'polpa']);
    um(sache[s.qual], s.x, s.y); if (s.tira) um(sache.tira, ...s.tira);
  }
 
  let vidro = [], livre = new Uint8Array(N);
  const vivo = (a, onde) => { for (let i = 0; i < a.length; i += 3) { const x = a[i], y = a[i + 1], p = y * W + x; if (a[i + 2] === 1 || x < 0 || x >= W || y < 0 || y >= H || !onde(p)) continue; const c = corDe(a[i + 2], p); saida[p * 4] = c[0]; saida[p * 4 + 1] = c[1]; saida[p * 4 + 2] = c[2]; } };
  function vivos(e) {
    if (e.gira && cam.toca0) { const a = cam['toca' + e.gira]; for (let i = 0; i < a.length; i += 2) if (a[i + 1] !== 1 && livre[a[i]] === 2) { const p = a[i] * 4, c = corDe(a[i + 1], a[i]); saida[p] = c[0]; saida[p + 1] = c[1]; saida[p + 2] = c[2]; } }
    if (e.agua) vivo(movel['fonte' + e.agua], p => livre[p] === 3);
    if (e.passaro && movel.passaro) { const b = movel['passaro' + (e.passaro.n || '')], a = b.slice(); for (let i = 0; i < a.length; i += 3) { a[i] += e.passaro.x; a[i + 1] += e.passaro.y; } vivo(a, p => livre[p] === 1); }
    if (e.visita) Visita.pinta(saida, livre, W, M, e);
    if (e.pingo >= 0) { agua(e); if (e.L.rua) escorre(e); }
  }
 
  function agua(e) {
    const f = e.pingo, luz = mixv([236, 244, 246], [138, 152, 190], e.L.expo > .5 ? 1 : 0), clareia = (x, y, u) => { const p = y * W + x + M; if (livre[p] !== 1) return; for (let c = 0; c < 3; c++) saida[p * 4 + c] += (luz[c] - saida[p * 4 + c]) * u; };
    for (let i = 0; i < 16; i++) { const x0 = 70 + (i * 29 + 5) % 44, y0 = 24 + (f * 5 + i * 37) % 86; for (let k = 0; k < 5; k++) clareia(x0 - (k >> 1), y0 + k, .3); }
    for (let i = 0; i < 34; i++) clareia(70 + (i * 23 + (i * i) % 7) % 39, 25 + (i * 31) % 75, .5);
    for (let i = 0; i < 9; i++) { const x = 71 + (i * 13) % 37, u = (f + i * 41) % (96 + i * 9), y = 24 + u - (u % 13 > 8 ? u % 13 - 8 : 0); for (let k = 0; k < 9; k++) if (k < 2 || k % 2) clareia(x + (y - k > 60 ? i % 2 : 0), y - k, k < 2 ? .75 : .3); }
  }
 
  const RISCOS = [[.07, 0], [.2, 41], [.33, 17], [.44, 60], [.62, 8], [.75, 33], [.9, 52]], DESCE = 68;
  function escorre(e) {
    const [a, b, c, d] = e.L.parede, reta = (p, q, y) => p[0] + (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]), n = Math.floor(e.pingo / 3);
    for (const [u, de] of RISCOS) { const v = (n + de) % DESCE, forca = .3 * Math.min(1, v / 8, (DESCE - v) / 14) * e.L.rua; for (let k = 0; k < 6; k++) { const y = 100 + v - k, x = Math.round(mix(reta(a, d, y), reta(b, c, y), u)), p = y * W + x + M; if (x + M < 0 || livre[p] !== 4) continue; for (let i = 0; i < 3; i++) saida[p * 4 + i] += ([150, 176, 214][i] - saida[p * 4 + i]) * forca * (k ? 1 - k * .13 : 1.3); } }
  }
 
  let asPatas = null; function patas() { if (asPatas) return asPatas; let q = GATO.quadros['sentado-111'].linhas; if (q.at(-1).replace(/\./g, '').length < 8) q = q.slice(0, -1); const h = 6, f = q.slice(-h), b = f.at(-2).replace(/\.+$/, '').length - 1, a = Math.max(0, b - 20); return asPatas = { w: b - a + 1, h, linhas: f.map(l => [...l].slice(a, b + 1)) }; }
  const DO_VIDRO = /^(ceu|cid|astro|jan)\d/;
  function pintaSala(e) {
    { const c = { ...PAREDES.azul, ...PAREDES[e.cores.parede], ...TAPETES.barro, ...TAPETES[e.cores.tapete] }; for (const m in c) if (idx[m]) base[idx[m]] = hx(c[m]); }
    const L = e.L, forca = e.ab * L.expo; mat.fill(0); somb.fill(0);
    const nomeDe = n => e.peso && /^rede/.test(n) ? n + e.peso : n, poeMovel = (n, dy) => { for (const k of [n, n + 'frente']) if (movel[nomeDe(k)]) poeSolto(movel[nomeDe(k)], 0, dy, dy < 0); };
    const tem = n => e.pecas.includes(n) || e.cai && e.cai.peca === n, dyDe = n => e.pecas.includes(n) ? 0 : e.cai.dy;
    for (const c of [...PECAS, 'MOVEIS', 'pote', ...(e.pote ? ['racao' + e.pote] : []), ...(e.molho ? ['MOLHO'] : []), 'PRESENTES']) { if (c === 'MOVEIS') { for (const n of MOVEIS) if (e.pecas.includes(n)) poeMovel(n, 0); else if (e.cai && e.cai.peca === n) poeMovel(n, e.cai.dy); } else if (c === 'MOLHO') poeSolto(sache['molho' + e.molho], 0, 0); else if (c === 'PRESENTES') { for (const p of e.presentes) poeSolto(solto[p.id], p.x + M, p.y); } else if (c === 'prateleira' && tem('prateleira')) poeMovel(c, dyDe(c)); else if (c === 'pendente' && tem('prateleira') || e.sem.includes(c) && c !== 'caneca') continue; else if (e.sem.includes(c)) { } else if (e.pano && c === e.pano.de) colaPano(e.pano); else if (e.mexe[c] && cam[c]) colaFora(c, e.mexe[c]); else if (cam[c === 'CE' ? 'cortE0' : c === 'CD' ? 'cortD0' : c === 'TOCA' ? 'toca0' : c]) cola(c === 'CE' ? 'cortE' + e.ce : c === 'CD' ? 'cortD' + e.cd : c === 'TOCA' ? 'toca' + e.toca : c);
 
      if (c === 'fundo' && tem('comedouro')) { const a = movel.comedouro, dy = dyDe('comedouro'); for (let i = 0; i < a.length; i += 3) { const p = (a[i + 1] + dy) * W + a[i]; if (p >= 0 && a[i + 2] !== 1 && DO_VIDRO.test(nomes[mat[p]])) mat[p] = a[i + 2]; } }
      if (c === 'caneca' && tem('prateleira') && !e.sem.includes('livros')) poeSolto(movel.mudanca, 0, 0);
      if (c === 'TOCA' && !e.disco && movel.braco) poeSolto(movel.braco, 0, 0); }
    if (e.uso) Uso.marca(e, { W, cam, nomes, idx, mat }); 
    livre.fill(0); if (e.det.length || e.visita || e.chuva || e.passaro || e.disco || e.pecas.includes('fonte')) { for (let i = 0; i < N; i++) if (DO_VIDRO.test(nomes[mat[i]])) livre[i] = 1; const marca = (a, n, k) => { if (a) for (let i = 0; i < a.length; i += k) { const p = k === 3 ? a[i + 1] * W + a[i] : a[i]; if (a[i + k - 1] === mat[p]) livre[p] = n; } }; marca(cam['toca' + e.toca], 2, 2); if (e.pecas.includes('comedouro')) marca(movel.comedouro, 1, 3); if (e.pecas.includes('fonte')) marca(movel.fonte, 3, 3); }
 
    const sol = new Uint8Array(N); for (const p of [L.parede, L.chao]) for (let y = Math.ceil(p[0][1]); y <= p[3][1] && y < H; y++) { const q = dentro(p, y); if (q) for (let x = Math.max(0, q[0] + M); x <= Math.min(W - 1, q[1] + M); x++) sol[y * W + x] = 1; }
 
    { const [a, b, c, d] = L.parede, reta = (p, q, y) => p[0] + (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]), t0 = mixv(a, d, .4), t1 = mixv(b, c, .4);
      for (let y = Math.ceil(a[1]); y < NO_CHAO; y++) { const m = Math.round((reta(a, d, y) + reta(b, c, y)) / 2); for (let k = -2; k < 2; k++) if (m + k + M >= 0) sol[y * W + m + k + M] = 0; }
      for (let x = Math.round(t0[0]); x <= t1[0]; x++) { const y = Math.round(t0[1] + (x - t0[0]) * (t1[1] - t0[1]) / (t1[0] - t0[0])); if (x + M >= 0) for (let k = -1; k < 2; k++) sol[(y + k) * W + x + M] = 0; } }
 
    if (D.facho) for (const p of D.facho) for (let y = p[0][1]; y <= p[3][1]; y++) { const q = dentro(p, y); if (q) for (let x = q[0] + M; x <= Math.min(W - 1, q[1] + M); x++) sol[y * W + x] = 1; }
    if (e.chuva && L.rua) for (let i = 0; i < NO_CHAO * W; i++) if (sol[i] && !somb[i] && /^par/.test(nomes[mat[i]])) livre[i] = 4; 
 
    const g = letrasDoGato(e.quadro, e.lugar ? e.lugar.dx : 0, e.lugar ? e.lugar.dy : 0), gs = { base: BASE_GATO }, inc = (L.chao[0][0] - L.chao[3][0]) / (L.chao[3][1] - L.chao[0][1]), somG = new Uint8Array(N), fundoCol = new Int16Array(W).fill(-1);
    const kx = Math.min(.95, .35 + Math.max(0, inc) * .5), ky = .15;
    if (!e.lugar) for (const i of g.keys()) { const y = Math.min(BASE_GATO, i / W | 0), x = i % W, h = gs.base - y; if (y > fundoCol[x]) fundoCol[x] = y; if (h < 0) continue; const X = Math.round(x - h * kx) - 1, Y = Math.round(gs.base + 1 + h * ky); if (X >= 0 && Y < H) { somG[Y * W + X] = 1; somG[Y * W + X + 1] = 1; somG[(Y - 1) * W + X] = Math.max(1, somG[(Y - 1) * W + X]); } }
    for (let x = 1; x < W; x++) if (fundoCol[x] >= gs.base - 5) { for (const [dx, dy] of [[0, 1], [-1, 1], [-2, 1], [-1, 2]]) { const k = (fundoCol[x] + dy) * W + x + dx; somG[k] = 2; } }
    for (let y = NO_CHAO; y < H; y++) { let a = -1, b = -1; for (let x = 0; x < W; x++) if (somG[y * W + x]) { if (a < 0) a = x; b = x; } for (let x = a; a >= 0 && x <= b; x++) somG[y * W + x] ||= 1; } 
 
    const tab = new Map(), [lr, lg, lb, lf] = L.lava, lav = [lr, lg, lb];
    const cor = (m, n, s, k) => { const id = m * 64 + n * 8 + s * 4 + k; let c = tab.get(id); if (c) return c; const b = base[m], esc = [1, .84, .70][k]; c = b.map((v, i) => { const luz = (L.amb[i] + (s ? L.sol[i] * (recebe[m] === 2 ? NO_MOVEL : 1) : 0)) * esc + ABAJUR[i] * NIVEL[n] * forca * (k === 2 ? .45 : k ? .7 : 1); return cap(v * luz * (1 - lf) + lav[i] * lf); }); tab.set(id, c); return c; }; const noSol = (m, i) => sol[i] && !somb[i] && (recebe[m] === 1 || recebe[m] === 2 && !(i < NA_JANELA[1] * W && i % W - M >= NA_JANELA[0])) ? 1 : 0; corDe = (m, i) => cor(m, forca ? pocaDe[m][i] : 0, noSol(m, i), 0);
 
    const propria = {}, [ju, na, nb] = L.passo, noite = nb === 'noite' && na !== 'noite' ? ju : na === 'noite' ? 1 - ju * (nb !== 'noite') : 0;
    L.ceu.forEach((c, i) => propria['ceu' + (i + 1)] = c.map(cap)); L.cid.forEach((c, i) => propria['cid' + (i + 1)] = c.map(cap)); for (const j of [0, 1]) propria['astro' + (j + 1)] = mixv(L.ceu[j], [222, 214, 190], L.astro * .8).map(cap);
    for (let i = 0; i < 8; i++) propria['jan' + i] = (noite >= .3 + i * .08 && !(i === 2 && e.apaga) ? [240, 197, 114] : L.cid[i < 3 ? 0 : 1]).map(cap);
    const apag = (c) => hx(c).map((v, i) => v * L.amb[i]); for (const [n, off, on] of [['cup', '#e4cfa4', '#eab56c'], ['cupL', '#e9d7b2', '#f7d08a'], ['cupB', '#b98f5c', '#c98a4a']]) propria[n] = mixv(apag(off), hx(on), e.ab).map(cap);
    D.luzes.forEach((_, i) => propria['luz' + i] = mixv(apag('#d9c79f'), hx(i % 3 === 1 ? '#ffc27a' : '#ffe3a0'), e.lz[i]).map(cap));
    const prop = nomes.map(n => propria[n] || null), extra = new Uint8Array(N); halo.forEach((a, i) => { if (e.lz[i] > .5 && L.expo > .5) for (const p of a) extra[p] = 1; });
    for (let i = 0; i < N; i++) {
      const m = mat[i], p = prop[m]; if (!m) continue; let c; 
      if (p) c = p; else { const y = i / W | 0, r = recebe[m] === 1, gk = r && y >= NO_CHAO ? somG[i] : 0; let k = gk === 2 ? 2 : somb[i] ? 1 : 0, s = gk ? 0 : noSol(m, i), n = forca ? pocaDe[m][i] : 0; if (gk === 1) { n = Math.min(n, 2); if (!sol[i]) k = 1; } if (extra[i] && forca && n < 3) n = Math.min(3, n + 2); c = cor(m, n, s, k); }
      rgb[i * 4] = c[0]; rgb[i * 4 + 1] = c[1]; rgb[i * 4 + 2] = c[2]; rgb[i * 4 + 3] = 255;
    }
    const frentePote = () => { const f = cam.potefrente; for (let i = 0; i < f.length; i += 2) { const c = corDe(f[i + 1], f[i]); rgb[f[i] * 4] = c[0]; rgb[f[i] * 4 + 1] = c[1]; rgb[f[i] * 4 + 2] = c[2]; } };
    if (!e.quadro) { if (e.frente) frentePote(); return; }
    const semEle = e.lugar && rgb.slice(); 
 
 
 
    const parado = GATO.quadros[e.quadro.split('-')[0] + '-1'] || GATO.quadros['sentado-111'], dl = e.lugar || { dx: 0, dy: 0 }; let noFoco = 0;
    if (L.sol.some(v => v)) for (const u of [.3, .5, .7]) for (const v of [.3, .55, .8]) { const y = Math.round(parado.y + dl.dy + parado.linhas.length * v), x = parado.x + dl.dx + parado.linhas[0].length * u, q = dentro(y < NO_CHAO ? L.parede : L.chao, y); if (q && x >= q[0] && x <= q[1]) noFoco++; }
    const solDele = L.sol.map(v => v * NO_GATO_SOL * noFoco / 9);
    const OLHO = 'ygIJB', pal = GATO.cor, f1 = forca * L.expo ** .2, cg = {}, cl = {}; for (const l in pal) { const b = hx(pal[l]), olho = OLHO.includes(l), borda = l === 'h' || l === 'q';
      const faz = lado => b.map((v, i) => { let f = L.gato[i] + (olho ? 0 : solDele[i]) + NO_GATO[i] * f1 * (borda ? 1.25 : 1) + (lado ? LADO[i] * f1 : 0); if (olho) f = Math.max(f, .95); const c = v * f + (lado && !olho ? [10, 7, 4][i] * f1 : 0); return cap(olho ? c : Math.min(c, Math.max(v, [250, 226, 190][i]))); }); cg[l] = faz(false); cl[l] = l === 'k' ? cg[l] : faz(true); }
    const ini = new Int16Array(H).fill(-1), fim = new Int16Array(H).fill(-1); for (const i of g.keys()) { const y = i / W | 0, x = i % W; if (ini[y] < 0 || x < ini[y]) ini[y] = x; if (x > fim[y]) fim[y] = x; }
 
    const vao = e.lugar && e.lugar.vao, escuros = new Map(), escurece = (c, u) => { const k = c.join() + u; let r = escuros.get(k); if (!r) escuros.set(k, r = c.map((v, i) => Math.round(v * u * [.95, .95, 1][i]))); return r; };
    if (vao) { const [vx, vy, rx, ry] = vao; for (const l in cg) cl[l] = cg[l] = cg[l].map((v, i) => v * [.92, .91, .92][i]);
      for (const [i, l] of g) { const y = i / W | 0, x = i % W - M, u = (y - vy + ry) / (2 * ry), s = Math.abs(x - vx) / rx; if (s ** 3 + (Math.abs(y - vy) / (ry + .4)) ** 3 > 1) continue; livre[i] = 0; const n = Math.max(u < .2 ? 3 : u < .36 ? 2 : u < .5 ? 1 : 0, s > .9 ? 2 : s > .76 ? 1 : 0), c = OLHO.includes(l) ? cg[l] : escurece(cg[l], [1, .8, .6, .42][n]); rgb[i * 4] = c[0]; rgb[i * 4 + 1] = c[1]; rgb[i * 4 + 2] = c[2]; }
      if (/^paozinho/.test(e.quadro)) { const P = patas(), x0 = vx + M - (P.w >> 1), y0 = vy + ry - 3; for (let y = 0; y < P.h; y++) for (let x = 0; x < P.w; x++) { const l = P.linhas[y][x], p = ((y0 + y) * W + x0 + x) * 4; if (l && l !== '.') { const c = cl[l]; rgb[p] = c[0]; rgb[p + 1] = c[1]; rgb[p + 2] = c[2]; } else if (y === P.h - 1 || (P.linhas[y - 1] || [])[x] > '.') for (let k = 0; k < 3; k++) rgb[p + k] *= .8; } } }
    else for (const [i, l] of g) { livre[i] = 0; const y = i / W | 0, x = i % W, larg = Math.min(15, (fim[y] - ini[y] + 1) * .5), c = f1 && x > fim[y] - larg ? cl[l] : cg[l]; rgb[i * 4] = c[0]; rgb[i * 4 + 1] = c[1]; rgb[i * 4 + 2] = c[2]; }
 
    if (!vao) { const px = i => [rgb[i * 4], rgb[i * 4 + 1], rgb[i * 4 + 2]], some = new Map(), fora = i => i >= 0 && !g.has(i), aceso = mixv([255, 232, 190], FIO, Math.min(1, f1));
      for (const [i, l] of g) { if (OLHO.includes(l)) continue; const viz = [...(fora(i + 1) ? [i + 1, i + 2, i + 1 - W, i + 1 + W] : []), ...(fora(i - W) ? [i - W, i - 2 * W, i - W - 1, i - W + 1] : [])].filter(fora); if (!viz.length) continue; const m = [0, 0, 0]; for (const j of viz) px(j).forEach((v, k) => m[k] += v / viz.length); some.set(i, longe(px(i), m) < CONFUNDE ? (50 - emLab(m)[0]) / 8 : null); }
      const muda = []; for (const [i, s] of some) { if (s === null && !(some.get(i - 1) || some.get(i + 1) || some.get(i - W) || some.get(i + W))) continue; let n = 0, t = 0, c = 0; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) { const v = some.get(i + y * W + x); if (v === undefined) continue; t++; if (v !== null) { n++; c += v; } } if (n * 2 > t) muda.push([i, Math.max(-1, Math.min(1, c / n))]); } 
      for (const [i, c] of muda) for (let k = 0; k < 3; k++) rgb[i * 4 + k] = c > 0 ? mix(rgb[i * 4 + k], aceso[k], .45 * c) : rgb[i * 4 + k] * (1 + .36 * c); }
    if (e.lugar) for (const n of e.lugar.frente) { if (!e.pecas.includes(n.replace('frente', ''))) continue; const a = movel[nomeDe(n)]; for (let i = 0; i < a.length; i += 3) if (a[i + 2] !== 1 && a[i] >= 0 && a[i] < W) { const p = (a[i + 1] * W + a[i]) * 4; rgb[p] = semEle[p]; rgb[p + 1] = semEle[p + 1]; rgb[p + 2] = semEle[p + 2]; } }
    frentePote();
  }
  return { W, H, M, estado, pinta, troca(g) { GATO = g; asPatas = null; for (const k in guardadas) delete guardadas[k]; feita = ''; } }; 
}
 
const luzNoPelo = e => { const f = e.ab * e.L.expo ** 1.2; return e.L.gato.map((v, i) => v + (NO_GATO[i] + LADO[i] / 2) * f); };
const api = { Cena, luzNoPelo, HORA_DE, LUGARES, posicao, PAREDES, TAPETES };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
