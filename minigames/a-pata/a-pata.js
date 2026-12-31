const busca = new URLSearchParams(location.search), $ = id => document.getElementById(id), GRAVAR = busca.has('gravar'), tela = $('tela'), g = tela.getContext('2d'), R_ = Regras, CHAVE = 'a-pata:rajado';
const novo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, cena = novo(1, 1), grossa = novo(1, 1), qCena = cena.getContext('2d'), qGrossa = grossa.getContext('2d'); let q = qCena;
let semente = +busca.get('gravar') || 3; const sorte = GRAVAR ? () => { semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } : Math.random;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', MX = 51, MY = 78; 

const FASE = window.Fase?.atual || null; 
 
const caderno = []; let relogio = 0;
const som = { toca(n, o) { GRAVAR ? caderno.push([relogio, 'toca', n, o]) : Sons.toca(n, o); }, fala(f, o) { if (GRAVAR) { caderno.push([relogio, 'fala', f, o]); return { para() { caderno.push([relogio, 'cala']); } }; } return Sons.fala(f, o); }, quarto(h) { GRAVAR ? caderno.push([relogio, 'quarto', h]) : Sons.quarto(h); } };
Sons.jeito = 'b'; const SONS = ['bote', 'acerto', 'erro', 'poeira', 'cadarco', 'mariposa', 'petisco', 'nivel']; Sons.adianta?.(SONS);

 
let ficha; { let g0 = null; try { if (busca.get('zerar') === '1') localStorage.removeItem(CHAVE); g0 = JSON.parse(localStorage.getItem(CHAVE)); } catch { } ficha = R_.novaFicha(g0); }
const TESTE = busca.has('reflexo'); if (TESTE) { ficha.pontos = R_.NUMEROS.niveis[Math.max(1, Math.min(R_.NUMEROS.niveis.length, +busca.get('reflexo') | 0)) - 1]; ficha.ensinou = true; }
const guarda = () => { if (!TESTE) try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch { } };

 
 
let G = null; function naGrossa(f) { if (!G) return f(); const era = [q, W, H, alto, baixo, z]; q = qGrossa; ({ W, H, alto, baixo, z } = G); f(); [q, W, H, alto, baixo, z] = era; }
let W = 130, H = 282, z = 1, d = 1, ox = 0, oy = 0, alto = 0, baixo = 0, folgaE = 0, folgaD = 0;
function medir() {
  if (!innerWidth || !innerHeight) return; 
  d = devicePixelRatio || 1; const w = Math.ceil(innerWidth * d), h = Math.ceil(innerHeight * d); z = Math.max(1, w / h < .8 ? Math.min(Math.floor(h / 256), Math.floor(w / 129)) : Math.floor(h / 256)); if (w / z > 170 && innerHeight >= 500) z = Math.max(1, Math.min(z, Math.floor((h - ($('topo').offsetHeight + $('base').offsetHeight) * d) / 258))); 
  W = Math.ceil(w / z); H = Math.ceil(h / z);
  tela.width = w; tela.height = h; tela.style.width = w / d + 'px'; tela.style.height = h / d + 'px'; cena.width = W; cena.height = H; ox = Math.round((W - 130) / 2); alto = Math.ceil($('topo').offsetHeight * d / z); baixo = Math.ceil($('base').offsetHeight * d / z); { const f = getComputedStyle($('folga')); folgaE = Math.ceil((parseFloat(f.paddingLeft) || 0) * d / z); folgaD = Math.ceil((parseFloat(f.paddingRight) || 0) * d / z); } 
  oy = Math.round((H - 282) * (H > 282 ? .5 : .75)); postos = ''; G = Deitado.mede(z, d); if (G) { grossa.width = G.W; grossa.height = G.H; }
}
const R = (c, x, y, w, h) => { q.fillStyle = c; q.fillRect(x, y, w, h); }, RR = (c, x, y, w, h) => { R(c, x + 1, y, w - 2, h); R(c, x, y + 1, 1, h - 2); R(c, x + w - 1, y + 1, 1, h - 2); };
 
const ACENTO = { '\u0301': ['.#', '#.'], '\u0300': ['#.', '.#'], '\u0302': ['.#.', '#.#'], '\u0303': ['.#.#', '#.#.'], '\u0308': ['#.#', '...'] };
DADOS.fonte['+'] ||= ['.....', '.....', '..#..', '..#..', '#####', '..#..', '..#..'];
function letra(c) { const [b, ...ac] = c.normalize('NFD'), f = DADOS.fonte[ac.length && b === 'i' && ac[0] !== '\u0327' ? 'ı' : b] || DADOS.fonte['?']; return { f, w: f[0].length, ac, alto: b >= 'A' && b <= 'Z' }; }
const larg = c => c === ' ' ? 3 : letra(c).w + 1, mede = l => [...l].reduce((s, c) => s + larg(c), 0) - 1;
function letraEm(c, x, y, p = 1) {
  if (c === ' ') return; const l = letra(c), risca = (m, a, b) => m.forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') q.fillRect(a + i * p, b + j * p, p, p); }));
  risca(l.f, x, y); for (const a of l.ac) a === '\u0327' ? risca(['.#', '#.'], x + ((l.w >> 1) - 1) * p, y + 7 * p) : ACENTO[a] && risca(ACENTO[a], x + p * Math.max(0, Math.round((l.w - ACENTO[a][0].length) / 2)), y - (l.alto ? 3 : 1) * p);
}
const escreve = (s, x, y, cor, p = 1) => { q.fillStyle = cor; for (const c of s) { letraEm(c, x, y, p); x += larg(c) * p; } }, centro = (s, cx, y, cor) => escreve(s, Math.round(cx - mede(s) / 2), y, cor);
function quebra(frase, cabe) { const p = frase.split(' '), l = []; let a = ''; for (const w of p) { if (a && mede(a + ' ' + w) > cabe) { l.push(a); a = w; } else a = a ? a + ' ' + w : w; } l.push(a); if (l.length === 2) { let bom = l, nota = 1e9; for (let i = 1; i < p.length; i++) { const u = [p.slice(0, i).join(' '), p.slice(i).join(' ')], m = Math.max(...u.map(mede)); if (m <= cabe && m < nota) { nota = m; bom = u; } } return Letra.semCurta(bom, cabe, mede); } for (let i = 0; i < l.length - 1; i++) { const m = l[i].match(/^(.+) (\S)$/); if (m && mede(m[2] + ' ' + l[i + 1]) <= cabe) { l[i] = m[1]; l[i + 1] = m[2] + ' ' + l[i + 1]; } } return Letra.semCurta(l, cabe, mede); }

