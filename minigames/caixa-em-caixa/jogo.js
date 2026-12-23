const busca = new URLSearchParams(location.search), $ = id => document.getElementById(id), GRAVAR = busca.has('gravar'), tela = $('tela'), g = tela.getContext('2d');
const novaTela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, cena = novaTela(1, 1), q = cena.getContext('2d');
let semente = +busca.get('gravar') || 3; const sorte = GRAVAR ? () => { semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } : Math.random;
const quieto = matchMedia('(prefers-reduced-motion: reduce)'), ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', LUZ = '#f7d08a';

 
const CHAVE = 'caixa-em-caixa:rajado'; let ficha; { let g0 = null; try { if (busca.get('zerar') === '1') localStorage.removeItem(CHAVE); g0 = JSON.parse(localStorage.getItem(CHAVE)); } catch { } ficha = Regras.novaFicha(g0); }
const guarda = () => { try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch { } };

 
let W = 130, H = 282, z = 1, d = 1, alto = 0, baixo = 0, PE = 208, postos = '';
function medir() {
  d = window.devicePixelRatio || 1; const w = Math.round(innerWidth * d), h = Math.round(innerHeight * d); z = Math.max(1, w / h < .8 ? Math.min(Math.floor(h / 256), Math.floor(w / 129)) : Math.floor(h / 256)); W = Math.ceil(w / z); H = Math.ceil(h / z);
  tela.width = w; tela.height = h; tela.style.width = w / d + 'px'; tela.style.height = h / d + 'px'; cena.width = W; cena.height = H; alto = Math.ceil($('topo').offsetHeight * d / z); baixo = Math.ceil($('base').offsetHeight * d / z); PE = Math.round(H * .74); postos = ''; 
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
function quebraLinha(frase, cabe) { const l = []; let a = ''; for (const w of frase.split(' ')) { if (a && mede(a + ' ' + w) > cabe) { l.push(a); a = w; } else a = a ? a + ' ' + w : w; } l.push(a); return l; }
if (ATUAL.rosto) DADOS.rosto = ATUAL.rosto; $('tela').setAttribute('aria-label', `${ATUAL.nome} numa pilha de caixas de papelão que cresce`);
const F = DADOS.rosto, rosto = {}; { const pinta = linhas => { const c = novaTela(F.larg, linhas.length), p = c.getContext('2d'); linhas.forEach((l, y) => [...l].forEach((v, x) => { if (v !== '.') { p.fillStyle = F.cor[v]; p.fillRect(x, y, 1, 1); } })); return c; }; for (const k in F.camadas) rosto[k] = pinta(F.camadas[k]); for (const k in F.desdem) rosto[k] = pinta(F.desdem[k]); }
let fala = null;
function diz(frase) { const tempos = Sons.temposDe(frase).map(s => s * 1000); fala = { frase, tempos, t: 0, fim: tempos.at(-1), boca: 0, troca: 0, piscar: 2600 }; som('fala', frase); $('lido').textContent = frase; }
function andaFala(ms) { const f = fala; if (!f) return; f.t += ms; const k = f.tempos.filter(s => s <= f.t).length, c = f.frase[k - 1]; if (f.t >= f.fim || !k || '.?!,;:'.includes(c)) f.boca = 0; else if (f.t >= f.troca) { let b = [1, 2, 2, 1, 0, 2, 1][sorte() * 7 | 0]; if (b === f.boca) b = f.boca === 2 ? 1 : 2; f.boca = b; f.troca = f.t + 80 + sorte() * 50; } }
function caixaFala(y1, x0, w) {
  const f = fala, y0 = y1 - 54, m = x0 + F.larg; R(AZUL, x0, y0, w, 55); R(VINHO, x0, y1 + 1, w, 1); R(OSSO, m + 1, y0 + 1, x0 + w - m - 1, 53); R('#a9bcc0', x0, y0 + 1, m - x0, 53); R('#ccd8d2', x0, y0 + 1, m - x0, 3); if (w < W) { R(AZUL, x0, y0, 1, 55); R(AZUL, x0 + w - 1, y0, 1, 55); }
  const e = f ? f.t - f.piscar : -1, olhos = e < 0 ? 1 : e < 80 ? 2 : e < 200 ? 3 : e < 290 ? 2 : (f.piscar = f.t + 2400 + sorte() * 2600, 1);
  for (const c of [rosto['orelha-esquerda-1'], rosto['orelha-direita-1'], rosto.cabeca, rosto[f && f.boca ? `boca-2-${f.boca === 1 ? 'meio' : 'aberta'}` : 'boca-fechada'], rosto['olhos-' + olhos]]) if (c) q.drawImage(c, x0, y1 - F.alt);
  if (!f) return; const linhas = quebraLinha(f.frase, x0 + w - m - 7), n = f.tempos.filter(s => s <= f.t).length; let y = y0 + Math.round((55 - (linhas.length * 12 - 5)) / 2) + 1, i = 0; q.fillStyle = ESC; for (const l of linhas) { let x = m + 4; for (const c of l) { if (i++ >= n) return; letraEm(c, x, y); x += larg(c); } i++; y += 12; }
}

const img = {}, figuraDe = (n, vez = 0) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { img[n] = i; ok(); }; i.onerror = no; i.src = n + '.png?v=' + VERSAO + (vez ? '.' + vez : ''); }).catch(e => { if (vez === 4) throw e; return new Promise(r => setTimeout(r, 200 * 2 ** vez)).then(() => figuraDe(n, vez + 1)); });
function desenhada(l, cor) { const c = novaTela(l[0].length, l.length), p = c.getContext('2d'); l.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { p.fillStyle = cor[v]; p.fillRect(i, j, 1, 1); } })); return c; }

 
const HORAS = ['dia', 'tarde', 'noite'], FUNDO = { x: 249, chao: 1234, laje: [988, 1000], telha: [896, 920] }; let hora = '';
function sorteiaHora() { const p = busca.get('hora'); if (HORAS.includes(p)) return p; if (GRAVAR) return 'dia'; const l = HORAS.filter(n => n !== hora); return l[Math.random() * l.length | 0]; }
const carregar = figuraDe('fundo-' + (hora = sorteiaHora()));
 
