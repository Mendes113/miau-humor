const busca = new URLSearchParams(location.search), $ = id => document.getElementById(id), GRAVAR = busca.has('gravar'), tela = $('tela'), g = tela.getContext('2d');
const novaTela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, cena = novaTela(1, 1), grossa = novaTela(1, 1), qCena = cena.getContext('2d'), qGrossa = grossa.getContext('2d'); let q = qCena;
let semente = +busca.get('gravar') || 3; const sorte = GRAVAR ? () => { semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } : Math.random;
const quieto = matchMedia('(prefers-reduced-motion: reduce)'), ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', LUZ = '#f7d08a';

 
const FASE = window.Fase?.atual || null; 
const CHAVE = 'caixa-em-caixa:rajado'; let ficha; { let g0 = null; try { if (busca.get('zerar') === '1') localStorage.removeItem(CHAVE); g0 = JSON.parse(localStorage.getItem(CHAVE)); } catch { } ficha = Regras.novaFicha(g0); }
const guarda = () => { try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch { } };

 
 
let G = null; function naGrossa(f) { if (!G) return f(); const era = [q, W, H, alto, baixo, z]; q = qGrossa; ({ W, H, alto, baixo, z } = G); f(); [q, W, H, alto, baixo, z] = era; }
let W = 130, H = 282, z = 1, d = 1, alto = 0, baixo = 0, PE = 208, postos = '';
function medir() {
  if (!innerWidth || !innerHeight) return; 
  d = window.devicePixelRatio || 1; const w = Math.round(innerWidth * d), h = Math.round(innerHeight * d); z = Math.max(1, w / h < .8 ? Math.min(Math.floor(h / 256), Math.floor(w / 129)) : Math.floor(h / 256)); if (w / z > 170 && innerHeight >= 500) z = Math.max(1, Math.min(z, Math.floor((h - ($('topo').offsetHeight + $('base').offsetHeight) * d) / 258))); 
  G = Deitado.mede(z, d); if (G) z = Math.max(z, Math.floor(h / 190)); 
  W = Math.ceil(w / z); H = Math.ceil(h / z);
  tela.width = w; tela.height = h; tela.style.width = w / d + 'px'; tela.style.height = h / d + 'px'; cena.width = W; cena.height = H; alto = Math.ceil($('topo').offsetHeight * d / z); baixo = Math.ceil($('base').offsetHeight * d / z); PE = Math.round(H * .74); postos = ''; oFim = null; if (G) { grossa.width = G.W; grossa.height = G.H; } 
}
const R = (c, x, y, w, h) => { q.fillStyle = c; q.fillRect(x, y, w, h); }, RR = (c, x, y, w, h) => { R(c, x + 1, y, w - 2, h); R(c, x, y + 1, 1, h - 2); R(c, x + w - 1, y + 1, 1, h - 2); };
 
DADOS.fonte['+'] ||= ['.....', '.....', '..#..', '..#..', '#####', '..#..', '..#..'];
const ACENTO = { '\u0301': ['.#', '#.'], '\u0300': ['#.', '.#'], '\u0302': ['.#.', '#.#'], '\u0303': ['.#.#', '#.#.'] };
function letra(c) { const [b, ...ac] = c.normalize('NFD'), f = DADOS.fonte[ac.length && b === 'i' && ac[0] !== '\u0327' ? 'ı' : b] || DADOS.fonte['?']; return { f, w: f[0].length, ac, alto: b >= 'A' && b <= 'Z' }; }
const larg = c => c === ' ' ? 3 : letra(c).w + 1, mede = l => [...l].reduce((s, c) => s + larg(c), 0) - 1;
function letraEm(c, x, y, p = 1) {
  if (c === ' ') return; const l = letra(c), risca = (m, a, b) => m.forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') q.fillRect(a + i * p, b + j * p, p, p); }));
  risca(l.f, x, y); for (const a of l.ac) a === '\u0327' ? risca(['.#', '#.'], x + ((l.w >> 1) - 1) * p, y + 7 * p) : ACENTO[a] && risca(ACENTO[a], x + p * Math.max(0, Math.round((l.w - ACENTO[a][0].length) / 2)), y - (l.alto ? 3 : 1) * p);
}
const escreve = (s, x, y, cor, p = 1) => { q.fillStyle = cor; for (const c of s) { letraEm(c, x, y, p); x += larg(c) * p; } }, centro = (s, cx, y, cor, p = 1) => escreve(s, Math.round(cx - mede(s) * p / 2), y, cor, p);
function quebraLinha(frase, cabe) { const l = []; let a = ''; for (const w of frase.split(' ')) { if (a && mede(a + ' ' + w) > cabe) { l.push(a); a = w; } else a = a ? a + ' ' + w : w; } l.push(a); return Letra.semCurta(l, cabe, mede); }
if (ATUAL.rosto) DADOS.rosto = ATUAL.rosto; $('tela').setAttribute('aria-label', `${ATUAL.nome} numa pilha de caixas de papelão que cresce`);
const F = DADOS.rosto, rosto = {}; { const pinta = linhas => { const c = novaTela(F.larg, linhas.length), p = c.getContext('2d'); linhas.forEach((l, y) => [...l].forEach((v, x) => { if (v !== '.') { p.fillStyle = F.cor[v]; p.fillRect(x, y, 1, 1); } })); return c; }; for (const k in F.camadas) rosto[k] = pinta(F.camadas[k]); for (const k in F.desdem) rosto[k] = pinta(F.desdem[k]); }
if (FASE) Fase.pincel({ R, RR, escreve, mede, quebra: quebraLinha, transparente: a => { q.globalAlpha = a; }, som: () => som('nivel') }); if (!GRAVAR) window.Fim?.pincel({ R, escreve, mede });
const LETRAS = { R, RR, escreve, mede, quebra: quebraLinha, transparente: a => { q.globalAlpha = a; } }; Deitado.pincel(LETRAS);
let fala = null, oFim = null;
function diz(frase) { const tempos = Sons.temposDe(frase).map(s => s * 1000); fala = { frase, tempos, t: 0, fim: tempos.at(-1), boca: 0, troca: 0, piscar: 2600 }; som('fala', frase); $('lido').textContent = frase; }
function andaFala(ms) { const f = fala; if (!f) return; f.t += ms; const k = f.tempos.filter(s => s <= f.t).length, c = f.frase[k - 1]; if (f.t >= f.fim || !k || '.?!,;:'.includes(c)) f.boca = 0; else if (f.t >= f.troca) { let b = [1, 2, 2, 1, 0, 2, 1][sorte() * 7 | 0]; if (b === f.boca) b = f.boca === 2 ? 1 : 2; f.boca = b; f.troca = f.t + 80 + sorte() * 50; } }
const jaFala = f => !!f && f.t >= f.tempos[0]; 
 
