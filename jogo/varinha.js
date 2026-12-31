const FALAS_BRINCAR = [
  ['pegou', 'desdem', 'Peguei. Sem esforço.'], ['pegou', 'normal', 'Minha. Pode anotar.'], ['pegou', 'contente', 'Treze anos. Ainda pego.', null, 'rajado'],
  ['errou', 'desdem', 'Era um teste.'], ['errou', 'normal', 'Deixei ir. Hoje.'], ['errou', 'desdem', 'Assustei a pena. Era o plano.'],
  ['cara', 'desdem', 'Na cara não.'], ['cara', 'normal', 'Assim ela nem foge.'],
  ['some', 'normal', 'Ela está ali atrás. Eu sei.'],
  ['deita', 'contente', 'Ganhei. Agora durmo em cima.'], ['deita', 'sono', 'A pena fica aqui comigo.'],
  ['morno', 'desdem', 'Parei porque quis.'],
  ['acordou', 'sono', 'Eu caçava dormindo. Obrigado.', 'Eu caçava dormindo. Obrigada.'],
  ['fome', 'normal', 'Primeiro o pote. Depois a pena.'],
  ['guardou', 'normal', 'Já? Eu estava deixando.'],
];
 
(function (raiz) {
const LINHA = 27, G = 400, AR = 4.2, CHAO = 233, PASSO = 1 / 120, lim = (v, a, b) => Math.max(a, Math.min(b, v));
function Pena(x = 0, y = 0) {
  const p = { x, y, vx: 0, vy: 0, giro: Math.PI / 2, solta: true, presa: null, puxa: 0, atras: null, gancho: null, some: false, pousada: false, linha: LINHA }; let resto = 0;
 
  function passo(dt, ponta, { moveis = [], ganchos = [], chao = CHAO } = {}) {
    resto += Math.min(.1, dt / 1000); p.soltou = false; p.pousou = false;
    while (resto >= PASSO) { resto -= PASSO; um(PASSO, ponta, moveis, ganchos, chao); }
  }
  function um(h, ponta, moveis, ganchos, chao) {
    if (p.presa) { p.vx = p.vy = 0; p.x += (p.presa.x - p.x) * .25; p.y += (p.presa.y - p.y) * .25; p.puxa = ponta ? Math.max(0, Math.hypot(ponta.x - p.x, ponta.y - p.y) - p.linha) : 0; p.atras = null; p.some = false; p.gancho = null; const a = Math.atan2(p.presa.y - (ponta ? ponta.y : p.presa.y - 1), p.presa.x - (ponta ? ponta.x : p.presa.x)); vira(p.presa.g ?? (ponta && p.puxa > 0 ? a : .35), h, 22); return; }
    const ay = p.y; p.vy += G * h; const f = Math.exp(-AR * h), plana = p.vy > 0 ? Math.exp(-2.2 * h) : 1; p.vx *= f; p.vy *= f * plana; p.x += p.vx * h; p.y += p.vy * h; p.puxa = 0; 
    if (ponta) {
      let a = ponta, L = p.linha; if (p.gancho) { const g = p.gancho, usado = Math.hypot(ponta.x - g.x, ponta.y - g.y); g.dura -= h; if (usado > p.linha - 5 || g.dura <= 0 || ponta.y > g.y + 2) { p.gancho = null; p.soltou = true; p.vx += (ponta.x - p.x) * 3; p.vy -= 40; } else { a = g; L = p.linha - usado; } }
      const dx = p.x - a.x, dy = p.y - a.y, d = Math.hypot(dx, dy); if (d > L) { const nx = dx / d, ny = dy / d; p.x = a.x + nx * L; p.y = a.y + ny * L; const vr = (p.vx * nx + p.vy * ny), gx = a === ponta ? ponta.vx || 0 : 0, gy = a === ponta ? ponta.vy || 0 : 0, vp = gx * nx + gy * ny, tira = vr - vp; if (tira > 0) { p.vx -= tira * nx; p.vy -= tira * ny; } p.puxa = d - L; }
      if (!p.gancho && Math.hypot(p.vx, p.vy) > 45) for (const g of ganchos) if (noFio(g, ponta, p) && g.livre(p)) { p.gancho = { x: g.x, y: g.y, dura: 1.1, nome: g.nome }; p.enroscou = true; break; }
    }
    p.pousada = false; if (p.y >= chao) { p.y = chao; if (p.vy > 30) p.pousou = true; p.vy = 0; p.vx *= Math.exp(-9 * h); p.pousada = true; }
 
    const m = moveis.find(m => m.tem(Math.round(p.x), Math.round(p.y))); if (!m) p.atras = null; else if (p.atras !== m.nome && !moveis.some(o => o.nome === p.atras && o.tem(Math.round(p.x), Math.round(p.y)))) { if (p.fora !== false && p.y > ay && !m.tem(Math.round(p.x), Math.round(ay - 2))) p.atras = m.nome; } p.fora = !m; p.some = !!p.atras;
    const v = Math.hypot(p.vx, p.vy); vira(p.pousada ? Math.cos(p.giro) < 0 ? Math.PI - .12 : .12 : ponta && p.puxa >= 0 && !p.gancho ? Math.atan2(p.y - ponta.y, p.x - ponta.x) - lim(p.vx / 160, -.9, .9) : Math.PI / 2 + Math.sin(p.y / 7) * .8, h, p.pousada ? 8 : 6 + v / 30);
  }
  function vira(a, h, k) { let d = a - p.giro; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; p.giro += d * Math.min(1, k * h); }
  const noFio = (g, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, u = ((g.x - a.x) * dx + (g.y - a.y) * dy) / (dx * dx + dy * dy || 1); return u > .15 && u < .8 && Math.hypot(a.x + dx * u - g.x, a.y + dy * u - g.y) < 1.4; };
  p.passo = passo; return p;
}
 
const TINTA = { fio: '#e9e2cf', cabo: '#a8744a', caboE: '#6f4630', punho: '#4d7072', guizo: '#f0c56a', guizoE: '#a8763a', cana: '#a8763a', clara: '#fff6e2', meia: '#ead9b8', escura: '#b99f7d', ponta: '#e8705a', pontaE: '#b04a42', risco: '#3b2529', riscoC: '#7d5a45' };
const acaso = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
 
const COMPRIDA = 15;
function pontosDaPena(x, y, giro, gasta = 0) {
  const l = [], ja = new Set(), c = Math.cos(giro), s = Math.sin(giro), N = COMPRIDA, poe = (cor, X, Y) => { const k = X + ',' + Y; if (!ja.has(k)) { ja.add(k); l.push([cor, X, Y]); } };
  const meio = u => { const w = u * N, dobra = Math.sin(u * Math.PI) * 1.3; return [x + c * w - s * dobra, y + s * w + c * dobra]; };
  for (let i = 0; i <= N * 2; i++) { const u = i / (N * 2), [mx, my] = meio(u); poe(u < .7 ? 'cana' : 'pontaE', Math.round(mx), Math.round(my)); }
  for (let i = 3; i <= N * 2; i++) { const u = i / (N * 2), [mx, my] = meio(u), w = u < .2 ? 1 : 2.7 * Math.sin(Math.min(1, (u - .05) * 1.25) * Math.PI * .86) + .6;
    for (const lado of [-1, 1]) for (let k = 1; k <= w; k++) { if (gasta > 0 && k > w - 1.5 && acaso(i * 3 + lado * 7 + k) < gasta * .75) continue; if (gasta > .5 && acaso(Math.floor(i / 3) * 11 + lado) < (gasta - .4) * .5) continue; const X = Math.round(mx - s * lado * k - c * k * .55), Y = Math.round(my + c * lado * k - s * k * .55), sombra = (c * lado) > 0 || !c && lado > 0; poe(u > .64 - .06 * (k > 1) ? sombra ? 'pontaE' : gasta > .6 && acaso(i + k) < .4 ? 'meia' : 'ponta' : sombra ? k > 1 ? 'escura' : 'meia' : 'clara', X, Y); } }
  return l;
}
 
function pontosNaBoca(x, y, giro, gasta = 0) {
  const l = pontosDaPena(x, y, giro, gasta), ja = new Set(l.map(([, X, Y]) => X + ',' + Y)), dentro = [...l], poe = (c, X, Y) => { const k = X + ',' + Y; if (!ja.has(k)) { ja.add(k); l.push([c, X, Y]); } };
  for (const [, X, Y] of dentro) poe('risco', X, Y + 1); for (const [, X, Y] of dentro) { poe('risco', X - 1, Y); poe('risco', X + 1, Y); poe('riscoC', X, Y - 1); } return l;
}
 
function pontosDoFio(a, b, comprida = LINHA) { const d = Math.hypot(b.x - a.x, b.y - a.y), folga = Math.max(0, comprida - d), cai = Math.min(14, folga * .55), n = Math.max(2, Math.ceil(Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y) + cai) * 1.4)), l = [], ja = new Set(); for (let i = 0; i <= n; i++) { const u = i / n, X = Math.round(a.x + (b.x - a.x) * u), Y = Math.round(a.y + (b.y - a.y) * u + cai * 4 * u * (1 - u)), k = X + ',' + Y; if (!ja.has(k)) { ja.add(k); l.push([X, Y]); } } return l; }
const api = { Pena, pontosDaPena, pontosNaBoca, COMPRIDA, pontosDoFio, TINTA, LINHA, CHAO }; if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, { PenaDaVarinha: api });
})(this);
 
