const busca = new URLSearchParams(location.search), $ = id => document.getElementById(id), GRAVAR = busca.has('gravar'), tela = $('tela'), g = tela.getContext('2d');
const novaTela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, cena = novaTela(1, 1), grossa = novaTela(1, 1), qCena = cena.getContext('2d'), qGrossa = grossa.getContext('2d'); let q = qCena;
let semente = +busca.get('gravar') || 3; const sorte = GRAVAR ? () => { semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } : Math.random;
const quieto = matchMedia('(prefers-reduced-motion: reduce)'), ATRASO = Math.max(-500, Math.min(1000, +busca.get('atraso') || 0)) / 1000;
const ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', LUZ = '#f7d08a';
const FASE = window.Fase?.atual || null; 
const CASA = busca.get('coisas') === 'casa'; if (CASA) Regras.usa('casa'); 

 
const CHAVE = 'quebra-tudo:rajado', TESTE = busca.has('ritmo'); let ficha; { let g0 = null; try { if (busca.get('zerar') === '1') localStorage.removeItem(CHAVE); g0 = JSON.parse(localStorage.getItem(CHAVE)); } catch { } ficha = Regras.novaFicha(g0); }
if (TESTE) { ficha.pontos = Regras.NUMEROS.niveis[Math.max(1, Math.min(Regras.NUMEROS.niveis.length, +busca.get('ritmo') | 0)) - 1]; ficha.ensinou = true; }
const guarda = () => { if (!TESTE) try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch { } };

 
 
let G = null; function naGrossa(f) { if (!G) return f(); const era = [q, W, H, alto, baixo, z]; q = qGrossa; ({ W, H, alto, baixo, z } = G); f(); [q, W, H, alto, baixo, z] = era; }
let W = 130, H = 282, z = 1, d = 1, ox = 0, oy = 0, alto = 0, baixo = 0, postos = '';
function medir() {
  if (!innerWidth || !innerHeight) return; 
  d = devicePixelRatio || 1; const w = Math.ceil(innerWidth * d), h = Math.ceil(innerHeight * d); z = Math.max(1, w / h < .8 ? Math.min(Math.floor(h / 256), Math.floor(w / 129)) : Math.floor(h / 256)); if (w / z > 170 && innerHeight >= 500) z = Math.max(1, Math.min(z, Math.floor((h - ($('topo').offsetHeight + $('base').offsetHeight) * d) / 258))); 
  W = Math.ceil(w / z); H = Math.ceil(h / z);
  tela.width = w; tela.height = h; tela.style.width = w / d + 'px'; tela.style.height = h / d + 'px'; cena.width = W; cena.height = H; ox = Math.round((W - 130) / 2); alto = Math.ceil($('topo').offsetHeight * d / z); baixo = Math.ceil($('base').offsetHeight * d / z);
  oy = H - 282 < 0 ? H - 282 : Math.round((H - 282) * .5); postos = ''; G = Deitado.mede(z, d); if (G) { grossa.width = G.W; grossa.height = G.H; } fazFundo();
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
if (ATUAL.rosto) DADOS.rosto = ATUAL.rosto; $('tela').setAttribute('aria-label', `Brinquedos vindo pela mesa, em duas pistas, e as patas ${ATUAL.ela ? 'da' : 'do'} ${ATUAL.nome}. O que vem no vermelho não é para bater`);
const F = DADOS.rosto, rosto = {}; { const pinta = linhas => { const c = novaTela(F.larg, linhas.length), p = c.getContext('2d'); linhas.forEach((l, y) => [...l].forEach((v, x) => { if (v !== '.') { p.fillStyle = F.cor[v]; p.fillRect(x, y, 1, 1); } })); return c; }; for (const k in F.camadas) rosto[k] = pinta(F.camadas[k]); for (const k in F.desdem) rosto[k] = pinta(F.desdem[k]); }
if (FASE) Fase.pincel({ R, RR, escreve, mede, quebra: quebraLinha, transparente: a => { q.globalAlpha = a; }, som: () => som('nivel') }); if (!GRAVAR) window.Fim?.pincel({ R, escreve, mede });
const LETRAS = { R, RR, escreve, mede, quebra: quebraLinha, transparente: a => { q.globalAlpha = a; } }; Deitado.pincel(LETRAS);
let fala = null;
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
 
 
const LUGARES = {
  noite: { mesa: ['#2a1a1c', '#7c4432', '#a8623f', '#4f2c28'], pano: ['#34505f', '#c9b487', '#2a4250'], luz: '#ffe3cb', anda: 95 },
  janela: { mesa: ['#3a2030', '#8a4a40', '#c07a58', '#5c3038'], pano: ['#4a4468', '#e0b890', '#3c3758'], luz: '#ffe6d8', anda: 95 },
  manha: { mesa: ['#4a2c28', '#a86a4a', '#d49a6c', '#7a4a38'], pano: ['#4a5c86', '#f3e6c4', '#3d4d72'], luz: '#ffffff', anda: 95 },
  cozinha: { mesa: ['#4a2c20', '#b47a4c', '#d9a468', '#84532f'], pano: ['#35566b', '#f0e0c0', '#2b4759'], luz: '#ffffff' },
  telhado: { mesa: ['#1c1428', '#5a3a4c', '#80566a', '#3a2438'], pano: ['#2f4a6e', '#d8bc8c', '#263c5c'], luz: '#ece2f4' },
  quintal: { mesa: ['#4a3022', '#a97248', '#d2a06c', '#7a4c30'], pano: ['#46527c', '#f3e6c4', '#3a4468'], luz: '#ffffff' },
  sofa: { mesa: ['#2c3c48', '#5f7f8c', '#86a5ae', '#456270'], pano: ['#5a4863', '#f0dcae', '#4b3b54'], luz: '#fff6ea' } }, NOMES_LUGAR = Object.keys(LUGARES);
let lugar = '', proximo = ''; const pedeLugar = FASE ? FASE.ajuste.fundo : busca.get('fundo') in LUGARES ? busca.get('fundo') : '';
 
const MESA = { noite: 'À noite', janela: 'Na janela', manha: 'De manhã', cozinha: 'Na cozinha', telhado: 'No telhado', quintal: 'No quintal', sofa: 'No sofá' }, SOLTO = !FASE && !GRAVAR && !!window.Premios, escolha = { lugar: '', so: '' };
const abertos = () => SOLTO ? NOMES_LUGAR.filter(n => n === 'noite' || Premios.tem('fundo:' + n)) : NOMES_LUGAR.filter(n => n !== 'manha' && n !== 'sofa');
function sorteiaLugar() { if (pedeLugar || GRAVAR) return pedeLugar || 'noite'; if (escolha.lugar) return escolha.lugar; let u = lugar; if (!u) try { u = localStorage.getItem('quebra-tudo:fundo'); } catch { } const t = abertos(), l = t.length > 1 ? t.filter(n => n !== u) : t; return l[Math.random() * l.length | 0]; }
const baixaLugar = n => img['fundo-' + n] ? Promise.resolve() : figuraDe('fundo-' + n);
function vaiPara(n) { lugar = n; try { if (!pedeLugar && !GRAVAR) localStorage.setItem('quebra-tudo:fundo', n); } catch { } if (ATUAL.pelo) img.patas = GatoAtual.pata(img.molde, ATUAL.pelo, { mul: [1, 3, 5].map(i => parseInt(LUGARES[n].luz.slice(i, i + 2), 16) / 255), meio: true }); else { const c = img.patas = novaTela(img.pata.width, img.pata.height), p = c.getContext('2d'); p.drawImage(img.pata, 0, 0); p.globalCompositeOperation = 'multiply'; p.fillStyle = LUGARES[n].luz; p.fillRect(0, 0, c.width, c.height); p.globalCompositeOperation = 'destination-in'; p.drawImage(img.pata, 0, 0); } proximo = sorteiaLugar(); }
async function abrePremios() {
  if (!SOLTO) return; await Premios.abre(); if (Premios.tem('fundo:escolhe')) escolha.lugar = Premios.le('quebra-tudo:mesa', abertos()); if (Premios.tem('quebra:peixe') && !CASA) escolha.so = Premios.le('quebra-tudo:so', ['peixe']);
  if (filas().length) await Premios.folha();
}
 
const brinde = l => (c, x, y, w, h) => { c.fillStyle = OSSO; c.fillRect(x, y, w, h); l.forEach((n, i) => { const f = MINI[n]; c.drawImage(f, Math.round(x + w * (i + .5) / l.length - f.width / 2), y + (h - f.height >> 1)); }); };
function filas() {
  if (!SOLTO) return []; const l = abertos(), r = [];
  if (Premios.tem('fundo:escolhe') && l.length > 1) r.push({ id: 'mesa', diz: 'Mesa: ', atual: escolha.lugar, ops: [{ id: '', nome: 'Sorteada', pinta: Premios.sorteada(l) }, ...l.map(n => ({ id: n, nome: MESA[n], pinta: Premios.lugar(n) }))] });
  if (Premios.tem('quebra:peixe') && !CASA) r.push({ id: 'so', diz: 'Brinquedos: ', atual: escolha.so, ops: [{ id: '', nome: 'Tudo', pinta: brinde(['ratinho', 'novelo']) }, { id: 'peixe', nome: 'Só peixinhos', pinta: brinde(['peixe']) }] });
  return r;
}
const trocaLugar = n => baixaLugar(n).then(() => { if (escolha.lugar === n && lugar !== n) { vaiPara(n); fazFundo(); } });
function escolhe(f, id) { if (modo !== 'abre') return; Premios.poe('quebra-tudo:' + f, id); postos = ''; if (f === 'so') { escolha.so = id; mostruario = fazMostruario(); return; } escolha.lugar = id; if (id) trocaLugar(id).catch(() => { }); else proximo = sorteiaLugar(); }
let abreLugar = ''; const carregar = abrePremios().then(() => baixaLugar(abreLugar = sorteiaLugar())).then(() => figuraDe(ATUAL.pelo ? 'molde' : 'pata')).then(() => { vaiPara(abreLugar); if (escolha.so) mostruario = fazMostruario(); }); 

 
const EFEITOS = [...Object.keys(Regras.COISAS), ...Object.keys(Regras.PROIBIDOS), 'mais', 'vazio', 'nivel'], caderno = []; let manual = 0;
function som(nome, o) { if (GRAVAR) { caderno.push([manual, nome, o]); return; } if (nome === 'fala') Sons.fala(o, { gato: ATUAL.voz, cara: 'desdem' }); else Sons.toca(nome, o); }
 
const musicas = {}; let musica = null; const baixa = (f, n = 0) => fetch(`som/arquivos/musica-${f + 1}.m4a?v=1`).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).catch(e => { if (n === 3) throw e; return new Promise(r => setTimeout(r, 500 * 2 ** n)).then(() => baixa(f, n + 1)); });
const pegaMusica = f => musicas[f] ||= baixa(f).then(b => new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 44100).decodeAudioData(b)).then(b => {
  const c = b.getChannelData(0), n = b.sampleRate / 2 | 0; let m = 0, i = 0; for (let k = 0; k < n; k++) m = Math.max(m, Math.abs(c[k])); while (Math.abs(c[i]) < m / 2) i++; b.zero = i / b.sampleRate; return b; }).catch(e => { delete musicas[f]; throw e; }); 