if (FASE) Fase.pincel({ R, RR, escreve, mede, quebra, transparente: a => { q.globalAlpha = a; }, som: () => som.toca('nivel') }); if (!GRAVAR) window.Fim?.pincel({ R, escreve, mede });
const LETRAS = { R, RR, escreve, mede, quebra: quebra, transparente: a => { q.globalAlpha = a; } }; Deitado.pincel(LETRAS);

 
if (ATUAL.rosto) DADOS.rosto = ATUAL.rosto; $('tela').setAttribute('aria-label', `A pata ${ATUAL.ela ? 'da' : 'do'} ${ATUAL.nome}, a mira e a presa`);
const F = DADOS.rosto, pinta = (linhas, cor, w) => { const c = novo(w, linhas.length), p = c.getContext('2d'); linhas.forEach((l, y) => [...l].forEach((v, x) => { if (v !== '.') { p.fillStyle = cor[v]; p.fillRect(x, y, 1, 1); } })); return c; };
const rosto = {}, muda = { normal: {} }; for (const k in F.camadas) rosto[k] = pinta(F.camadas[k], F.cor, F.larg); for (const n in F.expressoes) { muda[n] = {}; for (const k in F.expressoes[n]) muda[n][k] = pinta(F.expressoes[n][k], F.cor, F.larg); }
const parte = (n, k) => muda[n][k] || rosto[k] || (k.startsWith('orelha-esquerda') ? rosto['orelha-esquerda'] : null), LETRA = 52, PONTO = 420, VIRGULA = 240;
let fala = null;
function diz([frase, cara], depois) { const tempos = []; let s = 60; for (const c of frase) { tempos.push(s); s += '.?!'.includes(c) ? PONTO : ',;:'.includes(c) ? VIRGULA : LETRA; } fala = { frase, cara, tempos, t: 0, fim: tempos.at(-1), boca: 0, troca: 0, piscar: 2600, depois, som: som.fala(frase, { gato: ATUAL.voz, cara }) }; $('lido').textContent = frase; }
function andaFala(ms) {
  const f = fala; if (!f) return; f.t += ms; const k = f.tempos.filter(s => s <= f.t).length, c = f.frase[k - 1];
  if (f.t >= f.fim || !k || '.?!,;:'.includes(c)) f.boca = 0; else if (f.t >= f.troca) { let b = [1, 2, 2, 1, 0, 2, 1][sorte() * 7 | 0]; if (b === f.boca) b = f.boca === 2 ? 1 : 2; f.boca = b; f.troca = f.t + 80 + sorte() * 50; }
  if (f.depois && f.t > f.fim + 1500 + f.frase.length * 22) segue();
}
function segue() { const f = fala; if (!f) return; if (f.t < f.fim) { f.t = f.fim; f.som.para(); return; } const n = f.depois; if (n) { fala = null; n(); } }
const jaFala = f => !!f && f.t >= f.tempos[0]; 
 
function falaDoFim(y1, x0, w) { if (!jaFala(fala)) return; const u = quieto.matches ? 1 : Math.min(1, (fala.t - fala.tempos[0]) / 160); q.save(); q.beginPath(); q.rect(x0 - 4, 0, w + 8, y1 + 2); q.clip(); caixa(y1 + Math.round((1 - u) ** 2 * 12), x0, w); q.restore(); }
function caixa(y1, x0 = 0, w = W) { 
  const f = fala; if (!jaFala(f)) return; const y0 = y1 - 54, cx = x0 + Math.max(-2, Math.min(2, w - 132)), m = cx + F.larg, e = f.t - f.piscar, olhos = e < 0 ? 1 : e < 80 ? 2 : e < 200 ? 3 : e < 290 ? 2 : (f.piscar = f.t + 2400 + sorte() * 2600, 1);
  R(AZUL, x0, y0, w, 55); R(VINHO, x0, y1 + 1, w, 1); R(OSSO, m + 1, y0 + 1, x0 + w - m - 1, 53); R('#a9bcc0', x0, y0 + 1, m - x0, 53); R('#ccd8d2', x0, y0 + 1, m - x0, 3); if (w < W) { R(AZUL, x0, y0, 1, 55); R(AZUL, x0 + w - 1, y0, 1, 55); }
  for (const c of [parte(f.cara, 'orelha-esquerda-1'), parte(f.cara, 'orelha-direita-1'), parte(f.cara, 'cabeca'), parte(f.cara, f.boca ? `boca-2-${f.boca === 1 ? 'meio' : 'aberta'}` : 'boca-fechada'), parte(f.cara, 'olhos-' + olhos)]) if (c) q.drawImage(c, cx, y1 - F.alt);
  const linhas = quebra(f.frase, x0 + w - m - 7), n = f.tempos.filter(s => s <= f.t).length; let y = y0 + Math.round((55 - (linhas.length * 12 - 5)) / 2) + 1, i = 0; q.fillStyle = ESC;
  for (const l of linhas) { let x = m + 4; for (const c of l) { if (i++ >= n) return; letraEm(c, x, y); x += larg(c); } i++; y += 12; }
}

 
const LUZ_PATA = { manha: { mul: [1.03, 1.02, .99], som: [4, 4, 2] }, tarde: { mul: [1, .985, .95], som: [3, 2, 0] }, noite: { mul: [1.04, .89, .76], som: [6, 3, 0] } }; 
const img = {}, carregar = Promise.all(['fundo-manha', 'fundo-tarde', 'fundo-noite', ATUAL.pelo ? 'molde' : 'pata', 'mariposa'].map(n => tenta(() => new Promise((ok, no) => { const i = img[n] = new Image(); i.onload = ok; i.onerror = no; i.src = n + '.png?v=12'; })))).then(() => { if (!ATUAL.pelo) return; img.patas = Object.fromEntries(DADOS.luz.map(l => [l, GatoAtual.pata(img.molde, ATUAL.pelo, LUZ_PATA[l])])); }); 
const POEIRA = ['.........................', '.........................', '............FFF..........', '.........FFFF.FFF.FFFFF..', '......aFFFa.aa.a..a...FF.', '......FFab.baaaa..a.k..F.', '.....aFababedbbbbkaa...F.', '.....a.bbeeededbbba...FF.', '....a.bddeeadddccbbb.aa..', '....abeddedadaceccc......', '....akbdaceaaeeccacka....', '.....dccdacccccaaccbbk...', '....kbccaaccccaacaabkb...', '...akccceeaccceecaaab.a..', '...kabccccccaabaeaaaka...', '..a.bbcacbbbaabbaabbb..a.', '....abbbaabaeabaabbbba...', '......kaabaaeabbbb.......', '....bbaabaabbbbbbb..a....', '...ff...kkbbbbkbba...a...', '....f.....bbbk.a.....z...', '.....ff..affa..a.a..zz...', '.......fff..b....zzzz....', '.........................', '.........................'], PELO_ = ATUAL.gato?.cor || { m: '#937a58', l: '#b99a6f', d: '#53422f' }, CORP = { k: '#4f433c', a: '#8a7d70', b: '#62564d', c: '#aa9e8f', d: '#cfc5b4', e: '#efe6d2', f: PELO_.d || PELO_.s || PELO_.m, F: PELO_.l || PELO_.m, z: '#4f7f93' }; 
 