const quadros = {}, GATO = ATUAL.gato || GATOS.rajado; function quadroDe(n) { if (quadros[n]) return quadros[n]; const f = GATO.quadros[n], c = desenhada(f.linhas, GATO.cor); return quadros[n] = { c, pe: f.y + f.linhas.length, dx: f.x - 70 }; } 
 
const PAPEL = [['#c99a63', '#dcb27c', '#a87a48', '#5a3a24'], ['#c08c58', '#d6a570', '#9c6c40', '#4e3222'], ['#d3a872', '#e6c08c', '#b08452', '#5e3e28'], ['#b98a5c', '#cfa274', '#966a42', '#4a3020']], caixasProntas = {};
function desenhoCaixa(w, h, i) {
  const k = [w, h, i].join(); if (caixasProntas[k]) return caixasProntas[k]; const c = novaTela(w, h + 1), p = c.getContext('2d'), [m, l, s, b] = PAPEL[i], r = (cor, x, y, a, e) => { p.fillStyle = cor; p.fillRect(x, y, a, e); };
  r(b, 0, 0, w, h); r(m, 1, 1, w - 2, h - 2); r(l, 1, 1, w - 2, 2); r(s, 1, h - 3, w - 2, 2); r(s, 1, 3, 2, h - 5); r(s, 1, 3, w - 2, 1); r('#ecd6a4', (w >> 1) - 3, 1, 6, 5); r('#cfb27e', (w >> 1) - 3, 5, 6, 1); 
  const y = h - 9, dir = w - 13; p.fillStyle = b;
  if (i === 0) ['.###..#', '#####.#', '#.#####', '#####.#', '.###..#'].forEach((t, j) => [...t].forEach((v, x) => { if (v === '#') p.fillRect(dir + x, y + j, 1, 1); })); 
  if (i === 1) ['.#...#.', '###.###', '.#...#.', '.#...#.', '#######'].forEach((t, j) => [...t].forEach((v, x) => { if (v === '#') p.fillRect(5 + x, y + j, 1, 1); })); 
  if (i === 2) { r('#eaeadb', 5, y - 1, 11, 6); r('#8b6b52', 6, y, 7, 1); r('#8b6b52', 6, y + 2, 9, 1); r('#c24b3e', 13, y, 2, 1); } 
  if (i === 3) ['#.#.#', '.....', '.###.', '#####', '.#.#.'].forEach((t, j) => [...t].forEach((v, x) => { if (v === '#') p.fillRect(dir + 1 + x, y + j, 1, 1); })); 
  return caixasProntas[k] = c;
}

 
const EFEITOS = ['pulo', 'caixa', 'encaixa-1', 'encaixa-2', 'encaixa-3', 'encaixa-4', 'encaixa-5', 'tombo', 'forro', 'nivel'], caderno = []; let manual = 0;
function som(nome, o) { if (GRAVAR) { caderno.push([manual, nome, o]); return; } if (nome === 'fala') Sons.fala(o, { gato: ATUAL.voz, cara: 'desdem' }); else Sons.toca(nome, o); }

 
let modo = 'abre', partida = null, cam = 0, cx = 0, tFim = 0, pecas = [], letreiro = null, treme = 0, sacode = 0, amassa = 0, gatoCai = null, furos = [], recorde0 = 0, resultado = null, t = 0;
const entre = (a, b) => a + (b - a) * sorte(), po = (n, x, a, cores, f = 60) => { for (let i = 0; i < n; i++) pecas.push({ cor: cores[i % cores.length], x: x + entre(-20, 20), a, vx: entre(-f, f), va: entre(5, f), t: 0, vida: entre(.35, .7), lado: 1 + (sorte() * 2 | 0) }); };
function abre() { modo = 'abre'; partida = Regras.Partida({ ensina: !ficha.ensinou }, sorte); cam = cx = 0; pecas = []; furos = []; letreiro = null; fala = null; gatoCai = null; postos = ''; $('lido').textContent = 'Caixa em caixa. Toque para começar.'; }
async function comeca() {
  if (modo === 'carrega') return; const era = modo; modo = 'carrega'; Sons.liga(); if (era === 'fim' && !GRAVAR) { const n = sorteiaHora(); await figuraDe('fundo-' + n).then(() => { hora = n; }, () => { }); }
  abre(); modo = 'joga'; recorde0 = ficha.recorde; $('lido').textContent = ''; Sons.musica(true, { volume: .8 });
}
const avisa = (s, cor = OSSO) => { letreiro = { s, cor, t: 0 }; };
function toca() { if (modo === 'joga' && !partida.estado().fim) partida.toca(); }
function eventos() {
  for (const e of partida.eventos()) {
    if (e.tipo === 'pula') { som('pulo'); amassa = -.16; po(4, partida.gato.x, partida.topo, ['#eadfc8', '#cdbfa4'], 30); }
    if (e.tipo === 'chao') { amassa = .14; }
    if (e.tipo === 'pousa') {
      const c = e.caixa; amassa = .16; po(8, c.x, partida.topo - c.h, ['#eadfc8', '#cdbfa4', '#fff6e0']); sacode = Math.min(1, Math.abs(e.dif) / 10); som(e.certo ? 'encaixa-' + Math.min(5, e.seguidos) : 'caixa'); if (e.certo) { som('caixa', { volume: .6 }); if (e.seguidos > 1) avisa(e.seguidos + ' encaixes!', LUZ); else avisa('Encaixou!', LUZ); }
      const lugar = Regras.lugarDe(partida.topo), antes = Regras.lugarDe(partida.topo - c.h); if (lugar !== antes) avisa(lugar[0].toUpperCase() + lugar.slice(1) + '!', '#ffffff');
      for (const [i, a] of [[0, 234], [1, 314]]) if (!furos[i] && partida.topo + 40 > a) { furos[i] = { x: partida.gato.x }; treme = .3; som('forro'); po(26, partida.gato.x, a, i ? ['#c8694a', '#7e3c30', '#dd8560'] : ['#8e6248', '#5c3c2e', '#eadfc8'], 90); }
      if (e.n > ficha.recorde) { ficha.recorde = e.n; } ficha.encaixes += e.certo ? 1 : 0; guarda();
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
  if (modo === 'fim') { tFim += ms; if (!resultado.falou && tFim > 700) { resultado.falou = true; if (resultado.novo) som('nivel'); const l = resultado.novo ? Regras.FALAS_RECORDE : Regras.FALAS; diz(l[sorte() * l.length | 0]); } }
}
function acaba() { const e = partida.estado(); modo = 'fim'; tFim = 0; fala = null; postos = ''; ficha.partidas++; if (e.n >= 2) ficha.ensinou = true; guarda(); resultado = { ...e, novo: e.n > recorde0, falou: false }; $('lido').textContent = `Pilha de ${e.n} ${e.n === 1 ? 'caixa' : 'caixas'}, ${resultado.novo ? 'recorde' : 'recorde ' + ficha.recorde}. Altura: ${e.lugar}.`; }

 
const X = x => Math.round(W / 2 + x - cx), Y = a => Math.round(PE + cam - a);
function fundo() {
  const f = img['fundo-' + hora], y0 = Y(0) - FUNDO.chao, x0 = X(0) - FUNDO.x; const de = Math.max(0, -y0), ate = Math.min(f.height, H - y0); if (y0 > 0) q.drawImage(f, 0, 0, f.width, 1, x0, 0, f.width, y0); if (ate > de) q.drawImage(f, 0, de, f.width, ate - de, x0, y0 + de, f.width, ate - de); if (y0 + f.height < H) q.drawImage(f, 0, f.height - 1, f.width, 1, x0, y0 + f.height, f.width, H - y0 - f.height);
  if (x0 > 0) q.drawImage(cena, x0, 0, 1, H, 0, 0, x0, H); if (x0 + f.width < W) q.drawImage(cena, x0 + f.width - 1, 0, 1, H, x0 + f.width, 0, W - x0 - f.width, H);
  furos.forEach((u, i) => { if (!u) return; const [a, b] = i ? FUNDO.telha : FUNDO.laje, y = y0 + a - (i ? 2 : 0), h = b - a + (i ? 4 : 0), x = X(u.x); if (y > H || y + h < 0) return; for (let j = 0; j < h; j++) { const e = 27 + ((j * 7 + i * 3) % 5) - 2, w = 27 + ((j * 5 + 2) % 6) - 2; R(i ? '#2c1c22' : '#2a1a16', x - e, y + j, e + w, 1); R(i ? '#f0a07a' : '#c49468', x - e - 1, y + j, 1, 1); R(i ? '#f0a07a' : '#c49468', x + w, y + j, 1, 1); } }); 
}
function desenhaGato(nome, x, a, estica = 0, giro = 0) {
  const f = quadroDe(nome), w = f.c.width, h = f.c.height, H1 = Math.round(h * (1 + estica)), W1 = Math.round(w * (1 - estica * .6)); if (!giro) return void q.drawImage(f.c, X(x) + Math.round(f.dx * W1 / w), Y(a) - H1 + (f.pe - 235) + 1, W1, H1);
  q.save(); q.translate(X(x), Y(a) - 24); q.rotate(Math.round(giro / (Math.PI / 8)) * Math.PI / 8); q.drawImage(f.c, f.dx, -24); q.restore();
}
function gatoAgora() {
  const G = partida.gato; if (gatoCai && gatoCai.chao) { const g = gatoCai, d = t - g.quando; if (!g.sentou) desenhaGato('sentado-133', g.x, g.a, 0, g.giro); else desenhaGato('sentado-' + (d < .3 || d > .6 && t % 3 < .15 ? '13' : '12') + (1 + Math.floor(d / .8) % 3), g.x, 0, quieto.matches ? 0 : -amassa); return; } if (gatoCai) { if (!gatoCai.sentou) { if (gatoCai.t < .9) desenhaGato('sentado-133', gatoCai.x, gatoCai.a, 0, gatoCai.giro); } else desenhaGato('sentado-' + (t % 3 < .15 ? '13' : '12') + '1', 38 * Math.sign(gatoCai.vx), 0); return; }
  const respira = 1 + Math.floor(t / 1.2) % 2, pisca = t % 3.7 < .14 ? 3 : 1, rabo = 1 + Math.floor(t / .8) % 3; let e = 0; if (G.noAr) e = G.vy > 60 ? .1 : G.vy < -90 ? .06 : 0; else if (amassa > 0) e = -.16 * amassa / .16; desenhaGato(`sentado-${respira}${pisca}${rabo}`, G.x, G.alt, quieto.matches ? 0 : e);
}
function mostra() {
  const st = partida.estado(), sx = treme > 0 && !quieto.matches ? [1, -1, 1, 0][Math.floor(treme / .03) % 4] : 0; q.imageSmoothingEnabled = false; q.save(); q.translate(sx, 0); fundo();
  if (Y(0) < H + 20) { q.globalAlpha = .28; const n = partida.caixas[0], w = n ? n.w : 34; R('#1a0f12', X(n ? n.x : 0) - (w >> 1) - 5, Y(0) - 1, w + 10, 3); q.globalAlpha = 1; }
  const total = partida.caixas.length, onda = quieto.matches ? 0 : sacode * Math.sin(t * 22) * 2.4; partida.caixas.forEach((c, i) => { const y = Y(c.base + c.h); if (y > H || y + c.h < 0) return; const dx = Math.round(onda * Math.max(0, 1 - (total - 1 - i) / 6)); q.drawImage(desenhoCaixa(c.w, c.h, c.desenho), X(c.x) - (c.w >> 1) + dx, y); });
  const v = partida.vem; if (v && !gatoCai) { const perto = Math.min(1, (Regras.NUMEROS.longe - Math.abs(v.x - partida.gato.x)) / 12 + .2), x = X(v.x) - (v.w >> 1), y = Y(partida.topo + v.h); q.globalAlpha = Math.max(0, Math.min(1, perto)); q.drawImage(desenhoCaixa(v.w, v.h, v.desenho), x + (v.para && v.parou ? Math.round(Math.sin(t * 50)) : 0), y); if (!v.espera && !v.parou) for (let i = 0; i < 3; i++) R('#ffffff', v.lado > 0 ? x + v.w + 3 + i * 3 : x - 9 - i * 3, y + 4 + i * 4, 6 - i, 1); q.globalAlpha = 1; }
  if (gatoCai && (gatoCai.chao || gatoCai.t < 1.2)) { const c = gatoCai.caixa; q.save(); q.translate(X(c.x), Y(c.base + c.h / 2)); q.rotate(Math.round(c.r / (Math.PI / 8)) * Math.PI / 8); q.drawImage(desenhoCaixa(c.w, c.h, c.desenho), -(c.w >> 1), -(c.h >> 1)); q.restore(); }
  gatoAgora(); for (const p of pecas) R(p.cor, X(p.x), Y(p.a), p.lado, p.lado);
  if (letreiro) placa(letreiro.s, X(partida.gato.x), Y(partida.gato.alt) - 66 - Math.round(6 * Math.min(1, letreiro.t * 5)), letreiro.cor); q.restore(); const M = Math.round(W / 2);
  if (modo === 'joga') { if (v && v.espera) { placa('Toque para pular', M, Y(partida.topo) - 84); q.drawImage(DEDO, M + 24, PE - 34 + (Math.floor(t * 4) % 2) * 3); } }
  else if (modo !== 'fim') { placa('Caixa', M, alto + 34, LUZ, 2); placa('em caixa', M, alto + 56, LUZ, 2); const l = quebraLinha(`Pule na hora certa e a caixa entra embaixo ${ATUAL.ela ? 'dela' : 'dele'}. Até onde a pilha vai?`, 112), y = alto + 82; q.globalAlpha = .8; RR(ESC, M - 62, y - 4, 124, l.length * 11 + 5); q.globalAlpha = 1; l.forEach((s, i) => centro(s, M, y + i * 11, OSSO)); const s = 'Toque para começar', w = mede(s) + 16, yy = H - baixo - 27; RR(AZUL, M - (w >> 1), yy, w, 20); RR(VINHO, M - (w >> 1) + 1, yy + 1, w - 2, 18); centro(s, M, yy + 6, OSSO); }
  else desenhaFim();
  hud(st); if (window.dedoDe) { const [x, y, a] = dedoDe; q.globalAlpha = a ? .85 : .35; q.fillStyle = '#fff'; q.beginPath(); q.arc(x, y, a ? 6 : 5, 0, 7); q.fill(); q.globalAlpha = 1; } window.Toque?.pinta(q); g.imageSmoothingEnabled = false; g.drawImage(cena, 0, 0, W * z, H * z); poeBotoes();
}
const SETA = ['...k.....', '..kk.....', '.kkkkkkkk', 'kkkkkkkkk', '.kkkkkkkk', '..kk.....', '...k.....'], ALTO = ['....k....', '...kk.k..', '.kkkk..k.', '.kkkk.k.k', '.kkkk..k.', '...kk.k..', '....k....'], MUDO = ['....k....', '...kk....', '.kkkk.k.k', '.kkkk..k.', '.kkkk.k.k', '...kk....', '....k....'];
let areas = {};
function hud(e) {
  const x = Math.round((W - 124) / 2), y = alto + 3; q.globalAlpha = .78; RR(ESC, x, y, 17, 15); RR(ESC, x + 107, y, 17, 15); if (modo !== 'fim') RR(ESC, x + 20, y, 84, 15); q.globalAlpha = 1;
  if (modo === 'joga') centro(e.n === 1 ? '1 caixa' : e.n + ' caixas', x + 62, y + 4, e.n > recorde0 && recorde0 ? LUZ : OSSO); else if (modo !== 'fim') centro(ficha.recorde ? 'Recorde: ' + ficha.recorde : 'Sem recorde', x + 62, y + 4, OSSO);
  q.fillStyle = OSSO; SETA.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(x + 4 + i, y + 4 + j, 1, 1); })); areas.volta = [x, y, 17, 15]; (GRAVAR ? ALTO : Aparelho.icone(ALTO, MUDO, 5)).forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(x + 111 + i, y + 4 + j, 1, 1); })); areas.som = [x + 107, y, 17, 15];
}
const placa = (s, cx, y, cor = OSSO, p = 1) => { const w = mede(s) * p + 8; q.globalAlpha = .8; RR(ESC, Math.round(cx - w / 2), y - 4, w, 7 * p + 8); q.globalAlpha = 1; centro(s, cx, y, cor, p); };
const DEDO = desenhada(['..kkk....', '.kwwwk...', '.kwwwk...', '.kwwwk...', '.kwwwkkk.', '.kwwwwwwk', 'kkwwwwwwk', 'kwwwwwwwk', 'kwwwwwwwk', '.kwwwwwwk', '.kwwwwwk.', '..kwwwwk.', '..kkkkkk.'], { k: ESC, w: OSSO });
function desenhaFim() {
  const r = resultado, u = Math.min(1, tFim / 300), x = Math.round((W - 124) / 2), util = H - alto - baixo, y = alto + 22 + Math.round(Math.max(0, util - 220) * .35) + (quieto.matches ? 0 : Math.round((1 - u) ** 3 * 50)), A = 92; q.globalAlpha = .45 * u; R(ESC, 0, 0, W, H); q.globalAlpha = 1; RR(OSSO, x, y, 124, A); R(VINHO, x + 1, y + A, 122, 1); centro('Entrega concluída', x + 62, y + 6, VINHO);
  const n = String(Math.round(r.n * Math.min(1, tFim / 600))), s = r.n === 1 ? 'caixa' : 'caixas', w = mede(n) * 3 + 6 + mede(s); escreve(n, x + 62 - (w >> 1), y + 20, ESC, 3); escreve(s, x + 62 - (w >> 1) + mede(n) * 3 + 6, y + 34, ESC); if (r.novo && tFim > 600) { const k = mede('recorde') + 5; RR(VINHO, x + 117 - k, y + 19, k, 11); escreve('recorde', x + 120 - k, y + 21, OSSO); }
  R(AZUL, x + 6, y + 48, 112, 1); [['Altura', r.lugar], ['Encaixes', String(r.encaixes)], ['Recorde', String(ficha.recorde)]].forEach(([a, b], i) => { escreve(a, x + 7, y + 54 + i * 12, ESC); escreve(b, x + 117 - mede(b), y + 54 + i * 12, i ? ESC : VINHO); });
  const yF = y + A + 5 + F.alt, C = W > 170 ? 130 : W; caixaFala(yF, W > 170 ? x - 3 : 0, C); const yB = yF + 5; [['novo', ['De novo'], VINHO, OSSO], ['quarto', ['Voltar ao', 'quarto'], OSSO, ESC]].forEach(([k, l, c, tt], i) => { const a = x + i * 63; RR(AZUL, a, yB, 61, 24); RR(c, a + 1, yB + 1, 59, 22); l.forEach((s, j) => centro(s, a + 30, yB + (l.length === 1 ? 8 : 3 + j * 10), tt)); areas[k] = [a, yB, 61, 24]; });
}

 
const naHora = e => { const n = performance.now(), a = e.timeStamp; return a > 0 && a <= n && n - a < 100 ? a : n; };
 