const nivelAgora = () => FASE ? FASE.ajuste.nivel : Regras.nivelDe(ficha.pontos), faixaAgora = () => Regras.faixaDe(nivelAgora()), musicaPronta = carregar.then(() => pegaMusica(faixaAgora())).then(b => { Sons.adianta(EFEITOS); return musica = b; }); musicaPronta.catch(() => { });
const rel = { ctx: null, base: 0, fonte: null, vol: null, s: 0, visto: 0, lat: 0 };
const cru = () => rel.ctx ? rel.ctx.currentTime : performance.now() / 1000;
 
 
let andou = 0, cruAntes = -1;
function vigia(agora) { if (!rel.ctx || rel.ctx.state !== 'running') { andou = agora; return; } const c = rel.ctx.currentTime; if (c !== cruAntes) { cruAntes = c; andou = agora; } else if (agora - andou > 500) { const s = segundo(agora); rel.ctx = null; rel.lat = 0; rel.s = cru(); rel.visto = agora; rel.base = rel.s - ATRASO - s; } }
function lisa(agora) { vigia(agora); const c = cru(), p = rel.s + (agora - rel.visto) / 1000; rel.s = Math.abs(c - p) > .04 ? c : p + (c - p) * .1; rel.visto = agora; }
const segundo = (quando = rel.visto) => GRAVAR ? manual : rel.s + (quando - rel.visto) / 1000 - rel.base - rel.lat - ATRASO;
function paraMusica(some = 0) { try { if (some && rel.vol) { const t = rel.vol.context.currentTime; rel.vol.gain.setValueAtTime(1, t); rel.vol.gain.linearRampToValueAtTime(0, t + some); } rel.fonte?.stop(some ? rel.vol.context.currentTime + some : 0); } catch { } rel.fonte = null; }
function largaMusica() {
  paraMusica(); const m = Sons.motor, vivo = m && m.ctx.state === 'running' && m.ctx.currentTime > 0; rel.ctx = vivo ? m.ctx : null; rel.base = cru() + .15; rel.lat = vivo ? Math.min(.4, m.ctx.outputLatency || m.ctx.baseLatency || 0) : 0; rel.s = cru(); rel.visto = andou = performance.now(); cruAntes = -1;
  if (vivo && musica) { const f = rel.fonte = m.ctx.createBufferSource(); f.buffer = musica; rel.vol = m.ctx.createGain(); f.connect(rel.vol).connect(m.pista || m.saida); f.start(rel.base, musica.zero); }
}

 
const FX = 383, FY = 113, HY = 92, MARCA = 198, PASSO = 1.3, PISTA = 31, FUNDO_S = .19, escala = b => 1 / Math.max(.3, 1 + b * PASSO), yDe = s => HY + (MARCA - HY) * s, xDe = (l, s) => 65 + (l ? PISTA : -PISTA) * s;
let quadro = null, sombra = null;
function fazFundo() {
  if (!lugar) return; const fundo = img['fundo-' + lugar], { mesa: ME, pano: PA } = LUGARES[lugar]; const f = quadro = novaTela(W, H), p = f.getContext('2d'), x = ox - FX + (!G && innerHeight >= 500 && innerWidth > innerHeight && LUGARES[lugar].anda || 0), y = oy - FY, { width: LF, height: AF } = fundo, t = (c, a, b, w, h) => { p.fillStyle = c; p.fillRect(a, b, w, h); };
  p.drawImage(fundo, x, y); if (x > 0) p.drawImage(fundo, 0, 0, 1, AF, 0, y, x, AF); if (x + LF < W) p.drawImage(fundo, LF - 1, 0, 1, AF, x + LF, y, W - x - LF, AF); 
  if (y > 0) p.drawImage(f, 0, y, W, 1, 0, 0, W, y); if (y + AF < H) p.drawImage(f, 0, y + AF - 1, W, 1, 0, y + AF, W, H - y - AF);
  const topo = Math.round(yDe(FUNDO_S)); for (let Y = topo; Y < 282 + Math.max(0, H - 282 - oy); Y++) { 
    const s = (Y + .5 - HY) / (MARCA - HY), a = Math.round(ox + 65 - 64 * s), b = Math.round(ox + 65 + 64 * s), c = Math.round(ox + 65 - 57 * s), e = Math.round(ox + 65 + 57 * s), yy = Y + oy;
    t(ME[0], a - 1, yy, b - a + 2, 1); t(ME[1], a, yy, b - a, 1); t(ME[2], b - Math.max(1, Math.round(s * 2)), yy, Math.max(1, Math.round(s * 2)), 1); t(ME[3], a, yy, Math.max(1, Math.round(s * 2)), 1);
    t(PA[0], c, yy, e - c, 1); t(PA[1], c, yy, Math.max(1, Math.round(1.6 * s)), 1); t(PA[1], e - Math.max(1, Math.round(1.6 * s)), yy, Math.max(1, Math.round(1.6 * s)), 1); t(PA[2], ox + 65, yy, 1, 1);
  }
  const s = FUNDO_S; t(ME[0], Math.round(ox + 65 - 64 * s) - 1, topo + oy - 1, Math.round(128 * s) + 2, 1);
}

 
const ALVO = FASE?.ajuste.alvo; 
let modo = 'abre', partida = null, tFim = 0, pecas = [], letreiro = [], treme = 0, tAntes = 0, patas = [], resultado = null;
function patasNovas() { return [{ x: 65 - PISTA, l: 0 }, { x: 65 + PISTA, l: 1 }].map(p => ({ ...p, casa: p.x, bate: -9, susto: -9, em: [0, 0] })); }
function abre() { paraMusica(); modo = 'abre'; partida = null; pecas = []; letreiro = []; fala = null; patas = patasNovas(); postos = ''; $('lido').textContent = FASE ? `${Fase.titulo}. ${FASE.meta} Toque para começar.` : 'Quebra-tudo. Toque para começar.'; }
let largando = false, acabou = 0, degrau = 0; 
async function comeca() {
  if (largando) return; largando = true; if (modo === 'fim' && !GRAVAR) { const n = proximo; if (img['fundo-' + n]) { vaiPara(n); fazFundo(); } } Regras.usaFaixa(faixaAgora()); const certa = GRAVAR ? 0 : pegaMusica(faixaAgora()).then(b => { musica = b; }); const espera = ms => new Promise(r => setTimeout(r, ms));
  if (!GRAVAR) { Sons.liga(); modo = 'carrega'; if (escolha.lugar && escolha.lugar !== lugar) await Promise.race([trocaLugar(escolha.lugar).catch(() => { }), espera(6000)]); await Promise.race([Promise.all([certa.catch(() => { musica = null; }), Sons.motor?.carrega(EFEITOS).catch(() => { })]), espera(6000)]); for (let i = 0; i < 12 && !Sons.ligado; i++) await espera(100); const c0 = Sons.motor?.ctx.currentTime; for (let i = 0; i < 12 && Sons.ligado && Sons.motor.ctx.currentTime === c0; i++) await espera(50); largaMusica(); baixaLugar(proximo).catch(() => { }); }
  const nivel = Regras.nivelDe(ficha.pontos); partida = Regras.Partida(Regras.carta({ nivel: nivelAgora(), ensina: !ficha.ensinou, mostra: !ficha.viu, so: FASE ? FASE.ajuste.so : escolha.so || null, alvo: ALVO, cactos: FASE?.ajuste.cactos }, sorte), ficha.pontos); acabou = 0; degrau = 0; resultado = { de: ficha.pontos, mostra: ficha.pontos, nivel, recorde: ficha.recorde, falou: false }; modo = 'joga'; pecas = []; letreiro = []; fala = null; treme = 0; tAntes = segundo(); patas = patasNovas(); largando = false; postos = ''; $('lido').textContent = '';
}
const parado = () => !GRAVAR && Parada.sim;
const caco = (c, x, y, vx, vy, o) => pecas.push({ c, x, y, vx, vy, t: 0, vida: .9, g: 420, a: 0, va: 0, ...o }), pingo = (cor, x, y, vx, vy, o) => caco(null, x, y, vx, vy, { cor, lado: 1 + (sorte() * 2 | 0), vida: .6, ...o }), entre = (a, b) => a + (b - a) * sorte();
function quebra(n, t) { 
  const antes = pecas.length; solta1(n, t); if (n.mosca) { solta1(n, t); if (!quieto.matches) for (let i = 0; i < 12; i++) pingo(['#fff6d0', LUZ, '#f0a94a'][i % 3], xDe(n.lado, 1), MARCA - 6, Math.cos(i * Math.PI / 6) * 120, Math.sin(i * Math.PI / 6) * 90 - 40, { g: 60, vida: .5, lado: 2 }); } const fora = n.lado ? 1 : -1; for (const p of pecas.slice(antes)) if (p.vx !== undefined) p.vx = fora * (62 + .6 * Math.abs(p.vx));
  if (!quieto.matches) treme = .12;
}
function solta1(n, t) {
  const s = Math.min(1.25, escala(n.b - Regras.batida(t))), x = xDe(n.lado, s), y = yDe(s), fora = n.lado ? 1 : -1, solta = (cs, f) => cs.forEach(k => { const [vx, vy, o] = f(k); caco(k.c, x + k.x, y + k.y, vx, vy, o); });
  if (n.tipo === 'copo') { solta(Figuras.cacos('copo', s, 15, sorte), k => [k.x * 7 + entre(-30, 30) + fora * 25, entre(-190, -60), { va: entre(-14, 14) }]); for (let i = 0; i < 16; i++) pingo(['#a9dbe6', '#e6f8f8', '#6fa9bb'][i % 3], x + entre(-7, 7), y - 14, entre(-90, 90), entre(-150, -30)); }
  if (n.tipo === 'caneca') { solta(Figuras.cacos('caneca', s, 4, sorte, (a) => a < 9), k => [k.x * 11 + fora * 30, entre(-150, -60), { va: entre(-6, 6), vida: 1.1 }]); solta(Figuras.cacos('caneca', s, 1, sorte, (a) => a >= 9), () => [fora * 95, -190, { va: fora * 13, vida: 1.2 }]); pecas.push({ poca: true, b: Regras.batida(t), l: n.lado, t: 0, vida: 1.3 }); for (let i = 0; i < 10; i++) pingo('#5a3524', x + entre(-6, 6), y - 18, entre(-60, 60) + fora * 20, entre(-140, -50)); }
  if (n.tipo === 'vaso') { solta(Figuras.cacos('vaso', s, 7, sorte, (a, b) => b > -28), k => [k.x * 3.5, entre(-60, -10), { va: entre(-4, 4), vida: .9, g: 330 }]); solta(Figuras.cacos('vaso', s, 1, sorte, (a, b) => b <= -28), () => [fora * 34, -185, { va: fora * 5, vida: 1.3, g: 330 }]); for (let i = 0; i < 22; i++) pingo(['#3c2620', '#5b3a2c', '#2a1a18'][i % 3], x + entre(-9, 9), y - entre(2, 22), entre(-55, 55), entre(-90, 0), { vida: .8 }); }
  if (n.tipo === 'retrato') { pecas.push({ tomba: 'retrato', s, x, y, fora, t: 0, vida: 1 }); for (let i = 0; i < 14; i++) pingo(['#dff2f3', '#ffffff', '#8fb3bd'][i % 3], x + entre(-9, 9), y - entre(6, 28), entre(-110, 110), entre(-140, -20)); }
  if (n.tipo === 'controle') { const f = Figuras.figura('controle', s); caco(f.c, x, y - 15 * s, fora * 125, -120, { va: fora * 17, vida: 1.1, g: 330 }); for (const i of [-1, 1]) caco(pilha, x + i * 4, y - 8, fora * 40 + i * 45, entre(-210, -160), { va: i * 11, vida: 1.1 }); caco(tampa, x, y - 8, -fora * 55, -150, { va: -9, vida: 1 }); }
  const espuma = (k, cores = ['#fffaf0', '#e9e2d4', '#ffffff']) => { for (let i = 0; i < k; i++) pingo(cores[i % cores.length], x + entre(-9, 9), y - entre(4, 18), entre(-80, 80), entre(-130, -20), { g: 170, lado: 2 + (sorte() * 2 | 0), vida: .9 }); };
  if (n.tipo === 'ratinho') { const f = Figuras.figura('ratinho', s); caco(f.c, x, y - 11 * s, fora * 85, -235, { va: fora * 13, vida: 1.2 }); espuma(9); } 
  if (n.tipo === 'novelo') pecas.push({ rolo: true, la: true, x, y, s, fora, t: 0, vida: 1.1 }); 
  if (n.tipo === 'guizo') { const f = Figuras.figura('guizo', s); caco(f.c, x, y - 14 * s, fora * 16, -125, { va: fora * 6, vida: 1.5, g: 900, piso: y - 12 * s }); } 
  if (n.tipo === 'peixe') { solta(Figuras.cacos('peixe', s, 1, sorte, a => a < 1), () => [-60 + fora * 20, -120, { va: -5, vida: 1.1, g: 340 }]); solta(Figuras.cacos('peixe', s, 1, sorte, a => a >= 1), () => [60 + fora * 20, -160, { va: 7, vida: 1.1, g: 340 }]); espuma(12); espuma(12, ['#7fae55', '#5f8a3e', '#a5cc72']); } 
  if (n.tipo === 'penas') { solta(Figuras.cacos('penas', s, 1, sorte, (a, b) => b > -20), () => [fora * 90, -120, { va: fora * 12, vida: 1 }]); for (let i = 0; i < 9; i++) caco(PENAS[i % 3], x + entre(-9, 9), y - 30 * s, entre(-70, 70) + fora * 12, entre(-70, -5), { a: entre(-1, 1), va: entre(-3, 3), g: 75, flutua: entre(0, 6), vida: 1.4 }); } 
  if (n.tipo === 'mola') pecas.push({ pula: true, x, y, s, fora, t: 0, vida: 1.2 }); 
  if (n.tipo === 'rolo') pecas.push({ rolo: true, x, y, s, fora, t: 0, vida: 1.1 });
}
const pilha = desenhada(['.kk.', 'kook', 'koek', 'kook', 'knnk', 'knnk', 'knnk', 'kkkk'], { k: '#1d1a26', o: '#d98a4e', e: '#f3c98a', n: '#5a5966' }), tampa = desenhada(['kkkkkkk', 'k77777k', 'k7k7k7k', 'k77777k', 'kkkkkkk'], { k: '#1d1a26', 7: '#5b5a6e' });
const PENAS = [['#ec6f9a', '#fbd0de'], ['#7fc46a', '#dcf2c8'], ['#f4c84e', '#fff2c0']].map(([a, b]) => desenhada(['..aa..', '.aaba.', 'aaabaa', 'aaabaa', 'aaabaa', '.aabaa', '.aaba.', '..ab..', '...b..', '...b..'], { a, b }));
function desenhada(l, cor) { const c = novaTela(l[0].length, l.length), p = c.getContext('2d'); l.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { p.fillStyle = cor[v]; p.fillRect(i, j, 1, 1); } })); return c; }
const ENCOSTA = .045; 
function golpe(p, t, x, y) { p.bate = t; p.em = [x, y]; }
const aviso = (s, l, cor = OSSO) => { letreiro = letreiro.filter(a => a.l !== l); letreiro.push({ s, l, cor, t: 0 }); };
function eventos(t) {
  for (const e of partida.eventos()) {
    const n = e.nota, p = patas[n ? n.lado : e.lado];
    if (e.tipo === 'quebra') { const s = Math.min(1.25, escala(n.b - Regras.batida(t + ENCOSTA))); golpe(p, t, xDe(n.lado, s), yDe(s) - 16 * s); n.parte = t + ENCOSTA; som(n.tipo); const s1 = partida.estado(), k = s1.seguidas; ficha.pontos = s1.pontos; if (!FASE?.especial) ficha.recorde = Math.max(ficha.recorde, s1.maior); guarda(); if (e.errado) aviso('Esse não', n.lado); else if (k % 10 === 0) aviso(k + ' seguidos!', 2, LUZ); }
    if (e.tipo === 'mosca') { n.mosca = true; p.mosca = t; som('guizo', { rate: 2, volume: .5 }); if (partida.estado().seguidas % 10) { aviso('Na mosca!', n.lado, LUZ); letreiro.at(-1).mosca = true; } } 
    if (e.tipo === 'vazio') { golpe(p, t, p.casa, MARCA - 4); som('vazio'); if (e.dica) aviso(e.dica, e.lado); }
    if (e.tipo === 'passou') aviso('Passou', n.lado);
    if (e.tipo === 'susto') {
      const s = Math.min(1.25, escala(n.b - Regras.batida(t))), x = xDe(n.lado, s), y = yDe(s); golpe(p, t, x, y - 16 * s); p.susto = t; som(n.tipo); aviso(Regras.PROIBIDOS[n.tipo], n.lado, '#fff3e4'); letreiro.at(-1).susto = true; p.com = n.tipo; if (!quieto.matches) treme = .24; n.sacode = t;
      if (n.tipo === 'cacto') for (let i = 0; i < 12; i++) pingo(['#f6f1d8', '#e2476a'][i % 2], x + entre(-6, 6), y - entre(10, 34), entre(-100, 100), entre(-170, -50), { lado: 1 });
      if (n.tipo === 'borrifador') for (let i = 0; i < 26; i++) pingo(['#bfe6f3', '#ffffff', '#5aa9d6'][i % 3], x - 12, y - 32, entre(-130, 70), entre(-120, 40), { g: 260, vida: .7 });
      if (n.tipo === 'pepino') for (let i = 0; i < 10; i++) pingo(['#b9d98a', '#74ad52'][i % 2], x + entre(-12, 12), y - 6, entre(-90, 90), entre(-150, -60));
      if (partida.estado().acabou && !acabou) { acabou = t; if (!GRAVAR) paraMusica(.5); }
    }
  }
}

 
const passou = t => acabou ? t > acabou + .6 : t > Regras.quando(Regras.ULTIMA) + .6; let pula = false; 
function aperta(x, quando) {
  if (modo === 'abre') return;
  if (modo !== 'joga') return; const l = x < innerWidth / 2 ? 0 : 1; const t = segundo(quando); if (passou(t)) { pula = true; return; } partida.toca(l, t); eventos(t);
}
const naHora = e => { const n = performance.now(), a = e.timeStamp; return a > 0 && a <= n && n - a < 100 ? a : n; }; 
 