const CHANCE = {
  poeira: [['....f..f...', '..aaaaa.f..', '.acdcaaaa..', 'aacaabaaaaf', 'adkaakabaa.', 'aaaabaabba.', '.abaabbab..', 'f.abbbbb.f.'], { a: '#8a7d70', b: '#62564d', c: '#aa9e8f', d: '#cfc5b4', f: '#aa9e8f', k: '#2e2320' }],
  cadarco: [['.kkk...kkk.', 'k...k.k...k', 'k....k....k', '.kkkkkkkkk.', '....k.k....', '...k...k...', '..k.....k..', '..p.....p..'], { k: '#4b2f3a', p: '#7fa0ad' }],
  mariposa: [['kk..k.k..kk', 'kaak.k.kaak', 'kaeakbkaeak', 'kaaaabaaaak', '.kkaabaakk.', '..kaabaak..', '.kaekbkeak.', '.kkk.k.kkk.'], { k: '#5a4030', a: '#c79a62', b: '#8a6238', e: '#f1dfb4' }] };
const desenho = (l, cor, x, y, so) => l.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') R(so || cor[c], x + i, y + j, 1, 1); }));
function mariposa(x, y, k, so) { const c = so ? silhueta : img.mariposa; q.drawImage(c, k * 41, 0, 41, 31, Math.round(x) - 20, Math.round(y) - 15, 41, 31); }
let silhueta = null; function fazSilhueta() { silhueta = novo(205, 31); const p = silhueta.getContext('2d'); p.drawImage(img.mariposa, 0, 0); p.globalCompositeOperation = 'source-in'; p.fillStyle = '#8b9a9c'; p.fillRect(0, 0, 205, 31); }
function brilho(x, y, n, cor) { for (let i = 1; i <= n; i++) for (const [a, b] of [[i, 0], [-i, 0], [0, i], [0, -i]]) R(i > n * .6 ? cor : '#fffbe8', x + a, y + b, 1, 1); R('#ffffff', x - 1, y - 1, 3, 3); }
function corda(x, y, onda, fase, ate, cai) { 
  const p = []; for (let s = 0; x + s < ate; s++) p.push([Math.round(x + s), Math.round(y - s * .05 - (cai || 0) * Math.min(1, s / 60) + Math.sin(s / 8 + fase) * onda * Math.min(1, s / 18))]);
  if (!p.length) return; for (const [a, b] of p) R('rgba(60,28,26,.35)', a, b + 3, 1, 1); for (const [a, b] of p) R('#4b2f3a', a, b - 2, 1, 5); p.forEach(([a, b], s) => R(s < 7 ? '#5b7a88' : s % 9 < 3 ? '#7fa0ad' : '#f1ead8', a, b - 1, 1, 3)); desenho(NO, { k: '#4b2f3a', a: '#f7d08a', b: '#d9923f', c: '#fff6d8', f: '#f1ead8', g: '#7fa0ad' }, p[0][0] - 5, p[0][1] - 6);
}
const NO = ['.....kkkkk...', '....kaaaaakk.', '.kk.kaccaaabk', 'kffkaaccaaabk', '.kfkaaaaaabbk', 'kggfkaaabbbbk', '.kgkkabbbbbk.', 'kffk.kbbbbk..', '.kk...kkkk...']; 
const CORMIRA = { manha: VINHO, tarde: '#fdf3d2', noite: '#f7d08a' };
function mira(raio, abre, cor, a = 1) { 
  const x0 = ox + MX, y0 = oy + MY, pts = []; for (let y = -raio - 2; y <= raio + 2; y++) for (let x = -raio - 2; x <= raio + 2; x++) { const r = Math.hypot(x, y); if (r < raio || r >= raio + 1.9) continue; const g0 = (Math.atan2(y, x) * 180 / Math.PI + 360) % 90; if (Math.min(g0, 90 - g0) >= abre) pts.push([x, y]); }
  if (cor !== VINHO) { q.globalAlpha = .55 * a; q.fillStyle = ESC; for (const [x, y] of pts) q.fillRect(x0 + x, y0 + y + 1, 1, 1); } q.globalAlpha = a; q.fillStyle = cor; for (const [x, y] of pts) q.fillRect(x0 + x, y0 + y, 1, 1); q.globalAlpha = 1;
}

 
let caca = null, modo = 'abre', tm = 0, vao = 13, onda = 5, rastro = [], faiscas = [], sobem = [], treme = 0, asa = 0, ultX = 0, parada = true, flap = 0, resultado = null, escolhida = null, ultimoToque = -1e9;
function comeca(presa) {
  if (FASE) { presa = FASE.ajuste.presa; Fase.fim = null; } const p = presa || (R_.PRESAS[busca.get('presa')] ? busca.get('presa') : R_.proxima(ficha)); caca = R_.Cacada({ presa: p, pontos: ficha.pontos, sorte, guiada: !ficha.ensinou, borda: W - ox - MX + 8, fase: FASE && FASE.ajuste }); modo = 'caca'; tm = 0; rastro = []; faiscas = []; sobem = []; fala = null; resultado = null; onda = 5; som.quarto(R_.PRESAS[p].hora); $('lido').textContent = R_.PRESAS[p].nome; if (FASE && !jaAbriu) { modo = 'abertura'; $('lido').textContent = `${Fase.titulo}. ${FASE.meta} Toque para começar.`; botoes(); return; }
  if (!ficha.ensinou) { modo = 'ensina'; diz(R_.FRASES.ensina[0], () => diz(R_.FRASES.ensina[1], () => { modo = 'caca'; })); } botoes();
}
let jaAbriu = false;
function toque() { if (modo === 'abertura') { jaAbriu = true; Sons.liga?.(); comeca(); return; } if (modo === 'ensina') segue(); else if (modo === 'caca') caca.toca(); else if (modo === 'fim' && fala && fala.t < fala.fim) segue(); }
function eventos() {
  for (const e of caca.eventos()) {
    const s = caca.estado(), a = s.alvo;
    if (e.tipo === 'bote') som.toca('bote');
    if (e.tipo === 'fase' && e.fase === 'sinal') { if (s.presa === 'poeira') som.toca('poeira'); if (s.presa === 'mariposa') som.toca('mariposa'); }
    if (e.tipo === 'erro') { som.toca('erro'); for (let i = 0; i < 5; i++) faiscas.push({ x: MX - 14 + i * 7, y: MY - 14 - (i % 2) * 3, vx: (i - 2) * 26, vy: -20, t: 0, dura: 260, cor: OSSO }); }
    if (e.tipo === 'acerto') {
      som.toca('acerto'); treme = 130; sobem.push({ s: '+' + e.pontos, t: 0 }); for (let i = 0; i < 12; i++) { const n = i * Math.PI / 6; faiscas.push({ x: MX + Math.cos(n) * 18, y: MY + Math.sin(n) * 14, vx: Math.cos(n) * 62, vy: Math.sin(n) * 50 - 14, t: 0, dura: 420 + i % 3 * 90, cor: s.presa === 'poeira' ? ['#fff6d8', '#d8cfbc', '#a99f8f'][i % 3] : '#fff1c9' }); }
      ficha.pontos = s.pontos; ficha.colecao[s.presa] = (ficha.colecao[s.presa] || 0) + 1; guarda();
    }
    if (e.tipo === 'pousa') asa = 0;
    if (e.tipo === 'fim') { ficha.ensinou = true; ficha.cacadas++; ficha.ultima = s.presa; guarda(); }
  }
}
function abreFim() {
  const e = caca.estado(); resultado = { e, de: e.pontos - e.ganho, mostra: e.pontos - e.ganho, nivel: e.nivel0, falou: false, comidos: 0 }; escolhida = busca.get('presa') && R_.PRESAS[busca.get('presa')] ? busca.get('presa') : R_.proxima(ficha); modo = 'fim'; tm = 0; if (FASE) Fase.termina(e); window.Fim?.fecha('a-pata', e.pegou); fala = null; botoes(); $('lido').textContent = `Pegou ${e.pegou} de ${e.chances}. Reflexo ${e.nivel}, mais ${e.ganho}.${FASE ? Fase.lido() : ''}${window.Fim?.lido() || ''}`;
}
function andaFim(ms) {
  const r = resultado, e = r.e; tm += ms; const n = Math.min(e.pegou, Math.max(0, Math.floor((tm - 380) / 170))); if (n > r.comidos) { r.comidos = n; if (n === 1) som.toca('petisco'); }
  const t1 = 500 + e.pegou * 170, u = Math.max(0, Math.min(1, (tm - t1) / 900)); r.mostra = r.de + e.ganho * u; const nv = R_.nivelDe(Math.floor(r.mostra)); if (nv > r.nivel) { r.nivel = nv; r.subiu = tm; som.toca('nivel'); }
  if (!r.falou && tm > Math.max(t1 + (e.ganho ? 1150 : 250) + (r.subiu ? 500 : 0), FASE ? Fase.contou() : 0)) { r.falou = true; diz(R_.falaDoFim(e, sorte, ATUAL)); }
}
function anda(ms) {
  relogio += ms; andaFala(ms); if (modo === 'fim') { andaFim(ms); return; } if (modo === 'abertura') tm += ms; if (modo !== 'caca') return;
  tm += ms; caca.passo(ms); const e = caca.estado(), a = e.alvo; eventos();
  treme = Math.max(0, treme - ms); for (const f of faiscas) { f.t += ms; f.x += f.vx * ms / 1000; f.y += f.vy * ms / 1000; f.vy += 90 * ms / 1000; f.vx *= .97; } faiscas = faiscas.filter(f => f.t < f.dura); for (const s of sobem) s.t += ms; sobem = sobem.filter(s => s.t < 800);
  vao += ((a && a.modo === 'anda' && a.dentro ? 3 : 13) - vao) * Math.min(1, ms / 60);
  if (e.presa === 'cadarco' && a) { const v = Math.abs(a.x - ultX) / ms * 1000, corre = v > 40 && a.modo !== 'pega'; if (corre && parada) som.toca('cadarco'); parada = !corre; ultX = a.x; onda += ((a.fase === 'sinal' ? .4 : corre && a.fase !== 'joga' ? 1.6 : 5) - onda) * Math.min(1, ms / (a.fase === 'sinal' ? 90 : 160)); }
  if (e.presa === 'mariposa') { const v = a || e.repouso && { x: e.repouso[0], y: e.repouso[1] }, voa = a && a.modo !== 'pousa'; if (a && voa) { rastro.push([a.x, a.y, e.t]); if ((flap -= ms) <= 0) { flap = 1300; if (a.modo === 'anda' && a.fase !== 'sinal') som.toca('mariposa', { volume: .4 }); } } rastro = rastro.filter(p => e.t - p[2] < 1300); }
  if (caca.acabou && (tm += 0, (caca.espera = (caca.espera || 0) + ms) > 700)) abreFim();
}
function qualPata(e) {
  const p = e.pata, Q = DADOS.quadros, de = (n, i) => Q[n][0] + Math.max(0, Math.min(Q[n][1] - 1, i)), a = e.alvo;
  if (p.fase === 'parada') { const perto = a && a.modo === 'anda' && Math.hypot(a.x, a.y) < e.raio + 40; if (perto) { const k = Math.floor(e.t / 120) % 4; return k % 2 ? de('parada', 0) : de('ginga', k >> 1); } return de('parada', Math.floor(e.t / 1300) % 2); }
  if (p.fase === 'prende') return de('prende', p.t < 110 ? 0 : 1); if (p.fase === 'volta') return de('volta', Math.floor((1 - (1 - p.u) ** 1.6) * 7)); return de(p.fase, Math.floor(p.u * Q[p.fase][1]));
}
function pata(k, luz) { const [px, py, pw, ph] = DADOS.pata; q.drawImage(img.patas ? img.patas[luz] : img.pata, k * pw, img.patas ? 0 : DADOS.luz.indexOf(luz) * ph, pw, ph, ox + px, oy + py, pw, ph); }
 