let quemAbre = null;
addEventListener('pointerdown', e => { if (e.button > 0 || e.target.closest?.('button')) return; e.preventDefault(); if (modo === 'abre') { quemAbre ??= e.pointerId; return; } toca(); }); const comecou = e => { if (e.pointerId !== quemAbre) return; quemAbre = null; if (e.type === 'pointerup' && modo === 'abre' && !e.target.closest?.('button')) comeca(); }; addEventListener('pointerup', comecou); addEventListener('pointercancel', comecou); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if (e.repeat || e.target.closest?.('button') || ![' ', 'Enter', 'ArrowUp'].includes(e.key)) return; if (modo === 'abre') comeca(); else toca(); });
 
const B = {}; function faz(k, nome, f) { const b = B[k] = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', nome); b.onclick = f; b.addEventListener('pointerdown', () => window.Toque?.aperta(areas[k])); $('botoes').append(b); }
const aoQuarto = () => { window.Passagem ? Passagem.vai('../../jogo/') : location.href = '../../jogo/'; }; faz('volta', 'Voltar ao quarto', aoQuarto); faz('som', 'Som', () => { if (!Aparelho.soLiga()) Sons.mudo(!Sons.mudo()); postos = ''; }); faz('novo', 'De novo', () => comeca()); faz('quarto', 'Voltar ao quarto', aoQuarto);
function poeBotoes() {
  const k = [modo, W, H, z, modo === 'fim' && tFim > 320, String(areas.novo)].join(); if (k === postos) return; postos = k;
  for (const n in B) { const a = areas[n], fora = !a || (n === 'novo' || n === 'quarto') && (modo !== 'fim' || tFim < 320); B[n].hidden = fora; if (fora) continue; const topo = n === 'som' || n === 'volta', cresce = topo ? Math.max(3, Math.ceil(44 * d / z - a[3] - 3)) : 1; const lado44 = topo ? Math.max(0, Math.ceil((44 * d / z - a[2]) / 2)) : 0; Object.assign(B[n].style, { left: Math.max(0, a[0] - lado44) * z / d + 'px', top: Math.max(0, a[1] - 3) * z / d + 'px', width: (a[2] + 2 * lado44) * z / d + 'px', height: (a[3] + 3 + cresce) * z / d + 'px' }); if (n === 'som') B[n].setAttribute('aria-pressed', !Sons.mudo()); }
}
addEventListener('resize', () => { if (!window.pronto) return; medir(); mostra(); }); let escondida = false; document.addEventListener('visibilitychange', () => { escondida = document.hidden; });
carregar.then(() => {
  medir(); abre(); Sons.adianta(EFEITOS); mostra(); window.pronto = true; window.Passagem?.abre(); if (GRAVAR) { window.passoDe = (s, ms, cego) => { manual = s; anda(ms); if (!cego) mostra(); }; return; }
  let ant = null; const roda = a => { anda(Math.min(50, ant === null || escondida ? 0 : a - ant)); ant = a; mostra(); requestAnimationFrame(roda); }; requestAnimationFrame(roda);
}, deNovo);