let quemAbre = null;
addEventListener('pointerdown', e => { if (e.button > 0 || e.target.closest?.('button')) return; e.preventDefault(); if (modo === 'abre') { quemAbre ??= e.pointerId; return; } aperta(e.clientX, naHora(e)); });
const comecou = e => { if (e.pointerId !== quemAbre) return; quemAbre = null; if (e.type === 'pointerup' && modo === 'abre' && !e.target.closest?.('button')) comeca(); }; addEventListener('pointerup', comecou); addEventListener('pointercancel', comecou); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if (e.repeat || e.target.closest?.('button')) return; const l = e.key === 'ArrowLeft' ? 0 : e.key === 'ArrowRight' ? 1 : -1; if (l >= 0) aperta(l ? innerWidth : 0, naHora(e)); else if ((e.key === ' ' || e.key === 'Enter') && modo === 'abre') comeca(); });

 
function andaFim(ms) { 
  tFim += ms; const r = resultado, ganho = ficha.pontos - r.de, t1 = 1000, u = Math.max(0, Math.min(1, (tFim - t1) / 900)); r.mostra = r.de + ganho * u; const n = Regras.nivelDe(Math.floor(r.mostra)); if (n > r.nivel) { r.nivel = n; r.subiu = tFim; som('nivel'); }
  if (!r.falou && tFim > Math.max(t1 + (ganho ? 1150 : 100) + (r.subiu ? 500 : 0), FASE ? Fase.contou() : 0)) { r.falou = true; diz((acabou ? Regras.FALAS_SUSTO : Regras.FALAS)[sorte() * 2 | 0]); }
}
function anda(ms) {
  andaFala(ms); if (modo === 'fim') andaFim(ms);
  if (modo !== 'joga' || parado()) return; const t = segundo(), dt = Math.max(0, Math.min(.1, t - tAntes)); tAntes = t;
  partida.passo(t); eventos(t); for (const n of partida.notas) if (n.parte && t >= n.parte - .002) { n.parte = 0; quebra(n, t); } if (!acabou && degrau < Regras.DEGRAUS.length && Regras.batida(t) >= Regras.DEGRAUS[degrau]) { degrau++; aviso('Mais rápido!', 2, LUZ); som('mais'); } treme = Math.max(0, treme - dt);
  for (const p of pecas) { p.t += dt; if (p.vx !== undefined) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.a += p.va * dt; if (p.piso && p.vy > 0 && p.y > p.piso && Math.abs(p.x - 65) < 60) { p.y = p.piso; p.vy *= -.68; } if (p.flutua !== undefined) { p.vy = Math.min(p.vy, 38); p.x += Math.sin(p.t * 7 + p.flutua) * 34 * dt; p.vx *= 1 - .5 * dt; } } } pecas = pecas.filter(p => p.t < p.vida); for (const a of letreiro) a.t += dt; letreiro = letreiro.filter(a => a.t < .6);
  if (pula || (acabou ? t > acabou + 1.4 : t > Regras.quando(Regras.ULTIMA) + 2.4)) { pula = false; modo = 'fim'; tFim = 0; fala = null; postos = ''; const e = partida.estado(); ficha.ensinou = true; if (!acabou || t > Regras.quando(25)) ficha.viu = true; ficha.partidas++; guarda(); if (FASE) Fase.termina(e); window.Fim?.fecha('quebra-tudo', e.maior); $('lido').textContent = `Conta do prejuízo: ${e.total} de ${e.de}. Melhor sequência ${e.maior}${e.maior > resultado.recorde ? ', recorde' : ''}. Na mosca: ${e.moscas}. Sustos: ${e.sustos} de ${Regras.VIDAS}. Ritmo ${e.nivel}, mais ${e.ganho}.${FASE ? Fase.lido() : ''}${window.Fim?.lido() || ''}`; }
}
function peca(p) {
  const some = Math.min(1, (p.vida - p.t) / .25); q.globalAlpha = some;
  if (p.poca) { const b = Regras.batida(segundo()) - p.b, s = escala(-b), y = yDe(s), r = 17 * s * Math.min(1, .35 + p.t * 5); if (y < 300) elipse('#4b2c20', xDe(p.l, s), y - 1, r, r * .3); }
  else if (p.tomba) { 
    const f = Figuras.figura(p.tomba, p.s), a = Math.min(1, p.t / .16), h = 1 - .72 * a * a, u = Math.max(0, p.t - .2), x = p.x + p.fora * 170 * u * u * 1.6, y = p.y + Math.max(0, u - .35) * 260, H1 = Math.round(f.c.height * h);
    q.drawImage(f.c, Math.round(ox + x - f.x), Math.round(oy + y - H1 + 3), f.c.width, H1); if (a === 1) for (const [i, j] of [[0, 0], [-2, -1], [-4, -2], [2, -1], [4, -3], [1, 1], [3, 2], [-2, 2], [-5, 2]]) R('#ffffff', Math.round(ox + x + i), Math.round(oy + y - 7 + j), 1, 1);
  } else if (p.pula) { 
    const f = Figuras.figura('mola', p.s), u = p.t, k = u / .3 % 1, arco = Math.sin(k * Math.PI), h = u < .06 ? .55 : .75 + .85 * arco * Math.exp(-u * .6), w = 1.12 - .22 * arco, H1 = Math.round(f.c.height * h), W1 = Math.round(f.c.width * w), x = p.x + p.fora * 92 * u, cai = Math.max(0, Math.abs(x - 65) - 62) * 1.4;
    q.drawImage(f.c, Math.round(ox + x - W1 / 2), Math.round(oy + p.y - H1 + 3 - (u < .06 ? 0 : 26 * arco * Math.exp(-u)) + cai), W1, H1);
  } else if (p.rolo && p.la) { 
    const u = p.t, dx = p.fora * Math.min(120, 34 * u + 150 * u * u), n = Math.abs(dx) | 0; for (let i = Math.max(0, (u - .3) * 190) | 0; i <= n; i++) { const X = ox + Math.round(p.x + p.fora * i), Y = oy + Math.round(p.y - 3 + Math.sin(i / 5) * 3.4); R('#5a1f33', X, Y + 2, 1, 1); R('#ee8fa0', X, Y, 1, 2); }
    const f = Figuras.figura('novelo', p.s * (1 - Math.min(.45, n / 170))), c = f.c; q.save(); q.translate(Math.round(ox + p.x + dx), Math.round(oy + p.y - 13 * f.s)); q.rotate(Math.round(dx / 11 / (Math.PI / 8)) * Math.PI / 8); q.drawImage(c, -f.x, -f.y + Math.round(13 * f.s)); q.restore();
  } else if (p.rolo) { 
    const u = p.t, dx = p.fora * Math.min(110, 34 * u + 150 * u * u), n = Math.abs(dx) | 0; for (let i = Math.max(0, (u - .3) * 190) | 0; i <= n; i++) { const X = ox + Math.round(p.x + p.fora * i), Y = oy + Math.round(p.y - 5 + Math.sin(i / 7) * 1.6); R('#a49b98', X, Y + 7, 1, 1); R(i % 10 ? '#f6f1e6' : '#cfc8c4', X, Y - 1, 1, 8); }
    const r = 11 - Math.min(5, n / 14), X = p.x + dx, Y = p.y - r; elipse('#6b6470', X, Y, r + 1, r + 1); elipse('#fffaf0', X, Y, r, r); elipse('#cfc8c4', X, Y, r - 2.5, r - 2.5); elipse('#fffaf0', X, Y, r - 3.5, r - 3.5); elipse('#b98a58', X, Y, 3.4, 3.4); elipse('#4b352b', X, Y, 2, 2); const g0 = dx / r; R('#cfc8c4', Math.round(ox + X + Math.cos(g0) * (r - 2)), Math.round(oy + Y + Math.sin(g0) * (r - 2)), 2, 2);
  } else if (!p.c) R(p.cor, Math.round(ox + p.x), Math.round(oy + p.y), p.lado, p.lado);
  else { q.save(); q.imageSmoothingEnabled = false; q.translate(Math.round(ox + p.x), Math.round(oy + p.y)); q.rotate(Math.round(p.a / (Math.PI / 8)) * Math.PI / 8); q.drawImage(p.c, -Math.round(p.c.width / 2), -Math.round(p.c.height / 2)); q.restore(); }
  q.globalAlpha = 1;
}
function elipse(cor, cx, cy, rx, ry, fino) { q.fillStyle = cor; for (let y = Math.floor(-ry); y <= ry; y++) { const k = 1 - (y / (ry + .3)) ** 2; if (k < 0) continue; const w = Math.round(rx * Math.sqrt(k)); if (!fino) q.fillRect(Math.round(ox + cx) - w, Math.round(oy + cy) + y, w * 2 + 1, 1); } }
function aro(cor, cx, cy, rx, ry, abre = 0, a = 1) { q.fillStyle = cor; q.globalAlpha = a; const n = Math.ceil(rx * 7), v = new Set(); for (let i = 0; i < n; i++) { const w = i / n * Math.PI * 2; if (abre && Math.abs(Math.sin(w)) > 1 - abre) continue; const x = Math.round(ox + cx + Math.cos(w) * rx), y = Math.round(oy + cy + Math.sin(w) * ry), k = x * 999 + y; if (!v.has(k)) { v.add(k); q.fillRect(x, y, 1, 1); } } q.globalAlpha = 1; }
function placaDoSusto(s, X, Y, cor) { const w = mede(s) + 21, x0 = Math.round(X - w / 2); RR('#fff3e4', x0 - 1, Y - 6, w + 2, 19); RR('#b3302c', x0, Y - 5, w, 17); for (let k = 0; k < 7; k++) { R('#fff3e4', x0 + 5 + k, Y + k, 2, 1); R('#fff3e4', x0 + 11 - k, Y + k, 2, 1); } escreve(s, x0 + 17, Y, cor); }
function piscaPista(p, t) { const u = (t - p.susto) / .42; if (u < 0 || u >= 1) return; const a = p.l ? 1 : -1, pt = s => [xDe(p.l, s) + a * 32 * s, 65, yDe(s)]; q.fillStyle = '#e0483e'; q.globalAlpha = .5 * (1 - u); const [x1, x2, y1] = pt(.24), [x3, x4, y2] = pt(1.9); q.beginPath(); q.moveTo(ox + x1, oy + y1); q.lineTo(ox + x2, oy + y1); q.lineTo(ox + x4, oy + y2); q.lineTo(ox + x3, oy + y2); q.fill(); q.globalAlpha = 1; }
function pata(p, t) {
  const u = (t - p.bate) / 1, dy = MARCA + 57; let x = p.casa, y = dy, k = 0; 
  if (u >= 0 && u < .26) { k = 1; const f = u < ENCOSTA ? .3 + .7 * u / ENCOSTA : u < .1 ? 1 : 1 - ((u - .1) / .16) ** .8, w = p.l ? 1 : -1; x = p.casa + (p.em[0] - p.casa) * f + (u > ENCOSTA ? w * 9 * Math.sin(Math.min(1, (u - ENCOSTA) / .215) * Math.PI) : 0); y = dy + (p.em[1] - dy) * f; }
  else if (t > 0 && t - p.susto > .7) y += Math.round(1.4 * Math.abs(Math.sin(Regras.batida(t) * Math.PI)));
  const as = t - p.susto; if (as >= .1 && as < .7) { k = 2; const f = (as - .1) / .6; y = dy + 14 * Math.sin(Math.min(1, f * 1.4) * Math.PI) * (1 - f) + (as < .22 ? (p.em[1] - dy) * (1 - (as - .1) / .12) : 0); if (!quieto.matches) x = p.casa + [1, -1][Math.floor(as * 30) % 2] * (1 - f) * 2; } 
  const X = Math.round(ox + x), Y = Math.round(oy + y), m = p.l === 0; q.save(); if (m) { q.translate(X, 0); q.scale(-1, 1); q.translate(-X, 0); } q.drawImage(img.patas, k * 156, 0, 156, 304, X - 52, Y - 48, 156, 304); if (p.com) NaPata.fica(q, img.patas, k, X - 52, Y - 48, p.com, p.l, t - p.susto, quieto.matches); q.restore();
}
function objeto(n, bAgora, t) {
  const b = n.b - bAgora, s = escala(b), x = xDe(n.lado, s), y = yDe(s); if (b > Regras.VISTA || s > 1.9) return; const f = Figuras.figura(n.tipo, s), entra = Math.max(0, Math.min(1, (Regras.VISTA - b) * 4, (1.9 - s) / .5)); 
  if (n.nao) { q.globalAlpha = entra; elipse('#3a1420', x, y, 19 * s, 6.4 * s); elipse('#e0483e', x, y, 17.5 * s, 5.4 * s); elipse('#8c2230', x, y, 14 * s, 3.8 * s); } 
  else { q.globalAlpha = .35 * entra; elipse('#101820', x, y, 13 * s, 3.6 * s); q.globalAlpha = entra; }
  const mexe = n.sacode && t - n.sacode < .35 ? Math.round(Math.sin((t - n.sacode) * 60) * 2) : 0; q.drawImage(f.c, Math.round(ox + x) - f.x + mexe, Math.round(oy + y) - f.y);
  if (n.nao && !n.fim && s > .34 && (modo === 'joga' || G || oy + y - 42 * s - 12 >= piso) && (FASE ? nivelAgora() : partida ? partida.estado().nivel0 : 1) <= Regras.NUMEROS.placa) q.drawImage(XIS, Math.round(ox + x) - 4, Math.round(oy + y - (n.tipo === 'pepino' ? 17 : 42) * s) - 11 + (quieto.matches ? 0 : Math.round(Math.sin(bAgora * Math.PI * 2) * 1))); q.globalAlpha = 1;
}
const XIS = desenhada(['.kkk.kkk.', 'kvvkkkvvk', 'kvwvkvwvk', '.kvwvwvk.', '..kvwvk..', '.kvwvwvk.', 'kvwvkvwvk', 'kvvkkkvvk', '.kkk.kkk.'], { k: '#3a1420', v: '#e0483e', w: '#ffe3d6' }), PATINHA = ['.##.##.', '.##.##.', '#.....#', '#.###.#', '.#####.', '.#####.'];
const SETA = ['...k.....', '..kk.....', '.kkkkkkkk', 'kkkkkkkkk', '.kkkkkkkk', '..kk.....', '...k.....'], ALTO = ['....k....', '...kk.k..', '.kkkk..k.', '.kkkk.k.k', '.kkkk..k.', '...kk.k..', '....k....'], MUDO = ['....k....', '...kk....', '.kkkk.k.k', '.kkkk..k.', '.kkkk.k.k', '...kk....', '....k....'];
let areas = {};
function hud(t) {
  const fim = G && modo === 'fim' && oFim, x = fim ? fim.xv : G ? G.E : Math.round((W - 124) / 2), xs = fim ? fim.xs : G ? G.D - 17 : x + 107, wc = G ? G.conta : 84, xm = x + 20 + (wc >> 1), y = alto + 3; q.globalAlpha = .78; RR(ESC, x, y, 17, 15); RR(ESC, xs, y, 17, 15); q.globalAlpha = 1;
  if (modo !== 'fim' && !(G && FASE && modo !== 'joga')) { 
    q.globalAlpha = .78; RR(ESC, x + 20, y, wc, 15); q.globalAlpha = 1; const e = partida && partida.estado(); if (modo !== 'joga') { if (FASE) Fase.contador(x + 20, y + 1, wc, null); else centro('Ritmo ' + nivelAgora(), xm, y + 4, OSSO); }
    else { if (FASE) Fase.contador(x + 20, y, wc, e, { maiorQ: e.seguidas }); else centro('Seguidos: ' + e.seguidas, xm, y + 2, e.seguidas ? LUZ : OSSO); R(AZUL, x + 23, y + 12, wc - 6, 2); R(LUZ, x + 23, y + 12, Math.round((wc - 6) * Math.max(0, Math.min(1, t / Regras.quando(Regras.ULTIMA)))), 2);
      const X = xm - 14, Y = y + 17; q.globalAlpha = .78; RR(ESC, X - 3, Y, 35, 11); q.globalAlpha = 1; for (let i = 0; i < Regras.VIDAS; i++) { q.fillStyle = i < Regras.VIDAS - e.sustos ? '#f0a08c' : '#6a5650'; PATINHA.forEach((l, j) => [...l].forEach((c, k) => { if (c !== '.') q.fillRect(X + i * 11 + k, Y + 3 + j, 1, 1); })); } } 
  }
  q.fillStyle = OSSO; SETA.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(x + 4 + i, y + 4 + j, 1, 1); })); areas.volta = [x, y, 17, 15];
  q.fillStyle = OSSO; (GRAVAR ? ALTO : Aparelho.icone(ALTO, MUDO, 5)).forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(xs + 4 + i, y + 4 + j, 1, 1); })); areas.som = [xs, y, 17, 15];
}
const placa = (s, cx, y, cor = OSSO, p = 1) => { const w = mede(s) * p + 8; q.globalAlpha = .8; RR(ESC, Math.round(cx - w / 2), y - 4, w, 7 * p + 8); q.globalAlpha = 1; centro(s, cx, y, cor, p); };
const ENSINA = ['Bata na marca!', 'Agora deste lado', '', '', 'Esse não! Deixe passar'];
const DEDO = desenhada(['..kkk....', '.kwwwk...', '.kwwwk...', '.kwwwk...', '.kwwwkkk.', '.kwwwwwwk', 'kkwwwwwwk', 'kwwwwwwwk', 'kwwwwwwwk', '.kwwwwwwk', '.kwwwwwk.', '..kwwwwk.', '..kkkkkk.'], { k: ESC, w: OSSO });
function dedinho(x, y, desce) { if (desce) { aro(ESC, x - 2, y + 2, 11, 6); aro(LUZ, x - 2, y + 1, 11, 6); } q.drawImage(DEDO, Math.round(ox + x) - 5, Math.round(oy + y) - (desce ? 0 : 6)); }
 
