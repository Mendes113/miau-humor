window.GatoAnda = V => { 
const PROVA = window.QUARTO_DE_PROVA === true; 
const CENTRO = /^(lambe|repara|mira|bocejo|cochilo)-/, N = GatoNovo, PASSO_MS = 1000 / 15, FILA = ['varanda', 'cozinha', 'quarto', 'banheiro', 'lavanderia'];
const PASSEIO = { cada: 40e3, calma: 7e3, menos: 12 }; 
 
 
const LUGAR = { quarto: { cx: 70, pe: 235, get casa() { return comCaixa() ? AO_LADO : -24; }, get pontos() { return comCaixa() ? [ATRAS] : [-42, -24, -6]; } }, cozinha: { cx: 88, pe: 262, antes: 'mesaTras', casa: 0, pontos: [-12, 6] }, varanda: { cx: 52, pe: 252, antes: 'fofos', casa: 0, pontos: [-6, 18, 36] }, banheiro: { cx: 44, pe: 252, casa: 0, pontos: [-6, 18, 30] }, lavanderia: { cx: 92, pe: 252, antes: 'cestoTras', tapado: 80, casa: 0, pontos: [-6, 6] }, corredor: { cx: 64, pe: 249, casa: 0, pontos: [] } };
 
const AO_LADO = 12, ATRAS = -42, FUNDO = -20, NA_CASINHA = [-12, 72], comCaixa = () => prontas().includes('caixa'), porTras = () => noQuarto() && comCaixa();
 
const PECA = { sai: 35e3, depois: 45e3 }, ANDOU = 'jogo-andou';
 
const RUA = { cozinha: { x: 132, dy: -44, vao: 72, fim: 182 }, corredor: { x: -180, dy: -31, vao: -120, fim: -73 } };
const falha = s => { throw Error(s); };
let quebrou = false; const quebra = x => { if (!quebrou) console.error('anda.js parou:', x); quebrou = true; vivo_ = noFlagra = noCorr = semSombra = false; sai = naPorta = chamado = nome = inteiro = cenaF = toqueF = null; tapa = []; }, segura_ = (faz, senao = () => {}) => (...a) => { if (quebrou) return senao(...a); try { return faz(...a); } catch (x) { quebra(x); return senao(...a); } };
 
const cenas = {}, aoChegar = (nome, faz) => { let x = window[nome]; if (x) x = faz(x); Object.defineProperty(window, nome, { configurable: true, get: () => x, set: k => { x = faz(k); } }); };
aoChegar('ComodosDaCasa', K => {
  for (const n of FILA) { if (n === 'quarto') continue; const D = K.COMODOS[n], L = LUGAR[n]; if (!D || !D.lugares.sentado || !D.lugares.prato || !D.come || L.antes && !D.ordem.includes(L.antes)) falha('comodos.js mudou: ' + n); for (const k in D.lugares) delete D.lugares[k].poses; const l = { cx: L.cx + N.meio - 70, pe: L.pe, antes: L.antes, perto: D.lugares.sentado.perto }; D.lugares.sentado = { ...l, poses: ['paozinho', 'enrolado', 'escondida'] }; D.lugares.prato = { ...l }; D.come = { dx: L.cx - 70, dy: L.pe - 235 }; } return K;
});
 
const naTela = g => g === q, frentes = {}, moita = { x1: 0, base: 0 };
function guardaFrente(n, D, F, folha) {
  if (n === 'varanda') { const [x, y, w, h] = F.camadas.moita; moita.x1 = x + w; moita.base = y + h; } const de = LUGAR[n].antes, i = de ? D.ordem.indexOf(de) : -1; if (i < 0) return; const quais = D.ordem.slice(i).filter(k => k !== 'flores'), faz = larga => { const c = document.createElement('canvas'); c.width = 400; c.height = 300; const p = c.getContext('2d', { willReadFrequently: true }), f = document.createElement('canvas'); f.width = folha.width; f.height = folha.height; const pf = f.getContext('2d', { willReadFrequently: true }); pf.drawImage(folha, 0, 0); const im = p.createImageData(400, 300);
    for (const k of quais) { const [x0, y0, w, h, ax, ay] = F.camadas[k], anda = larga && D.larga && k in D.larga ? D.larga[k] : 0; if (anda === null || !w || !h) continue; const m = pf.getImageData(ax, ay, w, h).data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x + x0 + anda + 100, Y = y + y0; if (m[(y * w + x) * 4] > 1 && X >= 0 && X < 400 && Y >= 0 && Y < 300) im.data[(Y * 400 + X) * 4 + 3] = 255; } } p.putImageData(im, 0, 0); return c; };
  const feitas = {}; frentes[n] = { mascara: l => feitas[l] ||= faz(l) };
}
 