const TUFO = POEIRA.filter((l, i) => i > 3 && i < 21 && i % 2), pontas = {}; let trouxe = -1e9;
function ponta(k) { 
  if (pontas[k]) return pontas[k]; const [, , pw, ph] = DADOS.pata, c = Object.assign(document.createElement('canvas'), { width: pw, height: ph }), p = c.getContext('2d', { willReadFrequently: true }); p.drawImage(img.patas ? img.patas.manha : img.pata, k * pw, 0, pw, ph, 0, 0, pw, ph); const d = p.getImageData(0, 0, pw, ph).data;
  for (let y = 0; y < ph; y++) { let n = 0, s = 0; for (let x = 0; x < pw; x++) if (d[(y * pw + x) * 4 + 3] > 99) { n++; s += x; } if (n > 14) return pontas[k] = [Math.round(s / n), y]; } return pontas[k] = [pw >> 1, 0];
}
function nasUnhas(e, k) {
  const p = e.pata; if (p.fase === 'prende' && p.acerta) trouxe = e.t; const u = (e.t - trouxe) / 1000; if (e.presa === 'cadarco' || u > 1.1 || p.fase === 'bote' || p.fase === 'vazio') return;
  const [a, b] = ponta(k), x = ox + DADOS.pata[0] + a, y = oy + DADOS.pata[1] + b; q.globalAlpha = Math.min(1, (1.1 - u) * 4);
  if (e.presa === 'poeira') { desenho(TUFO, CORP, x - 12, y - 5); for (let i = 0; i < 5; i++) R(i % 2 ? '#aa9e8f' : '#62564d', x - 14 + i * 7, y + 6 + Math.round((u * 30 + i * 9) % 26), 1, 1); }
  else for (let i = 0; i < 26; i++) { const g = (i * 37) % 38 - 19, h = (i * 23) % 13, cai = h > 9 ? Math.round(u * 34) : 0; if (Math.floor(e.t / 90 + i) % 5) R(['#fff6d8', '#f7d08a', '#e0a93a'][i % 3], x + g, y + 2 + h + Math.abs(g >> 2) + cai, i % 4 ? 1 : 2, 1); } q.globalAlpha = 1;
}
function presa(e) {
  const a = e.alvo, x = a ? ox + MX + a.x : 0, y = a ? oy + MY + a.y : 0;
  if (e.presa === 'poeira' && a) {
    if (a.modo === 'pega') return; q.globalAlpha = Math.max(0, a.vista); const b = Math.round(Math.sin(e.t / 260)); desenho(POEIRA, CORP, Math.round(x) - 11, Math.round(y) - 11 + (a.modo === 'anda' ? 0 : b)); const s = a.fase === 'sinal' || a.dentro && a.modo === 'anda'; if (s) brilho(Math.round(x) + 6, Math.round(y) - 6, a.fase === 'sinal' ? 3 + Math.round(2.5 + 2.5 * Math.sin(e.t / 130)) : 4, '#e0a93a'); q.globalAlpha = 1;
  }
  if (e.presa === 'cadarco' && a) { const tr = a.fase === 'sinal' && a.modo === 'anda' ? Math.round(Math.sin(e.t / 22)) * .5 : 0; corda(x, y + tr, Math.max(0, onda), a.x / 14, W + 4, a.modo === 'pega' ? Math.max(0, a.y * 1.0) : 0); if (a.modo === 'anda' && (a.fase === 'sinal' || a.dentro)) brilho(Math.round(x) + 5, Math.round(y) - 6, a.fase === 'sinal' ? 3 + Math.round(2.5 + 2.5 * Math.sin(e.t / 130)) : 4, '#fffbe0'); }
  if (e.presa === 'mariposa') {
    if (a && a.modo !== 'pousa' && a.modo !== 'pega') { let ant = null, som_ = 0; for (let i = rastro.length - 1; i >= 0; i--) { const p = rastro[i]; if (ant) som_ += Math.hypot(p[0] - ant[0], p[1] - ant[1]); ant = p; if (som_ >= 5) { som_ = 0; const v = 1 - (e.t - p[2]) / 1300; if (Math.hypot(p[0] - a.x, p[1] - a.y) > 13) { q.globalAlpha = .2 + .6 * Math.max(0, v); R('#f3e3b4', Math.round(ox + MX + p[0]), Math.round(oy + MY + p[1]), 2, v > .5 ? 2 : 1); q.globalAlpha = 1; } } } }
    const p = a || e.repouso && { x: e.repouso[0], y: e.repouso[1], modo: e.repouso[0] === R_.POUSO[0] ? 'pousa' : 'espera', t: e.t }; if (!p) return; const X = ox + MX + p.x, Y = oy + MY + p.y;
    if (p.modo === 'pousa') mariposa(X, Y, p.t % 2600 < 2300 ? 3 : 2); else if (p.modo === 'pega' && !p.solta) mariposa(X, Y + 2, 4); else if (p.fase === 'sinal') mariposa(X, Y, [0, 4, 0, 1][Math.floor(e.t / 50) % 4]); else mariposa(X, Y + (p.modo === 'espera' ? Math.sin(e.t / 300) * 1.5 : 0), [0, 1, 2, 1, 0, 4][Math.floor(e.t / 42) % 6]);
  }
}
function fundo(luz) { const i = img['fundo-' + luz], [fx, fy, fw, fh] = DADOS.fundo, x = ox + fx, y = oy + fy; if (x > 0) q.drawImage(i, 0, 0, 1, fh, 0, y, x, fh); if (x + fw < W) q.drawImage(i, fw - 1, 0, 1, fh, x + fw, y, W - x - fw, fh); q.drawImage(i, x, y); if (y > 0) q.drawImage(i, 0, 0, fw, 1, x, 0, fw, y); }
const ALTO = ['....k....', '...kk.k..', '.kkkk..k.', '.kkkk.k.k', '.kkkk..k.', '...kk.k..', '....k....'], MUDO = ['....k....', '...kk....', '.kkkk.k.k', '.kkkk..k.', '.kkkk.k.k', '...kk....', '....k....'];
function icone() { const m = GRAVAR ? ALTO : Aparelho.icone(ALTO, MUDO, 5); if (modo === 'fim') { const [x, y] = areas.canto; desenho(m, { k: FASE ? OSSO : AZUL }, x, y); return FASE ? [x - 4, y - 4, 17, 15] : [x - 3, y - 3, 17, 13]; } const x = G ? G.D - 17 : W - 3 - 17 - (W > 190 ? 2 : 0) - folgaD, y = alto + (G ? 3 : 18); q.globalAlpha = .72; RR(ESC, x, y, 17, 13); q.globalAlpha = 1; desenho(m, { k: OSSO }, x + 4, y + 3); return [x, y, 17, 13]; }
const SETA = ['...k.....', '..kk.....', '.kkkkkkkk', 'kkkkkkkkk', '.kkkkkkkk', '..kk.....', '...k.....'];
function hud(e) {
  const x0 = Math.max(3, ox + 3 - Math.min(ox, 0)), w = G ? Math.min(124, G.M - 34 - G.E) : Math.min(W - 6, 124), X = G ? G.E : W > 170 ? 3 + folgaE : Math.round((W - w) / 2), y = alto + 3; if (G && modo === 'abertura') { q.globalAlpha = .72; RR(ESC, X, y, 17, 15); q.globalAlpha = 1; desenho(SETA, { k: OSSO }, X + 4, y + 4); areas.volta = [X, y, 17, 15]; return; } q.globalAlpha = .72; RR(ESC, X, y, 17, 13); RR(ESC, X + 20, y, w - 20, 13); const s = 'Seguidas: ' + e.seguidas; RR(ESC, X, y + 15, FASE ? 84 : mede(s) + 10, 13); q.globalAlpha = 1;
  const n = `${Math.max(1, e.chance)} de ${e.chances}`; desenho(SETA, { k: OSSO }, X + 4, y + 3); areas.volta = [X, y, 17, 13]; 
  escreve(R_.PRESAS[e.presa].nome, X + 25, y + 3, OSSO); escreve(n, X + w - 5 - mede(n), y + 3, OSSO); if (FASE) Fase.contador(X, y + 15, 84, e); else escreve(s, X + 5, y + 18, e.seguidas ? '#f7d08a' : OSSO);
}
function desenhaCaca() {
  const e = caca.estado(), P = R_.PRESAS[e.presa], a = e.alvo, luz = P.luz, tx = treme && !quieto.matches ? [2, -2, 1, -1, 0][Math.floor((130 - treme) / 26)] || 0 : 0; q.save(); q.translate(tx, 0); fundo(luz);
  if (luz === 'manha') for (let i = 0; i < 14; i++) { const u = (relogio / 1000 * (3 + i % 4) + i * 53) % 230, x = 88 - u * .42 + (i * 37 % 60) - 24 + Math.sin(relogio / 1400 + i) * 3, y = 10 + u; q.globalAlpha = .75 * Math.min(1, u / 30, (230 - u) / 60); R(i % 3 ? '#fffdf0' : '#e8cf96', ox + Math.round(x), oy + Math.round(y), 1, 1); } q.globalAlpha = 1;
  const pega = a && (a.modo === 'pega' && !a.solta); const pegou_ = e.pata.fase === 'prende' && e.pata.acerta || pega && a.t < 420; if (pegou_) { const u = Math.min(1, (a ? a.t : 420) / 420); mira(e.raio, 0, luz === 'manha' ? '#d9742e' : '#fff6d8'); mira(e.raio + 1, 0, luz === 'manha' ? '#d9742e' : '#fff6d8'); if (!quieto.matches && u < 1) mira(e.raio + 3 + Math.round(u * 12), 0, luz === 'manha' ? '#d9742e' : '#fff6d8', .8 * (1 - u)); } else mira(e.raio, vao, CORMIRA[luz]);
  if (a && a.lenta && a.modo === 'anda' && (a.fase === 'sinal' || a.dentro)) mira(e.raio + 4 + Math.round(1.5 + 1.5 * Math.sin(e.t / 1000 * Math.PI * 2 * 1.5)), a.dentro ? 3 : 24, CORMIRA[luz]); 
  const cobre = e.pata.fase === 'bote' || e.pata.fase === 'prende' || e.pata.fase === 'vazio' || pega; if (cobre || a && a.modo === 'pousa') { presa(e); pata(qualPata(e), luz); nasUnhas(e, qualPata(e)); } else { pata(qualPata(e), luz); nasUnhas(e, qualPata(e)); presa(e); }
  for (const f of faiscas) { q.globalAlpha = Math.min(1, 2 * (1 - f.t / f.dura)); R(f.cor, ox + Math.round(f.x), oy + Math.round(f.y), 2, 2); } q.globalAlpha = 1;
  const lado = W < 300 && oy + MY - 37 < alto + 37; 
  if (!G) for (const s of sobem) { const y = Math.max(W < 300 ? alto + 36 : 0, oy + MY - (lado ? 8 : 34) - Math.round((lado ? 9 : 12) * (1 - (1 - Math.min(1, s.t / 500)) ** 2))), x = ox + MX + (lado ? 44 : 0), w = mede(s.s) + 8; q.globalAlpha = s.t > 650 ? .5 : 1; RR(ESC, x - (w >> 1), y - 3, w, 13); centro(s.s, x, y, '#f7d08a'); q.globalAlpha = 1; }
  q.restore(); naGrossa(() => { if (G) for (const s of sobem) { const w = mede(s.s) + 8, x = Math.round((ox + MX) / 2) + 24, y = Math.round((oy + MY) / 2) - Math.round(6 * Math.min(1, s.t / 500)); q.globalAlpha = s.t > 650 ? .5 : 1; RR(ESC, x, y - 3, w, 13); escreve(s.s, x + 4, y, '#f7d08a'); q.globalAlpha = 1; } hud(e); });
}
 