function desenhaFila(f, x, w, y) { const r = Premios.fila({ RR, escreve, mede, transparente: a => { q.globalAlpha = a; }, q: () => q }, { x, w, y, ops: f.ops, atual: f.atual, dedo: 44 * d / z }); for (const k in r.areas) areas[`op:${f.id}:${k}`] = r.areas[k]; return r.y; }
function mostra() {
  const t = modo === 'joga' ? segundo() : 0, bA = modo === 'joga' ? Regras.batida(Math.max(0, t)) + Math.min(0, t) * 1.4 : 0, sx = treme > 0 ? [1, -1, 1, 0][Math.floor((.12 - treme) / .03)] || 0 : 0; if (G) qGrossa.clearRect(0, 0, G.W, G.H); q.imageSmoothingEnabled = false; q.save(); q.translate(sx, 0); q.drawImage(quadro, 0, 0);
  for (let b = Math.ceil(bA + (1 / FUNDO_S - 1) / PASSO) - 1; b > bA - .55; b--) { const s = escala(b - bA), y = Math.round(yDe(s)), w = Math.round(56 * s), forte = (b + 400) % 4 === 0; if (y + oy < H) { q.globalAlpha = forte ? .85 : .42; R(LUGARES[lugar].pano[1], ox + 65 - w, oy + y, w * 2, forte && s > .55 ? 2 : 1); q.globalAlpha = 1; } } 
  const pulso = modo === 'joga' ? Math.exp(-(bA - Math.floor(bA)) * 5) : 0, notas = modo === 'joga' ? partida.notas : modo === 'fim' ? [] : mostruario.filter((n, i) => !i || G || topoDe(n) >= piso); 
  if (modo === 'joga' && !quieto.matches) for (const p of patas) piscaPista(p, t);
  for (const l of [0, 1]) { 
    const x = xDe(l, 1), n = notas.find(n => n.lado === l && !n.fim && n.b - bA > -.1), b = n ? n.b - bA : 9, nao = n?.nao && b < 1.1, cor = nao ? '#ff6a5a' : LUZ; for (const k of [0, 1]) aro(ESC, x, MARCA + 2 + k, 19, 7, 0, .5); q.globalAlpha = .12 + .3 * pulso; elipse(cor, x, MARCA, 18, 6); q.globalAlpha = 1; aro(cor, x, MARCA, 19, 7); aro(cor, x, MARCA + 1, 19, 7);
    { const u = modo === 'joga' ? t - (patas[l].mosca ?? -9) : 9; if (u >= 0 && u < .3) { const k = 1 + (quieto.matches ? .3 : u * 2.4); aro('#fff6d0', x, MARCA, 19 * k, 7 * k, 0, 1 - u / .3); aro(LUZ, x, MARCA + 1, 19 * k, 7 * k, 0, 1 - u / .3); } } 
    if (b < 1.2 && b > 0 && !nao && !n.livre) { const k = 1 + b * .75; aro(LUZ, x, MARCA, 19 * k, 7 * k, .25, 1 - b / 1.3); }
  }
  for (const p of pecas) peca(p); 
  for (let i = notas.length - 1; i >= 0; i--) { const n = notas[i]; if (n.fim === 'quebrou' && !n.parte || n.b - bA > Regras.VISTA) continue; objeto(n, bA, t); }
  if (modo === 'joga' && window.anota) anota(t, bA, notas);
  if (modo !== 'fim') { for (const p of patas) pata(p, modo === 'joga' ? t : -1); }
 
  const meio = letreiro.some(a => a.l === 2); if (!G) for (const a of letreiro) (a.susto ? placaDoSusto : placa)(a.s, a.l === 2 ? ox + 65 : ox + xDe(a.l, 1), oy + MARCA + (a.mosca ? meio ? -115 : -98 : a.l === 2 ? -92 : 25) - Math.round(6 * Math.min(1, a.t * 5)), a.cor);
  q.restore(); naGrossa(() => { const cx = G ? G.M : ox + 65;
  const licao = modo === 'joga' && !acabou && !parado() && t >= Regras.quando(4) && partida.notas.find(n => n.ensina && !n.fim && n.b - bA < Regras.VISTA), pede = licao && ENSINA[licao.ensina - 1], livre = acabou || pede && !licao.lado ? 1 : -1; 
  const fora = G && { ...G, esq: [G.esq[0], G.esq[1] - 6], dir: [G.dir[0] + 6, G.dir[1] - 6] }; 
  if (G && modo === 'joga') for (const a of letreiro) if (a.susto) { const w = (mede(a.s) + 21) / 2; placaDoSusto(a.s, a.l === 1 ? G.dir[0] + w : G.esq[0] + G.esq[1] - w, Math.round((oy + MARCA) / 2) - 3 - Math.round(3 * Math.min(1, a.t * 5)), a.cor); } else Deitado.aviso(a.l === 2 ? G : fora, a.s, a.l === 2 ? livre : a.l === 1 ? 1 : -1, a.l === 2 ? alto + 46 : Math.round((oy + MARCA) / 2) - 8 - Math.round(3 * Math.min(1, a.t * 5)), a.cor);
  if (modo === 'joga') {
    if (acabou) G ? Deitado.aviso(G, 'Chega de susto!', -1, alto + 46, '#ffb09c') : placa('Chega de susto!', cx, oy + 78, '#ffb09c'); else if (t < Regras.quando(4)) { const c = 3 - Math.floor(Math.max(0, bA)); Letra.placa(q, c > 0 ? String(c) : 'Já!', G ? G.M - 52 : cx, G ? alto + 50 : oy + 78); }
    const n = parado() ? null : partida.notas.find(n => n.ensina && !n.fim && n.b - bA < Regras.VISTA); if (n) { if (pede) G ? Deitado.aviso(G, pede, n.lado ? 1 : -1, alto + 46) : placa(pede, cx, oy + 78); if (!G && !n.nao && (n.ensina < 3 || n.b - bA < 1)) dedinho(xDe(n.lado, 1.12), MARCA + 66, n.b - bA < .25); }
  } else if (modo !== 'fim' && G) {
    if (FASE) Fase.abertura(0, 0, '', G); else Letra.nome(q, 'quebra-tudo', G.esq[2], alto + 30); { const fs = filas(), y = alto + 58; for (const f of fs) f.id === 'mesa' ? desenhaFila(f, G.esq[0], G.esq[1], y) : desenhaFila(f, G.dir[0], G.dir[1], y); } if (FASE ? !ficha.ensinou : !Premios.tem('quebra:peixe') || GRAVAR) Deitado.dica(G, 'Toque do lado do brinquedo quando ele chegar na marca. O vermelho, deixe passar.'); Deitado.convite(G, modo === 'carrega' ? 'Afiando as garras' : undefined);
  } else if (modo !== 'fim') {
    if (FASE) { piso = (ficha.ensinou ? -6 : -3) + Fase.abertura(cx, Math.max(alto + 26, oy + 44), ficha.ensinou ? '' : 'Toque do lado do brinquedo quando ele chegar na marca.', null, oy + MARCA - 55, alto + 23); if (!ficha.ensinou) placa('O vermelho, deixe passar.', cx, oy + MARCA + 14); } else Letra.nome(q, 'quebra-tudo', cx, oy + 50); const fs = filas(); if (fs.length) { let y = oy + 74; for (const f of fs) y = desenhaFila(f, cx - 62, 124, y) + 4; piso = y; } else if (!FASE) { const l = quebraLinha('Toque do lado do brinquedo quando ele chegar na marca. O que vem no vermelho, deixe passar.', 112), y = oy + 78; q.globalAlpha = .8; RR(ESC, cx - 62, y - 4, 124, l.length * 11 + 5); q.globalAlpha = 1; l.forEach((s, i) => centro(s, cx, y + i * 11, OSSO)); piso = y + l.length * 11 + 1; }
    const s = modo === 'carrega' ? 'Afiando as garras' : 'Toque para começar', w = mede(s) + 16, Y = H - baixo - 27; RR(AZUL, cx - (w >> 1), Y, w, 20); RR(VINHO, cx - (w >> 1) + 1, Y + 1, w - 2, 18); centro(s, cx, Y + 6, OSSO);
  } else desenhaFim();
  hud(t); Parada.pinta(LETRAS, G ? G.W : W, G ? G.H : H, baixo, G); window.Toque?.pinta(q); });
  if (G && modo === 'joga' && !acabou && !parado()) { const n = partida.notas.find(n => n.ensina && !n.fim && n.b - bA < Regras.VISTA); if (n && !n.nao && (n.ensina < 3 || n.b - bA < 1)) dedinho(xDe(n.lado, 1.12), MARCA + 66, n.b - bA < .25); }
  if (window.dedoDe) { const [x, y, a] = dedoDe; q.globalAlpha = a ? .85 : .35; q.fillStyle = '#fff'; q.beginPath(); q.arc(x, y, a ? 6 : 5, 0, 7); q.fill(); q.globalAlpha = 1; }
  g.imageSmoothingEnabled = false; g.drawImage(cena, 0, 0, W * z, H * z); if (G) g.drawImage(grossa, 0, 0, G.W * G.z, G.H * G.z); naGrossa(poeBotoes);
}
 