function falaDoFim(y1, x0, w) { if (!jaFala(fala)) return; const u = quieto.matches ? 1 : Math.min(1, (fala.t - fala.tempos[0]) / 160); q.save(); q.beginPath(); q.rect(x0 - 4, 0, w + 8, y1 + 2); q.clip(); caixaFala(y1 + Math.round((1 - u) ** 2 * 12), x0, w); q.restore(); }
function caixaFala(y1, x0, w) {
  const f = fala; if (!jaFala(f)) return; const y0 = y1 - 54, m = x0 + F.larg; R(AZUL, x0, y0, w, 55); R(VINHO, x0, y1 + 1, w, 1); R(OSSO, m + 1, y0 + 1, x0 + w - m - 1, 53); R('#a9bcc0', x0, y0 + 1, m - x0, 53); R('#ccd8d2', x0, y0 + 1, m - x0, 3); if (w < W) { R(AZUL, x0, y0, 1, 55); R(AZUL, x0 + w - 1, y0, 1, 55); }
  const e = f.t - f.piscar, olhos = e < 0 ? 1 : e < 80 ? 2 : e < 200 ? 3 : e < 290 ? 2 : (f.piscar = f.t + 2400 + sorte() * 2600, 1);
  for (const c of [rosto['orelha-esquerda-1'], rosto['orelha-direita-1'], rosto.cabeca, rosto[f.boca ? `boca-2-${f.boca === 1 ? 'meio' : 'aberta'}` : 'boca-fechada'], rosto['olhos-' + olhos]]) if (c) q.drawImage(c, x0, y1 - F.alt);
  const linhas = quebraLinha(f.frase, x0 + w - m - 7), n = f.tempos.filter(s => s <= f.t).length; let y = y0 + Math.round((55 - (linhas.length * 12 - 5)) / 2) + 1, i = 0; q.fillStyle = ESC; for (const l of linhas) { let x = m + 4; for (const c of l) { if (i++ >= n) return; letraEm(c, x, y); x += larg(c); } i++; y += 12; }
}

const img = {}, figuraDe = (n, vez = 0) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { img[n] = i; ok(); }; i.onerror = no; i.src = n + '.png?v=' + VERSAO + (vez ? '.' + vez : ''); }).catch(e => { if (vez === 4) throw e; return new Promise(r => setTimeout(r, 200 * 2 ** vez)).then(() => figuraDe(n, vez + 1)); });
function desenhada(l, cor) { const c = novaTela(l[0].length, l.length), p = c.getContext('2d'); l.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { p.fillStyle = cor[v]; p.fillRect(i, j, 1, 1); } })); return c; }

 
const HORAS = ['dia', 'tarde', 'noite'], FUNDO = { x: 377, chao: 1234, laje: [988, 1000], telha: [896, 920] }; let hora = '';
 
const NOME_HORA = { dia: 'Dia', tarde: 'Tarde', noite: 'Noite' }, SOLTO = !FASE && !GRAVAR && !!window.Premios; let querHora = '';
const filas = () => SOLTO && Premios.tem('caixa:hora') ? [{ id: 'hora', diz: 'Hora: ', atual: querHora, ops: [{ id: '', nome: 'Sorteada', pinta: Premios.sorteada(HORAS.map(n => 'caixa-' + n)) }, ...HORAS.map(n => ({ id: n, nome: NOME_HORA[n], pinta: Premios.lugar('caixa-' + n) }))] }] : [];
function escolhe(id) { if (modo !== 'abre') return; Premios.poe('caixa-em-caixa:hora', querHora = id); postos = ''; if (id && id !== hora) trocaHora(id).catch(() => { }); }
const trocaHora = n => (img['fundo-' + n] ? Promise.resolve() : figuraDe('fundo-' + n)).then(() => { if (querHora === n) hora = n; });
function sorteiaHora() { const p = FASE ? FASE.ajuste.hora : busca.get('hora'); if (HORAS.includes(p)) return p; if (querHora) return querHora; if (GRAVAR) return 'dia'; const l = HORAS.filter(n => n !== hora); return l[Math.random() * l.length | 0]; }
const carregar = (async () => { if (SOLTO) { await Premios.abre(); if (Premios.tem('caixa:hora')) querHora = Premios.le('caixa-em-caixa:hora', HORAS); if (filas().length) await Premios.folha(); } await figuraDe('fundo-' + (hora = sorteiaHora())); })();
 
 
const NA_HORA = { dia: [1, 1, 1], tarde: [1, .89, .83] }, ABAJUR = [.99, .88, .78], CEU = [.77, .74, .88], NA_CASA = { dia: [1, 1, 1], tarde: [.95, .8, .78], noite: [.62, .56, .72] }, LUAR = [150, 164, 214], tons = {}; 
const degrau = alt => hora !== 'noite' ? 0 : Math.round(Math.max(0, Math.min(1, (alt - 50) / 190)) * 6) / 6, luzEm = k => hora !== 'noite' ? NA_HORA[hora] : ABAJUR.map((v, i) => v + (CEU[i] - v) * k);
const hexa = v => '#' + v.map(c => Math.round(Math.max(0, Math.min(255, c))).toString(16).padStart(2, '0')).join(''), tinge = (cor, luz) => hexa([1, 3, 5].map((i, j) => parseInt(cor.slice(i, i + 2), 16) * luz[j]));
const naLuz = (cor, k = 0) => hora === 'dia' ? cor : tons[hora + k + cor] ||= tinge(cor, luzEm(k)), naCasa = cor => hora === 'dia' ? cor : tons['casa' + hora + cor] ||= tinge(cor, NA_CASA[hora]);
 