const SomDaVarinha = (() => {
  const P = DAQUI + 'varinha-', cada = { guizo: 420, guizinho: 300, pena: 380, pata: 60, puxao: 200 }, ult = {}, toca = (n, t, volume = 1) => { if (t - (ult[n] ?? -1e9) < cada[n]) return; ult[n] = t; api.conta[n] = (api.conta[n] || 0) + 1; if (!GRAVAR && Sons.ligado) Sons.toca(P + n, { volume: Math.max(.05, Math.min(1, volume)) }); };
  let vx = 0, vy = 0; const api = { conta: {}, toca,
    ar(t, dt, p) { const a = Math.hypot(p.vx - vx, p.vy - vy) / Math.max(8, dt) * 16, v = Math.hypot(p.vx, p.vy); vx = p.vx; vy = p.vy; if (p.presa) return; if (a > 60) toca('guizinho', t, Math.min(.8, a / 260)); if (v > 170) toca('pena', t, (v - 120) / 300); } };
  return api;
})();
 
 
(raiz => {
const JEITO = { espera: [700, 1200], mira: 1, folego: 6, cara: 1, segura: 2600, volta: 1600 }; 
const MS = 1000 / 15, V = VARINHA_NOVA.rajado, FITA = V.passagens, P = FITA.pulo, SENTA = [[65, 227], 246, 233], MEIO = 76, ORELHA = 190, lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), s2 = (n, k) => Array(k).fill(n);
 
const ABAIXA = P.slice(1, 6), PARADO_ = P.slice(6, 15), REBOLA = P.slice(15, 27), FIRME = P.slice(28, 30), VOA = P.slice(31);
if (P[5][0] !== 'abaixa-5' || P[15][0] !== 'arma-2' || VOA[0][0] !== 'vai' || VOA[16][0] !== 'pousa-3') throw Error('varinha.js mudou: a fita do pulo');
 
const NO_AR = { sobe: .5, 'alto-1': 1, 'alto-2': 1, 'alto-3': 1, curva: .8, 'no-ar-1': .55, 'no-ar-2': .25 }, ALTO = [110, 140];
 
const GOLPES = {
  tapa: { ponta: [97, 208], custo: .5, pega: .35, de: 4, ate: 37 }, tapete: { ponta: [97, 232], custo: .5, pega: .5, de: 2, ate: 44 },
  pe: { ponta: [93, 190], custo: .75, pega: .35, de: 0, ate: 37 }, pulo: { custo: 1, pega: 1, de: 6, ate: 62 },
};
const SEGURA = [...s2(1, 7), ...s2(2, 5), ...s2(3, 2), ...s2(2, 2), ...s2(3, 2), ...s2(2, 5), ...s2(1, 7)];
 
const LEVA = { 'pe-4': [92, 211, 1.1], 'pe-1': [88, 207, 1], joelho: [87, 213, .7], junta: [86, 215, .4] };

function Cabeca({ jeito = JEITO, sorte = Math.random, sono = false, fome = false, v = 0 } = {}) {
  const J = sono ? { ...jeito, folego: Math.ceil(jeito.folego / 2), espera: jeito.espera.map(v => v * 1.4) } : jeito, entre = (a, b) => a + (b - a) * sorte(), rabo = GatoNovo.raboDe(v);
  const c = { quer: .25, enjoo: 0, usado: 0, fase: 'olha', golpes: 0, pegou: 0, errou: 0, bateu: 0, viradas: 0, desistiu: 0, seguidos: 0, ultimo: null, v, golpe: null, foram: [], rebolou: [] };
  let T = 0, desde = 0, acc = 0, sai = [], item = null, dx = 0, dy = 0, cauda = 0;
  let lado = 0, alt = 0, trocou = -99, soOlhos = -99, fita = null, i = 0, g = null, giro = null, fica = -99, espera = 0, parada = 0, escondida = 0, viuMexer = -1e9, naCara = 0, emCima = 0, viraPara = 1, longe = 0, outroLado = 0, final = 0, olhaPote = 60, cutucou = 0, fiapo = null, recolhe = false, deitar = null, marca = null, media = null, fugiu = 0, seguraAte = 0, puxada = 0, firme = 8, mexeu = 90, perdeu = 0, sumiu = 0, surgiu = -99;
  const vai = f => { c.fase = f; desde = T; }, diz = (oque, d) => sai.push({ oque, ...d }), ms = t => (T - t) * MS, rel = x => (x - MEIO) * (c.v ? -1 : 1), e_ = () => c.v ? '-e' : '';
  const poeRabo = (F, emenda) => { rabo.fita(T, F, c.v, emenda); cauda = T + F.length; };
 
  const mostra = (n, b = SENTA) => { item = [n + e_(), c.v ? [152 - b[0][0], b[0][1]] : b[0], b[1], b[2]]; dx = dy = 0; }, deFita = f => mostra(f[0], [f[2], f[4], f[5]]);
  function olhar() { const l = lado * (c.v ? -1 : 1), n = ['esq', 'meio', 'dir'][l + 1] + ['-alto', '', '-baixo'][alt + 1]; mostra(n === 'meio' ? 'sentado-111' : (T - soOlhos < 5 ? 'olhos-' : 'olha-') + n); }
  function mira(x, y) { 
    const L = x < (lado < 0 ? -9 : -13) ? -1 : x > (lado > 0 ? 9 : 13) ? 1 : 0, A = y < (alt < 0 ? -13 : -18) ? -1 : y > (alt > 0 ? 9 : 14) ? 1 : 0;
    if ((L !== lado || A !== alt) && T - trocou > 1) { if (!lado && !alt) soOlhos = T; trocou = T; if (L !== lado) lado = lado && L ? 0 : L; else alt = alt && A ? 0 : A; }
    olhar();
  }
 
  function alturas(p) { 
    const x = rel(p.x + p.vx * .08), y = p.y + p.vy * .05, meia = 7 * Math.abs(Math.cos(p.giro)), l = [], perto = n => x + meia >= GOLPES[n].de && x - (n === 'tapete' ? meia : 0) <= GOLPES[n].ate, poe = (n, sim) => { if (sim && perto(n) && !l.includes(n)) l.push(n); };
    if (y < 100) return l;
    if (y >= 222) poe('tapete', true); else if (y >= ORELHA) poe('tapa', true); else if (y >= 170) { poe('pe', true); poe('pulo', x > GOLPES.pe.ate); } else poe('pulo', true);
    poe('tapa', y >= 185 && y < 227); poe('tapete', y >= 213); poe('pe', y >= 163 && y < 203); poe('pulo', y < 188); return l;
  }
  const escolhe = p => { const l = alturas(p), [a, b] = c.foram.slice(-2); return fome ? l.find(n => n !== 'pulo') : l.length > 1 && a === l[0] && b === l[0] ? l[1] : l[0]; };
  function ataca(n, p, sombra = false) {
    g = { qual: n, sombra, ox: 0, oy: 0 }; c.golpe = n; cutucou = 0;
    if (n === 'pulo') { const k = 5 + Math.floor(sorte() * 5), r = 10 + 2 * Math.floor(sorte() * 5); c.rebolou.push(r); fita = [...ABAIXA, ...PARADO_.slice(0, k), ...Array.from({ length: r }, (_, j) => REBOLA[j % 12]), ...FIRME, ...VOA]; g.voa = 5 + k + r + 2; poeRabo(fita); marca = { x: p.x, y: p.y }; media = { ...marca }; fugiu = 0; vai('arma'); }
    else {
      const a = n === 'tapete' ? '-baixo' : n === 'tapa' && p.y < 204 ? '-alto' : ''; fita = FITA[n === 'pe' ? 'tapa-em-pe' : 'tapa' + a]; g.ponta = a === '-alto' ? [94, 199] : GOLPES[n].ponta; if (n === 'pe') { poeRabo(fita); fita = fita.slice(1, 28); } conta(n); vai('golpe');
    }
    i = -1;
  }
  const conta = n => { c.golpes++; c.usado += GOLPES[n].custo; c.foram.push(n); if (c.foram.length > 40) c.foram.shift(); diz('golpe', { qual: n }); };
  const TOCA = /^(tapa-2|pe-2|pe-3|alto-)/;
 
  function acabou() {
    if (g.pegou) return agarra(); c.ultimo = g.bateu ? 'bateu' : 'errou'; if (g.bateu) { c.bateu++; c.seguidos = 0; } else { c.errou++; c.seguidos++; }
    c.quer = lim(c.quer - (g.bateu ? .12 : .16 + .05 * Math.min(3, c.seguidos))); fica = T; const q = g.qual; g = null; c.golpe = null; olhar();
    if (c.ultimo === 'bateu' || q !== 'pulo' && sorte() < .6) { if (q === 'pe') vai('olha'); else vai('pata'); } else { vai('errou'); diz('errou'); fita = FITA['lambe-a-pata']; i = -1; }
  }
 
  function agarra() { const q = g.qual, n = q === 'pulo' ? ['tapa-1-baixo', 'tapa-3-baixo', 'tapa-2-baixo', 'tapa-2-baixo', 'tapa-3-baixo'] : q === 'pe' ? [] : ['tapa-3-baixo']; fita = n; i = 0; g = null; c.golpe = null; vai('segura'); c.pegou++; c.seguidos = 0; c.ultimo = 'pegou'; seguraAte = J.segura * entre(.8, 1.3); puxada = 0; diz('pegou'); passaSegura({ puxa: 0 }); }
  function solta(puxou) { vai('pata'); g = { solta: true }; c.quer = puxou ? lim(c.quer + .3) : .4; fica = T; mostra('tapa-1-baixo'); lado = c.v ? -1 : 1; alt = 1; diz('larga', { puxou }); }
  function passaSegura(p) {
    const k = i - fita.length; if (i < fita.length) mostra(fita[i++]); else {
      const n = SEGURA[k % SEGURA.length]; mostra('segura-' + n); i++; if (n === 3 && SEGURA[(k - 1) % SEGURA.length] !== 3) diz('puxa');
      if (k < 5) firme = Math.max(8, p.puxa); puxada = p.puxa > firme + 10 ? puxada + 1 : Math.max(0, puxada - 1); 
      if ((c.usado >= J.folego || deitar) && k > 14 && n === 1) return deitaCom(); if (puxada > 8 && !deitar && c.usado < J.folego) solta(true); else if (k * MS > seguraAte && n === 1) solta(false);
    }
  }
 
  function deitaCom() { deitar = { com: true }; if (!c.v) { vai('deita'); return diz('deita', { com: true, virou: false }); } vai('larga'); fita = ['tapa-3-baixo', 'tapa-2-baixo', 'tapa-2-baixo', 'tapa-1-baixo']; i = 0; mostra(fita[0]); }
  function gira() { giro = T; rabo.vira(T, T + 12, c.v); cauda = T + 43; outroLado = 0; vai('gira'); }
 
  function desiste() { c.desistiu++; const k = Math.min(5, i + 1); fita = ABAIXA.slice(0, k).reverse(); if (i >= 5) fita = [PARADO_[0], ...fita]; const r = P.slice(0, k + 3).reverse().flatMap(f => [f, f]); poeRabo(r); i = 0; g = null; c.golpe = null; c.quer = lim(c.quer * .8, .25); fica = T - 12; vai('desiste'); deFita(fita[0]); diz('desistiu'); }
  const quieto = () => c.fase === 'olha' && !c.v && !lado && !alt && T >= cauda && T - trocou > 2;
 
  function tique(p, eu) {
    T++; const x = p.x - eu.x, y = p.y - eu.y, d = Math.hypot(x, y), v = Math.hypot(p.vx, p.vy), foge = (p.vx * x + p.vy * y) / Math.max(6, d), s = MS / 1000, ve = !p.some;
    if (!ve) sumiu++; else { if (sumiu > 7) surgiu = T; sumiu = 0; }
    if (c.fase === 'olha' || c.fase === 'mira') {
      if (v > 26) viuMexer = T; parada = v < 14 ? parada + MS : 0; escondida = p.some ? escondida + MS : 0; const perto = d < 15 && ve; naCara = perto ? naCara + MS : Math.max(0, naCara - 2 * MS);
      let q = 0; if (!ve) q = escondida < 2600 ? .5 : -.12; else if (perto) q = -.35; else if (foge > 22) q = .22 + .5 * lim(foge / 130); else if (v > 26) q = .2 * lim(v / 50) + (v > 260 ? -.25 : 0); else if (ms(viuMexer) < 1800 && parada > 160) q = .34; else if (y > 24) q = .14; else if (parada > 5000) q = -.16; else q = .16; 
      if (emCima > 700) q = .22; else if (d > 95) q = Math.min(q, 0) - .05; c.quer = lim(c.quer + q * s * (sono ? .55 : fome ? .5 : 1)); c.enjoo = lim(c.enjoo + (perto ? (.42 + .3 * lim(v / 60)) / J.cara : d > 26 ? -.16 : -.03) * s);
      if (c.enjoo >= 1 && !recolhe) { vai('vira'); c.viradas++; viraPara = x > 0 || !x && sorte() < .5 ? -1 : 1; longe = 0; c.quer = .12; diz('virou'); }
    }
    const alvo = fiapo && v < 60 && c.fase === 'olha' ? fiapo : null, sombra = !alvo && ve && Math.abs(x) < 12 && y < -58 && y > -115; emCima = sombra ? emCima + MS : Math.max(0, emCima - 2 * MS); 
    const naSombra = emCima > 700, calma = recolhe || deitar, ox = calma ? 0 : alvo ? alvo.x - eu.x : x, oy = calma ? 0 : alvo ? alvo.y - eu.y : naSombra ? 24 : y;
    if (c.fase === 'olha' || c.fase === 'mira') {
      if (T > mexeu && T >= cauda) { mexeu = T + (c.quer > .5 ? 45 : 110) + sorte() * 60; rabo.mexe(T, c.v); cauda = T + 36; }
      outroLado = !naSombra && rel(p.x) < (alturas(p).length ? -12 : -4) && ve && d < 95 ? outroLado + 1 : 0;
      if (fome && T > olhaPote) { if (T > olhaPote + 25) olhaPote = T + 45; lado = 1; alt = 1; return olhar(); }
      if (cutucou && T - cutucou < 7) return mostra('tapa-1'); mira(ox, oy);
      if (recolhe || deitar) { if (c.fase === 'mira') vai('olha'); if (c.v) { if (T >= cauda - 18) gira(); } else if (quieto() && deitar) { vai('deita'); diz('deita', deitar); } return; }
      if (outroLado > (c.quer > .5 ? 5 : 12) && T >= cauda - 18) return gira();
      const cansado = c.usado >= J.folego; if (cansado) { final ||= T; if (c.ultimo === 'pegou' || ms(final) > 14000) { deitar = { com: false }; return; } }
      if (c.fase === 'olha') { if (!cutucou && c.quer > .42 && c.quer < .6 && rel(p.x) > 14 && rel(p.x) < 44 && y > -10 && y < 14 && ve) cutucou = T; if (c.quer > (cansado ? .5 : .6) && ms(fica) > J.volta && (d < 100 || !ve || naSombra) && naCara < 500) { vai('mira'); espera = entre(...J.espera) * (cansado ? .7 : 1); perdeu = 0; } }
      else {
        const u = ms(desde), n = naSombra ? 'tapete' : ve ? escolhe(p) : null, surge = ms(surgiu) < 1500; if (naCara > 900 || c.quer < .3) { vai('olha'); fica = T - 12; }
        else if (n && u > (n === 'pulo' ? 260 : surge ? 200 : espera) || n && u > espera * .6 && (foge > 45 || parada > 120)) ataca(n, p, naSombra); else if (u > espera + 2600) { vai('olha'); c.quer *= .7; fica = T; if (!n && ve) diz('longe'); }
      }
    } else if (c.fase === 'gira') { const n = T - giro - 12; if (n <= 0) mira(ox, oy); else if (n <= 9) { const q = c.v ? 3 - ((n - 1) / 3 | 0) : 1 + ((n - 1) / 3 | 0), b = RABO.GIRO[n - 1]; item = ['vira-' + q, c.v ? [152 - b[0], b[1]] : b, 246, 233]; dx = dy = 0; } else { c.v ^= 1; soOlhos = -99; if (!recolhe && !deitar) { alt = 0; lado = 0; trocou = T; } vai('olha'); mira(ox, oy); if (deitar && deitar.com) { vai('deita'); mostra('sentado-111'); diz('deita', { com: true, virou: true }); } } }
    else if (c.fase === 'arma' || c.fase === 'golpe') {
      i++; if (i >= fita.length || g.qual === 'pulo' && i > g.voa + 16) return acabou(); const f = fita[i], n = f[0];
      if (c.fase === 'arma') {
        media.x += (p.x - media.x) * .25; media.y += (p.y - media.y) * .25; const x_ = rel(media.x); fugiu = p.some || x_ < -4 || x_ > 66 || media.y > 200 || media.y < 92 || Math.hypot(media.x - marca.x, media.y - marca.y) > 34 ? fugiu + 1 : 0;
        if (fugiu > 2 && i > 1 && i < g.voa) { i--; return desiste(); } if (i >= g.voa) { vai('golpe'); conta('pulo'); }
      }
      deFita(f); if (n === 'impulso') { const k = c.v ? -1 : 1; g.ox = lim(k * (p.x + p.vx * .12 - 7 * Math.cos(p.giro || 1.57) - 76) + 76 - ALTO[0], -13, 9); g.oy = lim(p.y + p.vy * .08 - 7 - ALTO[1], -2, 24); } 
      const a = g.qual === 'pulo' ? NO_AR[n] || 0 : 0; dx = Math.round(g.ox * a) * (c.v ? -1 : 1); dy = Math.round(g.oy * a);
      if (TOCA.test(n) && !g.pegou) { const t = g.qual === 'pulo' ? [ALTO[0] + g.ox + 1, ALTO[1] + g.oy + 7] : n === 'pe-3' ? [95, 207] : g.ponta; if (g.bateuEm === undefined || i > g.bateuEm + 4) diz('toca', { qual: g.qual, primeiro: !g.foi, sombra: g.sombra, T: { x: c.v ? 152 - t[0] : t[0], y: t[1] }, raio: ({ pulo: 15, tapete: 18 }[g.qual] || 13) + (c.usado >= J.folego ? 5 : 0), pega: GOLPES[g.qual].pega }); g.foi = true; } 
      if (g.pegou && g.qual === 'pe' && n === 'pe-4') { const j = fita.findLastIndex(q => q[0] === 'joelho'), resto = FITA['tapa-em-pe'].slice(j + 1); fita = fita.slice(j, j + 3); i = -1; poeRabo(resto); }
      else if (g.pegou && g.qual !== 'pe' && g.qual !== 'pulo' && /^tapa-3/.test(n) && i > 1) acabou();
    } else if (c.fase === 'desiste') { if (++i < fita.length) deFita(fita[i]); else { vai('olha'); mira(ox, oy); } }
    else if (c.fase === 'pata') { if (g && g.solta) { if (T - desde > 2) { g = null; vai('olha'); olhar(); } } else { mostra('tapa-1' + ['-alto', '', '-baixo'][alt + 1]); if (T - desde > 8) { vai('olha'); olhar(); } } } 
    else if (c.fase === 'segura') passaSegura(p);
    else if (c.fase === 'larga') { if (++i < fita.length) mostra(fita[i]); else { lado = alt = 0; olhar(); gira(); } }
    else if (c.fase === 'errou') { const u = T - desde; if (u < 8) { lado = c.v ? 1 : -1; alt = 0; olhar(); } else if (++i < fita.length) mostra(fita[i][0]); else { lado = alt = 0; vai('olha'); fica = T; olhar(); } } 
    else if (c.fase === 'vira') { mira(viraPara * 40, 0); longe = d > 28 ? longe + MS : 0; c.enjoo = lim(c.enjoo - (d > 28 ? .3 : .02) * s); if (ms(desde) > 1800 && longe > 700 || ms(desde) > 9000 || recolhe) { vai('olha'); c.enjoo = Math.min(c.enjoo, .45); c.quer = .3; naCara = 0; } }
  }
  olhar();
  return {
    c, jeito: J, passo(dt, p, eu) { sai = []; acc += dt; let n = 0; while (acc >= MS && n++ < 4) { acc -= MS; tique(p, eu); } if (n >= 4) acc = 0; return sai; },
 
    get mostra() { return { item, dx, dy, v: c.v, T }; }, pontos: () => rabo.pontos(T, item[1], item[2], item[3]), angulos: () => rabo.angulos(T),
    acertou() { if (g) { g.pegou = true; g.bateu = false; } }, bateu() { if (g) { g.bateu = true; g.bateuEm = i; } }, com: () => !!(g && g.pegou) || c.fase === 'segura' || c.fase === 'larga' || !!(deitar && deitar.com), 
    recolhe() { recolhe = true; }, volta() { recolhe = false; }, quieto, deitaCom() { deitar = { com: true }; }, laco() { passaSegura({ puxa: 0 }); },
    fiapo(f) { fiapo = f; }, alturas,
  };
}
raiz.CabecaNova = { Cabeca, JEITO, GOLPES, LEVA, SEGURA };
})(typeof window === 'undefined' ? globalThis : window);
 
 
const Varinha = (AQUI => () => { 
const { Pena, pontosDaPena, pontosNaBoca, COMPRIDA, pontosDoFio, TINTA: T, LINHA, CHAO } = PenaDaVarinha, { Cabeca, LEVA } = CabecaNova, NOVO = new Proxy({}, { get: (_, n) => GatoNovo.varinha[n] }), B = new URLSearchParams(location.search), lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const CASA = { cabo: { x: 38, y: 160 }, ponta: { x: 50, y: 123 }, linha: 9 }, CHAVE_V = 'jogo-varinha', DIA = 864e5, diaDe = () => { const d = new Date(agoraMesmo()); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA; }; 
 
let S = { v: 1, dias: 0, ultimo: 0, contou: 0, onde: null, usado: 0, em: 0 }; try { S = { ...S, ...JSON.parse(le(CHAVE_V)) }; } catch { } if (B.has('gasta')) S.dias = +B.get('gasta') * 20; if (B.has('cansado')) { S.usado = 99; S.em = agoraMesmo(); } if (B.has('saudade')) S.ultimo = diaDe() - +B.get('saudade');
const guarda = () => poeEm(CHAVE_V, JSON.stringify(S)), gasta = () => lim(S.dias / 20);
let dedoV = null, fase = 'guardada', desde = 0, cabo = { ...CASA.cabo }, ponta = { ...CASA.ponta, vx: 0, vy: 0 }, lado_ = 0, p = Pena(CASA.ponta.x, CASA.ponta.y + CASA.linha), comEle = !!S.onde, cab = null, fechando = 0, deitar = null, fim = null, fiapos = [], T0 = 0, quadroMeu = null, chaoDele = false, puxao = 0, insiste = 0, sono = B.has('sono'), solto = 0, ditas = new Set(), falouEm = -1e9, fala = null, E = null, saudade = 0, sossego = 0, mostra = 0, piscou = 0, sessao = null, enrosco = -1e9, saindo = 0, ant = { x: 0, y: 0 }, sonhou = 0, alcancou = 0;
p.linha = CASA.linha; if (S.onde) { p.x = S.onde.x; p.y = S.onde.y; p.giro = S.onde.g || .3; }
 
const base = () => GatoNovo.onde, rosto_ = () => ({ x: 77 + base().dx, y: 203 + base().dy });
let montados = {}, serial = 0;
function monta() { 
  const { item, dx, dy, v: e } = cab.mostra, n = item[0].replace('sentado-111', 'sentado-1' + olhos + '1'), k = [GatoNovo.serie, n, dx, dy, item[1], ...cab.angulos().map(a => a.toFixed(1))].join(); if (montados[k]) return montados[k];
  if (++serial % 500 === 0) { for (const m in gato.quadros) if (m.startsWith('sentado-v')) delete gato.quadros[m]; montados = {}; sala.troca(gato); }
  const Q = NOVO[n] || GatoNovo.base[n]; if (!Q) throw Error('falta o quadro ' + n); const nome = 'sentado-v' + serial, q = GatoNovo.junta(Q, GatoNovo.cor(cab.pontos(), item[1], item[2]), dx, dy); q.novo = n;
  let t = Q.toca; if (!t) { const l = LEVA[n.replace(/-e$/, '')]; if (l) t = { x: e ? 152 - l[0] : l[0], y: l[1], g: e ? Math.PI - l[2] : l[2], com: 'patas' }; } if (t) q.toca = { ...t, x: t.x + dx, y: t.y + dy }; if (Q.frente) q.frente = { ...Q.frente, x: Q.frente.x + dx, y: Q.frente.y + dy };
  gato.quadros[nome] = q; return montados[k] = nome;
}
let olhos = 1; const pisca = t => { const u = t - piscou; if (u > (sono ? 2300 : 4200)) piscou = t; olhos = u >= (sono ? 700 : 190) ? 1 : u < 60 || u > (sono ? 600 : 130) ? 2 : 3; };
 
let voltaDe = '', moveis_ = [], ganchos = [];
function mascara(nome, c, m) { const tem = new Set(); c.linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.' && l[x] !== '-') tem.add((c.y + y) * 400 + c.x - m + x); }); return { nome, tem: (x, y) => tem.has(y * 400 + x) }; }
function emVolta() {
  const pecas = casa ? casa.postas() : [], k = pecas.join(); if (k === voltaDe && moveis_.length) return; voltaDe = k; moveis_ = [mascara('sofa', SALA.camadas.poltrona, M), mascara('saco', SALA.camadas.saco, M)]; if (pecas.includes('caixa') && RONROM.pecas.caixafrente) moveis_.push(mascara('caixa', RONROM.pecas.caixafrente, 0));
  const livre = () => relogio - enrosco > 5000; ganchos = []; if (pecas.includes('caixa')) ganchos.push({ nome: 'caixa', x: 70, y: 208, livre }); if (pecas.includes('arranhador')) ganchos.push({ nome: 'arranhador', x: 101, y: 148, livre }); ganchos.push({ nome: 'planta', x: 54, y: 118, livre });
}
const noMovel = (x, y, nome) => moveis_.some(m => (!nome || m.nome === nome) && m.tem(x, y));
 
const corpos_ = new WeakMap(), nele_ = (x, y) => { const k = v && gato.quadros[v.quadro]; if (!k || v.lugar && v.lugar.vao) return false; let m = corpos_.get(k); if (!m) corpos_.set(k, m = mascara('ele', k, 0)); return m.tem(x, y); };
 
const bochechas = new WeakMap(), bochecha = k => { let r = bochechas.get(k); if (!r) { r = { e: 6, d: 6 }; for (let y = k.toca.y - 4; y <= k.toca.y - 1; y++) { const l = k.linhas[y - k.y] || '', x = k.toca.x - k.x; for (const [n, s] of [['e', -1], ['d', 1]]) { let i = 0; while (i < 16 && l[x + s * (i + 1)] && !'.-'.includes(l[x + s * (i + 1)])) i++; r[n] = Math.max(r[n], i); } } bochechas.set(k, r); } return r; };
 
const pena_ = () => p;
const vista = () => !quieto && gato === GatoNovo.G && andando && v && !Andar.fora() && !Andar.desl() && !flagra && !escolha && !biblio && !loja && !visita && !livro && !monte && !album, escondido = () => !!TelaAv.atras() , dedoNoQuarto = () => dedoV.tecla ? { x: dedoV.x, y: dedoV.y } : { x: (dedoV.cx - lados.e) * d / z - ox - M, y: dedoV.cy * d / z - oy };
const zona = () => { const [x, y] = emCena(50, 137), l = Math.max(12, Math.ceil(22 * d / z)); return { x0: x - Math.min(l, 16), y0: y - l, x1: x + l, y1: y + Math.max(l, 14) }; };
 
const nela = p => { const pe_ = pena_(), x = p.qx, y = p.qy, dx = ponta.x - cabo.x, dy = ponta.y - cabo.y, u = lim(((x - cabo.x) * dx + (y - cabo.y) * dy) / (dx * dx + dy * dy || 1)), fio = !comEle && x > Math.min(ponta.x, pe_.x) - 4 && x < Math.max(ponta.x, pe_.x) + 5 && y > ponta.y - 3 && y < pe_.y + 17; return fio || Math.hypot(cabo.x + dx * u - x, cabo.y + dy * u - y) < 4; };
 
const debaixo = p => Andar.noToque(p) || dentro(toqueJogos(), p.x, p.y) && 'jogos' || noToqueCasa(p) || alvo(p), minha = p => { const k = debaixo(p); return !k || (k === 'planta' || k === 'sofa') && nela(p); };
let espera = null; const decide = () => { if (!espera) return; const e = espera; if (!vista()) { espera = null; return; } if (relogio - e.t > 180 || Math.hypot(e.cx - e.x0, e.cy - e.y0) > 6) { espera = null; pega(e); } };
const largaEspera = (ev, foi) => { if (!espera || ev.pointerId !== espera.id) return; const k = espera.k; espera = null; if (foi && vista()) fazCasa(k); };
function pega(q) {
  if (dedoV || !vista() || escondido()) return false; dedoV = q; if (!S.viu) S.viu = 1; mostra = 0; if (fase === 'guardada') { solto = 0; sessao = { t: relogio, pegou: 0, golpes: 0, viradas: 0 }; lado_ = 0; } fase = 'mao'; desde = relogio; insiste = 0; ditas.clear(); emVolta(); if (comEle) { p.linha = Math.max(LINHA, Math.hypot(p.x - CASA.ponta.x, p.y - CASA.ponta.y)); comEle = false; S.onde = null; guarda(); }
  p.vx = p.vy = 0; vibra(8); SomDaVarinha.toca('guizo', relogio, .6); sujo = true; return true;
}
function larga(cancelou) { if (!dedoV) return; dedoV = null; fase = 'volta'; desde = relogio; de = { cabo: { ...cabo }, ponta: { ...ponta } }; if (cab && cab.c.fase === 'segura') { solto = 1; if (cab.c.usado >= cab.jeito.folego * .45) cab.deitaCom(); } if (sessao && !cancelou && cab && cab.c.fase !== 'segura' && !fechando && !sessao.pegou && sessao.golpes > 1) diz('guardou'); sujo = true; }
let de = null; addEventListener('pointermove', ev => { if (espera && ev.pointerId === espera.id) { espera.cx = ev.clientX; espera.cy = ev.clientY; decide(); } if (dedoV && ev.pointerId === dedoV.id) { dedoV.cx = ev.clientX; dedoV.cy = ev.clientY; } }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, ev => { largaEspera(ev, n === 'pointerup'); if (dedoV && ev.pointerId === dedoV.id) larga(n === 'pointercancel'); }); const saiu = () => { espera = null; larga(true); if (cab) guardaCansaco(); }; document.addEventListener('visibilitychange', () => { if (document.hidden) saiu(); }); addEventListener('pagehide', saiu); addEventListener('blur', () => { if (dedoV) larga(true); });
 
function diz(k, ja) {
  const ensina = ['cara', 'some', 'fome'].includes(k); if (relogio - falouEm < 9000 && !ja || ditas.has(k) || ensina && sessao && sessao.falou) return; if (ensina && sessao) sessao.falou = true; const l = FALAS_BRINCAR.filter(f => f[0] === k && (!f[4] || f[4] === id)), nova = l.filter(f => !S.ditas || !S.ditas.includes(f[2])), f = (nova.length ? nova : l)[Math.floor(sorte() * (nova.length || l.length))]; if (!f) return; ditas.add(k); falouEm = relogio; S.ditas = [...(S.ditas || []).filter(x => x !== f[2]), f[2]].slice(-9); jogo.comenta(ELA[id] && f[3] || f[2], f[1], true); guarda();
}
 
const livreDe = n => /^(sentado-[1-3]|mira-|orelha-|repara-)/.test(n);
function passo(t, dt, w) {
  decide(); T0 = t; pisca(t);
  emVolta(); if (dedoV && !vista()) larga(true); const J = jogo.estado(), eu = { x: 77 + (w.lugar ? w.lugar.dx : 0), y: 203 + (w.lugar ? w.lugar.dy : 0) }, sai = { ...w };
 
  if (fase === 'mao') {
    const f = dedoNoQuarto(), u = Math.min(24, 44 * d / z), quer = lado_ ? (eu.x - f.x) * lado_ < -12 ? -lado_ : lado_ : f.x > eu.x ? -1 : 1; lado_ = quer; alcancou = dedoV.lado === undefined ? quer : alcancou + (quer - alcancou) * (1 - Math.exp(-dt / 110)); dedoV.lado = quer; 
    const chegou = 1 - Math.exp(-dt / (t - desde < 260 ? 60 : 12)); puxao *= Math.exp(-dt / 120); cabo.x += (f.x + puxao * Math.sign(p.x - f.x || 1) - cabo.x) * chegou; cabo.y += (f.y - cabo.y) * chegou; const alvo = { x: cabo.x + alcancou * u * 1.1, y: cabo.y - LINHA - u * .45 }, lento = 1 - Math.exp(-dt / 45), x0 = ponta.x, y0 = ponta.y; ponta.x += (alvo.x - ponta.x) * lento; ponta.y += (alvo.y - ponta.y) * lento; ponta.vx = (ponta.x - x0) / dt * 1000; ponta.vy = (ponta.y - y0) / dt * 1000;
    p.linha += (LINHA - p.linha) * (1 - Math.exp(-dt / 160));
  } else if (fase === 'volta') {
    const u = lim((t - desde) / 380), q = u * u * (3 - 2 * u), x0 = ponta.x, y0 = ponta.y; for (const k of ['x', 'y']) { cabo[k] = de.cabo[k] + (CASA.cabo[k] - de.cabo[k]) * q; ponta[k] = de.ponta[k] + (CASA.ponta[k] - de.ponta[k]) * q; } ponta.vx = (ponta.x - x0) / dt * 1000; ponta.vy = (ponta.y - y0) / dt * 1000;
    if (!comEle && !p.presa) p.linha += (CASA.linha - p.linha) * (1 - Math.exp(-dt / 150)); if (u === 1 && !p.presa && !cab && !fechando && !deitar) { fase = 'guardada'; ponta.vx = ponta.vy = 0; guarda(); } 
  } else if (!comEle) { ponta.x = CASA.ponta.x + (E && E.ce && !quieto ? [0, .6, 1.1, .4, -.5][E.ce] || 0 : 0); } 
  const x0 = p.x, y0 = p.y; if (!comEle) { p.passo(dt, ponta, { moveis: fase === 'guardada' ? [] : moveis_, ganchos: fase === 'mao' && !p.presa ? ganchos : [] }); porForaDoRosto(t); if (p.enroscou) { p.enroscou = false; vibra(6); } if (p.gancho) enrosco = t; if (fase !== 'guardada') SomDaVarinha.ar(t, dt, p); }
  const meio = { x: p.x + 7 * Math.cos(p.giro), y: p.y + 7 * Math.sin(p.giro), vx: (p.x - x0) / dt * 1000, vy: (p.y - y0) / dt * 1000, some: p.some, puxa: p.puxa, giro: p.giro };
 
  quadroMeu = null; const calmo = !('quadro' in { ...TelaAv.semEle(), ...Andar.semEle() }) && livreDe(w.quadro) && !J.sache && !(w.lugar && w.lugar.vao);
  if (fase === 'mao' && !cab && calmo && !fechando && !deitar) { saindo = 0; piscou = t; cab = Cabeca({ sorte, sono, fome: J.comFome, v: GatoNovo.onde.v }); cab.c.usado = Math.max(0, S.usado * (1 - (agoraMesmo() - S.em) / 18e5)); if (cab.c.usado > cab.jeito.folego - 2) cab.c.usado = cab.jeito.folego - 2; if (J.comFome) diz('fome', true); }
  if (cab && !calmo && !J.dormindo && !deitar) { saindo ||= t; cab.recolhe(); if (cab.quieto() || t - saindo > 15000) { cab = null; solta_(); } } else saindo = 0; 
  if (cab && !fechando) anda(t, dt, meio, eu);
  if (fechando) { anda(t, dt, meio, eu); if (t - fechando > 1500 && jogo.deitaAqui()) { fechando = 0; deitar = { desde: t, com: true }; cab = null; } }
  else if (deitar && !deitar.com) { if (jogo.deitaAqui()) deitar = null; else if (J.dormindo) deitar = null; }
  if (fechando && t - fechando > 7000) { fechando = 0; cab = null; solta_(); guardaCansaco(); } 
  if (deitar && t - deitar.desde > 9000) { deitar = null; if (comEle && !S.onde) { comEle = false; fase = 'volta'; desde = t; de = { cabo: { ...cabo }, ponta: { ...ponta } }; } }
  if (deitar && deitar.com) aninha(t, dt, w, J);
  if (J.dormindo && fase === 'mao' && !comEle && !deitar) { const perto = Math.abs(meio.x - sonoEm(w).x) < 22 && Math.abs(meio.y - sonoEm(w).y) < 16; insiste = perto && Math.hypot(meio.vx, meio.vy) > 22 ? insiste + dt : Math.max(0, insiste - dt / 2); if (insiste > 2500) { insiste = 0; sono = true; sonhou = t; jogo.desperta(); diz('acordou', true); } } 
  if (quadroMeu) Object.assign(sai, { quadro: quadroMeu, peso: 0 });
  else if (!comEle && fase === 'guardada' && S.ultimo && diaDe() - S.ultimo >= 3 && calmo && !w.fala && /^sentado-.1/.test(w.quadro)) { const u = t % 26000; saudade = u > 9000 && u < 14000 ? 1 : 0; if (saudade) sai.quadro = parado(u < 9120 || u > 13880 ? 'sentado-111' : u < 9400 || u > 13700 ? 'olhos-esq-alto' : 'olha-esq-alto'); } 
  else if (!S.viu && calmaria(calmo, w, dt)) sai.quadro = parado(convida(t));
  for (const f of fiapos) { const u = (t - f.t) / 1000; if (f.y < CHAO) { f.y += dt * .013; f.x += Math.sin(u * 2.6 + f.k) * dt * .014; } } fiapos = fiapos.filter(f => t - f.t < 9000);
  if (sai.quadro !== w.quadro && !gato.quadros[sai.quadro]) sai.quadro = w.quadro; return sai;
}
 
const parado = n => { const k = 'sentado-q' + n; if (!gato.quadros[k]) { const b = RABO.baseDe('sentado-111'), R_ = Rabo(0); gato.quadros[k] = GatoNovo.junta(NOVO[n] || GatoNovo.base[n], GatoNovo.cor(R_.pontos(0, b.base, b.chao, b.frente), b.base, b.chao)); } return k; };
 
const calmaria = (calmo, w, dt) => { const J = jogo.estado(), livre = calmo && !comEle && fase === 'guardada' && !w.fala && !J.ato && !J.quer && !J.porDizer && J.saco === 'chao' && !!le(ENSINOU) && TelaAv.parado() && Andar.parado() && dono === null && !dedoCasa; if (!livre) { sossego = 0; mostra = 0; return false; } sossego += dt; return sossego > 5000; };
const OLHAR = [['sentado-111', 250], ['olhos-esq-alto', 300], ['olha-esq-alto', 1400], ['sentado-111', 800], ['olhos-esq-alto', 300], ['olha-esq-alto', 1600], ['sentado-111', 300]];
function convida(t) { mostra ||= t; let u = t - mostra; if (!quieto && (u > 500 && u < 1100 || u > 3000 && u < 3600)) p.vx += Math.sin(u / 95) * 2.2; for (const [n, ms] of OLHAR) if ((u -= ms) < 0) return n; S.viu = 1; mostra = 0; guarda(); return 'sentado-111'; }
const sonoEm = w => { const q = gato.quadros[w.quadro] || gato.quadros['sentado-111'], l = w.lugar || PARADO; return { x: q.x + q.linhas[0].length / 2 + l.dx, y: q.y + q.linhas.length * .55 + l.dy }; };
function anda(t, dt, meio, eu) {
  const solta = !dedoV; if (!solta) { solto = 0; if (!saindo) cab.volta(); } else { solto += dt; if (solto > 250) cab.recolhe(); if (solto > 900 && cab.quieto()) return encerra(); if (solto > 700 && cab.c.fase !== 'segura') meio = { x: eu.x, y: eu.y - 1, vx: 0, vy: 0, some: true, puxa: 0 }; }
  if (sumiu(meio) && p.atras === 'sofa') diz('some'); const s = cab.passo(dt, meio, eu); quadroMeu = monta();
  for (const e of s) {
    if (e.oque === 'golpe') { sessao.golpes++; if (sessao.golpes > 1) conta(); }
    if (e.oque === 'toca') { const T_ = { x: e.T.x + base().dx, y: e.T.y + base().dy }, dd = Math.min(...[1, 5, 9, 13].map(k => Math.hypot(p.x + k * Math.cos(p.giro) - T_.x, p.y + k * Math.sin(p.giro) - T_.y))), noAr = e.qual === 'pulo'; alvoToque = T_; if (e.primeiro && (e.sombra || e.qual === 'tapete')) { SomDaVarinha.toca('pata', t, .9); vibra(5); }
      if (!e.sombra && !meio.some && dd < e.raio) { SomDaVarinha.toca('guizo', t, .9); soltaFiapo(meio, t); if (noAr || !solta && (sorte() < e.pega || cab.c.usado >= cab.jeito.folego)) { cab.acertou(); vibra(18); p.gancho = null; quadroMeu = monta(); } else { cab.bateu(); vibra(8); const f = e.qual === 'tapete' ? .3 : 1; p.vx += (cab.c.v ? -1 : 1) * 170 * f; p.vy -= 70 * f; } } }
    if (e.oque === 'pegou') { sessao.pegou++; conta(); if (sessao.pegou === 1) fala = 'pegou'; } if (e.oque === 'errou' && !fala) fala = 'errou';
    if (e.oque === 'puxa') { puxao = 3.2; vibra(12); SomDaVarinha.toca('puxao', t, .7); }
    if (e.oque === 'larga') sai_();
    if (e.oque === 'virou') { sessao.viradas++; diz('cara', true); }
    if (e.oque === 'deita') { S.usado = cab.jeito.folego; S.em = agoraMesmo(); if (e.com) { fechando = e.virou ? t + 400 : t; 
      diz('deita', true); } else { deitar = { desde: t, com: false }; diz('morno', true); cab = null; } fala = null; guarda(); return; }
  }
  if (cab && cab.com()) prende(quadroMeu); else solta_();
  cab.fiapo(fiapos.length && t - fiapos[0].t < 2600 ? { x: fiapos[0].x, y: fiapos[0].y, ate: fiapos[0].t + 2600 } : null);
}
let vistaEm = 0, alvoToque = null; const sumiu = m => { if (!m.some) vistaEm = T0; return m.some && T0 - vistaEm > 1500 && T0 - vistaEm < 1700; };
 
function prende(n) {
  const q = gato.quadros[n], k = q.toca, l = cab.c.v ? -1 : 1; if (!k) return; chaoDele = k.com === 'chao'; 
 
  const e = k.com === 'boca' ? { x: k.x + l * (bochecha(q)[l > 0 ? 'd' : 'e'] + 5 - COMPRIDA), y: k.y, g: l > 0 ? .1 : Math.PI - .1 } : k; p.presa = { x: e.x + base().dx, y: e.y + base().dy, g: e.g }; Object.assign(p, { x: p.presa.x, y: p.presa.y, giro: e.g, vx: 0, vy: 0, some: false, atras: null });
}
 
let contorna = 0, ladoDela = 1;
function sai_() { ladoDela = cab.c.v ? -1 : 1; contorna = T0; solta_(); const X = x => (ladoDela < 0 ? 152 - x : x) + base().dx; Object.assign(p, { x: X(93), y: 217 + base().dy, giro: ladoDela > 0 ? .9 : Math.PI - .9, vx: ladoDela * 90, vy: 10 }); p.linha = Math.max(p.linha, Math.hypot(p.x - ponta.x, p.y - ponta.y)); }
function porForaDoRosto(t) {
  if (!contorna) return; if (p.presa || p.y < 170 + base().dy || t - contorna > 1500) { contorna = 0; return; } const l = ladoDela, beira = 76 + base().dx + l * 17; let falta = 0;
  for (let k = 0; k <= COMPRIDA; k++) { const y = p.y + k * Math.sin(p.giro) - base().dy; if (y > 184 && y < 218) falta = Math.max(falta, (beira - p.x - k * Math.cos(p.giro)) * l); } if (falta > 0) { p.x += l * falta; if (p.vx * l < 0) p.vx = 0; }
}
const solta_ = () => { if (!p.presa) return; p.presa = null; if (fase !== 'guardada') p.linha = Math.max(p.linha, Math.hypot(p.x - ponta.x, p.y - ponta.y)); };
const guardaCansaco = () => { if (cab) { S.usado = cab.c.usado; S.em = agoraMesmo(); } guarda(); };
function encerra() { S.usado = cab.c.usado; S.em = agoraMesmo(); cab = null; solta_(); guarda(); if (fala) { diz(fala); fala = null; } sujo = true; }
function conta() { const h = diaDe(); if (S.ultimo !== h) { S.dias++; S.ultimo = h; guarda(); } if (S.contou !== h) { S.contou = h; guarda(); Avanco.A && Avanco.A.soma('cuidado', { oque: 'carinho', semDiario: false }); } } 
function soltaFiapo(m, t) { if (quieto) return; fiapos.unshift({ x: m.x, y: m.y - 2, t, k: sorte() * 6 }); fiapos.length = Math.min(3, fiapos.length); }
 
function aninha(t, dt, w, J) {
  const nome = w.quadro.replace(/^(desce|assenta)-/, '').replace(/-\d$/, ''), q = gato.quadros[nome + '-1'] || gato.quadros[w.quadro], l = w.lugar || PARADO, caixa_ = w.lugar && (w.lugar.frente || []).length, alvo = caixa_ ? { x: q.x + l.dx + q.linhas[0].length * .5, y: 222, g: .95 } : { x: q.x + l.dx + q.linhas[0].length * .58, y: q.y + l.dy + q.linhas.length - 3, g: .12 }, k = 1 - Math.exp(-dt / 140);
  p.presa = null; comEle = true; p.linha = CASA.linha; p.x += (alvo.x - p.x) * k; p.y += (alvo.y - p.y) * k; p.giro += (alvo.g - p.giro) * k; p.some = false; p.vx = p.vy = 0; if (J.dormindo && t - deitar.desde > 1200) { S.onde = { x: Math.round(p.x), y: Math.round(p.y), g: +p.giro.toFixed(2) }; deitar = null; guarda(); }
}
 
 
const porFora = (pt, { guizo: g, lado, alto }) => (pt.x - g.x) * lado >= 0 || pt.y > alto - 3 ? [[pt, g, 0]] : [[pt, { x: g.x, y: alto }, 0], [{ x: g.x, y: alto }, g, 0]];
function mordida() {
  const k = p.presa && !comEle && quadroMeu && gato.quadros[quadroMeu]; if (!k || !k.toca || k.toca.com !== 'boca') return null;
  const l = Math.cos(p.giro) < 0 ? -1 : 1, fora = COMPRIDA - 3;
  return { pontos: pontosNaBoca(Math.round(p.x), Math.round(p.y), Math.round(p.giro * 12) / 12, gasta()), guizo: { x: Math.round(p.x + Math.cos(p.giro) * fora), y: Math.round(p.y + Math.sin(p.giro) * fora) }, lado: l, alto: k.toca.y + base().dy - 15 };
}
 
const hex = {}, rgb_ = c => hex[c] ||= [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); let luzes = {}, luzDe = '';
 
function cor(c, x, y) {
  if (!E) return c; const f = E.ab * E.L.expo, nele = p.presa || comEle, perto = nele ? 0 : lim(1.15 - Math.hypot((x - 116) / 1.12, y - 144) / 74), n = Math.round(perto * f * 6), k = c + n + !!nele; if (luzDe !== E.luz) { luzDe = E.luz; luzes = {}; } return luzes[k] ||= `rgb(${rgb_(c).map((v, i) => Math.round(Math.min(255, v * (nele ? Math.min(1.08, luzNoPelo(E)[i]) : E.L.amb[i] + [.16, .12, .06][i] * f + [.62, .42, .1][i] * n / 6))))})`;
}
const ponto = (c, x, y) => { const [X, Y] = emCena(x, y); R(cor(c, x, y), X, Y, 1, 1); };
function pinta() {
  if (!vista()) return; const fora = fase !== 'guardada';
  if (!comEle && fora || fiapos.length) q.save();
  if (!comEle && fora && !p.some && !p.presa) { const mx = Math.round(p.x + 6 * Math.cos(p.giro)), my = p.y + 6 * Math.sin(p.giro), chao = 237, h = lim((chao - my) / 130), w = Math.round(9 - 4 * h); q.globalAlpha = .42 - .17 * h; for (const [dy, ww] of [[0, w], [1, w - 2]]) for (let i = 0; i < ww; i++) { const x = mx - (ww >> 1) + i; if (!noMovel(x, chao + dy, 'sofa') && !noMovel(x, chao + dy, 'caixa')) { const [X, Y] = emCena(x, chao + dy); R('#1d1420', X, Y, 1, 1); } } q.globalAlpha = 1; } 
  for (const f of fiapos) { const a = lim((9000 - (relogio - f.t)) / 1500); q.globalAlpha = a; const x = Math.round(f.x), y = Math.round(f.y), i = Math.sin((relogio - f.t) / 380 + f.k) > 0 ? 1 : 0; ponto(T.clara, x, y); if (f.y < CHAO) ponto(T.meia, x + 1, y - i); else ponto(T.meia, x + 1, y); q.globalAlpha = 1; }
  const cobre = (x, y) => !fora && noMovel(x, y, 'sofa');
  const boca_ = mordida();
 
  const verga = Math.min(9, p.puxa * .4), tx = ponta.x + (p.presa ? Math.sign(p.x - ponta.x) * verga : 0), ty = ponta.y + (p.presa ? verga * .7 : 0), mx = (cabo.x + ponta.x) / 2 + (ponta.x - cabo.x) * -.12, my = (cabo.y + ponta.y) / 2 + (ponta.y - cabo.y) * .1, n = 46, ja = new Set(), pe = { x: cabo.x - (ponta.x - cabo.x) * .2, y: cabo.y - (ponta.y - cabo.y) * .2 };
  for (let i = -8; i <= n; i++) { const u = i / n, a = u < 0 ? { x: cabo.x + (cabo.x - pe.x) * u * 5.75, y: cabo.y + (cabo.y - pe.y) * u * 5.75 } : { x: (1 - u) ** 2 * cabo.x + 2 * u * (1 - u) * mx + u * u * tx, y: (1 - u) ** 2 * cabo.y + 2 * u * (1 - u) * my + u * u * ty }, x = Math.round(a.x), y = Math.round(a.y), punho = u < .12; for (let k = 0; k < (u < .55 ? 2 : 1); k++) { const X = x + k, c = X + ',' + y; if (ja.has(c) || cobre(X, y) || nele_(X, y)) continue; ja.add(c); ponto(punho ? k ? '#35504f' : T.punho : k ? T.caboE : u > .55 && i % 9 === 0 ? T.caboE : T.cabo, X, y); } }
  const pt = { x: tx, y: ty }; if (comEle) { for (let i = 0; i < 7; i++) if (!cobre(Math.round(tx), Math.round(ty) + i) && !nele_(Math.round(tx), Math.round(ty) + i)) ponto(T.fio, Math.round(tx) + (i > 4 ? 1 : 0), Math.round(ty) + i); } 
  else { q.globalAlpha = .85; const g_ = p.gancho, trechos = g_ ? [[pt, g_, Math.hypot(pt.x - g_.x, pt.y - g_.y)], [g_, p, p.linha - Math.hypot(pt.x - g_.x, pt.y - g_.y)]] : boca_ ? porFora(pt, boca_) : [[pt, p, p.linha]], fio = trechos.flatMap(([a, b, l]) => pontosDoFio(a, b, l)); let sai = 0; if (!p.presa && nele_(...fio[0])) { sai = fio.findIndex(([x, y]) => !nele_(x, y)); if (sai < 0) sai = 0; } 
    fio.forEach(([x, y], i) => { if (i >= sai && !(p.presa && nele_(x, y)) && !(p.some && noMovel(x, y, p.atras)) && !cobre(x, y)) ponto(T.fio, x, y); }); q.globalAlpha = 1; }
  const px = Math.round(p.x), py = Math.round(p.y); for (const [c, x, y] of boca_ ? boca_.pontos : pontosDaPena(px, py, Math.round(p.giro * 12) / 12, gasta())) if (!(p.some && noMovel(x, y, p.atras)) && !(comEle && y > 241) && !(p.presa && chaoDele && nele_(x, y))) ponto(T[c], x, y);
  if (!p.some && !boca_ && !(p.presa && chaoDele && nele_(px, py))) { ponto(T.guizo, px, py); ponto(T.guizo, px + 1, py); ponto(T.guizoE, px, py + 1); ponto(T.guizoE, px + 1, py + 1); }
  const F = quadroMeu && p.presa && gato.quadros[quadroMeu] && gato.quadros[quadroMeu].frente; if (F) F.linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) { let n = 0; while (x + n < l.length && l[x + n] !== '.') n++; if (n) { const rx = F.x + x + base().dx, ry = F.y + y + base().dy, [X, Y] = emCena(rx, ry); q.drawImage(quarto, rx + M, ry, n, 1, X, Y, n, 1); x += n; } } }); 
  if (!comEle && fora || fiapos.length) q.restore();
}
 