let piso = 0; const topoDe = n => { const s = escala(n.b), f = Figuras.figura(n.tipo, s); if (f.topo === undefined) { const c = f.c.getContext('2d').getImageData(0, 0, f.c.width, f.c.height); f.topo = Math.floor(c.data.findIndex((v, i) => i % 4 === 3 && v) / 4 / c.width); } return Math.round(oy + yDe(s)) - f.y + f.topo; };
 
const fazMostruario = () => (CASA ? ['vaso', 'copo', 'retrato', 'caneca'] : ['ratinho', 'cacto', 'novelo', 'peixe'].map((t, i) => ALVO ? [ALVO, 'cacto', 'ratinho', ALVO][i] : (FASE ? FASE.ajuste.so : escolha.so) && t !== 'cacto' ? FASE ? FASE.ajuste.so : escolha.so : t)).map((tipo, i) => ({ b: [0, 0, 1.2, 1.8][i], lado: i % 2, tipo, nao: tipo in Regras.PROIBIDOS })); let mostruario = fazMostruario();
 
const COR_MINI = { k: ESC, w: '#fffaf0', c: '#a9adbd', C: '#81859a', r: '#e58a9a', p: '#d8607a', P: '#a83f5c', q: '#ee8fa0', y: '#e8b63f', Y: '#b57f24', v: '#d9483e', o: '#ee8f45', O: '#cc6a30', b: '#f8e3bd', g: '#66b35a', G: '#a5dc78', m: '#c99a63', a: '#9cc4cc', A: '#6fa9bb', t: '#b8604a', T: '#dc8a6b', u: '#8c5a36', U: '#b67a48', n: '#5b5a6e', N: '#dcdbe6', s: '#cfc8c4' };
const MINI = Object.fromEntries(Object.entries({
  ratinho: ['...kkk.........', '..krrrk.....rr.', '..krrrkkkk....r', '.kccrcccccck..r', 'kccccccccccck.r', 'kckkcccccccckr.', 'rckkccccccccrk.', 'kcccccCCCCCCk..', '.kkCCCCCCCCk...', '...kkkkkkkk....'],
  novelo: ['...kkkkk.....', '..kqpqpqk....', '.kqpqpqppk...', 'kpqpqpppqpk..', 'kqpqpppqpPk..', 'kpqpppqpPpk..', 'kqpppqpPpPk..', '.kppqpPpPk...', '..kqpPpPkqqq.', '...kkkkk...q.'],
  guizo: ['.kkk.kkk.', 'kvvvkvvvk', '.kkkvkkk.', '..kyyyk..', '.kywyyYk.', 'kywyyyyYk', 'kYYYYYYYk', 'kyyykyyYk', '.kyykyYk.', '..kkkkk..'],
  peixe: ['....kkk........', '..kkoOkkk...kk.', '.kobooboOk.kok.', 'kookobooboOook.', 'koobooboobook..', 'kOObOObOObOOk..', '.kObOObOOkkOOk.', '..kkOOkkk..kkk.', '....kkk........'],
  penas: ['.....k.....', '.kk.kyk.kk.', 'kppkyykkggk', 'kqppkykggGk', '.kqpkykgGk.', '..kpkykgk..', '...kvvvk...', '....kmk....', '....kmk....', '....kmk....', '....kkk....'],
  mola: ['.kkkkkkk.', 'kvvvvvvvk', '.kkkkkkk.', 'kooooooqk', '.kkkkkkk.', 'kyyyyyyyk', '.kkkkkkk.', 'kgggggggk', '.kkkkkkk.', 'kpppppppk', '.kkkkkkk.'],
  copo: ['kkkkkkkkk', 'kawaaaaak', 'kawaaaaak', 'kwwwwwwwk', 'kAwAAAAAk', '.kwAAAAk.', '.kwAAAAk.', '.kwAAAAk.', '.kAAAAAk.', '..kkkkk..'],
  caneca: ['kkkkkkkkk...', 'kuuuuuuuk...', 'kyyyyyyykkk.', 'kYyyyyyykyyk', 'kYbbbbbbk.yk', 'kYbbbbbbk.yk', 'kYyyyyyykyyk', 'kYyyyyyykkk.', 'kYyyyyyyk...', '.kkkkkkk....'],
  vaso: ['..rr.rr..', '..rryrr..', '...rrr...', '.gg.g.gg.', '..kkkkk..', '..kTTTk..', '.kttttTk.', 'kbbbbbbbk', 'kttttttTk', '.kttttTk.', '..kkkkk..'],
  retrato: ['kkkkkkkkk', 'kUUUUUUUk', 'kUaakkaUk', 'kUakbbkUk', 'kUaabbaUk', 'kUaooooUk', 'kUoooooUk', 'kuuuuuuuk', 'kkkkkkkkk'],
  controle: ['kkkkkkk', 'knvnnnk', 'knnnnnk', 'kNnNnNk', 'knnnnnk', 'kNnNnNk', 'knnnnnk', 'knNNNnk', 'knnnnnk', 'kkkkkkk'],
  rolo: ['..kkkkkkk..', '.kwwkkkwwk.', 'kwwkmmmkwwk', 'kswwkkkwwwk', 'ksswwwwwwwk', 'ksswwwwwwwk', 'ksswwwwwwwk', 'ksswwwwwwwk', '.kswwwwwwwk', '..kkkkkkwwk', '........kk.'],
}).map(([n, l]) => [n, desenhada(l, COR_MINI)])), LINHA = 13;
 
 
let oFim = null;
function fimDeitado() {
  const e = partida.estado(), r = resultado, fa = window.Fim?.alto() || 0, A = 90 + fa, o = oFim = Deitado.fim(G, A), { x, y } = o; q.globalAlpha = .5 * Math.min(1, tFim / 300); R(ESC, 0, 0, W, H); q.globalAlpha = 1; RR(OSSO, x, y, 124, A); R(VINHO, x + 1, y + A, 122, 1); centro('Conta do prejuízo', x + 62, y + 4, VINHO); let Y = y + 14;
  const l = Object.keys(Regras.COISAS), n1 = Math.ceil(l.length / 2), passo = 112 / n1; l.forEach((k, i) => { const n = tFim > 250 + i * 90 ? e.conta[k] : 0, f = MINI[k], X = Math.round(x + 6 + i % n1 * passo), V = Y + (i / n1 | 0) * 14; q.globalAlpha = n || tFim < 800 ? 1 : .4; q.drawImage(f, X + 8 - (f.width >> 1), V + (13 - f.height >> 1)); q.globalAlpha = 1; escreve(String(n), X + 18, V + 4, ESC); }); Y += 28;
  R(AZUL, x + 6, Y + 1, 112, 1); const novo = e.maior > r.recorde && tFim > 800; for (const [a, b, c] of [['Total', `${e.total} de ${e.de}`, VINHO], ['Melhor sequência', String(e.maior), novo ? VINHO : ESC], ...moscaESustos(e, true)]) { escreve(a, x + 7, Y + 5, c); escreve(b, x + 117 - mede(b), Y + 5, c); Y += 11; }
  const nv = Regras.nivelDe(Math.floor(r.mostra)), L = Regras.NUMEROS.niveis, a = L[nv - 1], b = L[nv], v = b ? (r.mostra - a) / (b - a) : 1, sobe = r.subiu && tFim - r.subiu < 1600, mais = '+' + Math.round(r.mostra - r.de), bx = x + 12 + mede('Ritmo 10'), bw = x + 112 - mede('+' + e.ganho) - bx; escreve('Ritmo ' + nv, x + 7, Y + 5, sobe ? VINHO : ESC); if (e.ganho) escreve(mais, x + 117 - mede(mais), Y + 5, VINHO); R(AZUL, bx, Y + 5, bw, 7); R('#c9cfc2', bx + 1, Y + 6, bw - 2, 5); R('#d79a3f', bx + 1, Y + 6, Math.round((bw - 2) * v), 5);
  window.Fim?.faixa(x, y + A - fa, 124, tFim); falaDoFim(o.yF, o.xF, 130); botoesFim(o.xB, o.yB, 24);
}
function fimDaFase() {
  const e = partida.estado(), r = resultado, sobe = () => { const nv = Regras.nivelDe(Math.floor(r.mostra)), L = Regras.NUMEROS.niveis, a = L[nv - 1], b = L[nv]; return { nome: 'Ritmo', n: nv, u: b ? (r.mostra - a) / (b - a) : 1, sobe: r.subiu && tFim - r.subiu < 1600 }; };
  const l = oFim = Fase.painel({ ...(G || { W, H, alto, baixo }), G, orelha: F.alt, toque: Math.ceil(44 * d / z), ms: tFim, quieto: quieto.matches, recorde: e.maior > r.recorde && !FASE.especial ? ['maiorQ', `${e.maior} seguidos`] : null, nivel: e.nivel > e.nivel0 ? sobe() : null }); falaDoFim(l.yF, l.xF, l.larg); Object.assign(areas, l.areas); B.quarto.setAttribute('aria-label', Fase.segundo().join(' '));
}
const moscaESustos = (e, junto) => junto ? [[`${e.moscas > 99 ? 'Mosca' : 'Na mosca'}: ${e.moscas}`, `Sustos: ${e.sustos}`, e.sustos ? VINHO : ESC]] : [['Na mosca', String(e.moscas), ESC], ['Sustos', `${e.sustos} de ${Regras.VIDAS}`, e.sustos ? VINHO : ESC]]; 
function botoesFim(x, yB, h) {
  (FASE ? Fase.botoes('quarto') : [['novo', ['De novo'], true], ['quarto', ['Voltar ao', 'quarto'], false]]).map(([k, l, forte]) => [k, l, ...(forte ? [VINHO, OSSO] : [OSSO, ESC])]).forEach(([k, l, c, t], i) => { const X = x + i * 63; RR(AZUL, X, yB, 61, h); RR(c, X + 1, yB + 1, 59, h - 2); l.forEach((s, j) => centro(s, X + 30, yB + (l.length === 1 ? 8 : 3 + j * 10), t)); areas[k] = [X, yB, 61, h]; }); if (FASE) B.quarto.setAttribute('aria-label', Fase.segundo().join(' '));
}
function desenhaFim() { 
  if (FASE) return fimDaFase(); if (G) return fimDeitado(); const e = partida.estado(), r = resultado, u = Math.min(1, tFim / 300), util = H - alto - baixo, fa = window.Fim?.alto() || 0, justa = util < 292 + fa, aperta = util < 264 + fa, folga = Math.max(0, util - 292 - fa), x = Math.round((W - 124) / 2), y = alto + (justa ? 19 : 20) + Math.round(folga * .4) + (quieto.matches ? 0 : Math.round((1 - u) ** 3 * 50)), A = (aperta ? 118 : justa ? 139 : 165) + fa; q.globalAlpha = .5 * u; R(ESC, 0, 0, W, H); q.globalAlpha = 1;
  RR(OSSO, x, y, 124, A); R(VINHO, x + 1, y + A, 122, 1); centro('Conta do prejuízo', x + 62, y + (aperta ? 3 : 5), VINHO); let Y = y + (aperta ? 13 : 17);
  Object.keys(Regras.COISAS).forEach((k, i) => { const n = tFim > 250 + i * 90 ? e.conta[k] : 0, f = MINI[k]; q.globalAlpha = n || tFim < 800 ? 1 : .4; q.drawImage(f, x + 12 - (f.width >> 1), Y + 1 + (11 - f.height >> 1)); escreve(Regras.COISAS[k], x + 22, Y + 3, ESC); const s = String(n), a = x + 24 + mede(Regras.COISAS[k]), b = x + 114 - mede(s); for (let p = a + 2; p < b; p += 3) R('#b9b8a8', p, Y + 9, 1, 1); escreve(s, x + 117 - mede(s), Y + 3, ESC); q.globalAlpha = 1; Y += aperta ? 11 : justa ? 12 : LINHA; });
  R(AZUL, x + 6, Y + 1, 112, 1); const linha = (a, b, c) => { escreve(a, x + 7, Y + 5, c); escreve(b, x + 117 - mede(b), Y + 5, c); Y += 11; }; if (aperta) linha(`Total: ${e.total}`, `Seguidos: ${e.maior}`, e.maior > r.recorde ? VINHO : ESC); else linha('Total', `${e.total} de ${e.de}`, VINHO);
  if (aperta) ; else if (e.maior > r.recorde && tFim > 800) { const w = mede('Seguidos') + 11, k = mede('recorde') + 4; RR(VINHO, x + w - 1, Y + 3, k, 10); escreve('recorde', x + w + 1, Y + 5, OSSO); linha('Seguidos', String(e.maior), ESC); } else linha('Melhor sequência', String(e.maior), ESC); 
  for (const l of moscaESustos(e, justa)) linha(...l); window.Fim?.faixa(x, y + A - fa, 124, tFim); const nv = Regras.nivelDe(Math.floor(r.mostra)), L = Regras.NUMEROS.niveis, a = L[nv - 1], b = L[nv], v = b ? (r.mostra - a) / (b - a) : 1, novo = r.subiu && tFim - r.subiu < 1600, nome = 'Ritmo ' + nv, mais = '+' + Math.round(r.mostra - r.de), maisW = e.ganho ? mede('+' + e.ganho) : 0;
  escreve(nome, x + 7, Y + 5, novo ? VINHO : ESC); if (e.ganho) escreve(mais, x + 117 - mede(mais), Y + 5, VINHO); const bx = justa ? x + 7 + mede('Ritmo 10') + 5 : x + 7, by = Y + (justa ? 5 : 15), bw = justa ? x + 117 - maisW - 5 - bx : 110;
  R(AZUL, bx, by, bw, 7); R('#c9cfc2', bx + 1, by + 1, bw - 2, 5); R('#d79a3f', bx + 1, by + 1, Math.round((bw - 2) * v), 5); if (novo && !justa) { const k = 1 + Math.floor((tFim - r.subiu) / 200); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (k < 5) R('#d79a3f', x + 13 + mede(nome) + i * k, Y + 8 + j * k, 1, 1); }
  const yF = y + A + (justa ? 1 : 3) + Math.round(folga * .25) + F.alt, C = W > 170 ? 130 : W, x0 = W > 170 ? x - 3 : 0; falaDoFim(yF, x0, C); const yB = yF + (justa ? 3 : 4) + Math.round(folga * .15), h = justa ? 23 : 24;
  botoesFim(x, yB, h);
}

 
const B = {}; function faz(k, nome, f) { const b = B[k] = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', nome); b.onclick = f; b.addEventListener('pointerdown', () => window.Toque?.aperta(areas[k])); $('botoes').append(b); }
const proQuarto = () => window.Passagem ? Passagem.vai('../../jogo/') : location.href = '../../jogo/', adiante = () => { if (!(FASE && modo === 'fim' && Fase.vai())) proQuarto(); }; 
faz('volta', 'Voltar ao quarto', proQuarto); faz('som', 'Som', () => { if (!Aparelho.soLiga()) Sons.mudo(!Sons.mudo()); postos = ''; }); faz('novo', 'De novo', () => comeca()); faz('quarto', 'Voltar ao quarto', adiante);
function poeBotoes() {
  const k = [modo, W, H, z, modo === 'fim' && tFim > 320, String(areas.novo)].join(); if (k === postos) return; postos = k;
  for (const n in B) { const a = areas[n], op = n.startsWith('op:'), fora = !a || op && modo !== 'abre' || (n === 'novo' || n === 'quarto') && (modo !== 'fim' || tFim < 320); B[n].hidden = fora; if (fora) continue; if (op) { Object.assign(B[n].style, { left: a[0] * z / d + 'px', top: a[1] * z / d + 'px', width: a[2] * z / d + 'px', height: a[3] * z / d + 'px' }); B[n].setAttribute('aria-pressed', n.endsWith(':' + filas().find(f => n.startsWith(`op:${f.id}:`)).atual)); continue; } const topo = n === 'som' || n === 'volta', cresce = topo ? Math.max(3, Math.ceil(44 * d / z - a[3] - 3)) : 1; const lado44 = topo ? Math.max(0, Math.ceil((44 * d / z - a[2]) / 2)) : 0; Object.assign(B[n].style, { left: Math.max(0, a[0] - lado44) * z / d + 'px', top: Math.max(0, a[1] - 3) * z / d + 'px', width: (a[2] + 2 * lado44) * z / d + 'px', height: (a[3] + 3 + cresce) * z / d + 'px' }); if (n === 'som') B[n].setAttribute('aria-pressed', !Sons.mudo()); }
}
addEventListener('resize', () => { if (!window.pronto) return; medir(); mostra(); }); 
carregar.then(() => {
  for (const f of filas()) for (const o of f.ops) faz(`op:${f.id}:${o.id}`, f.diz + o.nome, () => escolhe(f.id, o.id));
  medir(); abre(); for (const n of Figuras.nomes) for (let i = 5; i <= 60; i++) if (i % 4 === 0) Figuras.figura(n, i / 28); mostra(); window.pronto = true; window.Passagem?.abre();
  if (GRAVAR) { window.passoDe = (s, ms, cego) => { manual = s; anda(ms); if (!cego) mostra(); }; return; }
  let ant = null; 
  let paradoEm = 0; Parada.liga({ joga: () => modo === 'joga', para: () => { paradoEm = segundo(); }, segue: () => { const n = performance.now(); if (rel.ctx && rel.ctx.state !== 'running') { rel.ctx = null; rel.lat = 0; } rel.s = cru(); rel.visto = andou = n; cruAntes = -1; if (!rel.ctx) rel.base = rel.s - ATRASO - paradoEm; } });
  const roda = a => { const n = performance.now(), ms = Math.min(100, ant === null ? 0 : a - ant); if (modo === 'joga' && !Parada.sim && rel.ctx && rel.ctx.state !== 'running') Parada.para(); if (!Parada.passo(ms)) { if (modo === 'joga') lisa(n); anda(ms); } ant = a; mostra(); Sossego.pede(roda, modo === 'abre' || Parada.espera); }; requestAnimationFrame(roda);
}, deNovo);