const quadros = {}, GATO = Pulo.poe(ATUAL.gato || GATOS.rajado, GatoAtual.qual().r?.desenho || ATUAL.gato?.id || 'rajado'), coresDele = {}, OLHO = 'ygIJB'; const corDele = k => coresDele[hora + k] ||= Object.fromEntries(Object.entries(GATO.cor).map(([l, c]) => [l, OLHO.includes(l) ? tinge(c, luzEm(k).map(v => Math.max(v, .95))) : naLuz(c, k)]));
function quadroDe(n, k = 0) { 
  const id = [hora, k, n].join(); if (quadros[id]) return quadros[id]; const f = GATO.quadros[n], cor = corDele(k), c = desenhada(f.linhas, cor);
  if (k) { const p = c.getContext('2d'); f.linhas.forEach((l, y) => [...l].forEach((v, x) => { if (v === '.' || OLHO.includes(v) || y && (f.linhas[y - 1][x] || '.') !== '.') return; p.fillStyle = hexa([1, 3, 5].map((i, j) => { const a = parseInt(cor[v].slice(i, i + 2), 16); return a + (LUAR[j] - a) * .4 * k; })); p.fillRect(x, y, 1, 1); })); } 
  return quadros[id] = { c, pe: f.y + f.linhas.length, dx: f.x - 70 };
}
 
