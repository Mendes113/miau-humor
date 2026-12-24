(function (raiz) {
 
const NUMEROS = {
  chances: 5,
  pontos: 10, extra: 3, extra_max: 12, 
  niveis: [0, 30, 90, 170, 270, 390, 530, 690, 870, 1070], 
  mira: 20, mira_por_nivel: 1, mira_max: 28, 
  prepara: 60, bote: 85, prende: 330, vazio: 120, volta: 260, 
  espera: 350, primeira: 500, 
  chega: [2600, 3500], 
  esquiva: 120, vao: 8, 
  aviso: 700, 
};
 
const PRESAS = {
  poeira: { nome: 'Poeira', abre: 1, hora: 8.5, luz: 'manha', vel: 24, vel_guiada: 14, sinal: 1000, meia: [10, 10], pega: 5 },
  cadarco: { nome: 'Cadarço', abre: 2, hora: 14, luz: 'tarde', vel: 150, joga: 400, para: [250, 650], estica: 480, dentro: [620, 820], meia: [1, 3], pega: 1 },
  mariposa: { nome: 'Mariposa', abre: 3, hora: 21.5, luz: 'noite', vel: 78, voltas: [.3, .8], paira: 560, finge: .4, meia: [16, 15], pega: 5 },
};
 
const PATA = [[-22, -10, 12], [-17, -12, 14], [-12, -21, 23], [-7, -26, 28], [-2, -25, 27], [3, -23, 25], [8, -22, 24], [13, -20, 22], [18, -17, 19], [23, -12, 14], [28, -11, 14], [33, -10, 15], [38, -10, 15], [43, -10, 16], [48, -10, 18], [53, -11, 19], [58, -11, 21], [63, -11, 22], [68, -11, 24]];
const encosta = (x, y, a, b, ate = 99) => PATA.some(([Y, e, d]) => { const n = Math.max(0, Math.abs(Y - y) - 2.5) / b; return Y <= ate && n < 1 && Math.max(0, e - x, x - d) < a * Math.sqrt(1 - n * n); });
const ORDEM = Object.keys(PRESAS);
 
const SOLTA = { ate: 3, chances: 7, espera: 200, chega: [1800, 2500], poeira: { vel: 34 } };
 
const mistura = (a, b, u) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * u) : a + (b - a) * u, ESPERTA = {
  poeira: { vel: [30, 46], sinal: [1000, 700], raspa: [11, 9], finge: [.1, .6] }, 
  cadarco: { vel: [150, 260], dentro: [[620, 820], [40, 90]], estica: [480, 700], finge: [.25, .8] },
  mariposa: { vel: [78, 140], voltas: [[.3, .8], [.9, 1.8]], paira: [560, 440], finge: [.4, .6] },
};
function jeitoDe(presa, nivel, muda) { const P = { ...PRESAS[presa] }, u = Math.min(1, (nivel - 3) / 7); if (u > 0) for (const k in ESPERTA[presa]) P[k] = mistura(...ESPERTA[presa][k], u); if (u > 0) P.chega = [2100, 4300]; return Object.assign(P, muda); } 
 
const FRASES = {
  ensina: [['Tem um bicho ali. Deixa comigo.', 'normal'], ['Toque quando entrar na mira.', 'normal']],
  todas: [['Todas. Pode aplaudir.', 'contente'], ['Peguei. Era óbvio.', 'contente']],
  boa: [['Peguei quase tudo. Deixei o resto.', 'contente'], ['Viu isso? Finge que viu.', 'normal']],
  pouca: [['Tava só aquecendo.', 'desdem'], ['O chão escorregou.', 'desdem']],
  nenhuma: [['Eu nem queria mesmo.', 'desdem'], ['Hoje eu tô de folga.', 'sono']],
  mariposa: [['Ela fugiu porque eu deixei.', 'desdem']],
  subiu: [['Velho, não. Experiente.', 'contente']], 
  subiu_novo: [['Fiquei mais rápido. Normal.', 'contente']],
  abriu: [['Ouvi um barulho novo. É meu.', 'normal']],
};
const N = NUMEROS, nivelDe = p => { let n = 1; while (n < N.niveis.length && p >= N.niveis[n]) n++; return n; };
const raioDe = nivel => Math.min(N.mira_max, N.mira + N.mira_por_nivel * (nivel - 1)), abertas = nivel => ORDEM.filter(k => PRESAS[k].abre <= nivel);

 
function novaFicha(g) { const f = { v: 1, pontos: 0, colecao: {}, ensinou: false, cacadas: 0, ultima: null, ...(g && g.v === 1 ? g : null) }; if (!(f.pontos >= 0)) f.pontos = 0; if (!f.colecao || typeof f.colecao !== 'object') f.colecao = {}; return f; }
 
function proxima(f) { const a = abertas(nivelDe(f.pontos)), falta = a.filter(k => !f.colecao[k]); return falta.length ? falta[falta.length - 1] : a[(a.indexOf(f.ultima) + 1) % a.length]; }

 
const PASSO = 1000 / 60;
function curva(pts, vel) { 
  const r = []; for (let i = 0; i < pts.length - 1; i++) { const [p0, p1, p2, p3] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]]; for (let k = 0; k < 24; k++) { const u = k / 24; r.push([0, 1].map(c => .5 * (2 * p1[c] + (p2[c] - p0[c]) * u + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * u * u + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * u ** 3))); } }
  r.push(pts[pts.length - 1]); const o = []; let resto = 0; const d = vel * PASSO / 1000;
  for (let i = 0; i < r.length - 1; i++) { const [a, b] = [r[i], r[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let s = resto; while (s < l) { o.push([a[0] + (b[0] - a[0]) * s / l, a[1] + (b[1] - a[1]) * s / l]); s += d; } resto = s - l; } return o;
}
const TRACO = {
 
  poeira(P, raio, sorte, de, guiada) {
    const vel = guiada ? P.vel_guiada : P.vel, m = () => sorte() * 5, a = m(), b = m(), c = curva([[84, 30 + a], [66, 21 + b], [44, 2 + a], [24, -10 + b * .8], [14 + a * .5, -3], [11 + b * .4, 9], [10, 20], [-1, 31], [-16, 39]], vel); if (P.raspa) return TRACO.raspao(P, raio, sorte);
    const e = c.findIndex(p => Math.hypot(p[0], p[1]) <= raio), fim = c.findIndex((p, i) => i > e && Math.hypot(p[0], p[1]) > raio + 9), o = c.slice(Math.max(0, e - Math.round(2700 / PASSO)), fim < 0 ? c.length : fim).map(p => [p[0], p[1], 'longe']);
    let i = o.findIndex(p => Math.hypot(p[0], p[1]) <= raio); const n = Math.round(P.sinal / PASSO); for (let k = Math.max(0, i - n); k < i; k++) o[k][2] = 'sinal'; return o;
  },
 
  raspao(P, raio, sorte) {
    const y = sorte() * 8, o = [], espera = sorte() * 900, poe = (pts, f) => { for (const p of curva(pts, P.vel)) o.push([p[0], p[1], f]); }, fim = () => o.length ? o[o.length - 1].slice(0, 2) : [raio + 62, 24 + y * .5], beira = [raio + 12, -6 + y * .5];
    if (sorte() < P.finge) { poe([fim(), [raio + 34, 12], [raio + 12, 6 + y]], 'longe'); const k = o.length; poe([fim(), [raio + 5, 10 + y * .5], [raio + 14, 20], [raio + 30, 12]], 'finge'); if (k) o[k - 1][2] = 'finge'; }
    for (let k = 0, [a, b] = fim(); k * PASSO < espera; k++) o.push([a + Math.sin(k * .05) * 3, b - Math.sin(k * .031) * 4, 'longe']); poe([fim(), [raio + 30, -4], beira], 'longe'); const n = Math.round(P.sinal / PASSO), i0 = o.length; poe([beira, [raio - P.raspa, 5], [raio - P.raspa + 3, 14], [raio + 9, 26], [raio + 24, 38]], 'entra');
    const i = o.findIndex((p, k) => k >= i0 && Math.hypot(p[0], p[1]) <= raio), s = o.findIndex((p, k) => k > i && Math.hypot(p[0], p[1]) > raio); for (let k = Math.max(0, i - n); k < i; k++) if (o[k][2] !== 'finge') o[k][2] = 'sinal'; for (let k = s; k < o.length; k++) o[k][2] = 'sai'; return o;
  },
 
  cadarco(P, raio, sorte, de, guiada, borda) {
    const o = []; let x = -48, y = 10 + sorte() * 6; for (let k = 0, n = Math.round(P.joga / PASSO); k <= n; k++) { const u = k / n, e = 1 - (1 - u) ** 2; o.push([borda + (x - borda) * e, y - 30 * Math.sin(Math.PI * u), 'joga']); } const entre = ([a, b]) => a + sorte() * (b - a), fica = (ms, f) => { for (let t = 0; t < ms; t += PASSO) o.push([x, y, f]); };
    const puxa = (X, Y, f) => { const l = Math.hypot(X - x, Y - y), n = Math.max(4, Math.round(l / P.vel * 1.5 * 1000 / PASSO)); const a = x, b = y; for (let k = 1; k <= n; k++) { const u = k / n, e = 1 - (1 - u) ** 2.2; o.push([a + (X - a) * e, b + (Y - b) * e, f]); } x = X; y = Y; };
    const ate = -raio - 11; fica(entre(P.para), 'longe'); puxa(x + 5 + sorte() * 5, y - 1, 'longe'); fica(entre(P.para), 'longe'); puxa(ate, 2 + sorte() * 4, 'longe');
    if (P.finge && sorte() < P.finge) { fica(entre(P.para) * .6, 'longe'); fica(P.estica * .7, 'finge'); puxa(-raio - 5, y - 1, 'finge'); fica(90, 'finge'); puxa(ate - 3, y + 1, 'finge'); } 
    fica(entre(P.para), 'longe'); fica(P.estica, 'sinal'); puxa((sorte() - .5) * 10, (sorte() - .5) * 8, 'entra'); fica(entre(P.dentro), 'entra'); fica(P.estica * .5, 'entra'); puxa(raio + 22, -4, 'sai'); fica(200, 'sai'); const X = x, Y = y; for (let k = 1; k <= 22; k++) o.push([X + (borda - X) * (k / 22) ** 2, Y - 8 * k / 22, 'sai']); return o;
  },
 
  mariposa(P, raio, sorte, de) {
    const o = [], poe = (l, f) => { for (const p of l) o.push([p[0], p[1], f]); }, fim = () => o.length ? [o[o.length - 1][0], o[o.length - 1][1]] : de || [96, -44];
    const volta = n => { const c = [64, 4], a0 = Math.atan2((fim()[1] - c[1]) / 28, (fim()[0] - c[0]) / 20), s = sorte() < .5 ? -1 : 1, l = [fim()]; for (let k = 1; k <= Math.round(n * 7); k++) { const a = a0 + s * k * Math.PI * 2 / 7, r = .75 + sorte() * .35; l.push([c[0] + Math.cos(a) * 20 * r, c[1] + Math.sin(a) * 28 * r]); } poe(curva(l, P.vel), 'longe'); };
    volta(P.voltas[0] + sorte() * (P.voltas[1] - P.voltas[0]));
    if (sorte() < P.finge) { poe(curva([fim(), [raio + 26, -20 - sorte() * 8], [raio + 16, -9], [raio + 24, 12], [58, 16]], P.vel), 'finge'); }
    const alto = sorte() < .5, q = alto ? [raio + 13, -raio * .55] : [raio + 15, 4]; poe(curva([fim(), [52, q[1] - 14], q], P.vel), 'longe');
    const [px, py] = fim(), n = Math.round(P.paira / PASSO); for (let k = 0; k < n; k++) o.push([px + Math.sin(k * .22) * 1.2, py + Math.sin(k * .16) * 2, 'sinal']);
    const y = (sorte() - .5) * 8; poe(curva([fim(), [raio * .35, -4 + y], [-raio * .35, 5 + y], [-raio - 6, -8], [-raio * .6, -raio - 14], [18, -raio - 18], [46, -20]], P.vel * .92), 'entra');
    let dentro = false; for (const p of o) if (p[2] === 'entra') { const d = Math.hypot(p[0], p[1]) <= raio; if (d) dentro = true; else if (dentro) p[2] = 'sai'; } return o;
  },
};
 
const chegada = (o, raio) => o.findIndex(p => p[2] !== 'joga' && Math.hypot(p[0], p[1]) <= raio) * PASSO;
function caminho(presa, raio, sorte, de, guiada, borda = 90, P = PRESAS[presa]) { let o; for (let i = 0; i < 60; i++) { o = TRACO[presa](P, raio, sorte, de, guiada, borda); const c = chegada(o, raio); const [cedo, tarde] = P.chega || NUMEROS.chega; if (c >= cedo && c <= tarde) break; } return o; }
const POUSO = [43, 15]; 

 
 
function Cacada({ presa, pontos = 0, sorte = Math.random, guiada = false, borda = 90, fase = null }) {
  const nivel0 = nivelDe(pontos), esperteza = fase?.nivel || nivel0, facil = !fase && nivel0 <= SOLTA.ate, P = jeitoDe(presa, esperteza, facil ? { chega: SOLTA.chega, ...SOLTA[presa] } : fase?.muda), raio = fase?.mira || raioDe(esperteza), CHANCES = fase?.chances || (facil ? SOLTA : N).chances, ESPERA = (facil ? SOLTA : N).espera; let maior = 0, vazios = 0;
  let t = 0, eventos = [], chance = 0, pegou = 0, seguidas = 0, ganho = 0, fim = false;
  let pata = { fase: 'parada', t: 0 }, alvo = null, falta = N.primeira, faseAntes = '', de = presa === 'mariposa' ? [...POUSO] : null; const avisa = (tipo, d) => eventos.push({ tipo, t, ...d });
  const nasce = () => { chance++; alvo = { modo: 'anda', t: 0, i: 0, traco: caminho(presa, raio, sorte, de, guiada && chance === 1, borda, guiada && chance === 1 ? { ...P, chega: N.chega } : P), x: 0, y: 0, fase: '', dentro: false, lenta: guiada && chance === 1 }; [alvo.x, alvo.y] = alvo.traco[0]; faseAntes = ''; avisa('chega'); };
  const poe = () => { const k = Math.min(alvo.traco.length - 1, alvo.t / PASSO), i = Math.floor(k), u = k - i, a = alvo.traco[i], b = alvo.traco[Math.min(i + 1, alvo.traco.length - 1)]; alvo.x = a[0] + (b[0] - a[0]) * u; alvo.y = a[1] + (b[1] - a[1]) * u; alvo.fase = a[2]; alvo.dentro = alvo.fase !== 'joga' && Math.hypot(alvo.x, alvo.y) <= raio; };
  const acaba = () => { if (chance >= CHANCES) { fim = true; avisa('fim'); } else falta = ESPERA; };
 
  const quando = ms => alvo.traco[Math.min(alvo.traco.length - 1, Math.round((alvo.t + ms) / PASSO))];
  const acertou = () => { if (!alvo || alvo.modo !== 'anda') return false; const k = quando(N.prepara + N.bote); return alvo.dentro || k[2] !== 'joga' && encosta(k[0], k[1], P.pega, P.pega, 18); };
 
  const perto = () => { const k = quando(N.prepara + N.bote); return !['longe', 'joga'].includes(alvo.fase) || presa === 'cadarco' || encosta(k[0], k[1], P.meia[0] + N.vao, P.meia[1] + N.vao); };
  const lisa = (X, Y) => Y >= -13 && (Y >= 18 || X >= 9 && X <= 62); 
 
  function abrigo(x, y) {
    const [a, b] = P.meia, livre = (X, Y) => !encosta(X, Y, a + N.vao, b + N.vao); if (presa === 'cadarco') { let X = x; while (!livre(X, y) || X < 28) X++; return [X, y]; }
    if (livre(x, y) && (presa !== 'poeira' || lisa(x, y))) return [x, y]; let bom = null; for (let g = 0; g < 32; g++) { const n = g * Math.PI / 16; for (let d = 2; d < 90; d += 2) { const X = x + Math.cos(n) * d, Y = y + Math.sin(n) * d; if (!livre(X, Y)) continue; const custo = d + Math.max(0, Y - 15) + Math.max(0, -44 - X) * 2 + (presa === 'poeira' && !lisa(X, Y) ? 60 : 0); if (!bom || custo < bom[2]) bom = [X, Y, custo]; break; } } return bom;
  }
  const dura = { prepara: N.prepara, bote: N.bote, prende: N.prende, vazio: N.vazio, volta: N.volta };
  function toca() { 
    if (fim || pata.fase !== 'parada' && !(pata.fase === 'volta' && pata.t > N.volta * .45)) return false;
    pata = { fase: 'prepara', t: 0, acerta: acertou(), vale: !!alvo && alvo.modo === 'anda' && perto() }; avisa('bote');
    if (pata.acerta) { alvo.modo = 'marcada'; alvo.marca = 0; } else if (pata.vale) { alvo.modo = 'esquiva'; alvo.de = [alvo.x, alvo.y]; alvo.para = abrigo(alvo.x, alvo.y); alvo.t = 0; } return true;
  }
  function contato() {
    if (pata.acerta) {
      pegou++; seguidas++; maior = Math.max(maior, seguidas); const p = N.pontos + Math.min(N.extra_max, N.extra * (seguidas - 1)), a = nivelDe(pontos + ganho); ganho += p; alvo.modo = 'pega'; alvo.t = 0; alvo.de = [alvo.x, alvo.y]; avisa('acerto', { pontos: p, seguidas }); if (nivelDe(pontos + ganho) > a) avisa('nivel', { nivel: nivelDe(pontos + ganho) });
    } else { vazios++; avisa('erro'); if (pata.vale && alvo && alvo.modo === 'esquiva') { seguidas = 0; [alvo.x, alvo.y] = alvo.para; alvo.modo = 'foge'; alvo.t = 0; alvo.de = [alvo.x, alvo.y]; } }
  }
  function anda(ms) {
    t += ms; let resto = ms;
    while (pata.fase !== 'parada' && resto >= 0) { 
      const d = dura[pata.fase]; if (pata.t + resto < d) { pata.t += resto; break; } resto -= d - pata.t;
      const f = pata.fase; pata.t = 0; if (f === 'prepara') pata.fase = 'bote'; else if (f === 'bote') { pata.fase = pata.acerta ? 'prende' : 'vazio'; contato(); } else if (f === 'volta') pata = { fase: 'parada', t: 0 }; else pata.fase = 'volta';
    }
    if (pata.fase === 'parada') pata.t += ms;
    if (fim) return;
    if (!alvo) { if ((falta -= ms) <= 0) nasce(); return; }
    alvo.t += ms;
    if (alvo.modo === 'esquiva') { const u = Math.min(1, alvo.t / N.esquiva), e = 1 - (1 - u) ** 2; alvo.x = alvo.de[0] + (alvo.para[0] - alvo.de[0]) * e; alvo.y = alvo.de[1] + (alvo.para[1] - alvo.de[1]) * e; alvo.fase = 'esquiva'; alvo.dentro = false; }
    else if (alvo.modo === 'anda' || alvo.modo === 'marcada') { poe(); if (alvo.modo === 'marcada') { const l = Math.hypot(alvo.x, alvo.y), m = raio * .55, w = Math.min(1, (alvo.marca += ms) / (N.prepara + N.bote)); if (l > m) { alvo.x *= 1 + (m / l - 1) * w; alvo.y *= 1 + (m / l - 1) * w; } } if (alvo.fase !== faseAntes) { avisa('fase', { fase: alvo.fase }); faseAntes = alvo.fase; } if (alvo.modo === 'anda' && alvo.t >= alvo.traco.length * PASSO) { seguidas = 0; de = [alvo.x, alvo.y]; alvo = null; avisa('passou'); acaba(); } }
    else if (alvo.modo === 'foge') {
      const u = Math.min(1, alvo.t / N.aviso), [x, y] = alvo.de; if (presa === 'cadarco') { alvo.x = x + (borda - x) * u * u; alvo.y = y - 10 * u; } else if (presa === 'poeira') { alvo.x = x + (x < 0 ? -1 : 1) * 8 * (1 - (1 - u) ** 2); alvo.y = y + 9 * (1 - (1 - u) ** 2); } else { alvo.x = x + (52 - x) * u + Math.sin(u * 9) * 5; alvo.y = y + (-30 - y) * u + (Math.cos(u * 11) - 1) * 4 - Math.sin(u * Math.PI) * 10; }
      if (u === 1) { de = [alvo.x, alvo.y]; alvo = null; acaba(); }
    } else if (alvo.modo === 'pega') { 
      const q = alvo.t, [x, y] = alvo.de, junta = Math.min(1, q / 70); alvo.x = x * (1 - junta); alvo.y = y * (1 - junta) + 3 * junta;
      if (presa === 'mariposa' && q > N.prende) { const u = Math.min(1, (q - N.prende) / 750), e = u * u * (3 - 2 * u); alvo.x = POUSO[0] * e + Math.sin(u * 10) * 6 * (1 - u); alvo.y = 3 + (POUSO[1] - 3) * e - Math.sin(u * Math.PI) * 30; alvo.solta = true; if (u === 1) { alvo.modo = 'pousa'; alvo.t = 0; [alvo.x, alvo.y] = POUSO; avisa('pousa'); } }
      else if (presa === 'cadarco' && q > N.prende * .5) { const u = (q - N.prende * .5) / (N.prende * .5 + N.volta), v = Math.max(0, u - .7) / .9; alvo.solta = v > 0; alvo.y = 3 + 40 * Math.min(1, u) ** 1.5; alvo.x = (borda + 4) * v * v; if (v >= 1) { alvo = null; acaba(); } }
      else if (presa === 'poeira' && q > N.prende + N.volta) { alvo = null; acaba(); }
    } else if (alvo.modo === 'pousa' && alvo.t > 100) { de = [...POUSO]; alvo = null; acaba(); }
  }
  return { P, presa, raio, toca, passo(ms) { while (ms > 0) { anda(Math.min(ms, 20)); ms -= 20; } }, eventos() { const e = eventos; eventos = []; return e; }, get acabou() { return fim && pata.fase === 'parada'; },
    estado: () => ({ t, presa, raio, chance, chances: CHANCES, pegou, seguidas, maior, vazios, ganho, pontos: pontos + ganho, nivel: nivelDe(pontos + ganho), nivel0, pata: { fase: pata.fase, t: pata.t, u: pata.fase === 'parada' ? 0 : pata.t / dura[pata.fase], acerta: !!pata.acerta }, alvo: alvo && { modo: alvo.modo, t: alvo.t, x: alvo.x, y: alvo.y, fase: alvo.fase, dentro: alvo.dentro, solta: !!alvo.solta, lenta: alvo.lenta, vista: presa !== 'poeira' ? 1 : alvo.modo === 'anda' ? Math.max(0, Math.min(1, alvo.t / 300, (alvo.traco.length * PASSO - alvo.t) / 300)) : alvo.modo === 'foge' ? Math.min(1, 2 - 2 * alvo.t / N.aviso) : 1 }, repouso: !alvo && presa === 'mariposa' && de ? de : null, fim }) };
}
 
function falaDoFim(e, sorte, { ela = false, idoso = true } = {}) {
  const novo = abertas(e.nivel).length > abertas(e.nivel0).length, um = k => { const [f, cara] = FRASES[k][Math.floor(sorte() * FRASES[k].length)]; return [ela ? f.replace('Velho', 'Velha').replace('rápido', 'rápida') : f, cara]; };
  return um(novo ? 'abriu' : e.nivel > e.nivel0 ? idoso ? 'subiu' : 'subiu_novo' : e.pegou === e.chances ? 'todas' : e.pegou === 0 ? 'nenhuma' : e.presa === 'mariposa' && sorte() < .5 ? 'mariposa' : e.pegou >= e.chances * .6 ? 'boa' : 'pouca');
}
const api = { NUMEROS, SOLTA, PRESAS, ORDEM, FRASES, POUSO, PASSO, PATA, TRACO, caminho, chegada, Cacada, novaFicha, proxima, nivelDe, raioDe, jeitoDe, abertas, falaDoFim };
if (typeof module !== 'undefined') module.exports = api; else raiz.Regras = api;
})(this);