let areas = {};
function fimDaFase() {
  const r = resultado, e = r.e, sobe = () => { const nv = R_.nivelDe(Math.floor(r.mostra)), L = R_.NUMEROS.niveis, a = L[nv - 1], b = L[nv]; return { nome: 'Reflexo', n: nv, u: b ? (r.mostra - a) / (b - a) : 1, sobe: r.subiu && tm - r.subiu < 1600 }; };
  const l = Fase.painel({ W, H, alto, baixo, G, orelha: F.alt, toque: Math.ceil(44 * d / z), ms: tm, quieto: quieto.matches, recorde: null, nivel: e.nivel > e.nivel0 ? sobe() : null }), xV = G ? l.xv : l.x, xs = G ? l.xs : l.x + 107, y = alto + 3; falaDoFim(l.yF, l.xF, l.larg);
  for (const X of [xV, xs]) { q.globalAlpha = .78; RR(ESC, X, y, 17, 15); q.globalAlpha = 1; } desenho(SETA, { k: OSSO }, xV + 4, y + 4); areas = { ...l.areas, volta: [xV, y, 17, 15], canto: [xs + 4, y + 4] }; B.quarto.setAttribute('aria-label', Fase.segundo().join(' '));
}
function desenhaFim() {
  if (FASE) { if (!G) fundo(R_.PRESAS[resultado.e.presa].luz); return fimDaFase(); }
  const r = resultado, e = r.e, u = Math.min(1, tm / 320), sobe = quieto.matches ? 0 : Math.round((1 - u) ** 3 * 60); if (!G) fundo(R_.PRESAS[e.presa].luz); q.globalAlpha = .45 * u; R(ESC, 0, 0, W, H); q.globalAlpha = 1;
  const util = H - alto - baixo, fa = window.Fim?.alto() || 0, A = 106 + fa, folga = Math.max(0, util - 158 - A), falta = Math.max(0, 132 + A - util), f1 = Math.min(3, falta), f2 = Math.min(2, falta - f1), f3 = Math.min(4, falta - f1 - f2), 
     o = G && Deitado.fim(G, A), x = o ? o.x : Math.round((W - 124) / 2), y = o ? o.y : alto + 20 - f2 + Math.round(folga * .4) + sobe, meio = x + 62; RR(OSSO, x, y, 124, A); R(VINHO, x + 1, y + A, 122, 1); centro(`Pegou ${e.pegou} de ${e.chances}`, meio, y + 6, ESC);
  const vaoP = Math.min(21, Math.floor(108 / e.chances)), [PC, CORC] = CHANCE[e.presa], xP = meio - Math.round((vaoP * (e.chances - 1) + PC[0].length) / 2), yP = y + 19; for (let i = 0; i < e.chances; i++) { const X = xP + i * vaoP, k = tm - 380 - (i + 1) * 170, foi = i < e.pegou && k > 0; desenho(PC, foi ? CORC : {}, X, yP - (foi ? Math.round(Math.max(0, 1 - k / 120) * 8) : 0), foi ? null : '#cfcfbe'); }
  const nv = R_.nivelDe(Math.floor(r.mostra)), L = R_.NUMEROS.niveis, a = L[nv - 1], b = L[nv], v = b ? (r.mostra - a) / (b - a) : 1, novo_ = r.subiu && tm - r.subiu < 1600; escreve('Reflexo ' + nv, x + 8, y + 34, novo_ ? VINHO : ESC); if (e.ganho) { const s = '+' + Math.round(r.mostra - r.de); escreve(s, x + 116 - mede(s), y + 34, VINHO); }
  R(AZUL, x + 8, y + 46, 108, 7); R('#c9cfc2', x + 9, y + 47, 106, 5); R('#d79a3f', x + 9, y + 47, Math.round(106 * v), 5); if (novo_) { const k = 1 + Math.floor((tm - r.subiu) / 200); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (k < 5) R('#d79a3f', x + 12 + mede('Reflexo ' + nv) + i * k, y + 37 + j * k, 1, 1); }
  const xV = o ? o.xv : x, yV = alto + 3; q.globalAlpha = .78; RR(ESC, xV, yV, 17, 15); q.globalAlpha = 1; desenho(SETA, { k: OSSO }, xV + 4, yV + 4); 
  areas = { canto: [x + 108, y + 6], volta: [xV, yV, 17, 15] };
  R_.ORDEM.forEach((p, i) => { const X = x + 8 + i * 37, Y = y + 59, tem = ficha.colecao[p], pode = R_.PRESAS[p].abre <= nv, sel = p === escolhida; R(sel ? VINHO : AZUL, X, Y, 34, 40); R(tem ? { manha: '#cfe0d6', tarde: '#c4705a', noite: '#5d5f86' }[R_.PRESAS[p].luz] : pode ? '#d6dccf' : '#bcc6c2', X + (sel ? 2 : 1), Y + (sel ? 2 : 1), sel ? 30 : 32, sel ? 36 : 38);
    const so = tem ? null : '#8b9a9c', cx = X + 17, cy = Y + 20; if (p === 'poeira') { desenho(POEIRA, CORP, cx - 11, cy - 11, so); if (tem) brilho(cx + 6, cy - 6, 3, '#e0a93a'); } else if (p === 'mariposa') { q.save(); q.beginPath(); q.rect(X + 2, Y + 2, 30, 36); q.clip(); mariposa(cx, cy, 0, so); q.restore(); } else laco(cx, cy, so); areas['presa-' + p] = pode ? [X, Y, 34, 40] : null; });
  window.Fim?.faixa(x, y + A - fa, 124, tm - e.pegou * 170);
  const yF = o ? o.yF : y + A + 5 - f3 + Math.round(folga * .2) + F.alt, larga = W > 170, xF = o ? o.xF : larga ? x - 3 : 0; falaDoFim(yF, xF, larga ? 130 : W);
  const yB = yF + 5 - (o ? 0 : f1) + Math.round(folga * .2); { const h = o ? 24 : Math.max(24, Math.min(H - baixo - yB - 2, Math.ceil(44 * d / z) - 2)); [['novo', ['Caçar', 'de novo'], true], ['quarto', ['Voltar ao', 'quarto'], false]].map(([k, l, forte]) => [k, l, ...(forte ? [VINHO, OSSO] : [OSSO, ESC])]).forEach(([k, l, c, t], i) => { const X = (o ? o.xB : x) + i * 63; RR(AZUL, X, yB, 61, h); RR(c, X + 1, yB + 1, 59, h - 2); l.forEach((s, j) => centro(s, X + 30, yB + (h >> 1) - (l.length > 1 ? 9 : 4) + j * 10, t)); areas[k] = [X, yB, 61, h]; }); }
}
function laco(cx, cy, so) { const c = so || '#4b2f3a', f = so || '#f1ead8', e = (x, y, a, b) => { for (let t = 0; t < 44; t++) { const n = t / 44 * Math.PI * 2; R(c, Math.round(cx + x + Math.cos(n) * a) - 1, Math.round(cy + y + Math.sin(n) * b) - 1, 3, 3); } for (let t = 0; t < 44; t++) { const n = t / 44 * Math.PI * 2; R(f, Math.round(cx + x + Math.cos(n) * a), Math.round(cy + y + Math.sin(n) * b), 1, 1); } }; e(-6, -3, 5, 4); e(6, -3, 5, 4); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { R(c, cx + s * Math.round(i * .7) - 1, cy + i, 3, 2); R(so || (i > 8 ? '#7fa0ad' : f), cx + s * Math.round(i * .7), cy + i, 1, 2); } R(c, cx - 2, cy - 4, 5, 5); R(f, cx - 1, cy - 3, 3, 3); }

 
function desenhaAbertura() {
  q.globalAlpha = .3; R(ESC, 0, 0, W, H); q.globalAlpha = 1; if (G) { Fase.abertura(0, 0, '', G); Deitado.convite(G); return; } const M = Math.round(W / 2); Fase.abertura(M, alto + Math.max(40, Math.round((H - alto - 130) * .3))); 
  const s = 'Toque para começar', w = mede(s) + 16, y = H - baixo - 27; RR(AZUL, M - (w >> 1), y, w, 20); RR(VINHO, M - (w >> 1) + 1, y + 1, w - 2, 18); centro(s, M, y + 6, OSSO);
}
function mostra() {
  if (!caca) return; if (G) qGrossa.clearRect(0, 0, G.W, G.H); if (modo === 'fim') { if (G) fundo(R_.PRESAS[caca.estado().presa].luz); naGrossa(desenhaFim); } else { desenhaCaca(); if (modo === 'ensina' && fala) naGrossa(() => { const l = W > 170 ? 160 : W; if (G) return caixa(H - 5 - baixo, G.M + 17, G.D - G.M - 17); caixa(H - 5 - baixo, W > 170 ? Math.round((W - l) / 2) : 0, l); }); }
  naGrossa(() => { if (modo === 'abertura') { desenhaAbertura(); if (G) hud(caca.estado()); } areas.som = icone(); Parada.pinta(LETRAS, G ? G.W : W, G ? G.H : H, baixo, G); window.Toque?.pinta(q); }); if (window.dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; }
  g.imageSmoothingEnabled = false; g.drawImage(cena, 0, 0, W * z, H * z); if (G) g.drawImage(grossa, 0, 0, G.W * G.z, G.H * G.z); naGrossa(poeBotoes);
}
 