const PAPEL = [['#c99a63', '#dcb27c', '#a87a48', '#5a3a24'], ['#c08c58', '#d6a570', '#9c6c40', '#4e3222'], ['#d3a872', '#e6c08c', '#b08452', '#5e3e28'], ['#b98a5c', '#cfa274', '#966a42', '#4a3020']], caixasProntas = {};
function desenhoCaixa(w, h, i, alt = 0) {
  const luz = degrau(alt), k = [hora, luz, w, h, i].join(); if (caixasProntas[k]) return caixasProntas[k]; const c = novaTela(w, h + 1), p = c.getContext('2d'), [m, l, s, b] = PAPEL[i], r = (cor, x, y, a, e) => { p.fillStyle = naLuz(cor, luz); p.fillRect(x, y, a, e); };
  r(b, 0, 0, w, h); r(m, 1, 1, w - 2, h - 2); r(l, 1, 1, w - 2, 2); r(s, 1, h - 3, w - 2, 2); r(s, 1, 3, 2, h - 5); r(s, 1, 3, w - 2, 1); r('#ecd6a4', (w >> 1) - 3, 1, 6, 5); r('#cfb27e', (w >> 1) - 3, 5, 6, 1); 
  const y = h - 9, dir = w - 13; p.fillStyle = naLuz(b, luz);
  if (i === 0) ['.###..#', '#####.#', '#.#####', '#####.#', '.###..#'].forEach((t, j) => [...t].forEach((v, x) => { if (v === '#') p.fillRect(dir + x, y + j, 1, 1); })); 
  if (i === 1) ['.#...#.', '###.###', '.#...#.', '.#...#.', '#######'].forEach((t, j) => [...t].forEach((v, x) => { if (v === '#') p.fillRect(5 + x, y + j, 1, 1); })); 
  if (i === 2) { r('#eaeadb', 5, y - 1, 11, 6); r('#8b6b52', 6, y, 7, 1); r('#8b6b52', 6, y + 2, 9, 1); r('#c24b3e', 13, y, 2, 1); } 
  if (i === 3) ['#.#.#', '.....', '.###.', '#####', '.#.#.'].forEach((t, j) => [...t].forEach((v, x) => { if (v === '#') p.fillRect(dir + 1 + x, y + j, 1, 1); })); 
  return caixasProntas[k] = c;
}

 
const EFEITOS = ['pulo', 'caixa', 'encaixa-1', 'encaixa-2', 'encaixa-3', 'encaixa-4', 'encaixa-5', 'tombo', 'forro', 'nivel'], caderno = []; let manual = 0;
function som(nome, o) { if (GRAVAR) { caderno.push([manual, nome, o]); return; } if (nome === 'fala') Sons.fala(o, { gato: ATUAL.voz, cara: 'desdem' }); else Sons.toca(nome, o); }

 
let modo = 'abre', partida = null, cam = 0, cx = 0, tFim = 0, pecas = [], letreiro = null, treme = 0, sacode = 0, amassa = 0, gatoCai = null, furos = [], virado = '', recorde0 = 0, resultado = null, t = 0;
const entre = (a, b) => a + (b - a) * sorte(), po = (n, x, a, cores, f = 60) => { for (let i = 0; i < n; i++) pecas.push({ cor: cores[i % cores.length], x: x + entre(-20, 20), a, vx: entre(-f, f), va: entre(5, f), t: 0, vida: entre(.35, .7), lado: 1 + (sorte() * 2 | 0) }); };
function abre() { modo = 'abre'; partida = Regras.Partida({ ensina: !ficha.ensinou, fase: FASE && FASE.ajuste }, sorte); cam = cx = 0; pecas = []; furos = []; letreiro = null; fala = null; gatoCai = null; virado = ''; postos = ''; $('lido').textContent = FASE ? `${Fase.titulo}. ${FASE.meta} Toque para começar.` : 'Caixa em caixa. Toque para começar.'; }
async function comeca() {
  if (modo === 'carrega') return; const era = modo; modo = 'carrega'; Sons.liga(); if (querHora && querHora !== hora) await Promise.race([trocaHora(querHora).catch(() => { }), new Promise(r => setTimeout(r, 6000))]); else if (era === 'fim' && !GRAVAR) { const n = sorteiaHora(); await figuraDe('fundo-' + n).then(() => { hora = n; }, () => { }); }
  abre(); modo = 'joga'; recorde0 = ficha.recorde; $('lido').textContent = ''; Sons.musica(true, { volume: .8 });
}
const avisa = (s, cor = OSSO) => { letreiro = { s, cor, t: 0 }; };
function toca() { if (modo !== 'joga') return; if (gatoCai) { if (gatoCai.t > .6) acaba(); } else if (!partida.estado().fim) partida.toca(); } 
function eventos() {
  for (const e of partida.eventos()) {
    if (e.tipo === 'pula') { if (partida.vem) virado = partida.vem.lado < 0 && !quieto.matches ? '-e' : ''; som('pulo'); amassa = -.16; po(4, partida.gato.x, partida.topo, ['#eadfc8', '#cdbfa4'], 30); }
    if (e.tipo === 'chao') { amassa = .14; }
    if (e.tipo === 'pousa') {
      const c = e.caixa; amassa = .16; po(8, c.x, partida.topo - c.h, ['#eadfc8', '#cdbfa4', '#fff6e0']); sacode = Math.min(1, Math.abs(e.dif) / 10); som(e.certo ? 'encaixa-' + Math.min(5, e.seguidos) : 'caixa'); if (e.certo) { som('caixa', { volume: .6 }); if (e.seguidos > 1) avisa(e.seguidos + ' encaixes!', LUZ); else avisa('Encaixou!', LUZ); }
      const lugar = Regras.lugarDe(partida.topo), antes = Regras.lugarDe(partida.topo - c.h); if (lugar !== antes) avisa(lugar[0].toUpperCase() + lugar.slice(1) + '!', '#ffffff');
      for (const [i, a] of [[0, 234], [1, 314]]) if (!furos[i] && partida.topo + 40 > a) { furos[i] = { x: partida.gato.x }; treme = .3; som('forro'); po(26, partida.gato.x, a, i ? ['#c8694a', '#7e3c30', '#dd8560'] : ['#8e6248', '#5c3c2e', '#eadfc8'], 90); }
      if (e.n > ficha.recorde && !FASE?.especial) { ficha.recorde = e.n; } ficha.encaixes += e.certo ? 1 : 0; guarda();
    }
    if (e.tipo === 'bateu' || e.tipo === 'tombou') { const G = partida.gato; const chao = partida.topo === 0, foge = e.tipo === 'tombou' && chao ? -G.cai : G.cai; gatoCai = { chao, foge, x0: G.x, a0: G.alt, x: G.x, a: G.alt, vx: G.cai * 62, va: 130, giro: 0, t: 0, caixa: { ...e.caixa, base: e.tipo === 'tombou' ? partida.topo : partida.topo, vx: G.cai * (e.tipo === 'tombou' ? 40 : 14), va: 0, r: 0, tomba: e.tipo === 'tombou' ? G.cai : 0 } }; som('tombo'); treme = .2; Sons.musica(false, { sai: .6 }); }
  }
}
function anda(ms) {
  andaFala(ms); const dt = Math.min(.05, ms / 1000); t += dt; for (const p of pecas) { p.t += dt; p.x += p.vx * dt; p.a += p.va * dt; p.va -= 170 * dt; } pecas = pecas.filter(p => p.t < p.vida); if (letreiro && (letreiro.t += dt) > .8) letreiro = null; treme = Math.max(0, treme - dt); sacode = Math.max(0, sacode - dt * 1.4); amassa = amassa > 0 ? Math.max(0, amassa - dt) : Math.min(0, amassa + dt);
  if (modo === 'joga') {
    if (!gatoCai) { partida.passo(dt); eventos(); const alvo = partida.topo; cam += (alvo - cam) * Math.min(1, dt * 7); cx += (partida.gato.x - cx) * Math.min(1, dt * 5); }
    if (gatoCai && gatoCai.chao) { 
      const q1 = gatoCai; q1.t += dt; const u = quieto.matches ? 1 : Math.min(1, q1.t / .8), s = 1 - (1 - u) ** 2; q1.x = q1.x0 + q1.foge * 42 * s; q1.giro = q1.foge * Math.PI * 2 * s; q1.a = q1.a0 * Math.max(0, 1 - u * 4) + 7 * Math.sin(Math.min(1, u * 2.2) * Math.PI) - 7 * Math.abs(Math.sin(q1.giro)); if (u === 1 && !q1.sentou) { q1.sentou = true; q1.quando = t; amassa = .14; }
      if (q1.t > 2.1) acaba();
    } else if (gatoCai) { 
      const q1 = gatoCai, c = q1.caixa; q1.t += dt; q1.x += q1.vx * dt; q1.a += q1.va * dt; q1.va -= 620 * dt; q1.giro += Math.sign(q1.vx) * 5 * dt; c.x += c.vx * dt; c.base += c.va * dt; c.va -= 520 * dt; c.r += c.tomba * 3 * dt; const desce = Math.min(2.2, .7 + partida.topo / 500), u = Math.max(0, Math.min(1, (q1.t - .7) / desce)), s = u * u * (3 - 2 * u); if (q1.de === undefined) { q1.de = cam; q1.dx = cx; } if (q1.t > .7) { cam = q1.de * (1 - s); cx = q1.dx * (1 - s); } q1.sentou = q1.t > .7 + desce * .8;
      if (q1.t > desce + 1.5) acaba();
    }
  }
  if (modo === 'fim') { olhaEle(quieto.matches ? 1 : Math.min(1, dt * 7)); tFim += ms; if (!resultado.falou && tFim > Math.max(700, FASE ? Fase.contou() : 0)) { resultado.falou = true; if (resultado.novo) som('nivel'); const l = resultado.novo ? Regras.FALAS_RECORDE : Regras.FALAS; diz(l[sorte() * l.length | 0]); } }
}
function acaba() { const e = partida.estado(); modo = 'fim'; tFim = 0; fala = null; postos = ''; ficha.partidas++; if (e.n >= 2) ficha.ensinou = true; guarda(); if (FASE) Fase.termina(e); window.Fim?.fecha('caixa-em-caixa', e.n); resultado = { ...e, novo: e.n > recorde0 && !FASE?.especial, falou: false }; $('lido').textContent = `Pilha de ${e.n} ${e.n === 1 ? 'caixa' : 'caixas'}, ${resultado.novo ? 'recorde' : 'recorde ' + ficha.recorde}. Altura: ${e.lugar}.${FASE ? Fase.lido() : ''}${window.Fim?.lido() || ''}`; }

 
const VAO = 50; 
const ondeEle = () => !gatoCai ? [partida.gato.x, partida.gato.alt, 1] : [gatoCai.chao ? gatoCai.x : 38 * Math.sign(gatoCai.vx), 0, gatoCai.chao ? gatoCai.foge : Math.sign(gatoCai.vx)];
function olhaEle(k) {
  if (!oFim) return; const l = oFim, [x, a, lado] = ondeEle(), e = G ? G.z / z : 1; let sx = (l.xF + F.larg + (l.larg - F.larg) / 2) * e, sy = Math.floor((l.yF - 54) * e) - 1;
  if (!G && W > 170) { const de = l.xF + l.larg + 21; sx = Math.min(W - 21, de + (lado > 0 ? 38 : 0)); sy = PE; }
  cx += (x + W / 2 - sx - cx) * k; cam += (sy - PE + a - cam) * k;
}

 
const X = x => Math.round(W / 2 + x - cx), Y = a => Math.round(PE + cam - a);
function fundo() {
  const f = img['fundo-' + hora], y0 = Y(0) - FUNDO.chao, x0 = X(0) - FUNDO.x; const de = Math.max(0, -y0), ate = Math.min(f.height, H - y0); if (y0 > 0) q.drawImage(f, 0, 0, f.width, 1, x0, 0, f.width, y0); if (ate > de) q.drawImage(f, 0, de, f.width, ate - de, x0, y0 + de, f.width, ate - de); if (y0 + f.height < H) q.drawImage(f, 0, f.height - 1, f.width, 1, x0, y0 + f.height, f.width, H - y0 - f.height);
  if (x0 > 0) q.drawImage(cena, x0, 0, 1, H, 0, 0, x0, H); if (x0 + f.width < W) q.drawImage(cena, x0 + f.width - 1, 0, 1, H, x0 + f.width, 0, W - x0 - f.width, H);
  furos.forEach((u, i) => { if (u) buraco(f, y0, i, u); }); 
}
 