{ let feita = null; frentes.quarto = { mascara: () => { if (feita) return feita; feita = document.createElement('canvas'); feita.width = 400; feita.height = 300; const p = feita.getContext('2d'), s = SALA.camadas.saco; s.linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.' && l[x] !== '-') p.fillRect(s.x - M + x + 100, s.y + y, 1, 1); }); return feita; } }; }
aoChegar('CenaComodo', C => (D, ...a) => { const c = C(D, ...a), desenha = c.desenha, n = FILA.find(k => ComodosDaCasa.COMODOS[k] === D); if (typeof desenha !== 'function') falha('cena-comodo.js mudou'); cenas[n] = c;
  guardaFrente(n, D, a[0], a[1]); c.desenha = (q, x, y, o = {}) => { if (frentes[n] && naTela(q)) Object.assign(frentes[n], { X: x, Y: y, em: relogio, larga: !!o.larga }); D.lugares.sentado.pe = LUGAR[n].pe + (vivo_ && a_.sala === n ? a_.dy : 0); if (vivo_ && !quieto && a_.sala === n) { if (sai || naPorta) o = { ...o, v: nome ? { ...(o.v || {}), quadro: nome, lugar: { nome: 'sentado', pose: 'sentado' }, molho: 0 } : null, some: 1 }; else if (o.v && o.v.quadro === nome) o = { ...o, some: 1 }; } return desenha(q, x, y, o); }; return c; });
if (PROVA) aoChegar('CantosDaCasa', K => { K.sorteia = () => null; return K; }); 
 
const rabo = Rabo(0), a_ = { sala: 'quarto', f: 'fora', n: 0, i: 0, dx: 0, dy: 0, v: 0, ate: 0, para: 0, caiu: false, meta: null, pose: null, olha: 0, tocado: false };
let G = null, T = 0, acc = 0, nome = null, inteiro = null, vivo_ = false, abriu = false, sai = null, saiuEm = -1e9, entrando = false, calmo = 0, ultimo = -1e9, proximo = 0, chamou = -1e9, segurou = false, mexeu = 0, serial = 0, nomes = {}, pousa = null, passos = [];
const noDedo = window.noQuarto, noQuarto = () => a_.sala === 'quarto', lugar = () => LUGAR[a_.sala] || LUGAR.quarto, fica = dx => { Object.assign(a_, { f: 'senta', n: 9, i: 0, dx, dy: 0, v: 0, para: 0, caiu: false, meta: null, pose: null, g: null, rua: false, fez: null, tocado: false }); rabo.enrola(0); entrando = false; sai = null; };
const anota = (s, x = '') => { passos.push([Math.round(relogio), s, x]); if (passos.length > 200) passos.shift(); };
 
function borda(s, vindo) {
  const b = Andar.beira(a_.sala, s), m = ox + M + lugar().cx - 70, aberta = b && b.aberta, x = (s < 0 ? aberta ? Math.max(0, b.x + b.w) : 0 : aberta ? Math.min(W, b.x) : W) - m, d = vindo ? s < 0 ? x - 93 : x - 59 : s < 0 ? x - 119 : x - 35; return s < 0 ? 6 * Math.floor(d / 6) : 6 * Math.ceil(d / 6);
}
const alcance = () => { const m = lugar().cx - 70; return [6 * Math.ceil((-54 - m) / 6), 6 * Math.floor((36 - m) / 6)]; }; 
 
function anda(x, jeito, fim = 'senta', v = null, depois = null) { a_.meta = { tipo: 'anda', x, jeito, fim, v, depois, dy: 0 }; if (a_.f === 'anda') rumoNovo(jeito); }
 
function desceEm() { const n = 6 * Math.ceil(Math.abs(a_.dy) / 4), [de, ate] = alcance(), c = lugar().casa; if (porTras()) return a_.dy > 0 ? AO_LADO + 12 : Math.abs(c - a_.dx) >= n ? c : ATRAS; return Math.abs(c - a_.dx) >= n ? c : [a_.dx - n, a_.dx + n].find(x => x >= de && x <= ate) ?? (a_.dx - de > ate - a_.dx ? de : ate); }
function rumoNovo(jeito) { if (a_.caiu) { a_.caiu = false; rabo.muda(T, jeito, a_.v); } else if (rabo.jeito === 'passeio' && jeito === 'chamado') rabo.muda(T, jeito, a_.v); }
function posar(p) { if (a_.meta && a_.meta.pose === p) return; a_.meta = { tipo: 'pose', pose: p, x: p !== 'comer' || a_.v ? 0 : LONGE, jeito: p === 'comer' ? 'chamado' : 'passeio' }; if (a_.f === 'anda') rumoNovo(a_.meta.jeito); }
function entra(s, jeito) { a_.dy = porTras() && s < 0 ? FUNDO : 0; a_.rua = false; a_.g = null; a_.v = s < 0 ? 0 : 1; a_.dx = borda(s, true); a_.f = 'anda'; a_.i = 0; a_.pose = null; a_.para = 0; a_.caiu = false; a_.tocado = false; rabo.enrola(a_.v); rabo.jeito = null; rabo.levanta(T - 30, jeito, a_.v); sai = null; entrando = true; vemDe = { s, T }; anda(lugar().casa, jeito); anota('entra', jeito); }
 
const DO_LADO = { 'cozinha-1': 238, 'quarto-1': 226, quarto1: 230, 'lavanderia-1': 237, 'banheiro-1': 228 };
function saiDe(s) {
  sai = { s: s === 'rua' ? 1 : s, sala: a_.sala }; entrando = false; if (a_.f === 'gesto') cortaGesto(); const rua = s === 'rua' && RUA[a_.sala], pan = Andar.estado().desl || 0;
  anda(rua ? rua.x : borda(s, false) + (pan * s < 0 ? 6 * Math.ceil(-pan / 6) : 0), 'passeio', 'some'); a_.meta.dy = rua ? rua.dy : a_.dy; if (!rua && a_.dy && DO_LADO[a_.sala + s]) { a_.meta.dy = DO_LADO[a_.sala + s] - lugar().pe; a_.meta.logo = true; } if (rua) { a_.meta.rua = 'vai'; a_.rua = true; foiEm = relogio; } if (porTras() && s < 0) a_.meta.dy = FUNDO; anota('sai', s);
}
 
function entraDaRua(jeito, fim = 'senta') { const R = RUA[a_.sala]; entra(Math.sign(R.x), jeito); const S = Math.sign(R.x), m = ox + M + lugar().cx - 70 + Andar.desl(), x = S > 0 ? 6 * Math.ceil((W - m - 59) / 6) : 6 * Math.floor((-m - 93) / 6), dx = x * S > 0 && x * S < R.x * S ? x : R.x; 
  Object.assign(a_, { dx, dy: Math.round(R.dy * Math.min(1, dx / R.vao)), rua: true }); vemDe = { s: 'rua', T: -99 }; a_.meta.rua = 'vem'; a_.meta.fim = fim; if (a_.sala === 'cozinha') vaoAberto = { fecha: null }; }
 
const GP = GESTOS_DA_BASE.rajado, itemG = k => { const [b, A, chao, frente] = GP.rabos[k]; return [k, 0, b, A, chao, frente]; }, vezes = (k, n) => Array(n).fill(k);
const sentaG = l => GP.fitas['porta-' + l][0], SOBE_G = 6;
function gesto(nome, l) {
  const c = n => `porta-${l}-${n}`, a = n => `arranha-${l}-${n}`, seis = [1, 2, 3, 4, 5, 6]; let k;
  if (nome === 'porta') k = [c(1), c(2), ...vezes(c(3), 2), ...vezes(c(4), 3), ...vezes(c(3), 3), ...vezes(c(4), 5), ...vezes(c(3), 2), c(2), c(1)];
 
  else k = [...seis.map(n => a('sobe-' + n)), ...[2, 3, 2].flatMap(r => [...vezes(a(1), 2), a(2), ...vezes(a(3), 3), a(4), ...vezes(a(5), 2), a(6), ...vezes(a(7), 3), ...vezes(a(8), 1 + r)]), ...vezes(a('olha'), 12), ...seis.map(n => a('desce-' + n))];
  poeGesto({ nome, l, fita: [...k.map(itemG), sentaG(l)] }); anota('gesto', nome);
}
function poeGesto(g) { a_.g = { ...g, i: 0 }; a_.f = 'gesto'; a_.meta = null; rabo.fita(T, g.fita, 0, 6); }
 
function cortaGesto() {
  const g = a_.g; if (!g || g.corta) return; const F = g.fita, i = g.i, n = F.findIndex(a => a[0].includes('-desce-')); if (g.nome === 'arranha' && i >= n) return;
  const volta = g.nome === 'arranha' && i >= SOBE_G ? F.slice(n) : g.nome === 'arranha' ? [...F.slice(0, i + 1).reverse(), F.at(-1)] : (m => [...[3, 2, 1].filter(k => k < m).map(k => itemG(`porta-${g.l}-${k}`)), F.at(-1)])(+(/\d$/.exec(F[Math.min(i, F.length - 1)][0]) || [1])[0]); poeGesto({ ...g, corta: true, fita: volta });
}
 
const lim = p => { const q = N.poses[N.CAMA[p] + '-1'], m = lugar().cx - 70; if (!q) return alcance(); const T_ = lugar().tapado, ate = Math.min(alcance()[1], 6 * Math.floor((128 - m - q.x - q.linhas[0].length) / 6)); return [Math.max(T_ ? Math.min(ate, 6 * Math.ceil((T_ - m - G.quadros[N.CAMA[p] + '-1'].x) / 6)) : -999, porTras() ? 6 * Math.ceil((64 - q.x) / 6) : -999, alcance()[0], 6 * Math.ceil((2 - m - (p === 'esticado' ? G.quadros['esticado-1'].x : q.x)) / 6)), ate]; };
function vira() { rabo.vira(T, T + 12, a_.v); a_.f = 'espera'; a_.ate = T + 12; anota('vira', a_.v ? 'direita' : 'esquerda'); }
function levanta(jeito) { rabo.levanta(T, jeito, a_.v); a_.f = 'levanta'; a_.n = 1; a_.caiu = false; a_.para = 0; anota('levanta', jeito); }
 
function comecaPose(p, fita) { a_.pose = { nome: p, fita, i: 0, fase: 'vai' }; a_.f = 'pose'; a_.meta = null; if (fita.some(a => a[3])) rabo.fita(T, fita); anota('pose', p); }
const fitaDe = p => N.fitas[N.CAMA[p]], LONGE = 9; 
function resolve() { 
  const m = a_.meta; if (!m || a_.n < 4 || T < a_.olha) return;
  if (m.tipo === 'anda') { if (a_.dx === m.x) { if (m.dy === 0 && a_.dy && m.fim === 'senta') { m.x = desceEm(); return; } if (m.v !== null && m.v !== a_.v) return vira(); a_.meta = null; if (m.depois) m.depois(); return; } return (m.x > a_.dx ? 0 : 1) !== a_.v ? vira() : levanta(m.jeito); }
  const p = m.pose, f = fitaDe(p);
  if (p === 'comer') {
 
    if (a_.dx === 12 && !a_.dy) { if (a_.v) return vira(); const q = (k, x) => [k, x, RABO.baseDe(k).base, f[0][3], RABO.baseDe(k).chao, 999]; return comecaPose(p, [...[1, 2, 3, 4, 5, 6].map(i => q('levanta-' + i, 12)), q('anda-1', 12), q('anda-6', 11), q('anda-5', 10)].concat(f)); }
    m.x = a_.dx > 6 ? porTras() ? a_.dy ? -18 : AO_LADO : a_.dy ? -12 : 0 : LONGE; return (m.x > a_.dx ? 0 : 1) !== a_.v ? vira() : levanta(m.jeito); 
  }
  if (a_.dy) { m.x = desceEm(); return (m.x > a_.dx ? 0 : 1) !== a_.v ? vira() : levanta(m.jeito); } 
  const [de_, ate] = lim(p), de = Math.min(de_, ate); if (a_.dx < de || a_.dx > ate) { m.x = a_.dx < de ? de : ate; return (m.x > a_.dx ? 0 : 1) !== a_.v ? vira() : levanta(m.jeito); } if (a_.v) return vira(); comecaPose(p, f);
}
function andaPose() {
  const P = a_.pose; if (P.fase === 'esta') { const f = N.pontas[N.CAMA[P.nome]]; if (T > mexeu && f && P.nome !== 'comer') { mexeu = T + 180 + Math.random() * 240; rabo.fita(T, f, 0, 1); } return; }
  if (++P.i < P.fita.length) return; if (P.fase === 'vai') { P.i = P.fita.length - 1; P.fase = 'esta'; P.fim = P.fita.at(-1); mexeu = T + 120; return; }
  a_.pose = null; a_.f = 'senta'; a_.n = 0; a_.caiu = true; if (P.nome === 'comer') a_.dx = 12;
}
 
function acorda() {
  const P = a_.pose, p = P.nome; if (P.fase === 'volta') return; anota('acorda', p); const era = P.fita[Math.min(P.i, P.fita.length - 1)][0]; let f;
  if (p === 'comer') { const D = N.fitas['depois-de-comer'], k = P.fase === 'esta' ? 0 : D.findIndex(a => a[0] === era); f = D.slice(Math.max(0, k)); }
  else { f = fitaDe(p).slice(0, P.fase === 'vai' ? P.i + 1 : undefined).reverse(); if (f.some(a => a[3])) f = f.concat([['sentado-111', 0, [65, 227], RABO.SENTADO, 246, 233]]); }
  Object.assign(P, { fase: 'volta', fita: f, i: 0 }); if (f.some(a => a[3])) rabo.fita(T, f);
}
function tique() {
  T++; const m = a_.meta, d = a_.v ? -1 : 1;
  if (a_.f === 'senta') { a_.n++; if (a_.n === 2 && a_.caiu === 'depois') { rabo.senta(T, T + 9, a_.v); a_.caiu = true; } if (!m && !quieto && T > mexeu && a_.n > 60) { mexeu = T + 90 + Math.random() * 150; rabo.mexe(T, a_.v); ateMexer = T + 37; } if (!a_.meta && a_.f === 'senta' && a_.v && a_.dx > 0 && a_.n > 24 && noQuarto() && !a_.tocado) return vira(); resolve(); } 
  else if (a_.f === 'espera') { if (T >= a_.ate) { a_.f = 'vira'; a_.n = 0; } }
  else if (a_.f === 'vira') { if (++a_.n > 8) { a_.v ^= 1; a_.f = 'senta'; a_.n = 0; } }
  else if (a_.f === 'levanta') { if (++a_.n > 6) { a_.f = 'anda'; a_.i = 0; } }
  else if (a_.f === 'anda') {
    const alvo = m ? m.x : a_.dx, come = m && m.pose === 'comer';
    if (a_.i % 6 === 0) {
      if (m && m.fim === 'some' && (alvo - a_.dx) * d <= 0) { a_.f = 'fora'; a_.meta = null; anota('fora'); saiuEm = relogio; if (sai) sai = null; a_.rua = false; return; }
      if (a_.para ? a_.i >= a_.para : (alvo - a_.dx) * d <= 0) { if (!a_.caiu) { if (a_.tocado) a_.caiu = 'depois'; else { rabo.senta(T, T, a_.v); a_.caiu = true; } } if (m && m.tipo === 'anda' && a_.dx === alvo && m.v === null) a_.meta = null; a_.f = 'desce'; a_.n = 6; a_.para = 0; return; }
    }
    if (a_.i % 3 === 2 && !a_.para) sobe(m, alvo); a_.i++; a_.dx += d; if (corrige && a_.i % 3 === 0) { a_.dx += Math.sign(corrige); corrige -= Math.sign(corrige); } if (m && m.meio && !a_.para && a_.dx === m.x) return passagemF('chega', VEM[flagra.k]()); if (come && !a_.para && !a_.v && !a_.dy && a_.dx === LONGE) { comecaPose('comer', fitaDe('comer')); return; }
    const falta = a_.para ? a_.para - a_.i : (alvo - a_.dx) * d; if (falta === 12 && !a_.caiu && !a_.tocado && !(come && !a_.v) && !(m && (m.fim === 'some' || m.meio))) { rabo.senta(T, T + 13, a_.v); a_.caiu = true; }
  } else if (a_.f === 'desce') { if (--a_.n < 1) { a_.f = 'senta'; a_.n = 0; a_.rua = false; if (entrando) { entrando = false; anota('sentou'); } else anota('senta'); a_.para = 0; if (a_.tocado) a_.olha = T + 14; } }
  else if (a_.f === 'cena') cenaF.i++;
  else if (a_.f === 'pose') andaPose();
  else if (a_.f === 'gesto' && ++a_.g.i >= a_.g.fita.length) { a_.g = null; a_.f = 'senta'; a_.n = 0; a_.caiu = true; }
}
 
function sobe(m, alvo) {
  let dy = m && m.dy !== undefined ? m.dy : m ? 0 : a_.dy; const tras = porTras() && !a_.rua && alvo < AO_LADO - 3 && m; if (tras) dy = Math.min(dy, FUNDO); else if (porTras() && a_.dx < AO_LADO - 58 && dy > a_.dy) return;
 
  const casinha = noQuarto() && !a_.rua && !flagra && prontas().includes('casinha') && m, [c0, c1] = NA_CASINHA, frente = casinha && a_.dx > c0 && a_.dx < c1, chega_ = casinha && a_.dy < -3 && (a_.dx >= c1 && alvo < c1 ? a_.dx - c1 : a_.dx <= c0 && alvo > c0 ? c0 - a_.dx : null); if (frente) dy = Math.max(dy, -3); if (dy === a_.dy) return; const rua = m && m.rua, R = rua && RUA[a_.sala], S = R && Math.sign(R.x); if (rua === 'vem' && a_.dx * S > R.vao * S) return;
  if (a_.sala === 'varanda' && m && m.porta && dy < a_.dy && moita.base && lugar().cx + a_.dx - 4 < moita.x1 && a_.dy + Math.sign(dy - a_.dy) * 2 < moita.base + 1 - lugar().pe) return; 
  const n = m && m.logo || tras || frente ? 1 : typeof chega_ === 'number' && dy > a_.dy ? Math.max(1, Math.floor(chega_ / 3)) : Math.max(1, Math.floor(Math.abs((rua === 'vai' ? S * Math.min(alvo * S, R.vao * S) : alvo) - a_.dx) / 3)), f = dy - a_.dy; a_.dy += Math.sign(f) * Math.min(m && (m.logo || porTras()) && a_.i % 6 === (f > 0 ? 5 : 2) ? 1 : 2, Math.ceil(Math.abs(f) / n));
}
 
 
function ritmo() { const m = a_.meta; if (a_.f !== 'anda' || !m || a_.para) return 1; const f = Math.abs(m.x - a_.dx); if (m.pressa || m.jeito === 'chamado' && (entrando || noCorr)) { m.longe ||= f; return Math.max(1, Math.min(2 + Math.max(0, Math.min(.8, (m.longe - 80) / 200)), 1 + a_.i / 10, 1 + f / 20)); } if (!entrando && !sai && m.pose !== 'comer') return 1; if (porTras() && entrando) return Math.max(1, Math.min(2, 1 + (f - 12) / 36)); return Math.max(1, Math.min(W > 200 ? 2 : 1.6, 1 + (f - 24) / 60)); }
 
const DO_CENARIO = [-M, SW - M - 1], NADA = { x: 0, y: 234, linhas: ['.'] };
let corte_ = null; 
function registra(chave, q, p, dx, dy) {
  if (++serial % 400 === 0) limpa(); const n = `sentado-n${dx}x${dy}q${serial}`, todo = N.junta(q, p, dx, dy); G.quadros[n + 'todo'] = todo; const fora = todo.x < DO_CENARIO[0] || todo.x + todo.linhas[0].length - 1 > DO_CENARIO[1];
  G.quadros[n] = noQuarto() && fora ? N.junta(q, p, dx, dy, DO_CENARIO) || NADA : corte_ ? N.junta(q, p, dx, dy, corte_) || NADA : todo; if (corte_) G.quadros[n + 'todo'] = G.quadros[n]; return nomes[chave] = { n, fora: noQuarto() && fora };
}
function desenha(cara) {
  { const R = a_.rua && RUA[a_.sala], m = lugar().cx - 70; corte_ = !R ? null : a_.sala === 'cozinha' ? [-999, R.fim - m] : [R.fim - m, 999]; }
  const P = a_.pose; let q, base, dx = a_.dx, dy = a_.dy, k; const e = a_.v ? '-e' : '';
  if (a_.f === 'fora') { nome = null; inteiro = null; return; }
  let it = null; if (a_.f === 'gesto') { it = a_.g.fita[Math.min(a_.g.i, a_.g.fita.length - 1)]; k = it[0]; q = N.poses[k] || N.nus[a_.v][k.replace(/-e$/, '')]; } else if (P) { it = P.fita[Math.min(P.i, P.fita.length - 1)]; const de = P.nome, para = N.CAMA[de]; k = P.fase === 'esta' ? cara && cara.startsWith(de + '-') ? cara.replace(de, para) : para + '-1' : it[0]; dx = (de === 'comer' ? 0 : a_.dx) + it[1]; dy = 0; q = N.poses[k] || N.nus[0][k] || N.base[k]; }
  else if (a_.f === 'anda') k = `anda-${a_.i % 6 + 1}${e}`; else if (a_.f === 'levanta' || a_.f === 'desce') k = `levanta-${a_.n}${e}`; else if (a_.f === 'vira') k = 'vira-' + (a_.v ? 3 - (a_.n / 3 | 0) : 1 + (a_.n / 3 | 0));
  else { k = N.nus[a_.v][cara] ? cara : 'sentado-111'; q = N.nus[a_.v][k]; }
  q ||= N.base[k]; let { base: b, chao, frente } = RABO.baseDe(a_.f === 'senta' || a_.f === 'espera' ? 'sentado-111' + e : k, a_.n); if (a_.f === 'vira' && a_.v) b = [152 - b[0], b[1]]; if (it) { b = it[2]; chao = it[4]; frente = it[5]; }
  if (!noQuarto()) dy = 0; 
  const semRabo = it && !it[3], chave = [k, a_.v, dx, dy, a_.sala === 'quarto', corte_ && corte_.join(), ...semRabo ? [] : rabo.angulos(T).map(x => x.toFixed(1)), b].join(); let r = nomes[chave]; 
  if (!r) r = registra(chave, q, semRabo ? { tras: [], frente: [] } : N.cor(rabo.pontos(T, b, chao, frente), b, chao), dx, dy);
  nome = r.n; inteiro = r; const s = G.quadros['sentado-111']; if (noQuarto()) G.quadros['sentado-1'] = { ...s, x: s.x + a_.dx }; 
}
function limpa() { for (const n in G.quadros) if (n.startsWith('sentado-n')) delete G.quadros[n]; nomes = {}; sala.troca(gato); for (const n in cenas) cenas[n].troca(gato, { desenho: id === 'meu' ? meu.desenho : id, branco: id === 'meu' ? meu.branco || 0 : 0 }); }
 
const comSombraF = () => !!flagra && !semSombra && ['passaro', 'sol', 'saco'].includes(flagra.k) && /chega|vai/.test(flagra.fase);
const naCaixaDele = () => { const k = a_.dy <= 0 && !flagra && porTras() && inteiro && G.quadros[inteiro.n + 'todo']; return !!k && k.x < 72; }; 
const noFundo = () => { const c = naCaixaDele(); return a_.dy || c ? { dx: 0, dy: 0, frente: c ? ['caixa', 'caixafrente'] : [] } : null; };
 
const fundoAntes = fundoDoQuarto; if (typeof fundoAntes !== 'function' || typeof regiao !== 'function') falha('index.html mudou: fundoDoQuarto');
 
 
let livre_ = null, livreDe = ''; const chaoLivre = () => { const p = prontas(), k = p.join(); if (livre_ && livreDe === k) return livre_; livreDe = k; livre_ = new Set(mascaraF(SALA).chao); for (const n of p) for (const c of [n, n + 'frente']) { const f = RONROM.pecas[c]; if (f) f.linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.') livre_.delete((f.y + y) * SW + f.x + x + M); }); } return livre_; }; 
function sombra(t, L, ab, m, x, w, dentro_ = false) {
  const PE = 234 + a_.dy, inc = (L.chao[0][0] - L.chao[3][0]) / (L.chao[3][1] - L.chao[0][1]), kx = Math.min(.95, .35 + Math.max(0, inc) * .5), mapa = {}, fundo_ = {}, poe = (X, Y, n) => { const r = mapa[Y] ||= {}; r[X] = Math.max(r[X] || 0, n); };
  t.linhas.forEach((l, b) => { const y = Math.min(PE, t.y + b), h = PE - y; for (let a = 0; a < l.length; a++) if (l[a] !== '.') { const X = t.x + a, S = Math.round(X - h * kx) - 1, Y = Math.round(PE + 1 + h * .15); fundo_[X] = Math.max(fundo_[X] || 0, y); poe(S, Y, 1); poe(S + 1, Y, 1); poe(S, Y - 1, 1); } });
  for (const X in fundo_) if (fundo_[X] >= PE - 5) for (const [a, b] of [[0, 1], [-1, 1], [-2, 1], [-1, 2]]) poe(+X + a, fundo_[X] + b, 2);
  q.fillStyle = '#000'; for (const Y in mapa) { const k = Object.keys(mapa[Y]).map(Number), a = Math.min(...k), b = Math.max(...k); for (let X = a; X <= b; X++) { const s = X + m; if (s < x || s >= x + w || dentro_ && (t.linhas[+Y - t.y] || '')[X - t.x] > '.' || dentro_ && !chaoLivre().has(+Y * SW + X + M)) continue; q.globalAlpha = mapa[Y][X] === 2 ? .3 : .16 * (1 - Math.min(1, ab) * (dentro_ ? 1 : Math.max(0, 1 - (x ? s - x : x + w - s) / 70))); q.fillRect(s, +Y + oy, 1, 1); } } q.globalAlpha = 1;
}
window.fundoDoQuarto = function () { fundoAntes(); Object.assign(frentes.quarto, { X: q.getTransform().e + ox + M, Y: oy, em: relogio }); fundoMeu(); };
const fundoMeu = segura_(() => {
  const todo = inteiro && G.quadros[inteiro.n + 'todo']; if (vivo_ && noQuarto() && todo && (a_.dy || comSombraF() || naCaixaDele()) && window.PassagemDaCasa) { const { L, ab } = PassagemDaCasa.agora(horaAgora(), chove()), x = Math.max(0, ox); sombra(todo, L, ab, ox + M, x, Math.min(W, ox + SW) - x, true); }
  if (!vivo_ || semSombra || !noQuarto() || !todo || !window.Porta || !window.PassagemDaCasa || W <= SW || todo.x > 45 - M && !inteiro.fora) return; const p0 = G.quadros['sentado-111'], m = ox + M, luz = PassagemDaCasa.agora(horaAgora(), chove());
  for (const [x, w] of [[0, ox], [ox + SW, W - ox - SW]]) { if (w <= 0) continue; sombra(todo, luz.L, luz.ab, m, x, w); if (!inteiro.fora) continue; q.save(); q.beginPath(); q.rect(x, 0, w, H); q.clip(); eleAntes(q, gato, inteiro.n + 'todo', m + p0.x + p0.linhas[0].length / 2, oy + p0.y + p0.linhas.length, { h: horaAgora(), chuva: chove(), W, H, oy, m, onde: 'quarto' }, { perto: 1, chao: false }); q.restore(); }
});
 
let tapa = [], dentroAndar = false, seguraPorta = false, naPorta = null, vaoAberto = null, foiEm = -1e9, noCorr = false, chamado = null;
const luzDaPorta = () => { const o = { h: horaAgora(), chuva: chove(), W, H, oy, m: ox + M, onde: a_.sala }; if (!Escuro.ultima()) return o; const { L, chave } = PassagemDaCasa.agora(o.h, o.chuva); return { ...o, luz: { L: Escuro.luz({ L, luz: '' }).L, ab: 0, chave: 'escuro' + chave } }; };
function pinta1(ele, X, onde, o, op) { 
  const k = G.quadros[onde], p0 = G.quadros['sentado-111'], fundo_ = noQuarto() ? 0 : a_.dy, pe = oy + lugar().pe + fundo_, x = X + lugar().cx - 70; if (!k || k === NADA) return null; const col = i => k.linhas.some((l, j) => { const y = k.y + j - a_.dy + fundo_; return y > 230 && y < 235 && l[i] !== '.'; });
  q.globalAlpha = .34; q.fillStyle = '#180e1a'; let a = -1; for (let i = 0; i <= k.linhas[0].length; i++) if (i < k.linhas[0].length && col(i)) { if (a < 0) a = i; } else if (a >= 0) { q.fillRect(x + k.x + a - 1, pe + a_.dy - fundo_, i - a + 2, 1); q.fillRect(x + k.x + a + 1, pe + a_.dy - fundo_ + 1, Math.max(0, i - a - 2), 1); a = -1; } q.globalAlpha = 1;
  return ele(q, G, onde, x + p0.x + p0.linhas[0].length / 2, pe, o, { ...op, chao: false });
}
 
const recorta = (molde, x, y) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const p = c.getContext('2d'); p.drawImage(molde, x, y); p.globalCompositeOperation = 'source-in'; p.drawImage(q.canvas, 0, 0); return c; };
let caixaF = null; const caixaNaFrente = () => { if (caixaF) return caixaF; caixaF = document.createElement('canvas'); caixaF.width = 400; caixaF.height = 300; const p = caixaF.getContext('2d'); for (const n of ['caixa', 'caixafrente']) { const f = RONROM.pecas[n]; f.linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.' && l[x] !== '-') p.fillRect(f.x + x + 100, f.y + y, 1, 1); }); } return caixaF; };
function porCima() {
  const E = Andar.estado(); if (naPorta && E.posto !== 'servico' && (!E.pede || E.gira) || sai && !a_.rua && E.desl) tapa = [[-999, 9999]]; 
  if (!vivo_ || !inteiro || !tapa.length || noCorr || a_.sala !== Andar.aqui()) return; const k = G.quadros[inteiro.n + 'todo']; if (!k) return; const X = ox + M + Andar.desl(), x0 = X + lugar().cx - 70 + k.x, x1 = x0 + k.linhas[0].length, l = tapa.filter(([a, b]) => a < x1 && b > x0); if (!l.length) return;
  const F_ = (sai || naPorta) && Object.keys(frentes).filter(n => n !== a_.sala && relogio - frentes[n].em < 60).map(n => recorta(frentes[n].mascara(frentes[n].larga), frentes[n].X - 100, frentes[n].Y));
  if (F_ && naCaixaDele()) F_.push(recorta(caixaNaFrente(), X - 100, oy));
  q.save(); q.beginPath(); for (const [a, b] of l) q.rect(a, 0, b - a, H); q.clip(); pinta1(eleAntes, X, inteiro.n + 'todo', luzDaPorta(), { perto: a_.sala === 'quarto' ? 1 : .5 }); if (F_) for (const c of F_) q.drawImage(c, 0, 0); q.restore();
}
let eleAntes = null; const abreRua = (qq, x, n, o, u, extra) => giraAntes(qq, x, n, o, u, (hx, hy, w, h) => { Corredor.desenha(qq, hx - 88, o); qq.fillStyle = 'rgba(23,17,28,.12)'; qq.fillRect(hx, hy, w, h); }, 1, extra); let giraAntes = null;
 
const uVao = () => { if (!vaoAberto) return null; if (vaoAberto.fecha === null) return 1; const u = 1 - (relogio - vaoAberto.fecha) / PORTAS.GIRA; if (u > 0) return u; vaoAberto = null; return null; };
aoChegar('Porta', P => {
  for (const k of ['ele', 'fechada', 'gira', 'coluna', 'poeAlto', 'arranha', 'LARGA', 'base']) if (!(k in P)) falha('portas-desenho.js mudou: ' + k); const { fechada, coluna, poeAlto } = P; eleAntes = P.ele; giraAntes = P.gira; const marca = (a, b) => tapa.push([a, b]);
  P.fechada = (qq, x, n, o, extra = {}) => { marca(x, x + P.LARGA); const g = a_.g, meu = naPorta && extra.treme !== undefined ? { ...extra, treme: g && g.nome === 'arranha' && !g.corta && g.i >= SOBE_G ? extra.treme : 0 } : extra, u = extra.rua ? uVao() : null; return u === null ? fechada(qq, x, n, o, meu) : abreRua(qq, x, n, o, u, meu); };
  P.gira = (qq, x, n, o, u, atras, dobra, extra) => { marca(x, x + P.LARGA); const e = extra && extra.rua ? uVao() : null; return e === null ? giraAntes(qq, x, n, o, u, atras, dobra, extra) : abreRua(qq, x, n, o, e, extra); };
  P.coluna = (qq, x, ...r) => { marca(x, x + 12); return coluna(qq, x, ...r); }; P.poeAlto = (qq, c, x, o) => { marca(x > W / 2 ? x : -999, x > W / 2 ? 9999 : x + c.width); return poeAlto(qq, c, x, o); };
 
  P.ele = (qq, g, quadro, X, pe, o, op) => { if (g !== G || !vivo_) return eleAntes(qq, g, quadro, X, pe, o, op); if (o.onde === 'corredor') return noCorr ? inteiro && pinta1(eleAntes, ox + M, inteiro.n + 'todo', o, { perto: 1 }) : eleAntes(qq, g, quadro, X, pe, o, op); return String(o.onde).startsWith('vidro') ? eleAntes(qq, g, quadro, X, pe, o, op) : null; };
  return P;
});
const porCima_ = segura_(porCima), fundoDeTudo = Andar.fundo, passoDeTudo = Andar.passo, noComodoAntes = Andar.noComodo, papelAntes = TelaAv.papel, largaAntes = Andar.larga;
Andar.fundo = () => { tapa = []; fundoDeTudo(); porCima_(); };
Andar.passo = (...a) => { dentroAndar = true; try { return passoDeTudo(...a); } finally { dentroAndar = false; } };
TelaAv.papel = (...a) => dentroAndar && seguraPorta || papelAntes(...a); 
const naCaixa = (p, k) => !!k && dentro({ x0: k.x, y0: k.y, x1: k.x + k.linhas[0].length, y1: k.y + k.linhas.length }, p.qx - lugar().cx + 70, p.qy - lugar().pe + 235 - (noQuarto() ? 0 : a_.dy));
Andar.noComodo = p => vivo_ && naPorta && inteiro ? naCaixa(p, G.quadros[inteiro.n + 'todo']) ? 'gato' : noComodoAntes({ ...p, qx: -999 }) : noComodoAntes(p);
 
const chamaNoCorredor = k => { if (!noCorr || quieto || !/^corr:(ele|chama|sache)$/.test(k)) return false; chamado ||= k; return true; };
Andar.larga = ev => { if (noCorr && ev.type === 'pointerup') { const p = pontos(ev), z_ = Andar.estado().zonas.findLast(z => dentro(z, p.x, p.y)); if (z_ && chamaNoCorredor(z_.k)) { largaAntes({ ...evDe(ev), type: 'pointercancel' }); return true; } } return largaAntes(ev); };
const evDe = ev => ({ clientX: ev.clientX, clientY: ev.clientY, timeStamp: ev.timeStamp, pointerId: ev.pointerId });
 
aoChegar('CenaCade', K => {
  const { rabo: r0, pata: p0, corpo: c0 } = K.pedacos; if (!r0 || !p0 || !c0) falha('minigames/cade/cena.js mudou');
  K.pedacos.rabo = (g, d, o) => { const F = r0(g, d, o); if (g !== N.G) return F; const l = [...o.pts].reverse(), P = []; let resto = 0; for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]], n = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let u = resto; u < n; u += .3) P.push([a[0] + (b[0] - a[0]) * u / n, a[1] + (b[1] - a[1]) * u / n]); }
    const C = P.slice(0, 101), liso = C.map((_, i) => { let x = 0, y = 0, n = 0; for (let j = Math.max(0, i - 9); j <= Math.min(100, C.length - 1, i + 9); j++) { x += C[j][0]; y += C[j][1]; n++; } return [x / n, y / n]; }); if (liso.length < 101) return F; const c = N.cor(RABO.pinta(liso, 999), liso[0], 999); F.m.clear(); for (const [x, y, k] of [...c.tras, ...c.frente]) F.poe(x, y, k); return F; };
  K.pedacos.pata = (g, d, o) => { const F = p0(g, d, o), k = N.base && N.base['sentado-111']; if (g !== N.G || !k) return F; F.m.clear(); k.linhas.forEach((r, j) => { const y = k.y + j; if (y < 224) return; for (let i = 0; i < r.length; i++) { const x = k.x + i; if (x > 76 && r[i] !== '.') F.poe(Math.round(o.x) + x - 80, Math.round(o.y) + y - 230, r[i]); } }); return F; };
  K.pedacos.corpo = (g, d, o) => c0(g === N.G && N.base && N.base[o.quadro || 'sentado-111'] ? { ...g, quadros: N.base } : g, d, o); 
  return K;
});
window.ANDA_V = V; const saindo = () => !!sai || relogio - saiuEm < 1500;
aoChegar('PedacoDele', A => (...a) => { const p = A(...a), poe = p.poe, chave = p.chave; p.poe = (qq, x, y, c, o) => c.id === 'fuga' || saindo() ? undefined : poe(qq, x, y, c, o); p.chave = (...b) => saindo() ? 'saindo' : chave(...b); return p; }); 
const regiaoAntes = regiao; window.regiao = function (p) { if (!vivo_ || !v.quadro.startsWith('sentado-n')) return regiaoAntes(p); if (a_.pose) return 'cabeca'; let x = p.qx - (v.lugar ? v.lugar.dx : 0) - a_.dx; const y = p.qy - (v.lugar ? v.lugar.dy : 0) - (noQuarto() ? a_.dy : 0); if (a_.v) x = 152 - x; return x < 62 && y > 212 ? 'rabo' : y < 214 ? 'cabeca' : y < 226 ? 'peito' : 'pata'; };
if (PROVA) TelaAv.esperaCortina = () => false; 
 
const visitaAntes = TelaAv.semEle; TelaAv.semEle = () => { const s = visitaAntes(); if (!vivo_ || !s.quadro || 'pano' in s || !noQuarto()) return s; if (a_.f !== 'senta' || a_.meta || a_.dy || !gato.quadros[s.quadro]) return {}; if (!a_.dx) return s; const n = s.quadro + '@' + a_.dx, k = gato.quadros[s.quadro]; gato.quadros[n] ||= { ...k, x: k.x + a_.dx }; return { ...s, quadro: n }; };
const semEleAntes = Andar.semEle; Andar.semEle = () => vivo_ && !noQuarto() ? { quadro: null, frente: true, lugar: null, sache: sacheParado(), molho: 0, graos: [], peso: 0 } : vivo_ && (sai || naPorta) && noQuarto() && a_.sala === Andar.aqui() ? { quadro: nome, frente: true, lugar: noFundo(), sache: sacheParado(), molho: 0, graos: [], peso: 0 } : semEleAntes();
let tocouPorta = -1e9; const fazAntes = Andar.faz, antesDeAntes = Andar.antesDe; Andar.faz = k => { if (chamaNoCorredor(k)) return true; if (k === 'traz') chamou = relogio; if (/^(porta:|servico$)/.test(k)) tocouPorta = relogio; return fazAntes(k); }; Andar.antesDe = k => { const r = antesDeAntes(k); if (r) chamou = relogio; return r; };
 
function passo(t, dt, r) {
  let eraVivo = vivo_; vivo_ = false; if (gato !== N.G || quieto || quebrou) return r; if (G !== gato) { G = gato; nomes = {}; abriu = eraVivo = guardado = daCortina = naPeca = noCorr = false; veio = vaoAberto = chamado = null;  pousa = null; a_.sala = 'quarto'; fica(LUGAR.quarto.casa); a_.f = 'fora'; }
  const dele = Andar.dele(), aqui = Andar.aqui(), J = jogo.estado(), E = Andar.estado(), some = TelaAv.semEle(), escondido = 'quadro' in some && some.quadro === null, ali = dele === aqui && !E.canto && !escondido && (!!E.posto || !(dele === 'quarto' && r.lugar)) && dele !== 'corredor' && (dele === 'quarto' || !!r.noComodo);
 
  const naDele = dele === 'quarto' && r.lugar && !E.posto && J.lugar ? J.lugar.nome : null, caixaJa = comCaixa(); if (naDele) { peca = { nome: naDele }; if (J.pose && J.dormindo) solto = false; } if (dele !== 'quarto' || Sempre.tapete()) solto = true; if (caixaJa && tinhaCaixa === false && abriu) solto = false; tinhaCaixa = caixaJa;
  const noTapete = !naDele && dele === 'quarto' && J.dormindo && !J.lugar && !E.posto && (caixaJa || prontas().includes('caminha')); 
  if ((naDele && !solto || noTapete) && dele === aqui && !escondido && !E.canto && !E.desl && !E.pede && !V.agora().mao && !V.agora().ocupado && !J.ato && (!J.pose || J.dormindo) && J.fala === 'nada' && !J.porDizer && !J.mao && !J.orelha && !J.sache && !J.pidao && J.saco === 'chao' && dono === null && !TelaAv.papel() && !TelaAv.poteAberto() && !TelaAv.comVisita()) { naPecaHa += dt; if (naPecaHa > (saidas ? PECA.depois : PECA.sai) * (noite() ? 2 : 1)) { saidas++; naPecaHa = 0; solto = true; vaiPassear = !!naDele; ultimo = -1e9; if (J.dormindo) jogo.desperta(); anota('sai da peca', naDele || 'tapete'); } } else if (!naDele && !noTapete || J.mao || J.ato && J.ato !== 'sono') naPecaHa = 0;
  naPorta = null; seguraPorta = false;
  if (E.corr && dele === 'corredor') return corredor(r, dt); if (noCorr) { noCorr = false; chamado = null; }
  if (sai && a_.sala !== aqui) sai = null; if (vaoAberto && vaoAberto.fecha === null && !(a_.rua && a_.sala === 'cozinha' && a_.dx > 24)) vaoAberto.fecha = relogio;
 
  if (escondido && dele === aqui && a_.sala === dele && a_.f !== 'fora') { guardado = true; return r; }
  if ((escondido || E.canto) && dele === aqui) daCortina = dele;
  if (dele === 'quarto' && r.lugar && !E.posto) naPeca = true;
  if (!ali) {
    if (eraVivo && a_.sala === aqui && dele !== aqui && !sai && !E.canto && !escondido && (dele !== 'corredor' || a_.sala === 'cozinha') && a_.f !== 'fora') { if (a_.pose && a_.pose.fase !== 'volta') acorda(); saiDe(dele === 'corredor' ? 'rua' : Math.sign(FILA.indexOf(dele) - FILA.indexOf(aqui))); }
    if (sai) { vivo_ = true; roda(dt); if (!sai) { vivo_ = false; return r; } desenha(null); return { ...r, quadro: nome || 'sentado-111', fala: null, ...(aqui === 'quarto' ? { lugar: noFundo() } : {}) }; }
    a_.f = 'fora'; a_.pose = null; a_.meta = null; a_.sala = dele; pousa = null; if (E.canto || r.lugar && dele === 'quarto') fica(lugar().casa); return r;
  }
  vivo_ = true; const volta = guardado; guardado = false;
  if (sai && sai.sala === dele && a_.f !== 'fora') { const rua = a_.rua; sai = null; entrando = true; vemDe = { s: 'rua', T: -99 }; a_.meta = { tipo: 'anda', x: lugar().casa, jeito: 'chamado', fim: 'senta', v: null, depois: null, dy: 0, volta: true, ...(rua ? { rua: 'vem' } : {}) }; if (a_.f === 'anda') rumoNovo('chamado'); anota('volta do caminho', a_.dx); } 
  else if (!eraVivo && !volta || a_.sala !== dele || sai) { 
    const de = sai ? sai.sala : veio, s = de && de !== dele ? Math.sign(FILA.indexOf(de === 'corredor' ? 'cozinha' : de) - FILA.indexOf(dele)) : -1; sai = null; a_.sala = dele; const dorme = J.pose && J.quer === J.pose;
    const pano = daCortina === dele, saiuDaPeca = naPeca && dele === 'quarto' && veio === 'quarto'; daCortina = naPeca = false; 
    if (saiuDaPeca && (!dorme || J.pose === 'comer')) { fica(doLado(peca && peca.nome)); solto = true; jogo.assenta(); fechado = relogio + 160; ultimo = relogio - PASSEIO.cada; anota('ao lado da peca', a_.dx); } 
    else if (dorme) { fica(J.pose === 'comer' ? 0 : lim(J.pose)[0] > lugar().casa ? lim(J.pose)[0] : lugar().casa); const f = N.CAMA[J.pose] && fitaDe(J.pose); if (f) { a_.f = 'pose'; a_.pose = { nome: J.pose, fita: f, i: f.length - 1, fase: 'esta' }; if (f.at(-1)[3]) rabo.parado(f.at(-1)[3]); } }
    else if (abriu && de === 'corredor' && dele === 'cozinha') entraDaRua(relogio - chamou < 2500 || chamado ? 'chamado' : 'passeio'); else if (!pano && (!abriu || de && de !== dele && aquiAntes === aqui)) entra(s, relogio - chamou < 2500 ? 'chamado' : 'passeio'); else fica(lugar().casa); if (vaiPassear && dele === 'quarto' && !dorme) { const l = lugar().pontos.filter(x => Math.abs(x - a_.dx) >= PASSEIO.menos); a_.olha = T + 14; ultimo = relogio; anda(l[Math.random() * l.length | 0], 'passeio'); anota('passeio', a_.meta.x); } vaiPassear = false; abriu = true; calmo = saiuDaPeca && !dorme ? PASSEIO.calma - 1500 : 0;
  }
 
  const quer = N.CAMA[J.quer] ? J.quer : null, P = a_.pose, naPose = P && P.nome === quer && P.fase === 'esta';
  if (V.agora().cab) { if (quer) { t0 += dt; if (J.fala === 'desce') jogo.fechaFala(dt); } segurou = !!quer; calmo = acc = 0; seguraPorta = !!E.posto; cacando = true; return { ...r, lugar: null, peso: 0 }; } 
  vaiDormir = false; if (P && P.nome !== quer && P.fase !== 'volta') acorda(); else if (quer && quer !== 'comer' && J.cama && noQuarto()) { const x = doLado(J.cama); vaiDormir = true; if (a_.f === 'senta' && !a_.meta && (a_.dy || Math.abs(a_.dx - x) > 9)) { anda(a_.dy ? desceEm() : x, 'passeio'); anota('vai para a peca', J.cama); } } else if (quer && !P) posar(quer); else if (!quer && a_.meta && a_.meta.tipo === 'pose') { a_.meta = null; if (a_.f === 'anda') a_.para = 6 * Math.ceil(a_.i / 6) || 6; }
  const pote_ = porTras() ? AO_LADO : 0; 
  if (!quer && !P && noQuarto() && J.saco === 'cai' && !J.pose && ['senta', 'anda'].includes(a_.f) && !a_.meta && !a_.para && a_.dx < 0) { anda(pote_, 'chamado'); a_.meta.pote = true; anota('pote'); } else if (!quer && noQuarto() && J.saco === 'cai' && a_.meta && a_.meta.tipo === 'anda' && !a_.meta.pote && a_.f !== 'desce') { anda(pote_, 'chamado'); a_.meta.pote = true; entrando = false; anota('pote no caminho'); }
 
  if (E.posto && r.lugar) {
    const m = lugar().cx - 70, s = r.lugar.dx < 0 ? -1 : 1, D = naPorta = { x: 6 * Math.round((r.lugar.dx - m) / 6), dy: (dele === 'quarto' ? 200 : 216) + (E.posto === 'servico' ? 22 : dele === 'cozinha' && s < 0 ? 18 : 12) - lugar().pe, v: s < 0 ? 1 : 0 }, la = Math.abs(a_.dx - D.x) < 12 && a_.v === D.v && Math.abs(a_.dy - D.dy) < 13, vai = () => { a_.meta = { tipo: 'anda', x: D.x, jeito: 'passeio', fim: 'senta', v: D.v, dy: D.dy, porta: true, pressa: E.posto !== 'servico' || relogio - tocouPorta < 6e4 }; };
    if (!quer && !P) { if (a_.f === 'senta' && !a_.tocado && !la && (!a_.meta || !a_.meta.porta)) { entrando = false; vai(); anota('vai a porta', D.x); } else if (a_.f === 'anda' && a_.meta && !a_.meta.porta && !a_.para) { entrando = false; vai(); } }
    const [, parte] = String(E.pede || '').split(':'), vez = E.pede + E.pedidos, livre_ = la && a_.f === 'senta' && a_.n > 3 && !a_.meta && !quer && !P && dono === null && T > a_.olha; seguraPorta = !quer && !P && !(la && (a_.f === 'senta' && !a_.meta || a_.f === 'gesto'));
    if (!parte) a_.fez = null; else if (livre_ && a_.fez !== vez) { a_.fez = vez; pedeEm = relogio; if (parte === 'porta' || parte === 'arranha') gesto(parte, D.v ? 'esq' : 'dir'); } else if (livre_ && parte === 'espera' && J.fala === 'nada' && relogio - pedeEm > 4200) { pedeEm = relogio; gesto('porta', D.v ? 'esq' : 'dir'); }
    if (a_.f === 'gesto' && a_.g.nome === 'arranha' && !a_.g.corta && a_.g.i < SOBE_G) seguraPorta = true; 
  } else { if (a_.meta && a_.meta.porta) { a_.meta = null; if (a_.f === 'anda') a_.para = 6 * Math.ceil(a_.i / 6) || 6; } if (a_.dy && a_.f === 'senta' && !a_.meta && !quer && !P && !a_.tocado && a_.n > 8 && J.fala === 'nada' && dono === null) { anda(desceEm(), 'passeio'); a_.meta.pressa = relogio - chamou < 12e3; anota('volta da porta'); } }
  if (a_.f === 'gesto' && (!naPorta || quer || dono !== null || a_.g.nome === 'arranha' && (E.gira || !E.pede))) cortaGesto();
 
  const fechadaAli = d => { const i = FILA.indexOf(aqui), j = i + (d < 0 ? 1 : -1); return !!E.portas.fechadas[[FILA[Math.min(i, j)], FILA[Math.max(i, j)]].join('|')]; };
  if (Math.abs(E.desl) > 20 && !naPorta && !fechadaAli(E.desl) && !quer && !P && !E.espia && a_.f === 'senta' && !a_.meta && dono === null) { const s = E.desl < 0 ? 1 : -1; a_.meta = { tipo: 'anda', x: borda(s, false), jeito: 'passeio', fim: 'senta', v: null, junto: true }; } else if (a_.meta && a_.meta.junto && (!E.desl || E.espia || naPorta)) { a_.meta = null; if (a_.f === 'anda') a_.para = 6 * Math.ceil(a_.i / 6) || 6; }
 
  if (a_.v && a_.f === 'senta' && a_.n > 3 && !a_.meta && !P && !quer && !E.posto && CENTRO.test(r.quadro)) vira();
 
  if (V.agora().mao && noQuarto() && !quer && !P && !E.posto && !a_.dy && !(a_.meta && (a_.meta.tipo === 'pose' || a_.meta.pote || a_.meta.dy)) && J.saco === 'chao') { calmo = 0; mexeu = Math.max(mexeu, T + 30); if (a_.f === 'anda') { if (!a_.para) { paraJa(); anota('viu a varinha', a_.dx); } a_.meta = null; entrando = false; } else if (a_.f === 'levanta') { a_.meta = null; rabo.senta(T, T, a_.v); a_.caiu = true; a_.f = 'desce'; } else if (a_.f === 'senta') a_.meta = null; }
 
  const sossego = !olhaVarinha && !V.agora().mao && !V.agora().ocupado && !naPorta && !a_.dy && a_.f === 'senta' && !a_.meta && !quer && !P && !J.ato && !J.pose && J.fala === 'nada' && !J.porDizer && !J.mao && !J.orelha && !J.sache && J.saco === 'chao' && !J.pidao && dono === null && !E.desl && !E.pede && !TelaAv.papel() && !TelaAv.poteAberto() && !TelaAv.comVisita();
  calmo = sossego ? calmo + dt : 0; if (calmo > PASSEIO.calma && relogio - ultimo > PASSEIO.cada) { const l = lugar().pontos.filter(x => Math.abs(x - a_.dx) >= PASSEIO.menos && (x - a_.dx) % 6 === 0); if (l.length) { ultimo = relogio; anda(l[Math.random() * l.length | 0], 'passeio'); anota('passeio', a_.meta.x); } }
  if (a_.f === 'senta' && a_.tocado && T > a_.olha && !J.mao && dono === null) a_.tocado = false;
 
  const andando_ = !['senta', 'pose', 'gesto', 'fora'].includes(a_.f) || entrando, naTela_ = () => { const k = inteiro && G.quadros[inteiro.n + 'todo']; if (!k || !lado) return false; const X = ox + M + Andar.desl() + lugar().cx - 70 + k.x, R = vemDe.s === 'rua' && RUA[a_.sala], S = R && Math.sign(R.x), b = Andar.beira(a_.sala, vemDe.s); return X >= (!R && vemDe.s < 0 && b && b.aberta ? Math.max(0, b.x + b.w) : 0) && X + k.linhas[0].length <= (!R && vemDe.s > 0 && b && b.aberta ? Math.min(W, b.x) : W) && !(R && a_.dx * S > R.vao * S); }, 
    espera = quer && !naPose && !(vaiDormir && a_.f === 'senta' && !a_.meta) || P && P.fase === 'volta' || a_.f === 'senta' && !!a_.meta && a_.meta.volta || andando_ && !a_.tocado && J.saco === 'chao' && dono === null && !J.sache && !(entrando && !quer && naTela_()); if (espera) { t0 += dt; if (J.fala === 'desce' || J.fala !== 'nada' && !entrando) jogo.fechaFala(dt); } segurou = !!espera; 
  if (espera && quer === 'comer' && J.saco === 'volta') { pousa ||= { x: r.saco.x, y: r.saco.y, em: relogio }; } else if (J.saco !== 'volta') pousa = null; let saco = r.saco; if (pousa) { const u = Math.min(1, (relogio - pousa.em) / 420), k = 1 - u * u * (3 - 2 * u); saco = { qual: u < .15 ? 'saco2' : u < .4 ? 'saco1' : 'saco', x: Math.round(pousa.x * k), y: Math.round(pousa.y * k) }; }
  if (entrando && vemDe.s !== 'rua' && T - vemDe.T < 6 && a_.f === 'anda') a_.dx = borda(vemDe.s, true) + (a_.v ? -a_.i : a_.i); 
  roda(dt); desenha(relogio < fechado && a_.f === 'senta' ? relogio < fechado - 70 ? 'sentado-131' : 'sentado-121' : r.quadro); if (!nome) return r; return { ...r, quadro: nome, saco, ...(dele === 'quarto' ? { lugar: noFundo(), peso: 0 } : E.posto ? { lugar: { dx: lugar().cx - 70, dy: lugar().pe - 235 + a_.dy, frente: [] } } : {}), ...(r.noComodo ? { noComodo: { nome: 'sentado', pose: 'sentado' } } : {}), ...(espera && entrando ? { fala: null } : {}) };
}
 
let cacando = false, olhaVarinha = false, raboV = null;
N.raboDe = v => { if (!vivo_) { raboV = null; return Rabo(v); } const T0 = raboV = T, r = {}; for (const k of ['fita', 'vira', 'mexe', 'pontos', 'angulos']) r[k] = (t, ...a) => rabo[k](t + T0, ...a); return r; }; 
function comVarinha(t, dt, r, o) {
  const era = cacando; cacando = false; if (!vivo_ && (quieto || gato !== N.G)) { N.onde = { dx: 0, dy: 0, v: 0 }; return V.passo(t, dt, r); }
  const A = V.agora(), J = jogo.estado(), quer = N.CAMA[J.quer] ? J.quer : null, aqui_ = vivo_ && noQuarto() && !sai && !noCorr, pronto = aqui_ && !quer && !a_.pose && a_.f === 'senta' && !a_.meta && !a_.dy && !Andar.estado().posto, solto_ = A.cab ? pronto : A.mao ? pronto && a_.n > 2 && !a_.tocado : pronto && !a_.v && a_.n > 40 && T > (olhaVarinha ? 0 : ateMexer);
  if (A.cab && !aqui_) { V.para(); raboV = null; }
  N.onde = aqui_ ? { dx: a_.dx, dy: 0, v: a_.v } : { dx: 0, dy: 0, v: 0 }; const sentado = /^(sentado-|mira-|orelha-|repara-)/.test(r.quadro), w = { ...r, lugar: aqui_ ? { dx: a_.dx, dy: 0, frente: [] } : r.lugar, quadro: !sentado || solto_ ? r.quadro : quer && A.ocupado && !A.cab ? quer + '-1' : 'sentado-n' }, s = V.passo(t, dt, w), D = V.agora(); olhaVarinha = !D.cab && s.quadro !== w.quadro;
  if (raboV !== null && aqui_) { const m = V.ve().mostra_; if (m) { a_.v = m.v; tV = raboV + m.T; } else { T = Math.max(T, tV); raboV = null; Object.assign(a_, { v: 0, f: 'senta', n: 9, i: 0, caiu: true, meta: null, para: 0 }); mexeu = T + 60; acc = 0; ultimo = relogio - PASSEIO.cada + 3e3; anota('acabou a varinha', a_.dx); } }
  if (s.quadro === w.quadro) { if (!era) return o; desenha(r.quadro); return { ...r, quadro: nome, lugar: noFundo(), peso: 0 }; }
  if (!A.cab && D.cab) { calmo = 0; anota('varinha', a_.dx); } if (olhaVarinha) mexeu = T + 30; corte_ = null; const chave = [N.serie, s.quadro, a_.dx].join(), f = nomes[chave] || registra(chave, G.quadros[s.quadro], { tras: [], frente: [] }, a_.dx, 0); nome = f.n; inteiro = f; return { ...o, quadro: nome, lugar: null, peso: 0 };
}
let tV = 0, ateMexer = 0;
 
 
 
 
const FL = { parede: { x: -7, y: -12, s: -1, volta: -48 }, passaro: { x: 0, y: 0, s: -1 }, lingua: { x: -8, y: 0, s: -1 }, sol: { x: -12, y: 17, s: -1 }, saco: { x: LONGE, y: 15, s: -1 }, caixa: { x: 18, y: 0, s: 1 } };
const ateDeitar = p => { const f = fitaDe(p); return f.slice(0, 1 + f.findIndex(a => a[0] === N.CAMA[p] + '-1')); }; 
const NO_CHAO = [[65, 227], 246, 233], SENT = RABO.SENTADO, PULA = VARINHA_NOVA.rajado.passagens.pulo, RABO_F = { parede: [[62, 219], [0, -4, -6, 20, 70, 100], 228, 0], passaro: [[101, 105], [-125, -95, -90, -84, -50, 0], 874, 999], sol: [[29, 244], [10, 30, 70, 96, 104, 80], 250, 999], saco: [[70.5, 228.5], [30, 70, 92, 88, 60, 20], 1014, 999] };
const mede = (a, b, u) => a.map((x, i) => x + (b[i] - x) * u), suave = u => u * u * (3 - 2 * u);
 
const parado = (k, n, x, y, A, B, r = null) => vezes(0, n).map((_, i) => { const u = suave((i + 1) / n); return [typeof k === 'string' ? k : k[Math.min(i, k.length - 1)], x, y, r ? mede(NO_CHAO[0], [r[0][0] - x, r[0][1] - y], u) : NO_CHAO[0], mede(A, B, u), r ? 246 + (Math.min(300, r[2] - y) - 246) * u : 246, r && u > .4 ? r[3] : 233, y < -100 ? null : y]; });
const fecha = ['sentado-111', 'sentado-121', 'sentado-131'], abre_ = ['sentado-131', 'sentado-131', 'sentado-121', 'sentado-111'], doF = (n, x, y, A, quais = ['f:p3']) => vezes(0, n).map((_, i) => [quais[Math.min(i, quais.length - 1)], x, y, NO_CHAO[0], A, 246, 233, y < -100 ? null : y]);
 
const ALTURA = { vai: 0, impulso: 0, sobe: 32, 'alto-1': 57, 'alto-2': 59, 'alto-3': 58, curva: 59, 'no-ar-1': 48, 'no-ar-2': 37, desce: 26, toca: 0 };
function pula(quais, de, para, arco, e = '') {
  const n = quais.length + 1; return quais.map((q, i) => { const u = (i + 1) / n, f = PULA.find(p => p[0] === q), pe = de[1] + (para[1] - de[1]) * u - arco * 4 * u * (1 - u); return [q + e, Math.round(de[0] + (para[0] - de[0]) * u), Math.round(pe + ALTURA[q]), f[2], f[3], f[4], f[5], Math.abs(para[1] - de[1]) < 50 ? Math.round(de[1] + (para[1] - de[1]) * u) : para[1] < de[1] ? u < .5 ? de[1] : null : u > .5 ? para[1] : null]; });
}
const noPeitoril = y => y < -100 ? null : y, fita_ = (de, ate, x, y, e = '') => PULA.slice(de, ate).map(f => [f[0] + e, x, y, f[2], f[3], f[4], f[5], noPeitoril(y)]);
const aoSol = a => [a[0], -12, 17, a[2], a[3], a[4], a[5], 17];
const VEM = {
  parede: () => parado(fecha, 12, -7, -12, SENT, RABO_F.parede[1], RABO_F.parede).concat(doF(3, -7, -12, RABO_F.parede[1])),
  lingua: () => parado(['sentado-111', 'sentado-121', 'sentado-131', 'lambe-1'], 8, -8, 0, SENT, SENT).concat(doF(5, -8, 0, SENT, ['f:p3', 'f:p3', 'f:p3', 'f:p2'])),
  passaro: () => [...fita_(1, 6, 0, 0), ...fita_(6, 11, 0, 0), ...fita_(31, 33, 0, 0), ...pula(['sobe', 'alto-1', 'alto-2', 'alto-3', 'curva', 'no-ar-1', 'no-ar-2'], [0, 0], [21, -125], 26), ...fita_(41, 48, 21, -125), ...parado(fecha, 14, 21, -125, PULA[48][3], RABO_F.passaro[1], RABO_F.passaro), ...doF(3, 21, -125, RABO_F.passaro[1])],
 
  sol: () => [...ateDeitar('esticado').map(aoSol), ...ROLA_FITA.map(aoSol), ...doF(4, -12, 17, RABO_F.sol[1])],
  saco: () => { const f = fitaDe('comer').slice(0, 21), p = f.at(-1); return [...f.map((a, i) => [i < 16 ? a[0] : 'comer-1:saco', LONGE, 15, a[2], a[3], a[4], a[5], 15]), ...vezes(0, 14).map((_, i) => ['comer-1:saco', LONGE, 15, p[2], mede(p[3], RABO_F.saco[1], suave((i + 1) / 14)), 999, 999, 15])]; },
  caixa: () => [...fita_(1, 9, 18, 0, '-e'), ...fita_(31, 33, 18, 0, '-e'), ...pula(['sobe', 'alto-1', 'curva', 'no-ar-1', 'no-ar-2', 'desce'], [18, 0], [-33, 21], 34, '-e'), ...fita_(41, 48, -33, 21, '-e'), ...parado(fecha.map(k => k + '-e'), 6, -33, 21, PULA[48][3], SENT), ...doF(3, -33, 21, SENT)],
};
const deFrente = (x, y, A) => doF(5, x, y, A, ['f:p1', 'f:p2', 'f:p3']);
const VAI = {
  parede: () => [...deFrente(-7, -12, RABO_F.parede[1]), ...parado(abre_, 18, -7, -12, RABO_F.parede[1], SENT)],
  lingua: () => [...deFrente(-8, 0, SENT), ...parado('lambe-1', 4, -8, 0, SENT, SENT), ...parado(abre_, 6, -8, 0, SENT, SENT)],
  passaro: () => [...deFrente(21, -125, RABO_F.passaro[1]), ...parado(abre_, 12, 21, -125, RABO_F.passaro[1], PULA[1][3]), ...fita_(2, 9, 21, -125), ...fita_(31, 32, 21, -125), ...pula(['curva', 'no-ar-1', 'no-ar-1', 'no-ar-2', 'no-ar-2', 'desce'], [21, -125], [24, 0], 14), ...fita_(41, 48, 24, 0), ...parado('sentado-111', 26, 24, 0, PULA[48][3], SENT)],
  sol: () => [...deFrente(-12, 17, RABO_F.sol[1]), ...ROLA_FITA.map(aoSol).reverse(), ...ateDeitar('esticado').map(aoSol).reverse(), ...parado(abre_, 6, -12, 17, SENT, SENT)],
 
  saco: () => { const f = fitaDe('comer').slice(0, 21).reverse().filter((a, i) => i > 3 && (a[0] !== 'anda-4' || i < 17)), B = k => RABO.baseDe(k), P_ = RABO.JEITOS.passeio.firme, anda_ = Array.from({ length: 9 }, (_, i) => [`anda-${(8 - i) % 6 + 1}`, 8 - i]), l = [...vezes(['comer-1:saco', LONGE, f[0][2], f[0][4], f[0][5]], 8), ...f.map((a, i) => [i < 1 ? 'comer-1:saco' : a[0], LONGE, a[2], a[4], a[5]]), ...[...anda_, ...[6, 5, 4, 3, 2, 1].map(n => ['levanta-' + n, 0])].map(([k, x]) => [k, x, B(k).base, B(k).chao, B(k).frente])], n = l.length - 8; return [...l.map((a, i) => [a[0], a[1], 15, a[2], mede(RABO_F.saco[1], P_, suave(Math.min(1, (i + 1) / n))), a[3], a[4], 15]), ...parado('sentado-111', 24, 0, 15, P_, SENT)]; },
  caixa: () => [...parado(abre_, 6, -33, 21, SENT, PULA[1][3]), ...fita_(2, 9, -33, 21), ...fita_(31, 33, -33, 21), ...pula(['sobe', 'alto-1', 'curva', 'no-ar-1', 'no-ar-2', 'desce'], [-33, 21], [12, 0], 34), ...fita_(41, 48, 12, 0), ...parado('sentado-111', 26, 12, 0, PULA[48][3], SENT)],
};
let semSombra = false, cenaF = null, noFlagra = false, dentroF = false, toqueF = null, corrige = 0;
 
const chegaF_ = F => !quebrou && !(F.k === 'passaro' && comCaixa()) && FL[F.k] && !quieto && !F.sala.guarda.length && (F.k === 'caixa' ? F.sala.L.dx === -18 : !F.sala.L.dx && !F.sala.L.dy);
function passagemF(fase, l) { cenaF = { fase, l, i: 0 }; a_.f = 'cena'; a_.meta = null; a_.pose = null; rabo.fita(T, l.map(a => [a[0], 0, a[3], a[4], a[5], a[6]]), l[0][0].endsWith('-e') ? 1 : 0, fase === 'chega' ? 8 : 1); anota('flagra ' + fase, flagra.k); }
const comecaAntesF = comecaFlagra, vAntesF = vFlagra, acabaAntesF = acabaFlagra, tocaAntesF = tocaFlagra, tiraAntesF = tiraFoto, sombraAntesF = sombraNaParede; if (typeof FLAGRAS_DA_BASE === 'undefined' && [comecaAntesF, vAntesF, acabaAntesF, tocaAntesF, tiraAntesF, sombraAntesF].some(f => typeof f !== 'function')) falha('flagras.js mudou');
window.comecaFlagra = () => {
  comecaAntesF(); const F = flagra; if (F && FL[F.k]) { solto = true; if (jogo) jogo.assenta(); } if (!F || !chegaF_(F)) return; const C = FL[F.k]; G = gato; nomes = {}; abriu = vivo_ = noFlagra = true; semSombra = false; F.fase = 'chega'; pousa = null; cenaF = null; Object.assign(a_, { sala: 'quarto', g: null, fez: null }); entra(C.s, 'passeio'); vemDe.T = -99;
  const n = C.s < 0 ? 6 * Math.ceil((C.x - a_.dx) / 6) : -6 * Math.ceil((a_.dx - C.x) / 6); a_.dx = C.x - n - (F.k === 'saco' ? C.s * -3 : 0); a_.meta.x = C.x; a_.meta.dy = C.y; if (F.k === 'saco') a_.meta.meio = true; anota('flagra', F.k);
  if (F.k === 'parede') { const era = F.sala.estado; F.sala.estado = (...o) => { const e = era(...o); if (a_.dy) e.lugar = { dx: 0, dy: 0, frente: [] }; return e; }; } 
};
window.vFlagra = segura_(dt => {
  const F = flagra; dentroF = true; try {
    if (F.fim) { F.t += dt; t0 += dt; return F.t - F.fim < 150 ? quadroF_(F) : fimDoF(); }
    if (noFlagra && F.fase === 'sai' && F.k !== 'caixa') return acabaFlagra();
    if (F.fase !== 'chega' && F.fase !== 'vai') { const r = vAntesF(dt); if (noFlagra && F.k === 'parede' && flagra) { vivo_ = true; semSombra = false; a_.dy = -12; nome = r.quadro; inteiro = { n: 'cena', fora: false }; G.quadros.cenatodo = G.quadros[r.quadro]; } return r; } F.t += dt; t0 += dt; vivo_ = true; roda(dt);
    if (F.fase === 'chega' && !cenaF && a_.f === 'senta' && a_.n > 5 && !a_.meta) passagemF('chega', VEM[F.k]());
    if (cenaF && cenaF.i >= cenaF.l.length) {
      if (cenaF.fase === 'chega') { cenaF = null; F.fase = 'vendo'; F.t = 4200 * Math.ceil(F.t / 4200) + 1900; F.desde = F.t; F.mexe = { r: F.t + 2600, o: F.t + 1700 }; vivo_ = false; nome = inteiro = null; sujo = true; return window.vFlagra(0); }
      if (F.sala.guarda.length) { F.fim = F.desde = F.t; F.fase = 'sai'; return quadroF_(F); } 
      return fimDoF();
    }
    return quadroF_(F);
  } finally { dentroF = false; }
}, dt => { const F = flagra; if (F.fase === 'chega') { F.fase = 'vendo'; F.desde = F.t; } return F.fase === 'vai' || F.fim ? acabaAntesF() : vAntesF(dt); });
 
function semCabeca(q, c) { const f = G.quadros[quadroDoF('saco', 'p1')], tem = (x, y) => { const v = (f.linhas[y - f.y] || '')[x - f.x]; return !!v && v !== '.'; }; return { ...q, linhas: q.linhas.map((l, j) => [...l].map((v, i) => tem(q.x + i + c[1], q.y + j + c[2]) ? v : '.').join('')) }; }
function quadroF_(F) {
  const c = cenaF && cenaF.l[Math.min(cenaF.i, cenaF.l.length - 1)], L = F.sala.L; let quadro; if (c && c[0].startsWith('f:')) { quadro = quadroDoF(F.k, c[0].slice(2)); inteiro = c[7] === null ? null : { n: 'cena', fora: false }; G.quadros.cenatodo = (g => ({ ...g, x: g.x + L.dx, y: g.y + L.dy }))(G.quadros[quadro]); nome = quadro; a_.dy = c[7] || 0; semSombra = c[7] === null; }
  else { corte_ = null; if (c) { semSombra = c[7] === null; a_.dy = c[7] || 0; const v = c[0].endsWith('-e') ? 1 : 0, k = c[0].split(':')[0], q = N.varinha[k] || N.poses[k] || N.nus[v][k.replace(/-e$/, '')] || N.base[k], b = v ? [152 - c[3][0], c[3][1]] : c[3], corta = c[0].endsWith(':saco') ? 'saco' : F.k === 'caixa' && c[2] === 21 ? 'caixa' : '', chave = ['F', corta, k, c[1], c[2], b, c[5], ...rabo.angulos(T).map(x => x.toFixed(1))].join(), r = nomes[chave] || registra(chave, corta === 'saco' ? semCabeca(q, c) : q, N.cor(rabo.pontos(T, b, c[5], c[6]), b, c[5]), c[1], c[2]); if (corta === 'caixa') for (const n of [r.n, r.n + 'todo']) { const g = G.quadros[n]; G.quadros[n] = { ...g, linhas: g.linhas.map((l, j) => g.y + j < 232 ? l : '.'.repeat(l.length)) }; } nome = r.n; inteiro = r; a_.dx = c[1]; a_.v = v; } else desenha(null);
    quadro = nome; if (L.dx || L.dy) { quadro = nome + 'f'; const q = G.quadros[nome]; G.quadros[quadro] ||= { ...q, x: q.x - L.dx, y: q.y - L.dy }; } }
  return { quadro, tF: F.k === 'saco' && F.fase === 'vai' ? -1 : F.t / 1000, desce: 0, pote: regras.e.pote, saco: { qual: 'saco', x: 0, y: 0 }, graos: [], fala: null, lugar: L, peso: 0 };
}
 
function fimDoF() {
  const F = flagra, quer = toqueF; toqueF = null; cenaF = null; noFlagra = semSombra = false; vivo_ = true; acabaAntesF(); vivo_ = true; Object.assign(a_, { f: 'senta', n: 9, i: 0, v: 0, para: 0, caiu: true, meta: null, pose: null, tocado: false }); entrando = false; ultimo = relogio; calmo = 0; veio = 'quarto'; aquiAntes = 'quarto';
  corrige = 6 * Math.round(a_.dx / 6) - a_.dx; if (!quer) { a_.dx += corrige; const x = FL[F.k].volta ?? (a_.dy ? desceEm() : lugar().casa); a_.dx -= corrige; if (x > AO_LADO && porTras()) anda(x, 'passeio', 'senta', 0, () => anda(AO_LADO, 'passeio')); else anda(x, 'passeio'); anota('sai do flagra', F.k); } v = Detalhes.quadro(eu.passo(relogio, 0, v)); if (quer === 'pote') setTimeout(() => $('bpote').onclick(), 0); return v;
}
 
window.acabaFlagra = () => {
  const F = flagra; if (!F || !noFlagra || !dentroF && !toqueF) { noFlagra = false; toqueF = null; cenaF = null; const eraF = F && FL[F.k] && !quieto; const r = acabaAntesF(); if (eraF && (vivo_ === false || a_.f === 'cena')) { if (G !== gato) { G = gato; nomes = {}; } abriu = true; naPeca = false; fechado = relogio + 160; vivo_ = true; veio = 'quarto'; aquiAntes = 'quarto'; fica(LUGAR.quarto.casa); r.quadro = 'sentado-131'; v = Detalhes.quadro(eu.passo(relogio, 0, r)); return v; } return r; }
  F.fase = 'vai'; F.fala = null; F.dedo = null; vivo_ = true; const R = RABO_F[F.k]; if (R) rabo.parado(R[1]); else rabo.enrola(0); passagemF('vai', VAI[F.k]()); sujo = true; return v = quadroF_(F);
};
 
window.tocaFlagra = (ev, p) => { const F = flagra; if (!noFlagra) return tocaAntesF(ev, p); if (F.fase === 'chega' || F.fase === 'vai') return true; if (F.fase === 'vendo' && !nomeNaTela() && !naFotoF(p)) { const a = noDedo(p); if (a === 'pote' || a === 'saco') { toqueF = a; acabaFlagra(); return true; } } return tocaAntesF(ev, p); };
window.tiraFoto = () => { if (flagra && (flagra.fase === 'chega' || flagra.fase === 'vai')) return; return tiraAntesF(); };
 
window.sombraNaParede = (e, L, livre, noGato, vezes_, a) => {
  const F = flagra, c = F && (F.fase === 'chega' || F.fase === 'vai') && e.quadroF === nome ? cenaF : null; if (!F || F.fase !== 'chega' && F.fase !== 'vai' || !c && e.quadroF !== nome) return sombraAntesF(e, L, livre, noGato, vezes_, a); if (!c) return;
  const u = c.fase === 'chega' ? Math.min(1, c.i / 11) : Math.max(0, 1 - c.i / 11); if (!u) return; const era = a.slice(); sombraAntesF(e, L, livre, noGato, vezes_, a); for (let i = 0; i < a.length; i++) if (a[i] !== era[i]) a[i] = era[i] + (a[i] - era[i]) * u;
};
 
function corredor(r, dt) {
  const novo_ = !noCorr; noCorr = vivo_ = true; if (novo_) { sai = null; vaoAberto = null; a_.sala = 'corredor'; chamado = null; foi = false; if (relogio - foiEm < 9000) { entraDaRua('passeio'); foiEm = -1e9; } else { fica(0); const f = fitaDe('paozinho'); a_.f = 'pose'; a_.pose = { nome: 'paozinho', fita: f, i: f.length - 1, fase: 'esta' }; rabo.parado(f.at(-1)[3]); } }
  const P = a_.pose; if (chamado) { const m = a_.meta; if (!P && a_.f === 'anda' && m && m.tipo === 'anda' && m.fim === 'senta' && !a_.para && !a_.caiu) { paraJa(); m.x = a_.dx + (a_.v ? -1 : 1) * (a_.para - a_.i); entrando = false; anota('ouviu', a_.dx); } 
    if (P && P.fase !== 'volta') acorda(); else if (!P && !a_.rua && ['senta', 'anda'].includes(a_.f) && (!a_.meta || a_.meta.tipo === 'pose')) { anda(RUA.corredor.x, 'chamado', 'some'); a_.meta.dy = RUA.corredor.dy; a_.meta.rua = 'vai'; }
    if (!foi && a_.meta && a_.meta.fim === 'some' && a_.f === 'anda' && a_.i >= 24) { foi = true; chamou = relogio; fazAntes(chamado); } } else if (!P && a_.f === 'senta' && !a_.meta) posar('paozinho');
  roda(dt); desenha(Math.floor(relogio / 1800) % 2 ? 'paozinho-2' : 'paozinho-1'); return r;
}
let solto = false, peca = null, naPecaHa = 0, saidas = 0, tinhaCaixa = null, fechado = -1e9, vaiDormir = false, sorteou = false, vaiPassear = false;
 
const doLado = n => { const L = LUGARES[n]; if (!L || n === 'caixa' || comCaixa()) return lugar().casa; return Math.max(-42, Math.min(AO_LADO, 6 * Math.round((L.cx - 71) / 6))); };
 
function sorteiaVisita() { sorteou = true; if (GRAVAR) return; const tem = prontas(); if (!tem.includes('caixa') && !tem.includes('caminha')) return; solto = le(ANDOU) !== '1'; poeEm(ANDOU, solto ? '1' : '0'); }
let foi = false, pedeEm = 0, vemDe = null, guardado = false, daCortina = false, naPeca = false, veio = null, aquiAntes = 'quarto';
function roda(dt) { if (Andar.estado().gira) return; acc += dt * ritmo(); let n = 0; while (acc >= PASSO_MS && n++ < 4) { acc -= PASSO_MS; tique(); } if (n >= 4) acc = 0; }
 
function paraJa() { const d = a_.v ? -1 : 1, [de, ate] = alcance(); let k = 6 * Math.ceil((a_.i + 3) / 6); while ((d > 0 ? a_.dx + k - a_.i < de : a_.dx - (k - a_.i) > ate) && k < a_.i + 400) k += 6; a_.para = k; }
function aperta(ev, p) {
  if (vivo_ && !sai && a_.f === 'gesto' && alvo(p) === 'gato') { cortaGesto(); return false; } if (!vivo_ || sai || noCorr || a_.rua || !['levanta', 'anda', 'espera', 'vira'].includes(a_.f) || Andar.desl() || alvo(p) !== 'gato' || dentro(toqueSom(), p.x, p.y)) return false; anota('toque', a_.f); a_.tocado = true; entrando = false; ultimo = relogio; const m = a_.meta; a_.meta = m && m.tipo === 'pose' ? m : null;
  if (a_.f === 'anda') { rumoNovo('chamado'); paraJa(); } else if (a_.f === 'levanta') { rabo.senta(T, T, a_.v); a_.caiu = true; a_.f = 'desce'; } return false;
}
const eu = {
  passo: segura_((t, dt, r) => { Detalhes.quadro(r); const cara = r.quadro, dele = Andar.dele(), o = passo(t, dt, r); veio = dele; aquiAntes = Andar.aqui(); const s = comVarinha(t, dt, r, o); return s.quadro === cara ? s : { ...s, cara }; }, (t, dt, r) => r),
  luz: segura_(e => V.luz(e)), pinta: segura_(() => V.pinta()), botoes: segura_(() => V.botoes()), chave: segura_(() => [vivo_ && nome, (sai || noCorr) && T, vaoAberto && relogio, naPorta && T, V.chave()].join(), () => 'parou'), aperta: segura_((ev, p) => V.aperta(ev, p) || aperta(ev, p), () => false), vivo: () => !quebrou && (V.vivo() || vivo_ && !(dentroAndar && Andar.estado().posto) && (!!sai || !['senta', 'pose'].includes(a_.f) || !!a_.pose && a_.pose.fase !== 'esta')),
};
 
function deitado(p) { const f = !quebrou && !quieto && gato === N.G && noQuarto() && !sai && a_.sala === 'quarto' && N.CAMA[p] && fitaDe(p); if (!f) return; const [de, ate] = lim(p), u = f.at(-1); a_.dx = Math.max(de, Math.min(ate, 0)); a_.dy = a_.v = a_.para = 0; a_.g = a_.meta = null; a_.f = 'pose'; a_.pose = { nome: p, fita: f, i: f.length - 1, fase: 'esta' }; entrando = false; if (u[3]) rabo.parado(u[3]); anota('ja deitado', p); }
window.ANDA = { deitado: segura_(deitado), chegando: () => entrando && vivo_ && !quebrou && !quieto && gato === N.G, semLugar: () => !quieto && !quebrou && comCaixa(), noChao: () => (sorteou || sorteiaVisita(), solto) && !quebrou && !quieto && gato === N.G, sobre(x, y, w, h) { const k = vivo_ && inteiro && G.quadros[inteiro.n + 'todo']; if (!k || a_.sala !== Andar.aqui()) return false; const X = ox + M + Andar.desl() + lugar().cx - 70 + k.x, Y = oy + k.y + (noQuarto() ? 0 : lugar().pe - 235 + a_.dy); return X < x + w + 2 && X + k.linhas[0].length > x - 2 && Y < y + h && Y + k.linhas.length > y - 20; }, estado: () => ({ ...a_, T, nome, quebrou, vivo: vivo_, entrando, sai, segurou, jeito: rabo.jeito, calmo, caixa: inteiro && G.quadros[inteiro.n + 'todo'] && (({ x, y, linhas }) => [x, y, x + linhas[0].length, y + linhas.length])(G.quadros[inteiro.n + 'todo']) }), passos: () => passos, passeia: x => { ultimo = relogio; anda(x, 'passeio'); anota('passeio', x); }, rabo, LUGAR };
return eu;
};