const bot = $('bvarinha'); bot.onclick = () => { if (dedoV) return larga(); const eu = rosto_(); pega({ id: 'tecla', tecla: true, x: eu.x + 34, y: eu.y + 22 }); }; bot.onblur = () => { if (dedoV && dedoV.tecla) larga(); };
bot.onkeydown = ev => { const k = { ArrowLeft: [-7, 0], ArrowRight: [7, 0], ArrowUp: [0, -7], ArrowDown: [0, 7] }[ev.key]; if (ev.key === 'Escape' && dedoV) { ev.preventDefault(); larga(); } if (k && dedoV && dedoV.tecla) { ev.preventDefault(); dedoV.x = lim(dedoV.x + k[0], -10, 140); dedoV.y = lim(dedoV.y + k[1], 90, 270); } };
function botoes() { const sim = vista() && !escondido(); if (bot.hidden === sim) bot.hidden = !sim; if (sim) { poeEmCima(bot, zona()); const n = dedoV ? 'Guardar a varinha' : comEle ? 'Pegar a varinha. A pena está com ' + (ELA[id] ? 'ela' : 'ele') : 'Pegar a varinha com pena'; if (bot.getAttribute('aria-label') !== n) bot.setAttribute('aria-label', n); } }
 
const paraOJogoV = Andar.paraOJogo; Andar.paraOJogo = b => { const o = paraOJogoV(b), cv = o.comVisita; return { ...o, comVisita: () => brincando() || cv() }; };
const brincando = () => !!(dedoV || cab || fechando || deitar);
return { agora: () => ({ mao: !!dedoV, cab: !!cab, ocupado: !!cab || !!fechando || !!(deitar && deitar.com), convida: mostra > 0 || !!saudade }), para() { espera = null; larga(true); if (cab) { guardaCansaco(); cab = null; solta_(); } fechando = 0; }, passo, pinta, botoes, luz(e) { E = e; }, vivo: () => !!espera || mostra > 0 || !S.viu && sossego > 0 || brincando() || fase !== 'guardada' || fiapos.length > 0 || !!saudade || sono && T0 - sonhou < 3000,
  chave: () => vista() ? [Math.round(p.x), Math.round(p.y), Math.round(p.giro * 12), Math.round(ponta.x), Math.round(ponta.y), Math.round(cabo.x), Math.round(cabo.y), p.some, comEle, fiapos.length && Math.round(relogio / 40), E && E.luz].join() : '',
  toma: q => vista() && !escondido() && dentro(zona(), q.x, q.y) && minha(q),
  aperta(ev, q) { if (dedoV && (dedoV.tecla || ev.isPrimary)) larga(true); if (ev.isPrimary) espera = null; if (dedoV || espera) return true; if (!vista() || dono !== null || !this.toma(q)) return false; const e = { id: ev.pointerId, cx: ev.clientX, cy: ev.clientY }, k = debaixo(q); if (!k) return pega(e); espera = { ...e, k, t: relogio, x0: e.cx, y0: e.cy }; return true; },
 
 
  ve: () => ({ fase, cab: cab && { ...cab.c }, pena: { x: p.x, y: p.y, some: p.some, atras: p.atras, puxa: p.puxa, gancho: p.gancho && p.gancho.nome, presa: !!p.presa, giro: p.giro, boca: !!mordida(), contorna: !!contorna }, cabo, quadro: quadroMeu && gato.quadros[quadroMeu] && gato.quadros[quadroMeu].novo, mostra_: cab && { ...cab.mostra }, sessao, comEle, S, fechando: !!fechando, rosto: rosto_(), fiapos: fiapos.length, mostra: mostra > 0, deitar: !!deitar, sons: SomDaVarinha.conta }) };
})('');
window.Varinha_ = Varinha; 