const QUEBROU = [
  { e: 21, d: 25, tabua: '#8e6248', corte: '#c49468', escuro: '#4a2e24', dentes: [2, 0, 3, 1, 4, 2, 0, 1, 3, 1, 2, 0], lascas: [[-26, 4, -.5, 6], [27, 6, .4, 5]] },
  { e: 24, d: 20, tabua: '#c8694a', corte: '#dd8560', escuro: '#5c3c2e', dentes: [6, 6, 5, 4, 5, 5, 3, 2, 3, 4, 3, 1, 1, 2, 2, 0, 1, 0, 1, 1, 0, 0, 1, 0], lascas: [[-34, 2, -.5, 6], [26, 3, .5, 6]] },
];
function buraco(f, y0, i, u) {
  const [a, b] = i ? FUNDO.telha : FUNDO.laje, B = QUEBROU[i], y = y0 + a, h = b - a, x = X(u.x); if (y > H || y + h < -8) return;
  const cima = i ? 13 : 4, baixoDe = i ? h : 8, copia = (j, de) => { const [l, r] = [B.e + B.dentes[j], B.d + B.dentes[(j * 5 + 3) % h] - (i && j > 10 ? 2 : 0)]; de === null ? R(naCasa(B.escuro), x - l, y + j, l + r, 1) : q.drawImage(f, FUNDO.x + Math.round(u.x) - l, de, l + r, 1, x - l, y + j, l + r, 1); if (j % 3 === 1) R(naCasa(B.corte), x - l - 1, y + j, 2, 1); if (j % 4 === 2) R(naCasa(B.corte), x + r - 1, y + j, 2, 1); };
  for (let j = 0; j < h; j++) copia(j, j < cima ? a - cima + j - (i ? 3 : 0) : j >= baixoDe ? b + j - baixoDe : null);
  for (const [dx, alt, tomba, w] of B.lascas) for (let k = 0; k < alt; k++) { const lx = x + dx + Math.round(k * tomba), ponta = k === alt - 1; R(naCasa(B.tabua), lx, y - 1 - k, w - ponta, 1); R(naCasa(ponta ? B.corte : B.escuro), ponta ? lx : lx + (tomba < 0 ? w - 1 : 0), y - 1 - k, ponta ? w - 1 : 1, 1); }
}
function desenhaGato(nome, x, a, estica = 0, giro = 0) {
  const f = quadroDe(nome, degrau(Math.min(a, partida.topo))), w = f.c.width, h = f.c.height, H1 = Math.round(h * (1 + estica)), W1 = Math.round(w * (1 - estica * .6)); if (!giro) return void q.drawImage(f.c, X(x) + Math.round(f.dx * W1 / w), Y(a) - H1 + (f.pe - 235) + 1, W1, H1);
  q.save(); q.translate(X(x), Y(a) - 24); q.rotate(Math.round(giro / (Math.PI / 8)) * Math.PI / 8); q.drawImage(f.c, f.dx, -24); q.restore();
}
 