const B = {}; let postos = '';
function faz(k, nome, f) { const b = B[k] = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', nome); b.onclick = f; b.addEventListener('pointerdown', () => window.Toque?.aperta(areas[k])); $('botoes').append(b); }
faz('som', 'Som', () => { if (!Aparelho.soLiga()) Sons.mudo(!Sons.mudo()); B.som.setAttribute('aria-pressed', !Sons.mudo()); }); B.som.setAttribute('aria-pressed', !Sons.mudo());
for (const p of R_.ORDEM) faz('presa-' + p, R_.PRESAS[p].nome, () => { escolhida = p; postos = ''; });
const proQuarto = () => window.Passagem ? Passagem.vai('../../jogo/') : location.href = '../../jogo/', adiante = () => { if (!(FASE && modo === 'fim' && Fase.vai())) proQuarto(); }; 
faz('novo', 'Caçar de novo', () => comeca(escolhida)); faz('volta', 'Voltar ao quarto', proQuarto); faz('quarto', 'Voltar ao quarto', adiante);
function botoes() { postos = ''; }
function poeBotoes() {
  const k = [modo, W, H, z, escolhida, modo === 'fim' && tm > 320, areas.novo, Object.entries(areas).filter(a => a[1]).length].join(); if (k === postos) return; postos = k;
  for (const n in B) { if (n === 'canto') continue; const a = areas[n], sai = n === 'volta', fora = !a || n !== 'som' && !sai && (modo !== 'fim' || tm < 320); B[n].hidden = fora; if (fora) continue; const m = n === 'som' || sai ? Math.max(0, Math.ceil((44 * d / z - 13) / 2)) : n.startsWith('presa') ? 0 : 1, mx = modo === 'fim' && (sai || n === 'som') ? Math.max(0, Math.ceil((44 * d / z - a[2]) / 2)) : m; Object.assign(B[n].style, { left: Math.max(0, (G && n === 'som' ? Math.min(a[0] - mx, innerWidth * d / z - a[2] - 2 * mx) : a[0] - mx) * z / d) + 'px', top: Math.max(0, (a[1] - m) * z / d) + 'px', width: (a[2] + 2 * Math.max(mx, sai || n === 'som' ? Math.ceil((44 * d / z - a[2]) / 2) : 0)) * z / d + 'px', height: (a[3] + 2 * m) * z / d + 'px' }); if (n.startsWith('presa')) B[n].setAttribute('aria-pressed', n === 'presa-' + escolhida); }
}
addEventListener('pointerdown', e => { if (e.button > 0 || e.target.closest?.('button')) return; e.preventDefault(); toque(); }); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && !e.target.closest?.('button')) { e.preventDefault(); toque(); } });
addEventListener('resize', () => { medir(); mostra(); });
carregar.then(() => {
  fazSilhueta(); medir(); comeca(); mostra(); window.pronto = true; window.Passagem?.abre();
  if (GRAVAR) { window.passoDe = ms => { anda(ms); mostra(); }; return; }
  let ant = null; Parada.liga({ joga: () => modo === 'ensina' || modo === 'caca' && !caca.acabou }); const roda = t => { const ms = Math.min(100, ant === null ? 0 : t - ant); if (!Parada.passo(ms)) anda(ms); ant = t; mostra(); Sossego.pede(roda, modo === 'abertura' || Parada.espera); }; requestAnimationFrame(roda);
});