const doLado = n => virado && GATO.quadros[n + virado] ? n + virado : n;
function gatoAgora() {
  const G = partida.gato; if (gatoCai && gatoCai.chao) { const g = gatoCai, d = t - g.quando; if (!g.sentou) desenhaGato(Math.abs(g.giro) < Math.PI ? doLado('sentado-133') : 'sentado-133', g.x, g.a, 0, g.giro);  else desenhaGato('sentado-' + (d < .3 || d > .6 && t % 3 < .15 ? '13' : '12') + (1 + Math.floor(d / .8) % 3), g.x, 0, quieto.matches ? 0 : -amassa); return; } if (gatoCai) { if (!gatoCai.sentou) { if (gatoCai.t < .9) desenhaGato(doLado('sentado-133'), gatoCai.x, gatoCai.a, 0, gatoCai.giro); } else desenhaGato('sentado-' + (t % 3 < .15 ? '13' : '12') + '1', 38 * Math.sign(gatoCai.vx), 0); return; }
  const respira = 1 + Math.floor(t / 1.2) % 2, pisca = t % 3.7 < .14 ? 3 : 1, rabo = 1 + Math.floor(t / .8) % 3; let e = 0; if (G.noAr) e = G.vy > 60 ? .1 : G.vy < -90 ? .06 : 0; else if (amassa > 0) e = -.16 * amassa / .16; const v = partida.vem, piso = v && Math.abs(v.x - G.x) < v.w / 2 + 6 ? partida.topo + v.h : partida.topo; if (G.noAr && !quieto.matches && G.alt - piso > 8) desenhaGato(doLado(`pulo-${G.vy > 20 ? 'sobe' : 'desce'}-${rabo}`), G.x, G.alt); else desenhaGato(doLado(`sentado-${respira}${pisca}${rabo}`), G.x, G.alt, quieto.matches ? 0 : e);
}
function mostra() {
  const st = partida.estado(), sx = treme > 0 && !quieto.matches ? [1, -1, 1, 0][Math.floor(treme / .03) % 4] : 0; if (G) qGrossa.clearRect(0, 0, G.W, G.H); q.imageSmoothingEnabled = false; q.save(); q.translate(sx, 0); fundo();
  if (Y(0) < H + 20) { q.globalAlpha = .28; const n = partida.caixas[0], w = n ? n.w : 34; R('#1a0f12', X(n ? n.x : 0) - (w >> 1) - 5, Y(0) - 1, w + 10, 3); q.globalAlpha = 1; }
  const total = partida.caixas.length, onda = quieto.matches ? 0 : sacode * Math.sin(t * 22) * 2.4; partida.caixas.forEach((c, i) => { const y = Y(c.base + c.h); if (y > H || y + c.h < 0) return; const dx = Math.round(onda * Math.max(0, 1 - (total - 1 - i) / 6)); q.drawImage(desenhoCaixa(c.w, c.h, c.desenho, c.base), X(c.x) - (c.w >> 1) + dx, y); });
  const v = partida.vem; if (v && !gatoCai) { const perto = Math.min(1, (Regras.NUMEROS.longe - Math.abs(v.x - partida.gato.x)) / 12 + .2), x = X(v.x) - (v.w >> 1), y = Y(partida.topo + v.h); q.globalAlpha = Math.max(0, Math.min(1, perto)); q.drawImage(desenhoCaixa(v.w, v.h, v.desenho, partida.topo), x + (v.para && v.parou ? Math.round(Math.sin(t * 50)) : 0), y); if (!v.espera && !v.parou) for (let i = 0; i < 3; i++) R('#ffffff', v.lado > 0 ? x + v.w + 3 + i * 3 : x - 9 - i * 3, y + 4 + i * 4, 6 - i, 1); q.globalAlpha = 1; }
  if (gatoCai && (gatoCai.chao || gatoCai.t < 1.2)) { const c = gatoCai.caixa; q.save(); q.translate(X(c.x), Y(c.base + c.h / 2)); q.rotate(Math.round(c.r / (Math.PI / 8)) * Math.PI / 8); q.drawImage(desenhoCaixa(c.w, c.h, c.desenho, c.base), -(c.w >> 1), -(c.h >> 1)); q.restore(); }
  gatoAgora(); for (const p of pecas) R(naLuz(p.cor, degrau(p.a)), X(p.x), Y(p.a), p.lado, p.lado);
  const licao = ficha.ensinou || modo !== 'joga' ? 0 : 1; 
  if (letreiro && !G) placa(letreiro.s, X(partida.gato.x), Y(partida.gato.alt) - 66 - 36 * licao - Math.round(6 * Math.min(1, letreiro.t * 5)), letreiro.cor); q.restore(); const M = Math.round(W / 2); if (G && modo === 'joga' && v && v.espera) q.drawImage(DEDO, M + 24, PE - 34 + (Math.floor(t * 4) % 2) * 3);
  naGrossa(() => { if (G && letreiro) Deitado.aviso(G, letreiro.s, -1, alto + 46 + 22 * licao - Math.round(3 * Math.min(1, letreiro.t * 5)), letreiro.cor);
  if (modo === 'joga') { if (v && v.espera) { if (G) Deitado.aviso(G, 'Toque para pular', -1, alto + 46); else { placa('Toque para pular', M, Y(partida.topo) - 84); q.drawImage(DEDO, M + 24, PE - 34 + (Math.floor(t * 4) % 2) * 3); } } }
  else if (modo !== 'fim' && G) { if (FASE) Fase.abertura(0, 0, '', G); else Letra.nome(q, 'caixa-em-caixa', G.esq[2], alto + 38); for (const f of filas()) desenhaFila(f, G.esq[0], G.esq[1], alto + 84); if (!FASE || !ficha.ensinou) Deitado.dica(G, `Pule na hora certa e a caixa entra embaixo ${ATUAL.ela ? 'dela' : 'dele'}.${FASE ? '' : ' Até onde a pilha vai?'}`); Deitado.convite(G); }
  else if (modo !== 'fim' && FASE) { Fase.abertura(M, alto + 34, ficha.ensinou ? '' : `Pule na hora certa e a caixa entra embaixo ${ATUAL.ela ? 'dela' : 'dele'}.`); convite(M); }
  else if (modo !== 'fim') { Letra.nome(q, 'caixa-em-caixa', M, alto + 36); const fs = filas(); if (fs.length) for (const f of fs) desenhaFila(f, M - 62, 124, alto + 78); else { const l = quebraLinha(`Pule na hora certa e a caixa entra embaixo ${ATUAL.ela ? 'dela' : 'dele'}. Até onde a pilha vai?`, 112), y = alto + 82; q.globalAlpha = .8; RR(ESC, M - 62, y - 4, 124, l.length * 11 + 5); q.globalAlpha = 1; l.forEach((s, i) => centro(s, M, y + i * 11, OSSO)); } convite(M); }
  else desenhaFim();
  hud(st); Parada.pinta(LETRAS, G ? G.W : W, G ? G.H : H, baixo, G); window.Toque?.pinta(q); });
  if (window.dedoDe) { const [x, y, a] = dedoDe; q.globalAlpha = a ? .85 : .35; q.fillStyle = '#fff'; q.beginPath(); q.arc(x, y, a ? 6 : 5, 0, 7); q.fill(); q.globalAlpha = 1; } g.imageSmoothingEnabled = false; g.drawImage(cena, 0, 0, W * z, H * z); if (G) g.drawImage(grossa, 0, 0, G.W * G.z, G.H * G.z); naGrossa(poeBotoes);
}
const SETA = ['...k.....', '..kk.....', '.kkkkkkkk', 'kkkkkkkkk', '.kkkkkkkk', '..kk.....', '...k.....'], ALTO = ['....k....', '...kk.k..', '.kkkk..k.', '.kkkk.k.k', '.kkkk..k.', '...kk.k..', '....k....'], MUDO = ['....k....', '...kk....', '.kkkk.k.k', '.kkkk..k.', '.kkkk.k.k', '...kk....', '....k....'];
let areas = {};
 
function desenhaFila(f, x, w, y) { const r = Premios.fila({ RR, escreve, mede, transparente: a => { q.globalAlpha = a; }, q: () => q }, { x, w, y, ops: f.ops, atual: f.atual, dedo: 44 * d / z }); for (const k in r.areas) areas[`op:${f.id}:${k}`] = r.areas[k]; return r.y; }
function hud(e) {
  const fim = G && modo === 'fim' && oFim, x = fim ? fim.xF + 4 : G ? G.E : Math.round((W - 124) / 2), xs = fim ? fim.xF + 31 : G ? G.D - 17 : x + 107, wc = G ? G.conta : 84, xm = x + 20 + (wc >> 1), conta = modo !== 'fim' && !(G && FASE && modo !== 'joga'), y = alto + 3; q.globalAlpha = .78; RR(ESC, x, y, 17, 15); RR(ESC, xs, y, 17, 15); if (conta) RR(ESC, x + 20, y, wc, 15); q.globalAlpha = 1;
  if (!conta) ; else if (FASE) Fase.contador(x + 20, y + 1, wc, modo === 'joga' ? e : null); else if (modo === 'joga') centro(e.n === 1 ? '1 caixa' : e.n + ' caixas', xm, y + 4, e.n > recorde0 && recorde0 ? LUZ : OSSO); else centro(ficha.recorde ? 'Recorde: ' + ficha.recorde : 'Sem recorde', xm, y + 4, OSSO);
  q.fillStyle = OSSO; SETA.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(x + 4 + i, y + 4 + j, 1, 1); })); areas.volta = [x, y, 17, 15]; (GRAVAR ? ALTO : Aparelho.icone(ALTO, MUDO, 5)).forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(xs + 4 + i, y + 4 + j, 1, 1); })); areas.som = [xs, y, 17, 15];
}
const placa = (s, cx, y, cor = OSSO, p = 1) => { const w = mede(s) * p + 8; q.globalAlpha = .8; RR(ESC, Math.round(cx - w / 2), y - 4, w, 7 * p + 8); q.globalAlpha = 1; centro(s, cx, y, cor, p); };
const DEDO = desenhada(['..kkk....', '.kwwwk...', '.kwwwk...', '.kwwwk...', '.kwwwkkk.', '.kwwwwwwk', 'kkwwwwwwk', 'kwwwwwwwk', 'kwwwwwwwk', '.kwwwwwwk', '.kwwwwwk.', '..kwwwwk.', '..kkkkkk.'], { k: ESC, w: OSSO });
function convite(M) { const s = 'Toque para começar', w = mede(s) + 16, yy = H - baixo - 27; RR(AZUL, M - (w >> 1), yy, w, 20); RR(VINHO, M - (w >> 1) + 1, yy + 1, w - 2, 18); centro(s, M, yy + 6, OSSO); }
function fimDaFase() {
  const r = resultado, l = oFim = Fase.painel({ ...(G || { W, H, alto, baixo }), G, orelha: F.alt, toque: Math.ceil(44 * d / z), vao: VAO, ms: tFim, quieto: quieto.matches, recorde: r.novo ? ['n', `${r.n} ${r.n === 1 ? 'caixa' : 'caixas'}`] : null, nivel: null }); if (!G && W > 170) l.xF = Math.min(l.xF, W - l.larg - 41); falaDoFim(l.yF, l.xF, l.larg); Object.assign(areas, l.areas); B.quarto.setAttribute('aria-label', Fase.segundo().join(' '));
}
function desenhaFim() {
  if (FASE) return fimDaFase();
  const r = resultado, u = Math.min(1, tFim / 300), fa = window.Fim?.alto() || 0, estreita = !G && W <= 170, fundoB = H - Math.min(baixo, Math.ceil(20 * d / z)) - 24, junta = estreita && fundoB - 59 - alto - 20 - 92 - fa < VAO, linha = junta ? 11 : 12, A = (junta ? 86 : 92) + fa, o = G && Deitado.fim(G, A), x = o ? o.x : Math.round((W - 124) / 2), util = H - alto - baixo, sobra = Math.max(0, util - 200 - fa), y = o ? o.y : alto + (estreita ? 19 + Math.round(Math.max(0, fundoB - 59 - alto - 20 - A - VAO) * .3) : 20 + Math.round(sobra * .35)) + (quieto.matches ? 0 : Math.round((1 - u) ** 3 * 50)); q.globalAlpha = .45 * u; R(ESC, 0, 0, W, H); q.globalAlpha = 1; RR(OSSO, x, y, 124, A); R(VINHO, x + 1, y + A, 122, 1); centro('Entrega concluída', x + 62, y + 6, VINHO);
  const n = String(Math.round(r.n * Math.min(1, tFim / 600))), s = r.n === 1 ? 'caixa' : 'caixas', w = Letra.mede(n) + 5 + mede(s); Letra.escreve(q, n, x + 62 - (w >> 1), y + 24, ESC); escreve(s, x + 62 - (w >> 1) + Letra.mede(n) + 5, y + 31, ESC); if (r.novo && tFim > 600) { const k = mede('recorde') + 5; RR(VINHO, x + 117 - k, y + 19, k, 11); escreve('recorde', x + 120 - k, y + 21, OSSO); }
  R(AZUL, x + 6, y + 48, 112, 1); [['Altura', r.lugar], ['Encaixes', String(r.encaixes)], ...(ficha.recorde ? [['Recorde', String(ficha.recorde)]] : [])].forEach(([a, b], i) => { escreve(a, x + 7, y + (junta ? 52 : 54) + i * linha, ESC); escreve(b, x + 117 - mede(b), y + (junta ? 52 : 54) + i * linha, i ? ESC : VINHO); });
  window.Fim?.faixa(x, y + A - fa, 124, tFim); const yF = o ? o.yF : estreita ? Math.min(fundoB - 5, alto + 19 + A + VAO + 56 + Math.round(Math.max(0, fundoB - 59 - alto - 20 - A - VAO) * .7)) : y + A + 5 + F.alt, C = W > 170 ? 130 : W, xF = o ? o.xF : estreita ? 0 : Math.min(x - 3, W - C - 41); oFim = { ...o, xF, yF, larg: C, painel: [x, y, 124, A + 1] }; falaDoFim(yF, xF, C); const yB = yF + 5; [['novo', ['De novo'], true], ['quarto', ['Voltar ao', 'quarto'], false]].map(([k, l, forte]) => [k, l, ...(forte ? [VINHO, OSSO] : [OSSO, ESC])]).forEach(([k, l, c, tt], i) => { const a = (o ? o.xB : x) + i * 63; RR(AZUL, a, yB, 61, 24); RR(c, a + 1, yB + 1, 59, 22); l.forEach((s, j) => centro(s, a + 30, yB + (l.length === 1 ? 8 : 3 + j * 10), tt)); areas[k] = [a, yB, 61, 24]; });
}

 
const naHora = e => { const n = performance.now(), a = e.timeStamp; return a > 0 && a <= n && n - a < 100 ? a : n; };
 
let quemAbre = null;
addEventListener('pointerdown', e => { if (e.button > 0 || e.target.closest?.('button')) return; e.preventDefault(); if (modo === 'abre') { quemAbre ??= e.pointerId; return; } toca(); }); const comecou = e => { if (e.pointerId !== quemAbre) return; quemAbre = null; if (e.type === 'pointerup' && modo === 'abre' && !e.target.closest?.('button')) comeca(); }; addEventListener('pointerup', comecou); addEventListener('pointercancel', comecou); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if (e.repeat || e.target.closest?.('button') || ![' ', 'Enter', 'ArrowUp'].includes(e.key)) return; if (modo === 'abre') comeca(); else toca(); });
 
const B = {}; function faz(k, nome, f) { const b = B[k] = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', nome); b.onclick = f; b.addEventListener('pointerdown', () => window.Toque?.aperta(areas[k])); $('botoes').append(b); }
const proQuarto = () => window.Passagem ? Passagem.vai('../../jogo/') : location.href = '../../jogo/', adiante = () => { if (!(FASE && modo === 'fim' && Fase.vai())) proQuarto(); }; 
faz('volta', 'Voltar ao quarto', proQuarto); faz('som', 'Som', () => { if (!Aparelho.soLiga()) Sons.mudo(!Sons.mudo()); postos = ''; }); faz('novo', 'De novo', () => comeca()); faz('quarto', 'Voltar ao quarto', adiante);
function poeBotoes() {
  const k = [modo, W, H, z, modo === 'fim' && tFim > 320, String(areas.novo)].join(); if (k === postos) return; postos = k;
  for (const n in B) { const a = areas[n], op = n.startsWith('op:'), fora = !a || op && modo !== 'abre' || (n === 'novo' || n === 'quarto') && (modo !== 'fim' || tFim < 320); B[n].hidden = fora; if (fora) continue; if (op) { Object.assign(B[n].style, { left: a[0] * z / d + 'px', top: a[1] * z / d + 'px', width: a[2] * z / d + 'px', height: a[3] * z / d + 'px' }); B[n].setAttribute('aria-pressed', n.endsWith(':' + filas().find(f => n.startsWith(`op:${f.id}:`)).atual)); continue; } const topo = n === 'som' || n === 'volta', cresce = topo ? Math.max(3, Math.ceil(44 * d / z - a[3] - 3)) : 1; const lado44 = topo ? Math.max(0, Math.ceil((44 * d / z - a[2]) / 2)) : 0; Object.assign(B[n].style, { left: Math.max(0, a[0] - lado44) * z / d + 'px', top: Math.max(0, a[1] - 3) * z / d + 'px', width: (a[2] + 2 * lado44) * z / d + 'px', height: (a[3] + 3 + cresce) * z / d + 'px' }); if (n === 'som') B[n].setAttribute('aria-pressed', !Sons.mudo()); }
}
addEventListener('resize', () => { if (!window.pronto) return; medir(); mostra(); }); Parada.liga({ joga: () => modo === 'joga' && !gatoCai, respira: ms => partida.recua(ms / 1000) });
carregar.then(() => {
  for (const f of filas()) for (const o of f.ops) faz(`op:${f.id}:${o.id}`, f.diz + o.nome, () => escolhe(o.id));
  medir(); abre(); Sons.adianta(EFEITOS); mostra(); window.pronto = true; window.Passagem?.abre(); if (GRAVAR) { window.passoDe = (s, ms, cego) => { manual = s; anda(ms); if (!cego) mostra(); }; return; }
  let ant = null; const roda = a => { let ms = Math.min(Sossego.calmo ? 100 : 50, ant === null ? 0 : a - ant); if (!Parada.passo(ms)) { if (ms > 50) { anda(50); ms -= 50; } anda(ms); } ant = a; mostra(); Sossego.pede(roda, modo === 'abre' || Parada.espera); }; requestAnimationFrame(roda);
}, deNovo);
