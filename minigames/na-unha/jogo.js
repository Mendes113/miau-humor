const busca = new URLSearchParams(location.search), $ = id => document.getElementById(id), GRAVAR = busca.has('gravar'), tela = $('tela'), g = tela.getContext('2d');
const novaTela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, cena = novaTela(1, 1), grossa = novaTela(1, 1), qCena = cena.getContext('2d'), qGrossa = grossa.getContext('2d'); let q = qCena;
let semente = +busca.get('gravar') || 3; const sorte = GRAVAR ? () => { semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } : Math.random;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', LUZ = '#f7d08a', VERDE = '#a8d67a';

 
const FASE = window.Fase?.atual || null; 
const CHAVE = 'na-unha:rajado', TESTE = busca.has('garra'); let ficha, extra = null; { let g0 = null; try { if (busca.get('zerar') === '1') for (const k of [CHAVE, 'na-unha:extra']) localStorage.removeItem(k); g0 = JSON.parse(localStorage.getItem(CHAVE)); extra = JSON.parse(localStorage.getItem('na-unha:extra')); if (g0 && g0.v === 1 && g0.ganhas === undefined && extra && extra.v === 1) g0 = { ...extra, ...g0 }; } catch { } ficha = Regras.novaFicha(g0); }
if (TESTE) { ficha.pontos = Regras.NUMEROS.niveis[Math.max(1, Math.min(Regras.NUMEROS.niveis.length, +busca.get('garra') | 0)) - 1]; ficha.ensinou = true; ficha.embalou = true; }
const guarda = () => { if (!TESTE) try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch { } };
if (extra && !TESTE) { guarda(); try { localStorage.removeItem('na-unha:extra'); } catch { } } 
const FORCADA = Regras.UNHAS.some(u => u.id === busca.get('unha')) ? busca.get('unha') : null; let vendo = null; 
const unha = () => Unhas.L[modo === 'abre' && vendo || FORCADA || ficha.unha]; 

 
 
 
let G = null; function naGrossa(f) { if (!G) return f(); const era = [q, W, H, alto, baixo, z]; q = qGrossa; ({ W, H, alto, baixo, z } = G); f(); [q, W, H, alto, baixo, z] = era; }
let W = 130, H = 282, z = 1, d = 1, alto = 0, baixo = 0, postos = '', dobra = 230;
function medir() {
  if (!innerWidth || !innerHeight) return; 
  d = devicePixelRatio || 1; const w = Math.ceil(innerWidth * d), h = Math.ceil(innerHeight * d); z = Math.max(1, w / h < .8 ? Math.min(Math.floor(h / 256), Math.floor(w / 129)) : Math.floor(h / 256)); if (w / z > 170 && innerHeight >= 500) z = Math.max(1, Math.min(z, Math.floor((h - ($('topo').offsetHeight + $('base').offsetHeight) * d) / 258))); 
  W = Math.ceil(w / z); H = Math.ceil(h / z);
  tela.width = w; tela.height = h; tela.style.width = w / d + 'px'; tela.style.height = h / d + 'px'; cena.width = W; cena.height = H; alto = Math.ceil($('topo').offsetHeight * d / z); baixo = Math.ceil($('base').offsetHeight * d / z);
  dobra = H - baixo - 52; postos = ''; G = Deitado.mede(z, d, 41); if (G) { grossa.width = G.W; grossa.height = G.H; } fazSofa();
}
const R = (c, x, y, w, h) => { q.fillStyle = c; q.fillRect(x, y, w, h); }, RR = (c, x, y, w, h) => { R(c, x + 1, y, w - 2, h); R(c, x, y + 1, 1, h - 2); R(c, x + w - 1, y + 1, 1, h - 2); };
 
const mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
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
if (ATUAL.rosto) DADOS.rosto = ATUAL.rosto;
const F = DADOS.rosto, rosto = {}; { const pinta = linhas => { const c = novaTela(F.larg, linhas.length), p = c.getContext('2d'); linhas.forEach((l, y) => [...l].forEach((v, x) => { if (v !== '.') { p.fillStyle = F.cor[v]; p.fillRect(x, y, 1, 1); } })); return c; }; for (const k in F.camadas) rosto[k] = pinta(F.camadas[k]); for (const e of ['desdem', 'susto']) for (const k in F[e]) rosto[(e === 'susto' ? 'susto-' : '') + k] = pinta(F[e][k]); }
if (FASE) Fase.pincel({ R, RR, escreve, mede, quebra: quebraLinha, transparente: a => { q.globalAlpha = a; }, som: () => som('nivel') }); if (!GRAVAR) window.Fim?.pincel({ R, escreve, mede });
const LETRAS = { R, RR, escreve, mede, quebra: quebraLinha, transparente: a => { q.globalAlpha = a; } }; Deitado.pincel(LETRAS);
let fala = null, oFim = null;
function diz(frase, cara = 'desdem', some = 0) { const tempos = Sons.temposDe(frase).map(s => s * 1000); fala = { frase, cara, some, tempos, t: 0, fim: tempos.at(-1), boca: 0, troca: 0, piscar: 2600 }; som('fala', frase, cara); $('lido').textContent = frase; }
function andaFala(ms) { const f = fala; if (!f) return; f.t += ms; const k = f.tempos.filter(s => s <= f.t).length, c = f.frase[k - 1]; if (f.t >= f.fim || !k || '.?!,;:'.includes(c)) f.boca = 0; else if (f.t >= f.troca) { let b = [1, 2, 2, 1, 0, 2, 1][sorte() * 7 | 0]; if (b === f.boca) b = f.boca === 2 ? 1 : 2; f.boca = b; f.troca = f.t + 80 + sorte() * 50; } }
const jaFala = f => !!f && f.t >= f.tempos[0]; 
 
function falaDoFim(y1, x0, w) { if (!jaFala(fala)) return; const u = quieto.matches ? 1 : Math.min(1, (fala.t - fala.tempos[0]) / 160); q.save(); q.beginPath(); q.rect(x0 - 4, 0, w + 8, y1 + 2); q.clip(); caixaFala(y1 + Math.round((1 - u) ** 2 * 12), x0, w); q.restore(); }
const noPonto = (s, cabe) => { const l = quebraLinha(s, cabe), p = s.split(/(?<=[.?!]) /).flatMap(x => quebraLinha(x, cabe)); return p.length > l.length ? l : Letra.semCurta(p, cabe, mede); }; 
function caixaFala(y1, x0, w) {
  const f = fala; if (!jaFala(f)) return; const y0 = y1 - 54, m = x0 + F.larg; R(AZUL, x0, y0, w, 55); R(VINHO, x0, y1 + 1, w, 1); R(OSSO, m + 1, y0 + 1, x0 + w - m - 1, 53); R('#a9bcc0', x0, y0 + 1, m - x0, 53); R('#ccd8d2', x0, y0 + 1, m - x0, 3); if (w < W) { R(AZUL, x0, y0, 1, 55); R(AZUL, x0 + w - 1, y0, 1, 55); }
  const e = f.t - f.piscar, olhos = e < 0 ? 1 : e < 80 ? 2 : e < 200 ? 3 : e < 290 ? 2 : (f.piscar = f.t + 2400 + sorte() * 2600, 1);
  const S = f.cara === 'susto' ? 'susto-' : '', pula = S && f.t < 140 ? 2 : S && f.t < 220 ? 1 : 0; 
  for (const c of [S && rosto['susto-pescoco'], rosto[S + 'orelha-esquerda-1'], rosto[S + 'orelha-direita-1'], rosto[S + 'cabeca'], rosto[f.boca ? `boca-2-${f.boca === 1 ? 'meio' : 'aberta'}` : 'boca-fechada'], rosto[S + 'olhos-' + (S && f.t < 1300 ? 1 : olhos)]]) if (c) q.drawImage(c, x0, y1 - F.alt - pula);
  const linhas = noPonto(f.frase, x0 + w - m - 7), n = f.tempos.filter(s => s <= f.t).length; let y = y0 + Math.round((55 - (linhas.length * 12 - 5)) / 2) + 1, i = 0; q.fillStyle = ESC; for (const l of linhas) { let x = m + 4; for (const c of l) { if (i++ >= n) return; letraEm(c, x, y); x += larg(c); } i++; y += 12; }
}

const NO_APARELHO = typeof Aparelho === 'object'; 
 
const musica = sim => { if (!GRAVAR) Sons.musica(sim, sim ? { volume: .7 } : undefined); };
const EFEITOS = ['unha1', 'unha2', 'unha3', ...Regras.BONS, 'erva', 'bexiga', 'extra', 'nivel', 'tilinta', 'caixa', 'sache', 'ponto', 'rolo', 'papel1', 'papel2', 'papel3', 'esmalte', 'la', 'barro', 'chispa', 'madruga'], caderno = []; let manual = 0;
function som(nome, o, cara) { if (GRAVAR) { caderno.push([manual, nome, o, cara]); return; } if (nome === 'fala') Sons.fala(o, { gato: ATUAL.voz, cara }); else Sons.toca(nome, o); }

 
const SOFA = '#6a868f', LINHA_SOFA = '#4b616d', SOMBRA = '#5d7882', CLARO = '#7d99a0', BEIRA = '#92adad', B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
let sofa = null, ps = null, riscado = null, marcas = [], gasto = {}, forca = 1; 
let panoDe = ''; 
const nosRiscos = () => { riscado = novaTela(sofa.width, sofa.height); ps = riscado.getContext('2d'); for (const m of marcas) pinta1(m); }; 
function fazSofa() {
  campo(); const medida = [W, H, alto, dobra].join(); if (medida === panoDe) { nosRiscos(); return; } panoDe = medida;
 
  sofa = novaTela(W, H); const p = sofa.getContext('2d'), quadro = p.createImageData(W, H), pontos = new Uint32Array(quadro.data.buffer), tintas = {}, t = (c, x, y, w, h) => { const cor = tintas[c] ??= (255 << 24 | parseInt(c.slice(5, 7), 16) << 16 | parseInt(c.slice(3, 5), 16) << 8 | parseInt(c.slice(1, 3), 16)) >>> 0, x0 = Math.max(0, Math.round(x)), x1 = Math.min(W, Math.round(x) + Math.round(w)), y1 = Math.min(H, Math.round(y) + Math.round(h)); if (x1 > x0) for (let j = Math.max(0, Math.round(y)); j < y1; j++) pontos.fill(cor, j * W + x0, j * W + x1); }, borda = alto + 22, braco = W > 250 ? 46 : 0, meio = W / 2;
  const trama = (x, y) => { const a = Math.floor(x / 5), b = Math.floor(y / 5), h = (Math.imul(a + 40, 73856093) ^ Math.imul(b + 40, 19349663)) >>> 7; return (x % 5 + 5) % 5 === h % 5 && y % 5 === (h >> 4) % 5; }; 
  const ponto = (x, y, k) => (B4[y & 3][x & 3] + .5) / 16 < k, almofada = (x, y, w, h, cor, linha, r) => { for (let j = 0; j < h; j++) { const a = j < r ? r - Math.sqrt(r * r - (r - j) ** 2) : j >= h - r ? r - Math.sqrt(r * r - (j - h + r + 1) ** 2) : 0, u = Math.round(a); t(linha, x + u, y + j, w - 2 * u, 1); if (j && j < h - 1) t(cor, x + u + 1, y + j, w - 2 * u - 2, 1); } };
  t('#b2c4c1', 0, 0, W, H); for (let x = 0; x < W; x++) for (let y = borda - 6; y < borda; y++) if (ponto(x, y, (y - borda + 6) / 12)) t('#9fb3b2', x, y, 1, 1);
  almofada(braco - 14, borda, W - 2 * braco + 28, dobra - borda + 20, SOFA, LINHA_SOFA, 9); if (!braco) { t(LINHA_SOFA, 0, borda, W, 1); t(SOFA, 0, borda + 1, W, 12); } { const a = braco ? braco - 13 : 0, w = W - 2 * a; t(BEIRA, a + (braco ? 9 : 0), borda + 1, w - (braco ? 18 : 0), 1); t(CLARO, a + (braco ? 5 : 0), borda + 2, w - (braco ? 10 : 0), 3); t(LINHA_SOFA, a, borda + 9, w, 1); t(CLARO, a, borda + 10, w, 1); }
 
  const n = Math.max(1, Math.round((W / 2 - braco) / 110)), passo = W - 2 * braco > 220 ? (W / 2 - braco) / n : 92, y = borda + 10, h = dobra - y; for (let i = -Math.ceil(meio / passo); i < Math.ceil(meio / passo); i++) {
    const x = Math.round(meio + i * passo), w = Math.round(meio + (i + 1) * passo) - x; if (braco && (x < braco - 2 || x + w > W - braco + 2)) continue; almofada(x, y, w, h + 6, SOFA, LINHA_SOFA, 7); t(BEIRA, x + 7, y + 1, w - 14, 1); t(CLARO, x + 4, y + 2, w - 8, 1);
    for (let j = 3; j < h; j++) for (let k = 1; k < w - 1; k++) { const X = x + k, Y = y + j, b = Math.min(k, w - 1 - k), fundo = Math.max(0, 1 - (h - j) / 40) * .8 + Math.max(0, 1 - b / 9) * .5, luz = Math.max(0, 1 - j / 46) * .5 * (b > 6); if (b < 2 && (j < 6)) continue; if (ponto(X, Y, fundo)) t(SOMBRA, X, Y, 1, 1); else if (ponto(X + 2, Y + 1, luz)) t('#738f98', X, Y, 1, 1); else if (trama(X, Y)) t(SOMBRA, X, Y, 1, 1); }
    for (const f of [.36, .74]) { const bx = x + (w >> 1), by = y + Math.round(h * f); for (const [dx, dy, l] of [[1, .35, 13], [-1, .35, 13], [.5, -1, 9], [-.5, -1, 9], [.3, 1, 11], [-.4, 1, 10]]) for (let k = 3; k < l; k++) t(k < 6 ? LINHA_SOFA : SOMBRA, bx + dx * k, by + dy * k, 1, 1); t(LINHA_SOFA, bx - 2, by - 1, 5, 4); t(LINHA_SOFA, bx - 1, by - 2, 3, 6); t(CLARO, bx - 1, by - 1, 3, 2); t(BEIRA, bx - 1, by - 1, 1, 1); } 
  }
 
  const mx = Math.max(braco + 4, Math.round(meio - 61)); for (let j = -3; j < 66; j++) { const Y = borda + j, w = 33 - (j > 46 ? 2 : 0); t('#9b7040', mx - 1, Y, w + 2, 1); t(j % 24 === 10 || j % 24 === 13 ? '#e7d9ac' : j < 0 ? '#e5bd74' : '#d7a85c', mx, Y, w, 1); if (j % 3 === 0 && j > 0) for (let k = 2; k < w; k += 4) t('#bf8f47', mx + k + (j % 2 ? 0 : 1), Y, 2, 1); } t('#9b7040', mx, borda + 66, 31, 1); for (let k = 1; k < 31; k += 4) { t('#e7d9ac', mx + k, borda + 66, 2, 5 + k % 3); }
 
  t(LINHA_SOFA, 0, dobra, W, H - dobra); t('#3b4f5b', 0, dobra, W, 3); t(CLARO, 0, dobra + 3, W, 18); for (let x = 0; x < W; x++) for (let j = 3; j < 14; j++) if (ponto(x, dobra + j, 1 - (j - 2) / 11)) t(SOMBRA, x, dobra + j, 1, 1); t(BEIRA, 0, dobra + 20, W, 2); t(LINHA_SOFA, 0, dobra + 22, W, 1); t(SOFA, 0, dobra + 23, W, H - dobra - 23); for (let x = 0; x < W; x++) for (let Y = dobra + 23; Y < H; Y++) if (ponto(x, Y, (Y - dobra - 26) / 40) || trama(x, Y)) t(SOMBRA, x, Y, 1, 1);
  for (let i = -3; i <= 3; i++) { const x = Math.round(meio + i * passo * (W > 220 ? 1 : 1)); if (i || W <= 220) if (Math.abs(x - meio) > 1 || i === 0) { t(LINHA_SOFA, x, dobra + 3, 1, H - dobra); t(SOMBRA, x + 1, dobra + 4, 1, H - dobra); } }
  { 
    const ax = Math.min(W - braco - 48, Math.round(meio + 15)), ay = dobra - 27, dentro = (x, y) => { const u = Math.sin(Math.PI * Math.max(0, Math.min(1, y / 38))) ** .6 * 4, v = Math.sin(Math.PI * Math.max(0, Math.min(1, x / 46))) ** .6 * 4; return x >= u && x <= 46 - u && y >= v && y <= 38 - v; };
    for (let y = 0; y <= 38; y++) for (let x = 0; x <= 46; x++) if (dentro(x, y)) { const beira = !dentro(x - 1, y) || !dentro(x + 1, y) || !dentro(x, y - 1) || !dentro(x, y + 1), d = Math.hypot((x - 23) / 17, (y - 17) / 13); t(beira ? '#875047' : !dentro(x, y - 2) ? '#e6b08f' : y > 30 || d > 1.18 && ponto(x, y, (d - 1.1) * 2.2) ? '#b96e57' : d < .8 || ponto(x, y, (1.15 - d) * 2) ? '#dfa283' : '#d08a69', ax + x, ay + y, 1, 1); }
  }
  if (braco) for (const k of [0, 1]) { const x = k ? W - braco : -10; almofada(x, dobra - 58, braco + 10, H - dobra + 70, SOFA, LINHA_SOFA, 12); t(BEIRA, x + 12, dobra - 57, braco - 14, 1); t(CLARO, x + 9, dobra - 56, braco - 8, 2); for (let j = 4; j < H - dobra + 60; j++) for (let i = 1; i < 12; i++) { const X = k ? x + i : x + braco + 9 - i; if (ponto(X, dobra - 58 + j, .7 - i / 14)) t(SOMBRA, X, dobra - 58 + j, 1, 1); } for (let j = 6; j < H - dobra + 58; j++) for (let i = 12; i < braco - 4; i++) { const X = k ? x + i : x + braco + 9 - i; if (trama(X, dobra - 58 + j)) t(SOMBRA, X, dobra - 58 + j, 1, 1); } const f = k ? x + 20 : x + braco - 14; for (const [a, b, l] of [[0, 4, 15], [5, 0, 19], [10, 6, 13]]) for (let j = 0; j <= l; j++) t(j === l ? LINHA_SOFA : CLARO, f + a - Math.round(j / 7), dobra - 34 + b + j, 1, 1); } 
  p.putImageData(quadro, 0, 0); nosRiscos();
}
 
function pinta1([c, x, y, w, h]) { ps.fillStyle = c; ps.fillRect(x + cx0, y + cy0, w, h); }
function marca(c, x, y, w = 1, h = 1) { const m = [c, Math.round(x), Math.round(y), w, h]; marcas.push(m); pinta1(m); }
function linha(ax, ay, bx, by, f) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)))); for (let i = 0; i <= n; i++) f(ax + (bx - ax) * i / n, ay + (by - ay) * i / n, i); }
const RASGO = '#33454f', ESTOFO = '#efe4cb', ESTOFO2 = '#cdbf9f', TOM = [0, 2, 4, 7, 9], tomDe = n => 2 ** (TOM[n - 1] / 12); 
function riscaSofa(r) {
  unha().marca(r); const cedo = partida && partida.estado().embalo > 3 ? 1 : 0; 
  for (const [, b] of r.trechos) { const c = `${Math.floor(b[0] / 13)},${Math.floor(b[1] / 13)}`; if (r.passada.casa !== c) { r.passada.casa = c; gasto[c] = (gasto[c] || 0) + 1; if (gasto[c] === 3 - cedo || gasto[c] === 6) tufo(b[0], b[1], gasto[c] < 6 ? 4 : 6); } }
}
function tufo(x, y, r) { 
  const bolas = [...Array(5)].map(() => [x + (sorte() - .5) * r * 1.8, y + (sorte() - .5) * r * 1.4, r * (.45 + sorte() * .4)]), pinta = (c, dx, dy, e) => { for (let j = Math.floor(-r * 2.4); j < r * 2.4; j++) for (let i = Math.floor(-r * 2.4); i < r * 2.4; i++) if (bolas.some(([bx, by, br]) => (x + i - bx - dx) ** 2 + (y + j - by - dy) ** 2 < (br + e) ** 2)) marca(c, x + i, y + j); };
  pinta(RASGO, 0, 0, 1.4); pinta(ESTOFO2, 0, 0, .3); pinta(ESTOFO, -.6, -.9, -.3);
}
function poca(x, y) { for (let j = -16; j <= 22; j++) for (let i = -20; i <= 20; i++) { const k = (i / 20) ** 2 + (j / (j > 0 ? 22 : 16)) ** 2; if (k < 1 && (B4[Math.round(y + j) & 3][Math.round(x + i) & 3] + .5) / 16 < (1 - k) * 1.3) marca('#4f6b7a', x + i, y + j); } } 

 
let modo = 'abre', partida = null, cx0 = 3, cy0 = 20, cL = 124, cA = 210, tFim = 0, pecas = [], letreiro = [], rastro = [], gotas = [], molha = 9, treme = 0, folhas = [], resultado = null, dedo = null, antes = null, ensaio = null, demo = [], rolo = null, ensina2 = 9, sobeEm = 9, ditas = {}, flocos = [];
const campo = () => { cx0 = Math.round((W - cL) / 2); cy0 = dobra - cA; };
function limpaRastro() { rastro = []; Unhas.L.barro.limpa(); }
function andaRastro(s) { for (const r of rastro) r.t += s; rastro = rastro.filter(r => r.t < VIDA_RASTRO); Unhas.L.barro.passa(s); }
 
const DISSE = 'na-unha:frase'; let frase0 = '';
function escolheFrase() { const l = ficha.partidas > 0 ? Regras.FALAS.comeco : Regras.FALAS.comeco.slice(0, 1); let era = null; try { era = localStorage.getItem(DISSE); } catch { } const outras = l.filter(f => f !== era), k = outras.length ? outras : l; frase0 = GRAVAR ? l[0] : k[Math.random() * k.length | 0]; if (!TESTE && !GRAVAR) try { localStorage.setItem(DISSE, frase0); } catch { } }
function abre() { modo = 'abre'; partida = null; pecas = []; letreiro = []; limpaRastro(); gotas = []; marcas = []; gasto = {}; rolo = null; flocos = []; ensina2 = 9; ditas = {}; demo = []; vendo = null; ensaio = Regras.Partida([]); cL = Math.min(W - 6, 200); cA = dobra - alto - 20; campo(); fazSofa(); fala = null; $('lido').textContent = `Na Unha. ${frase0} ${!comUnhas() ? 'Toque' : soCasa() ? 'Unha de casa. Toque' : 'Escolha a unha e toque'} para começar.`; if (FASE) $('lido').textContent = `${Fase.titulo}. ${FASE.meta} ` + $('lido').textContent; }
function comeca() {
  if (modo !== 'abre') escolheFrase(); abre(); if (!GRAVAR) { Sons.liga(); Sons.adianta(EFEITOS); try { if (!history.state?.naUnha) history.pushState({ naUnha: 1 }, ''); } catch { } } musica(true);
  const nivel = Regras.nivelDe(ficha.pontos); { const o = { nivel: FASE ? FASE.ajuste.nivel : nivel, ensina: !ficha.ensinou, larg: cL, alt: cA }, a = FASE?.ajuste; partida = FASE ? Regras.Partida(Regras.cartaDaFase({ ...o, so: a.so, tem: a.tem }, sorte), { pontos: ficha.pontos, nivel: a.nivel, so: a.so, larg: cL, alt: cA, sorte }) : Regras.Partida(Regras.carta(o, sorte), { pontos: ficha.pontos, larg: cL, alt: cA, sorte }); } antes = { ...ficha }; ensaio = null; resultado = { melhor: FASE?.especial ? Infinity : ficha.melhor, de: ficha.pontos, mostra: ficha.pontos, nivel, recorde: FASE?.especial ? Infinity : ficha.recorde, falou: false, ensina: !ficha.ensinou }; modo = 'joga'; molha = 9; treme = 0; dedo = null; postos = ''; diz(frase0, 'desdem', 500);
}
const entre = (a, b) => a + (b - a) * sorte(), caco = (c, x, y, vx, vy, o) => pecas.push({ c, x, y, vx, vy, t: 0, vida: 1.6, g: 420, a: 0, va: 0, ...o }), pingo = (cor, x, y, vx, vy, o) => caco(null, x, y, vx, vy, { cor, lado: 1 + (sorte() * 2 | 0), vida: .7, ...o });
const PENAS = [['#ec6f9a', '#fbd0de'], ['#7fc46a', '#dcf2c8'], ['#f4c84e', '#fff2c0']].map(([a, b]) => desenhada(['..aa..', '.aaba.', 'aaabaa', 'aaabaa', 'aaabaa', '.aabaa', '.aaba.', '..ab..', '...b..', '...b..'], { a, b }));
const GUIZINHO = desenhada(['..kkk..', '.kywwk.', 'kywyyyk', 'kyyyyok', 'kkkkkkk', 'kyykook', '.kkkkk.'], { k: '#5a3a18', y: '#f1bd3e', w: '#fff0b0', o: '#b57f24' }), ASINHA = desenhada(['.kkk.', 'kwwwk', 'kwswk', 'kwswk', 'kwwwk', '.kkk.'], { k: '#33261c', w: '#f4ead6', s: '#d8c6a4' });
function rasga(o, { x, y, a }, rumo) { 
  const v = Regras.onde(o, partida.t + .01), vx = (v.x - x) * 100, vy = (v.y - y) * 100, espuma = (n, cores = ['#fffaf0', '#e9e2d4', '#f3ead2']) => { for (let i = 0; i < n; i++) pingo(cores[i % cores.length], x + entre(-8, 8), y + entre(-8, 8), entre(-90, 90) + Math.cos(rumo) * 40, entre(-120, 40) + Math.sin(rumo) * 30, { g: 150, lado: 2 + (sorte() * 2 | 0), vida: 1 }); };
  const abreEm2 = (forca, dentro) => { const c = Math.cos(a), s = Math.sin(a); for (const m of Figuras.metades(o.tipo, rumo - a, dentro)) { const nx = m.nx * c - m.ny * s, ny = m.nx * s + m.ny * c; caco(m.c, x + nx * 2, y + ny * 2, vx + nx * forca + Math.cos(rumo) * 25, vy * .4 + ny * forca - 40, { a, va: entre(2, 5) * (nx > 0 ? 1 : -1) }); } };
  if (o.tipo === 'novelo') { pecas.push({ fio: true, x, y, vx: vx + Math.cos(rumo) * 95, vy: vy * .3 + Math.sin(rumo) * 60 - 70, g: 330, t: 0, vida: 1.7, a, rumo, passos: [] }); espuma(4, ['#ee8fa0', '#d8607a']); } 
  if (o.tipo === 'ratinho') { abreEm2(55); espuma(20); }
  if (o.tipo === 'peixe') { abreEm2(95); espuma(9); espuma(6, ['#7fae55', '#a5cc72']); }
  if (o.tipo === 'penas') { abreEm2(40, '#e8c48c'); for (let i = 0; i < 10; i++) caco(PENAS[i % 3], x + entre(-9, 9), y + entre(-12, 4), entre(-95, 95) + Math.cos(rumo) * 50, entre(-110, -10), { a: entre(-1, 1), va: entre(-3, 3), g: 75, flutua: entre(0, 6), vida: 1.9 }); }
  if (o.tipo === 'meia') { pecas.push({ meia: true, x, y, vx: vx * .5, vy: vy * .3 - 30, g: 170, t: 0, vida: 1.05, a, va: entre(-1, 1), rumo }); espuma(5, ['#f2e6cf', '#d9604f']); } 
  if (o.tipo === 'mola') { const c = Math.cos(rumo), s = Math.sin(rumo); pecas.push({ mola: true, x, y, vx: vx * .4, vy: vy * .2, g: 0, t: 0, vida: .3, rumo, fim(p) { for (const [k, m] of Figuras.metades('mola', Math.PI / 2, '#fff3cf').entries()) { const l = k ? -1 : 1; caco(m.c, p.x + c * 30 * l, p.y + s * 30 * l, c * 150 * l, s * 150 * l - 90, { a: rumo, va: 9 * l, vida: 1.3 }); } for (let i = 0; i < 8; i++) pingo(['#e8574f', '#f6dc58', '#86c45c'][i % 3], p.x, p.y, entre(-150, 150), entre(-160, 20)); } }); }
  if (o.tipo === 'guizo') { abreEm2(80, '#3a2352'); for (let i = 0; i < 6; i++) pingo('#f1bd3e', x, y, entre(-130, 130), entre(-190, -40), { lado: 2 }); caco(GUIZINHO, x, y, vx + entre(-30, 30), -150, { va: 9, vida: 1.5 }); espuma(4, ['#c493e6', '#9a63c9']); }
  if (o.tipo === 'abelha') { abreEm2(60); espuma(24, ['#fff6da', '#f5c541', '#ffe58e']); for (const l of [-1, 1]) caco(ASINHA, x + 4 * l, y - 8, 50 * l, -90, { a: l * .4, va: 2 * l, g: 70, flutua: entre(0, 6), vida: 1.8 }); }
  if (o.tipo === 'caixa') { abreEm2(105, '#e7cf9b'); espuma(12, ['#c48f50', '#d9a866', '#8f6231']); }
  if (o.tipo === 'sache') { abreEm2(75, '#ffd69a'); for (let i = 0; i < 30; i++) pingo(['#8a4a2a', '#c4702f', '#ffab5c'][i % 3], x + entre(-5, 5), y + entre(-5, 5), entre(-170, 170), entre(-190, 50), { lado: 2 + (sorte() * 2 | 0), vida: .9 }); }
  if (o.tipo === 'erva') { abreEm2(70, '#cfe8a0'); espuma(26, ['#7cb35a', '#4f8a45', '#a8d67a']); for (let i = 0; i < 16; i++) folhas.push({ x: entre(0, W), y: entre(-H * .6, H * .7), v: entre(14, 30), f: entre(0, 6), t: 0 }); }
}
const dizUma = k => { if (!ditas[k]) { ditas[k] = true; diz(Regras.FALAS[k], 'desdem', 700); } };
 
function juntaNome(e) { let l = letreiro.find(l => l.n && l.passada === e.passada); if (!l) { letreiro = letreiro.filter(l => !l.n); letreiro.push(l = { n: 1, passada: e.passada, raro: 0, vale: 0, extra: 0 }); } if (e.tipo === 'extra') { l.extra = e.vale; l.n = Math.max(l.n, e.n); } else { l.vale += e.vale; if (e.raro > l.raro) { l.raro = e.raro; l.nome = e.nome; l.t = 0; } } l.x = Math.max(26, Math.min(cL - 26, e.lugar.x)); l.y = Math.max(70, Math.min(cA - 26, e.lugar.y - 8)); if (!l.raro) l.t = 0; l.t ??= 0; }
function eventos() {
  let mudou = false; const emb = partida.estado().embalo, rate = tomDe(emb); for (const e of partida.eventos()) {
    if (e.tipo === 'risca') { const s = unha().sons; som(s[sorte() * s.length | 0], { rate }); }
    if (e.tipo === 'solta') unha().solta?.(e.passada);
    if (['rasga', 'erva', 'caixa', 'sache'].includes(e.tipo)) { rasga(e.coisa, e.lugar, e.rumo); som(e.coisa.tipo, { rate }); if (!quieto.matches) treme = Math.max(treme, e.tipo === 'caixa' ? .09 : .05); mudou = true;
      if (emb > 1) for (let i = 0; i < emb * 3; i++) pingo(i % 3 ? ESTOFO : ESTOFO2, e.lugar.x + entre(-10, 10), e.lugar.y + entre(-8, 8), entre(-60, 60) * emb * .6, entre(-150, -20), { g: 190, lado: 2 + (sorte() * 2 | 0), vida: 1.2 }); } 
    if (e.tipo === 'bate') { som('tilinta', { rate }); mudou = true; pecas.push({ anel: true, x: e.lugar.x, y: e.lugar.y, t: 0, vida: .3 }); for (let i = 0; i < 5; i++) pingo('#ffe79a', e.lugar.x, e.lugar.y, entre(-120, 120), entre(-140, 10), { vida: .4 }); }
    if (e.tipo === 'erva') aviso('Erva-de-gato!', null, VERDE); if (e.tipo === 'caixa') dizUma('caixa'); if (e.tipo === 'sache') aviso('Sachê! Tudo em dobro', null, '#ffc07a');
    if (e.tipo === 'laser') { som('ponto'); aviso(`Pegou o laser!  +${e.vale}`, null, '#ff9a8c'); dizUma('laser'); pecas.push({ anel: true, cor: '#ff3a34', x: e.lugar.x, y: e.lugar.y, t: 0, vida: .5, grande: true }); for (let i = 0; i < 26; i++) { const u = i * .2417, f = entre(60, 190); pingo(['#ff3a34', '#ffb3a0', '#fff0e6'][i % 3], e.lugar.x, e.lugar.y, Math.cos(u) * f, Math.sin(u) * f, { g: 120, vida: .7 }); } mudou = true; }
    if (e.tipo === 'embalo') { if (e.n > e.era) sobeEm = 0; if (e.n > 1 && !ficha.embalou) ensina2 = 0; mudou = true; if (e.n === 5 && e.era === 4 && !quieto.matches) treme = .12; }
    if (e.tipo === 'extra' || e.tipo === 'nome') { juntaNome(e); som('extra', { volume: Math.min(1.5, .7 + e.n * .1), rate }); mudou = true; }
    if (e.tipo === 'rolo') { rolo = { y: -60, vy: 0, ang: 0, voa: 0, s: 0, u: 0, x: cL / 2, py: cA * .34 + 30, bateu: 0, corre: 0 }; dizUma('rolo'); solta(); }
    if (e.tipo === 'papel') { rolo.ang += e.d * .5; rolo.voa = Math.min(1, rolo.voa + e.d / 160); rolo.corre += e.d; while (rolo.corre > 70) { rolo.corre -= 70; som('papel' + (1 + (sorte() * 3 | 0)), { rate }); } desenrola(e.d); mudou = e.novos > 0 || mudou; }
    if (e.tipo === 'inteiro') { som('nivel'); aviso('O rolo inteiro!', null, LUZ); mudou = true; }
    if (e.tipo === 'molha') { const { x, y } = e.lugar; som('bexiga'); molha = 0; if (!quieto.matches) treme = .2; poca(x, y); gotas = [...Array(34)].map((_, i) => ({ x: i < 12 ? x + cx0 + entre(-46, 46) : entre(0, W), y: i < 12 ? y + cy0 + entre(-46, 40) : entre(0, H * .75), r: entre(1.6, 5.2), v: entre(16, 70), e: entre(0, .35), dx: 0 })); for (let i = 0; i < 34; i++) { const u = entre(0, 6.28), f = entre(40, 210); pingo(['#8fdcf2', '#e9fbff', '#3aa4d8'][i % 3], x, y, Math.cos(u) * f, Math.sin(u) * f - 40, { lado: 2 + (sorte() * 2 | 0), vida: .8 }); }
      letreiro = letreiro.filter(l => !l.n); if (e.tinha > 1) aviso(`Lá se foi o x${e.tinha}`, null, '#8fdcf2'); diz(Regras.FALAS.bexiga, 'susto', 1100); mudou = true; }
  }
  if (mudou) { ficha = { ...Regras.somaFicha(antes, partida.estado()), unha: ficha.unha }; guarda(); }
}
 
function faixa(poe, x, y, a, w, s) { const c = Math.cos(a), n = Math.sin(a), h = w / 2; for (let k = -h; k <= h; k++) { const b = Math.abs(k) > h - 1; poe(b ? '#a9b3b1' : s % 17 < 1 && (k + 60 | 0) % 3 ? '#c4c6ba' : k > h - 4 ? '#ddd9ca' : k < -h + 3 ? '#fffdf4' : '#f3efe2', x - n * k, y + c * k, 2, 2); } }
function desenrola(d) {
  const o = rolo, total = Regras.NUMEROS.metro(partida.estado().nivel0) * Regras.NUMEROS.rolo; o.falta = (o.falta || 0) + d / total * 1500 * Math.max(1, cL / 150);
  while (o.falta > 0) { o.u += .0009; const p = Math.min(1, o.s / (1500 * Math.max(1, cL / 150))), nx = cL / 2 + Math.sin(o.u * 17 + 1.2) * (cL / 2 + 2) * Math.min(1, o.u * 30), ny = cA * (.98 - .82 * p) + Math.sin(o.u * 29) * 17 + Math.min(20, o.u * 300) - 12, q0 = Math.hypot(nx - o.x, ny - o.py), n = Math.max(1, Math.min(60, Math.ceil(q0 / 1.4))); if (q0 < .4) continue;
    const a = Math.atan2(ny - o.py, nx - o.x); for (let i = 1; i <= n; i++) faixa(marca, o.x + (nx - o.x) * i / n, o.py + (ny - o.py) * i / n, a, 20, Math.floor(o.s + i * 1.4)); o.x = nx; o.py = ny; o.s += q0; o.falta -= q0; }
}
function desenhaRolo() {
  const o = rolo, e = partida.estado(), r = Math.round(25 - 15 * e.papel), X = Math.round(cx0 + cL / 2), Y = Math.round(cy0 + o.y), w = 34, treme_ = quieto.matches ? 0 : Math.round(Math.sin(o.ang * .4) * 2 * o.voa);
  if (e.papel > 0 && !e.inteiro) { const x0 = X, y0 = Y + r - 4, x1 = cx0 + o.x, y1 = cy0 + o.py, n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)), a = i => { const u = i / n, m = Math.sin(u * 3.14) * (6 + 10 * o.voa) * Math.sin(o.ang * .05 + u * 5); return [x0 + (x1 - x0) * u * u + m, y0 + (y1 - y0) * u]; }; for (let i = 0; i < n; i++) { const [p, q1] = a(i), [s, v] = a(i + 1); faixa(R4, p, q1, Math.atan2(v - q1, s - p), 20, Math.floor(i + 1700 - o.ang % 17)); } } 
  q.globalAlpha = .3; R(ESC, X - w / 2 + 3, Y - r + 4, w, r * 2); q.globalAlpha = 1; R('#6b4a2c', X - w / 2 - 4, Y - 5, w + 8, 10); R('#a87a4a', X - w / 2 - 4, Y - 4, w + 8, 5); R('#c99a63', X - w / 2 - 4, Y - 3, w + 8, 1);
  if (e.inteiro) { for (let j = -4; j < 5; j++) if (((j + o.ang * .3 | 0) + 90) % 5 === 0) R('#8a5f38', X - w / 2, Y + j, w, 1); return; }
  R('#8d9896', X - w / 2, Y - r, w, r * 2 + treme_); for (let j = -r + 1; j < r; j++) { const k = j / r, c = k < -.72 ? '#dcd9cc' : k < -.1 ? '#fffdf4' : k < .45 ? '#f0ecdf' : k < .75 ? '#d6d2c3' : '#b9b8aa'; R(c, X - w / 2 + 1, Y + j, w - 2, 1); }
  for (let i = 0; i < 6; i++) { const u = (i * 1.047 + o.ang / Math.max(10, r) * .8) % 6.283; if (u < 3.1416) { const j = Math.round(-Math.cos(u) * (r - 1)); for (let k = -w / 2 + 2; k < w / 2 - 2; k += 3) R('#b9b8aa', X + k, Y + j, 2, 1); } } 
}
const R4 = (c, x, y, w, h) => R(c, Math.round(x), Math.round(y), w, h);
const aviso = (s, l, cor = OSSO) => { letreiro = letreiro.filter(a => a.l !== l || a.n); letreiro.push({ s, l, cor, t: 0 }); };

 
let dono = null, visto = 0, andou = false, ondeFoi = null; const noCampo = e => [e.clientX * d / z - cx0, e.clientY * d / z - cy0];
const mesa = () => modo === 'joga' ? partida : modo === 'abre' ? ensaio : null; 
function aperta(x, y) { const m = mesa(); if (!m) return; m.aperta(x, y); dedo = [x, y]; }
 
function move(x, y, atraso = 0) { const m = mesa(); if (!dedo && modo === 'joga' && partida.rolo) aperta(x, y); if (!m || !dedo) return; const r = m.move(x, y, atraso); dedo = [x, y]; if (r?.papel) { rastro.push({ p: rolo, x, y, t: 0 }); unha().noPapel?.(rolo.pes ||= {}, x, y); eventos(); return; } if (r) { if (rastro.at(-1)?.p !== r.passada) rastro.push({ p: r.passada, x: r.trechos[0][0][0], y: r.trechos[0][0][1], t: 0 }); for (const [, b] of r.trechos) rastro.push({ p: r.passada, x: b[0], y: b[1], t: 0 }); riscaSofa(r); if (m === partida) eventos(); else sonsDoEnsaio(); } }
function sonsDoEnsaio() { for (const e of ensaio.eventos()) { if (e.tipo === 'risca') { const s = unha().sons; som(s[sorte() * s.length | 0]); } if (e.tipo === 'solta') unha().solta?.(e.passada); } }
function solta() { if (dedo && mesa()) { mesa().solta(); if (modo === 'abre') sonsDoEnsaio(); else eventos(); } dedo = null; }
const noBotao = e => e.target.closest?.('button');
addEventListener('pointerdown', e => { if (e.button > 0 || noBotao(e)) return; e.preventDefault(); if (modo === 'sofa') { if (tFim > 600) mostraConta(); return; } if (dono !== null) return; dono = e.pointerId; andou = false; ondeFoi = [e.clientX, e.clientY]; if (mesa()) { demo = []; aperta(...noCampo(e)); } });
addEventListener('pointermove', e => { if (e.pointerId !== dono) return; if (Math.hypot(e.clientX - ondeFoi[0], e.clientY - ondeFoi[1]) > 10) andou = true; const l = e.getCoalescedEvents?.() || []; for (const c of l.length ? l : [e]) move(...noCampo(c), Math.max(-.05, Math.min(.05, (c.timeStamp - visto) / 1000))); });
 
const sob = e => Object.values(B).find(b => { const r = b.getBoundingClientRect(); return !b.hidden && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
const larga = e => { if (e.pointerId !== dono) return; dono = null; if (modo === 'abre' && e.type === 'pointerup' && !andou && !noBotao(e)) { const b = sob(e); if (b) { solta(); b.click(); } else comeca(); } else solta(); }; addEventListener('pointerup', larga); addEventListener('pointercancel', larga);
 
for (const n of ['touchstart', 'touchmove']) addEventListener(n, e => { if (!noBotao(e) && e.cancelable) e.preventDefault(); }, { passive: false }); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('popstate', Parada.para); Parada.liga({ joga: () => modo === 'joga', para: () => { solta(); dono = null; } });
addEventListener('keydown', e => { if (e.repeat || noBotao(e) || e.key !== ' ' && e.key !== 'Enter') return; if (modo === 'abre') comeca(); });

 
function andaFim(ms) { 
  tFim += ms; const r = resultado, ganho = ficha.pontos - r.de, t1 = 1000, u = Math.max(0, Math.min(1, (tFim - t1) / 900)); r.mostra = r.de + ganho * u; const n = Regras.nivelDe(Math.floor(r.mostra)); if (n > r.nivel) { r.nivel = n; r.subiu = tFim; som('nivel'); }
  if (!r.falou && tFim > Math.max(t1 + (ganho ? 1150 : 100) + (r.subiu ? 500 : 0), FASE ? Fase.contou() : 0)) { r.falou = true; diz(FASE && Fase.fala() || (partida.estado().molhou ? Regras.FALAS[ATUAL.ela ? 'molhada' : 'molhado'] : Regras.FALAS.fim[sorte() * 2 | 0])); }
}
const mostraConta = () => { modo = 'fim'; tFim = 0; postos = ''; };
function anda(ms) {
  andaFala(ms); if (fala?.some && fala.t > fala.fim + fala.some) fala = null; if (modo === 'fim') { andaFim(ms); return; }
  if (modo === 'abre') { const s = Math.min(.1, ms / 1000); ensaio.passo(s); if (demo.length) { demo[0].t += s; const o = demo[0]; if (o.t > 0) { if (!o.foi) { o.foi = true; aperta(...o.pts[0]); } const u = Math.min(1, o.t / .17), k = u * (o.pts.length - 1), j = Math.min(o.pts.length - 2, k | 0); move(...[0, 1].map(i => o.pts[j][i] + (o.pts[j + 1][i] - o.pts[j][i]) * (k - j))); if (u >= 1) { solta(); demo.shift(); } } } andaRastro(s); return; }
  const real = Math.min(.1, ms / 1000), tAntes = partida.t; let dt = real; if (modo === 'joga') { partida.passo(real); eventos(); dt = partida.t - tAntes; } treme = Math.max(0, treme - real); molha += real; sobeEm += real; if (ensina2 < 3 && !pedeAgora()) ensina2 += real; andaRolo(real); andaFlocos(real); 
  for (const p of pecas) { p.t += dt; if (p.vx === undefined) continue; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.a += (p.va || 0) * dt; if (p.flutua !== undefined) { p.vy = Math.min(p.vy, 38); p.x += Math.sin(p.t * 7 + p.flutua) * 34 * dt; p.vx *= 1 - .9 * dt; } if (p.fio) { const u = p.passos.at(-1); if (!u || Math.hypot(u[0] - p.x, u[1] - p.y) > 1.5) p.passos.push([p.x, p.y]); } if (!p.c && !p.fio && p.y > cA + 6 + (p.lado * 5) && p.cor && p.cor[1] > 'd' && p.lado > 1) { if (sorte() < .12) { if (p.x > -4 && p.x < cL + 4) marca(p.cor, p.x, p.y, p.lado, 2); p.t = 9; } } } 
  for (const p of pecas) if (p.fim && p.t >= p.vida) p.fim(p);
  pecas = pecas.filter(p => p.t < p.vida && p.y < H + 60); { const e = especial(), espera = letreiro.some(l => l.n); if (!licaoDe(partida.t)) for (const l of letreiro) if (!l.n || !e) l.t += real * (e === l && espera && l.t > .55 ? 1.6 : 1); } letreiro = letreiro.filter(l => l.t < (l.nome ? 1.25 : l.n ? 1 : 1.2)); andaRastro(real); for (const g0 of gotas) { g0.y += g0.v * real * (molha > g0.e ? 1 : 0) * (1 + molha); } if (molha > 1.5) gotas = []; for (const f of folhas) { f.t += real; f.y += f.v * real; f.x += Math.sin(f.t * 2 + f.f) * 12 * real; } if (!partida.lenta()) folhas = [];
  if (modo === 'joga' && partida.acabou()) { modo = 'sofa'; tFim = 0; solta(); fala = null; letreiro = []; const e = partida.estado(); ficha = { ...Regras.somaFicha(antes, e, true), unha: ficha.unha }; if (FASE) { if (FASE.especial) Object.assign(ficha, { melhor: antes.melhor, recorde: antes.recorde }); Fase.termina(e); } resultado.novas = ficha.ganhas.filter(u => !antes.ganhas.includes(u)); guarda(); window.Fim?.fecha('na-unha', e.placar); musica(false); $('lido').textContent = `${e.placar} pontos${e.placar > resultado.melhor ? ', recorde' : ''}. Rasgou ${e.rasgou} de ${e.de}. Maior passada ${e.maior}${e.maior > resultado.recorde ? ', recorde' : ''}. ${e.metros} metros de papel. Riscos no sofá: ${e.riscos}. Garra ${e.nivel}. Unha: ${linhaDaUnha()}${FASE ? '.' + Fase.lido() : ''}${window.Fim?.lido() || ''}`; return; }
  if (modo === 'sofa') { tFim += ms; if (tFim > 2600) mostraConta(); } 
}

function andaRolo(s) { 
  const o = rolo; if (!o) return; const chao = cA * .34; o.vy += 900 * s; o.y += o.vy * s; if (o.y > chao) { o.y = chao; if (!o.bateu++) som('rolo'); o.vy = o.bateu < 3 ? -o.vy * .34 : 0; } o.voa = Math.max(0, o.voa - s * 2.4); if (partida.estado().inteiro) o.ang += 220 * s;
}
function andaFlocos(s) { 
  const n = modo !== 'joga' || quieto.matches ? 0 : [0, 0, 0, 7, 14, 26][partida.estado().embalo]; if (flocos.length < n) flocos.push({ x: entre(0, W), y: -6, v: entre(24, 52), f: entre(0, 6), r: entre(1.5, 3.6), t: 0 }); for (const f of flocos) { f.t += s; f.y += f.v * s; f.x += Math.sin(f.t * 2.2 + f.f) * 16 * s; } flocos = flocos.filter(f => f.y < dobra + 20);
}
function linhaDaUnha() { const n = resultado.novas; if (n?.length) return `Nova: ${Regras.UNHAS.find(u => u.id === n.at(-1)).nome}`; const p = Regras.proxima(ficha); return p ? p.u.falta(p.de - p.tem) : 'Todas as unhas'; }

 
function peca(p) {
  q.globalAlpha = Math.max(0, Math.min(1, (p.vida - p.t) / .3)); const X = Math.round(cx0 + p.x), Y = Math.round(cy0 + p.y);
  if (p.anel) { const u = p.t / p.vida, k = (p.grande ? 34 : 20) * u + 6; q.globalAlpha = 1 - u; for (let i = 0; i < 24; i++) R(p.cor || '#ffe79a', Math.round(X + Math.cos(i * .2618) * k), Math.round(Y + Math.sin(i * .2618) * k), 2, 2); }
  else if (p.mola) { 
    const u = Math.min(1, p.t / .24), m = 10 + 34 * (1 - (1 - u) ** 2), c = Math.cos(p.rumo), s = Math.sin(p.rumo); q.globalAlpha = 1; let antes = null; for (const f of [1, 0]) { antes = null; for (let i = 0; i <= 60; i++) { const v = i / 60 * 2 - 1, o = Math.sin(i * .628) * 9 * (1 - .45 * u), a = [X + c * m * v - s * o, Y + s * m * v + c * o]; if (antes) linha(...antes, ...a, (x, y) => R(f ? '#3b2336' : ['#e8574f', '#f3a43c', '#f6dc58', '#86c45c', '#c07ad0'][Math.min(4, i / 12 | 0)], Math.round(x) - f, Math.round(y) - f, 2 + 2 * f, 2 + 2 * f)); antes = a; } }
  } else if (p.meia) { 
    const u = Math.min(1, p.t / .85), k = Math.round(6 + u * 36), c = Math.cos(p.rumo) >= 0 ? 1 : -1; q.globalAlpha = 1; const n = Math.round(20 + 80 * u); for (const f of [1, 0]) for (let i = 0; i < n; i++) { const v = i / 100, x = X + c * (i * .62), y = Y - 24 + k - v * 26 * (1 - u * .4) + Math.sin(i * .3 - p.t * 14) * (3 + 7 * v) * Math.min(1, i / 8); R(f ? '#4a2030' : (i / 13 | 0) % 2 ? '#d9604f' : '#f2e6cf', Math.round(x) + f, Math.round(y) + f, 2, 2); } q.drawImage(Figuras.figura('meia'), 0, k, 48, 48 - k, X - 24 + (Math.floor(p.t * 30) % 2), Y - 24 + k, 48, 48 - k);
  } else if (p.fio) { 
    const n = p.passos.length, i0 = Math.max(0, n - 70); for (let i = i0 + 1; i < n; i++) { const [a, b] = p.passos[i - 1], [c, e] = p.passos[i], w = Math.min(5, (n - i) * .35, i * .5), o = j => Math.sin(j * .42 + p.t * 5) * w; linha(cx0 + a + o(i - 1) * .5, cy0 + b + o(i - 1), cx0 + c + o(i) * .5, cy0 + e + o(i), (x, y) => { R('#5a1f33', Math.round(x), Math.round(y) + 2, 2, 1); R(i % 9 < 5 ? '#ee8fa0' : '#d8607a', Math.round(x), Math.round(y), 2, 2); }); }
    const k = Math.max(.2, 1 - p.t * 1.1); q.save(); q.imageSmoothingEnabled = false; q.translate(X, Y); q.rotate(Math.round((p.a + p.t * 9) / .3927) * .3927); q.scale(k, k); q.drawImage(Figuras.figura('novelo'), -24, -24); q.restore();
  } else if (!p.c) R(p.cor, X, Y, p.lado, p.lado);
  else { q.save(); q.imageSmoothingEnabled = false; q.translate(X, Y); q.rotate(Math.round(p.a / .3927) * .3927); q.drawImage(p.c, -Math.round(p.c.width / 2), -Math.round(p.c.height / 2)); q.restore(); }
  q.globalAlpha = 1;
}
const sombras = {}; function sombra(n) { if (sombras[n]) return sombras[n]; const c = novaTela(48, 48), p = c.getContext('2d'); p.drawImage(Figuras.figura(n), 0, 0); p.globalCompositeOperation = 'source-in'; p.fillStyle = '#1b262d'; p.fillRect(0, 0, 48, 48); return sombras[n] = c; }
function coisa(o, t) {
  const w = Regras.onde(o, t), X = Math.round(cx0 + w.x), Y = Math.round(cy0 + w.y); if (o.tipo === 'laser') { const s = Math.min(1, (t - o.t) * 6, (o.cai - t) * 6); if (s > .2) for (let k = 3; k >= 0; k--) { const v = Regras.onde(o, Math.max(o.t, t - k * .022)); if (k) { q.globalAlpha = .35; R('#ff3a34', Math.round(cx0 + v.x) - 1, Math.round(cy0 + v.y) - 1, 3, 3); q.globalAlpha = 1; } else Unhas.ponto(X, Y, 5 + (Math.floor(t * 12) % 2)); } return; }
  q.save(); q.translate(X, Y); if (o.tipo !== 'bexiga') { q.save(); q.globalAlpha = .4; q.translate(2, 3); q.rotate(Math.round(w.a / .3927) * .3927); q.drawImage(sombra(o.tipo), -24, -24); q.restore(); } 
  if (o.tipo === 'bexiga') { 
    const k = quieto.matches ? 0 : Math.sin(t * 13) * .07; q.scale(1 + k, 1 - k); q.drawImage(Figuras.figura('bexiga'), -24, -24); const b = (t * 1.6 + o.id * .37) % 1; if (b < .45) { const n = b < .12 || b > .33 ? 2 : 4; R('#ffffff', 6 - n, -6, n * 2 + 1, 1); R('#ffffff', 6, -6 - n, 1, n * 2 + 1); } }
  else { q.rotate(Math.round(w.a / .3927) * .3927); q.drawImage(Figuras.figura(o.tipo), -24, -24); } q.restore();
  if (o.rachou && !quieto.matches) for (const l of [-1, 1]) for (let i = 0; i < 2; i++) R('#ffe79a', X + l * (16 + i * 3) - 1, Y - 4 + (Math.floor(t * 14) % 2) * 3 - i * 2, 1, 6 + i * 3); 
  if (o.tipo === 'erva' || o.tipo === 'sache' || o.tipo === 'caixa') for (let i = 0; i < 4; i++) { const u = t * 2.4 + i * 1.57, r = (o.tipo === 'caixa' ? 24 : 19) + Math.sin(t * 6 + i) * 2; R(i % 2 ? { erva: VERDE, sache: '#ffc07a', caixa: '#e7cf9b' }[o.tipo] : '#fff6dc', Math.round(X + Math.cos(u) * r), Math.round(Y + Math.sin(u) * r), 2, 2); }
}
const unhas = () => { if (rastro.length || unha().vivo?.()) unha().rastro(rastro, modo === 'joga' ? Math.max(0, partida.estado().embalo - 2) : 0); };
const beiras = {}; function beiraDe(cor) { let b = beiras[cor]; if (b && b.width === W && b.height === H) return b; b = beiras[cor] = novaTela(W, H); const p = b.getContext('2d'); p.fillStyle = cor; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const b = Math.min(x, y, W - 1 - x, H - 1 - y); if (b < 26 && (B4[y & 3][x & 3] + .5) / 16 < (1 - b / 26) * .85) p.fillRect(x, y, 1, 1); } return b; }
function laranja(s) { const f = Math.min(1, s * 2, (Regras.NUMEROS.dobro - s) * 5); q.globalAlpha = f * (s < 1.5 ? .45 : .75); q.drawImage(beiraDe('#d9772c'), 0, 0); q.globalAlpha = 1; } 
function verde(f) { 
  q.globalAlpha = Math.min(1, f) * .8; q.drawImage(beiraDe('#3f7a3c'), 0, 0); q.globalAlpha = Math.min(1, f); for (const l of folhas) { const x = Math.round(l.x), y = Math.round(l.y), k = Math.sin(l.t * 3 + l.f) > 0; R('#24452c', x - 1, y, 5, 3); R(VERDE, x, y, 3, 2); R('#4f8a45', k ? x + 2 : x, y + 1, 1, 2); } q.globalAlpha = 1;
}
function agua() {
  if (molha > 1.5) return; const some = Math.min(1, (1.5 - molha) / .35); q.globalAlpha = Math.max(0, .5 - molha * 1.1) + .16 * some; R('#8fdcf2', 0, 0, W, H); q.globalAlpha = some;
  for (const p of gotas) { const r = p.r, x = Math.round(p.x), y = Math.round(p.y), rab = Math.min(26, Math.round(p.v * molha * .5)); if (molha > p.e && r > 2.4) { q.globalAlpha = some * .5; R('#d8f4fb', x - 1, y - rab, 2, rab); q.globalAlpha = some; } for (let j = -Math.ceil(r * 1.25); j <= r; j++) { const w = Math.round(Math.sqrt(Math.max(0, 1 - (j / (j < 0 ? r * 1.25 : r)) ** 2)) * r); R('#2579b0', x - w - 1, y + j, w * 2 + 2, 1); if (w) R(j > r * .3 ? '#d8f4fb' : '#6cc4e6', x - w, y + j, w * 2, 1); } if (r > 2.4) R('#ffffff', x - Math.round(r * .5), y - Math.round(r * .5), 1 + (r > 4), 2); } q.globalAlpha = 1;
}

 
const SETA = ['...k.....', '..kk.....', '.kkkkkkkk', 'kkkkkkkkk', '.kkkkkkkk', '..kk.....', '...k.....'], ALTO = ['....k....', '...kk.k..', '.kkkk..k.', '.kkkk.k.k', '.kkkk..k.', '...kk.k..', '....k....'], MUDO = ['....k....', '...kk....', '.kkkk.k.k', '.kkkk..k.', '.kkkk.k.k', '...kk....', '....k....'];
let areas = {}; const COR_EMBALO = ['#eaeadb', '#f7d08a', '#f7b04e', '#f58a4a', '#ff6a52'], RRvazio = (c, x, y, w, h) => { R(c, x + 1, y, w - 2, 1); R(c, x + 1, y + h - 1, w - 2, 1); R(c, x, y + 1, 1, h - 2); R(c, x + w - 1, y + 1, 1, h - 2); };
function hud() {
  const fim = G && modo === 'fim' && oFim, x = fim ? fim.xv : G ? G.E : Math.round((W - 124) / 2), xs = fim ? fim.xs : G ? G.D - 17 : x + 107, so = G && FASE && modo === 'abre', wc = G ? G.conta : 84, xm = x + 20 + (wc >> 1), y = alto + 3; q.globalAlpha = .78; RR(ESC, x, y, 17, 15); RR(ESC, xs, y, 17, 15); if ((modo === 'joga' || modo === 'abre') && !so) RR(ESC, x + 20, y, wc, 15); q.globalAlpha = 1;
  if (modo === 'abre' && !so) { if (FASE) Fase.contador(x + 20, y + 1, wc, null); else centro('Garra ' + Regras.nivelDe(ficha.pontos), xm, y + 4, OSSO); }
  if (modo === 'joga') { 
    const e = partida.estado(), l = partida.lenta(), s = `${mil(e.placar)} ${e.placar === 1 ? 'ponto' : 'pontos'}`; if (FASE) Fase.contador(x + 20, y, wc, e); else centro(s, xm, y + 2, OSSO); R(AZUL, x + 23, y + 12, wc - 6, 2); R(l ? VERDE : partida.rolo ? '#fffdf4' : LUZ, x + 23, y + 12, Math.round((wc - 6) * Math.max(0, Math.min(1, 1 - partida.t / Regras.DURA))), 2);
    if (ficha.embalou || e.embalo > 1 || e.dobro) { const v = e.vezes, p = v > 1 ? 2 : 1, t = 'x' + v, c = e.dobro ? '#ffab5c' : COR_EMBALO[e.embalo - 1], w = Math.max(p > 1 ? 34 : 20, (p > 1 ? Letra.mede(t) : mede(t)) + 10), h = p > 1 ? 21 : 12, X = xm - (w >> 1), Y = y + 17 - (sobeEm < .1 ? 0 : sobeEm < .2 ? -2 : 0); q.globalAlpha = v > 1 ? .86 : .5; RR(ESC, X, Y, w, h); q.globalAlpha = 1; if (e.embalo > 1) RRvazio(c, X, Y, w, h); if (p > 1) Letra.centro(q, t, xm, Y + 3, sobeEm < .12 ? '#ffffff' : c); else centro(t, xm + .5, Y + 3, '#b9b8a8'); if (e.embalo > 1) { R('#5a4a40', X + 4, Y + 18, w - 8, 1); R(c, X + 4, Y + 18, Math.max(1, Math.round((w - 8) * e.resta)), 1); } }
  }
  q.fillStyle = OSSO; SETA.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(x + 4 + i, y + 4 + j, 1, 1); })); areas.volta = [x, y, 17, 15];
  q.fillStyle = OSSO; (GRAVAR ? ALTO : NO_APARELHO ? Aparelho.icone(ALTO, MUDO, 5) : Sons.mudo() ? MUDO : ALTO).forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(xs + 4 + i, y + 4 + j, 1, 1); })); areas.som = [xs, y, 17, 15];
}
const placa = (s, cx, y, cor = OSSO, p = 1) => { const w = mede(s) * p + 8; q.globalAlpha = .8; RR(ESC, Math.round(cx - w / 2), y - 4, w, 7 * p + 8); q.globalAlpha = 1; centro(s, cx, y, cor, p); };
const DEDO = desenhada(['..kkk....', '.kwwwk...', '.kwwwk...', '.kwwwk...', '.kwwwkkk.', '.kwwwwwwk', 'kkwwwwwwk', 'kwwwwwwwk', 'kwwwwwwwk', '.kwwwwwwk', '.kwwwwwk.', '..kwwwwk.', '..kkkkkk.'], { k: ESC, w: OSSO });
function desenhada(l, cor) { const c = novaTela(l[0].length, l.length), p = c.getContext('2d'); l.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { p.fillStyle = cor[v]; p.fillRect(i, j, 1, 1); } })); return c; }
function dedinho(x, y) { q.drawImage(DEDO, Math.round(x) - 5, Math.round(y) - 1); }
 
const LICAO = { 1: 'Passe o dedo', 2: 'Os três de uma vez!', 3: 'Essa não!' };
 
function licaoDe(t) { if (!resultado.ensina || t > 12) return null; const l = partida.notas.filter(o => o.ensina && !o.fim && t > o.auge - .75 && t < o.auge + .75); if (!l.length) return null; const k = l[0].ensina, bx = k === 3 ? l.find(o => o.tipo === 'bexiga') : null; return k === 3 && !bx ? null : { l, k, bx }; }
const puxa = () => !!rolo && !partida.estado().papel && partida.t < Regras.DURA, pedeAgora = () => modo === 'joga' && (puxa() || !!licaoDe(partida.t));
function licao(t) {
  const a = licaoDe(t); if (!a) return; const { l, k, bx } = a;
  const p = l.map(o => Regras.onde(o, t)), y = cy0 + (bx ? Regras.onde(bx, t).y : p.reduce((s, w) => s + w.y, 0) / p.length), cx = cx0 + (bx ? Regras.onde(bx, t).x : cL / 2); if (G) naGrossa(() => Deitado.aviso(G, LICAO[k], -1, alto + 46, k === 3 ? '#8fdcf2' : LUZ)); else placa(LICAO[k], Math.max(4 + mede(LICAO[k]) / 2, Math.min(W - 6 - mede(LICAO[k]) / 2, cx)), Math.round(y - 32), k === 3 ? '#8fdcf2' : LUZ);
  if (k < 3 && !dedo) { const a = k === 1 ? 26 : 50, u = (t * 1.1) % 1, e = u < .7 ? u / .7 : 1, X = cx0 + cL / 2 - a + 2 * a * e, Y = y + 8 - 6 * e; for (const o of [-4, 0, 4]) for (let i = 0; i < 26; i++) { const xx = X - i; if (xx < cx0 + cL / 2 - a) break; q.globalAlpha = .8 * (1 - i / 26); R('#ffffff', Math.round(xx), Math.round(Y + o + i * .1), 1, 1); } q.globalAlpha = 1; dedinho(X, Y); }
}
 
function licaoEmbalo() { if (ensina2 > 2.6 || pedeAgora()) return; if (G) { const y = Deitado.aviso(G, 'Três de uma vez: x2', -1, alto + 46, LUZ); Deitado.aviso(G, 'Tudo vale o dobro', -1, y + 3); return; } const y = alto + 48, k = Math.floor(ensina2 * 4) % 2; for (let i = 0; i < 4; i++) R(LUZ, (W >> 1) - i, y - 9 + i - k, i * 2 + 1, 1); placa('Três de uma vez: x2', W >> 1, y, LUZ); placa('Tudo vale o dobro', W >> 1, y + 16); }
 
function especial() { return letreiro.find(l => !l.n); }
function letreiros() {
  if (rolo && partida.estado().metros || licaoDe(partida.t)) return; const e = especial(), linha = l => `${l.nome || l.n + ' de uma vez'}${l.vale + l.extra ? '  +' + (l.vale + l.extra) : ''}`, corDe = l => l.nome ? ['', '#ffc98a', '#c8ec9a', '#a9e6fa'][l.raro] : LUZ;
  if (puxa()) { const l = e || letreiro.at(-1); if (l) { const s = l.n ? linha(l) : l.s, cor = l.n ? corDe(l) : l.cor; if (G) Deitado.aviso(G, s, -1, alto + 46, cor); else placa(s, W >> 1, cy0 + 30, cor); } return; }
  if (G) { if (ensina2 < 2.6) return; if (e) { Deitado.aviso(G, e.s, -1, alto + 46, e.cor); return; } const l = letreiro.at(-1); if (l) { const y = Deitado.aviso(G, l.nome || l.n + (l.n > 1 ? ' de uma vez' : ''), -1, alto + 46, corDe(l)); if (l.nome && l.n > 2) Deitado.aviso(G, `${l.n} de uma vez  +${l.vale + l.extra}`, -1, y + 2); else if (l.vale + l.extra) Deitado.aviso(G, '+' + (l.vale + l.extra), -1, y + 2); } return; } 
  for (const l of letreiro) { 
    if (e && l !== e) continue; if (!l.n) { q.globalAlpha = 1; if (ensina2 > 2.6) placa(l.s, W >> 1, cy0 + 30 - Math.round(5 * Math.min(1, l.t * 5)), l.cor); continue; } if (ensina2 < 2.6) continue;
    const X = Math.round(cx0 + l.x), Y = Math.round(cy0 + l.y - 10 * Math.min(1, l.t * 4)), s = l.nome || String(l.n),  v = l.nome ? l.n > 2 ? `${l.n} de uma vez  +${l.vale + l.extra}` : `+${l.vale + l.extra}` : 'de uma vez  +' + l.extra, w = mede(v), x1 = Math.max(3, Math.min(W - w - 7, X - (w >> 1) - 2)), m = (Letra.mede(s) >> 1) + 4, C = Math.max(m, Math.min(W - m, X)), cor = corDe(l);
    for (let j = -2; j < 5; j++) for (let i = -2; i < 3; i++) if (Math.abs(i) < 2 || j > -2 && j < 4) Letra.centro(q, s, C + i, Y - 15 + j, ESC); Letra.centro(q, s, C, Y - 15, cor); q.globalAlpha = .8; RR(ESC, x1, Y + 2, w + 6, 13); q.globalAlpha = 1; escreve(v, x1 + 3, Y + 5, OSSO);
  }
}
const COR_MINI = { k: ESC, w: '#fffaf0', c: '#a9adbd', C: '#81859a', r: '#e58a9a', p: '#d8607a', P: '#a83f5c', q: '#ee8fa0', y: '#e8b63f', Y: '#b57f24', v: '#d9483e', o: '#ee8f45', O: '#cc6a30', b: '#f8e3bd', g: '#66b35a', G: '#a5dc78', m: '#c99a63', a: '#9cc4cc', A: '#6fa9bb', t: '#b8604a', T: '#dc8a6b', u: '#8c5a36', U: '#b67a48', n: '#5b5a6e', N: '#dcdbe6', s: '#cfc8c4', L: '#c493e6', l: '#9a63c9', M: '#6f3f9e' };
const MINI = Object.fromEntries(Object.entries({
  ratinho: ['...kkk.........', '..krrrk.....rr.', '..krrrkkkk....r', '.kccrcccccck..r', 'kccccccccccck.r', 'kckkcccccccckr.', 'rckkccccccccrk.', 'kcccccCCCCCCk..', '.kkCCCCCCCCk...', '...kkkkkkkk....'],
  novelo: ['...kkkkk.....', '..kqpqpqk....', '.kqpqpqppk...', 'kpqpqpppqpk..', 'kqpqpppqpPk..', 'kpqpppqpPpk..', 'kqpppqpPpPk..', '.kppqpPpPk...', '..kqpPpPkqqq.', '...kkkkk...q.'],
  peixe: ['....kkk........', '..kkoOkkk...kk.', '.kobooboOk.kok.', 'kookobooboOook.', 'koobooboobook..', 'kOObOObOObOOk..', '.kObOObOOkkOOk.', '..kkOOkkk..kkk.', '....kkk........'],
  meia: ['.kkkkk.....', '.kvvvk.....', '.kbbbk.....', '.kvvvk.....', '.kbbbk.....', '.kvvvbkkk..', 'kvvbbbbvvk.', 'kvvbbbbvvvk', '.kkbbbbvvk.', '...kkkkkk..'],
  mola: ['.kkkkkk...', 'kvvvvvvkk.', '.kkkvvvvvk', 'kooookkkk.', '.kkooooook', 'kyyyykkkk.', '.kkyyyyyyk', 'kggggkkkk.', '.kkggggggk', '...kkkkkk.'],
  guizo: ['...kkkkk...', '..kLLLLlk..', '.kLLlkllLk.', 'kLlkyyyklMk', 'kLlywyyylMk', 'kklyyyyYlkk', 'kllykkkYlMk', 'klllyyYllMk', '.kllkkllMk.', '..kMMMMMk..', '...kkkkk...'],
  abelha: ['....kkkkk....', '...kbbkbbk...', '...kbbkbbk...', '..kkkkkkkkk..', '.kyukyyukyyk.', 'kkyukyyukkyyk', '.kyukyyukyyrk', '.kYuYYYuYYYk.', '..kkkkkkkkk..'],
  penas: ['.....k.....', '.kk.kyk.kk.', 'kppkyykkggk', 'kqppkykggGk', '.kqpkykgGk.', '..kpkykgk..', '...kvvvk...', '....kmk....', '....kmk....', '....kmk....', '....kkk....'],
}).map(([n, l]) => [n, desenhada(l, COR_MINI)]));
function fimDaFase() {
  const e = partida.estado(), r = resultado, sobe = () => { const nv = Regras.nivelDe(Math.floor(r.mostra)), L = Regras.NUMEROS.niveis, a = L[nv - 1], b = L[nv]; return { nome: 'Garra', n: nv, u: b ? (r.mostra - a) / (b - a) : 1, sobe: r.subiu && tFim - r.subiu < 1600 }; };
  const l = oFim = Fase.painel({ ...(G || { W, H, alto, baixo }), G, orelha: F.alt, toque: Math.ceil(44 * d / z), ms: tFim, quieto: quieto.matches, recorde: e.placar > r.melhor ? ['placar', `${mil(e.placar)} pontos`] : e.maior > r.recorde ? ['passada', `${e.maior} numa passada`] : null, nivel: e.nivel > e.nivel0 ? sobe() : null }); falaDoFim(l.yF, l.xF, l.larg); Object.assign(areas, l.areas); B.quarto.setAttribute('aria-label', Fase.segundo().join(' '));
}
function desenhaFim() { 
  if (FASE) return fimDaFase(); if (G) oFim = Deitado.fim(G, 108 + (window.Fim?.alto() || 0)); const e = partida.estado(), r = resultado, u = Math.min(1, tFim / 300), util = H - alto - baixo, justa = util < 270 + (window.Fim?.alto() || 0) || !!G, fa = window.Fim?.alto() || 0, folga = Math.max(0, util - 270 - fa), x = G ? oFim.x : Math.round((W - 124) / 2), y = G ? oFim.y : alto + (justa ? 19 : 20) + Math.round(folga * .4) + (quieto.matches ? 0 : Math.round((1 - u) ** 3 * 50)), A = (G ? 108 : justa ? 111 : 122) + fa; q.globalAlpha = .35 * u; R(ESC, 0, 0, W, H); q.globalAlpha = 1;
  RR(OSSO, x, y, 124, A); R(VINHO, x + 1, y + A, 122, 1); centro('Laudo do sofá', x + 62, y + 4, VINHO); let Y = y + 14;
  Regras.BONS.forEach((k, i) => { const n = tFim > 200 + i * 70 ? e.conta[k] : 0, f = MINI[k], X = x + 5 + (i % 4) * 29, V = Y + (i >> 2) * 14, tres = n > 99; q.globalAlpha = n || tFim < 800 ? 1 : .4; q.drawImage(f, X + (tres ? 4 : 7) - (f.width >> 1), V + (13 - f.height >> 1)); q.globalAlpha = 1; escreve(String(n), X + (tres ? 12 : 17), V + 4, ESC); }); Y += 28;
  R(AZUL, x + 6, Y + 1, 112, 1); const conta = (a, b, c, rec) => { escreve(a, x + 7, Y + 5, c); escreve(b, x + 117 - mede(b), Y + 5, c); if (rec && tFim > 800) { const w = mede(a) + 11, k = mede('recorde') + 4; RR(VINHO, x + w - 1, Y + 3, k, 10); escreve('recorde', x + w + 1, Y + 5, OSSO); } Y += 11; };
  const tem = e.placar > r.melhor; conta('Pontos', mil(Math.round(e.placar * Math.min(1, Math.max(0, tFim - 300) / 700))), VINHO, tem); conta(e.maior > r.recorde ? 'Passada' : 'Maior passada', String(e.maior), ESC, e.maior > r.recorde); conta('Papel', `${e.metros} m`, ESC); if (!justa) conta('Riscos no sofá', String(e.riscos), ESC);
  const nv = Regras.nivelDe(Math.floor(r.mostra)), L = Regras.NUMEROS.niveis, a = L[nv - 1], b = L[nv], v = b ? (r.mostra - a) / (b - a) : 1, novo = r.subiu && tFim - r.subiu < 1600, nome = 'Garra ' + nv, bx = x + 7 + mede('Garra 10') + 5, bw = x + 117 - bx; escreve(nome, x + 7, Y + 5, novo ? VINHO : ESC);
  R(AZUL, bx, Y + 5, bw, 7); R('#c9cfc2', bx + 1, Y + 6, bw - 2, 5); R('#d79a3f', bx + 1, Y + 6, Math.round((bw - 2) * v), 5); if (novo) { const k = 1 + Math.floor((tFim - r.subiu) / 200); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (k < 5) R('#d79a3f', bx + (bw >> 1) + i * k * 3, Y + 8 + j * k, 1, 1); }
  window.Fim?.faixa(x, y + A - fa, 124, tFim); { const s = linhaDaUnha(), nova = r.novas?.length, V = Y + 15, id = nova ? r.novas.at(-1) : Regras.proxima(ficha)?.u.id || ficha.unha; RR(nova ? VINHO : AZUL, x + 3, V, 118, 17); RR(nova ? '#f7e3b0' : '#6a868f', x + 4, V + 1, 116, 15); q.save(); q.globalAlpha = nova ? 1 : .75; q.beginPath(); q.rect(x + 5, V + 1, 17, 15); q.clip(); if (nova) R('#6a868f', x + 5, V + 2, 16, 13); Unhas.MINI[id](x + 5, V + 1); q.restore(); escreve(s, x + 24, V + 5, nova ? VINHO : OSSO); for (let i = 0; i < 4; i++) R(nova ? VINHO : OSSO, x + 113 + i, V + 5 + i, 1, 7 - 2 * i); areas.unhas = [x + 3, V, 118, 17]; }
  const yF = G ? oFim.yF : y + A + (justa ? 4 : 8) + Math.round(folga * .25) + F.alt, C = W > 170 ? 130 : W, xF = G ? oFim.xF : W > 170 ? x - 3 : 0; falaDoFim(yF, xF, C); const yB = G ? oFim.yB : yF + (justa ? 3 : 4) + Math.round(folga * .15), h = G ? 24 : justa ? 23 : 24;
  [['novo', ['Rasgar', 'de novo'], true], ['quarto', ['Voltar ao', 'quarto'], false]].map(([k, l, forte]) => [k, l, ...(forte ? [VINHO, OSSO] : [OSSO, ESC])]).forEach(([k, l, c, t], i) => { const X = (G ? oFim.xB : x) + i * 63; RR(AZUL, X, yB, 61, h); RR(c, X + 1, yB + 1, 59, h - 2); l.forEach((s, j) => centro(s, X + 30, yB + (l.length > 1 ? 3 : 8) + j * 10, t)); areas[k] = [X, yB, 61, h]; });
}
const BRINCA = [['meia', -48, 76, -.3], ['novelo', -22, 64, .4], ['guizo', 4, 78, 0], ['abelha', 28, 62, -.2], ['mola', 50, 78, .5]], sobraAbre = () => Math.max(0, dobra - alto - 212);
 
const comUnhas = () => !!FORCADA || ficha.partidas > 0 || ficha.ensinou || ficha.ganhas.length > 1 || ficha.unha !== 'casa';
 
const soCasa = () => ficha.ganhas.length < 2, nomeDe = u => u.id === 'casa' && soCasa() ? 'Unha de casa' : u.nome, unhaDita = u => u.id === 'casa' && soCasa() ? 'Unha de casa' : `Unha: ${u.nome}`;
 
function escolha(topo, teto) { 
  const dedo44 = Math.ceil(44 * d / z), solto = W > 200, lado = solto ? Math.max(26, dedo44 + 4) : Math.min(Math.floor((W - 12) / 6), Math.max(19, dedo44)), alt_ = Math.max(20, solto ? dedo44 : Math.min(30, dedo44)), vao = solto ? 6 : 2, dobro = alt_ >= 40 ? 2 : 1, larg_ = lado * 6 + vao * 5, x0 = Math.round((W - larg_) / 2), y0 = topo || alto + 91 + Math.round(sobraAbre() * .75), atual = FORCADA || ficha.unha, olha = vendo || atual;
  Regras.UNHAS.forEach((u, i) => { const x = x0 + i * (lado + vao), tem = ficha.ganhas.includes(u.id) || u.id === FORCADA, sel = u.id === atual, ve = u.id === olha; RR(sel ? LUZ : ve ? OSSO : ESC, x, y0, lado, alt_); R(tem ? '#5d7882' : '#46575f', x + (sel ? 2 : 1), y0 + (sel ? 2 : 1), lado - (sel ? 4 : 2), alt_ - (sel ? 4 : 2)); q.globalAlpha = tem || ve ? 1 : .3; q.save(); q.translate(x + Math.round((lado - 16 * dobro) / 2), y0 + Math.round((alt_ - 15 * dobro) / 2)); q.scale(dobro, dobro); Unhas.MINI[u.id](0, 0); q.restore(); q.globalAlpha = 1; areas['unha-' + u.id] = [x, y0, lado, alt_]; });
  const u = Regras.UNHAS.find(u => u.id === olha), tem = ficha.ganhas.includes(u.id) || FORCADA, p = Regras.proxima(ficha), [a, b] = u.conta(ficha), conta_ = b < 2 ? '' : `${a} de ${b}`, l0 = tem || solto ? '' : 'Amostra', l1 = tem ? nomeDe(u) : solto ? `Amostra: ${u.nome}${conta_ && ', ' + conta_}` : u.nome + (conta_ && ': ' + conta_), l2 = tem ? p ? `${p.u.nome}: ${p.u.falta(p.de - p.tem)}` : 'Todas as unhas são suas' : u.pede, longa = mede(l2) > W - 8, linhas = !longa ? [l2] : y0 + alt_ + 3 + (l0 ? 11 : 0) + 37 <= teto + 2 || vendo ? tem && p ? [p.u.nome + ':', p.u.falta(p.de - p.tem)] : quebraLinha(l2, W - 14) : [`${p.u.nome}: ${p.tem} de ${p.de}`], mais = (linhas.length - 1) * 11, 
    w = Math.min(W - 4, Math.max(mede(l1), ...linhas.map(mede)) + 10), x = Math.round((W - w) / 2), y1 = y0 + alt_ + 3, y = y1 + (l0 ? 11 : 0), aperta_ = y + 26 + mais > teto + 2, curta = aperta_ && !vendo; q.globalAlpha = .82; RR(ESC, x, y1, w, curta ? 15 : (l0 ? 37 : 26) + mais); q.globalAlpha = 1; if (l0) centro(l0, W / 2, y1 + 4, '#b9c6c4'); centro(l1, W / 2, y + 4, tem ? LUZ : OSSO); if (!curta) linhas.forEach((s, i) => centro(s, W / 2, y + 15 + i * 11, tem ? '#b9c6c4' : LUZ)); return !aperta_ || curta;
}
 
function escolhaDeitada(ate) {
  const [x0, L, cx] = G.dir, dedo44 = Math.ceil(44 * d / z), vao = 4, lado = Math.min(40, Math.floor((L - 2 * vao) / 3)), al = Math.max(20, dedo44), y0 = alto + Math.max(21, dedo44) + 4, atual = FORCADA || ficha.unha, olha = vendo || atual, ini = Math.round(cx - (lado * 3 + vao * 2) / 2);
  Regras.UNHAS.forEach((u, i) => { const x = ini + i % 3 * (lado + vao), y = y0 + (i / 3 | 0) * (al + vao), tem = ficha.ganhas.includes(u.id) || u.id === FORCADA, sel = u.id === atual, ve = u.id === olha; RR(sel ? LUZ : ve ? OSSO : ESC, x, y, lado, al); R(tem ? '#5d7882' : '#46575f', x + (sel ? 2 : 1), y + (sel ? 2 : 1), lado - (sel ? 4 : 2), al - (sel ? 4 : 2)); q.globalAlpha = tem || ve ? 1 : .3; q.save(); q.translate(x + Math.round((lado - 16) / 2), y + Math.round((al - 15) / 2)); Unhas.MINI[u.id](0, 0); q.restore(); q.globalAlpha = 1; areas['unha-' + u.id] = [x, y, lado, al]; });
  const u = Regras.UNHAS.find(u => u.id === olha), tem = ficha.ganhas.includes(u.id) || FORCADA, p = Regras.proxima(ficha), [a, b] = u.conta(ficha), y1 = y0 + 2 * al + vao + 2, cabem = Math.max(1, Math.floor((ate - y1 - 7) / 10)), l1 = tem ? nomeDe(u) : 'Amostra: ' + u.nome, l2 = tem ? p ? `${p.u.nome}: ${p.u.falta(p.de - p.tem)}` : 'Todas as unhas são suas' : u.pede + (b < 2 ? '' : `: ${a} de ${b}`);
  const partes = tem && p && mede(l2) > L - 8 ? [p.u.nome + ':', p.u.falta(p.de - p.tem)] : [l2]; 
  let l = [...quebraLinha(l1, L - 8).map(s => [s, tem ? LUZ : OSSO]), ...partes.flatMap(s => quebraLinha(s, L - 8)).map(s => [s, tem ? '#b9c6c4' : LUZ])]; if (l.length > cabem) l = tem ? l.slice(0, 1) : quebraLinha(l2, L - 8).map(s => [s, LUZ]).slice(0, cabem); const w = Math.max(...l.map(s => mede(s[0]))) + 8; q.globalAlpha = .82; RR(ESC, Math.round(cx - w / 2), y1, w, l.length * 10 + 5); q.globalAlpha = 1; l.forEach(([s, c], i) => centro(s, cx, y1 + 4 + i * 10, c));
}
 
function falaDeitada() {
  const [x, w] = G.dir, l = quebraLinha(fala.frase, w - 10), h = l.length * 12 + 7, y = H - baixo - h - 4, f = fala, n = f.tempos.filter(s => s <= f.t).length; { const y1 = y - 1; fala = { ...f, frase: '' }; q.save(); q.beginPath(); q.rect(0, 0, x + F.larg, y1 + 1); q.clip(); caixaFala(y1, x, F.larg + 1); q.restore(); f.piscar = fala.piscar; fala = f; }
  RR(AZUL, x, y, w, h); R(OSSO, x + 1, y + 1, w - 2, h - 2); let i = 0, Y = y + 5; q.fillStyle = ESC; for (const s of l) { let X = x + 5; for (const c of s) { if (i++ >= n) return; letraEm(c, X, Y); X += larg(c); } i++; Y += 12; }
}
function escolhe(id) { vendo = id; if (ficha.ganhas.includes(id)) { ficha.unha = id; guarda(); postos = ''; } { dedo = null; ensaio = Regras.Partida([]); limpaRastro(); marcas = []; gasto = {}; fazSofa(); const y = cA * .3, m = cL / 2; demo = [{ t: -.05, pts: [[m - 52, y + 26], [m, y - 4], [m + 50, y - 14]] }, { t: -.14, pts: [[m + 46, y + 30], [m, y + 14], [m - 44, y - 16]] }]; } const u = Regras.UNHAS.find(u => u.id === id); $('lido').textContent = ficha.ganhas.includes(id) ? unhaDita(u) : `Amostra: ${u.nome}. ${u.pede}.`; }
function licaoRolo() { 
  if (!rolo) return; if (G) { const e = partida.estado(); naGrossa(() => { if (e.metros) Letra.placa(q, `${e.metros} m`, G.esq[2], alto + 50); if (puxa()) Deitado.aviso(G, 'Puxa o papel!', -1, alto + 74, LUZ); }); if (puxa() && !dedo && rolo.bateu) dedinho((W >> 1) + 26, cy0 + cA * .34 + Math.sin(partida.t * 14) * 18); return; } const e = partida.estado(), y0 = Math.round(cy0 + cA * .34); if (e.metros) { const s = `${e.metros} m`; for (let j = -1; j < 3; j++) for (let i = -1; i < 2; i++) Letra.centro(q, s, (W >> 1) + i, y0 - 46 + j, ESC); Letra.centro(q, s, W >> 1, y0 - 46, LUZ); } if (puxa()) { placa('Puxa o papel!', W >> 1, y0 + 44, LUZ); if (!dedo && rolo.bateu) dedinho((W >> 1) + 26, y0 + Math.sin(partida.t * 14) * 18); }
}
function mostra() {
  const sx = treme > 0 ? [1, -1, 1, 0][Math.floor(treme / .03) % 4] : 0, t = partida ? partida.t : 0, lenta = partida && modo === 'joga' ? partida.lenta() : 0; if (G) qGrossa.clearRect(0, 0, G.W, G.H); q.imageSmoothingEnabled = false; q.save(); q.translate(sx, 0); q.drawImage(sofa, 0, 0); forca = modo === 'joga' ? rolo ? Math.min(1, .4 + Math.max(0, rolo.y + 60) / 120) : .4 : modo === 'sofa' && !rolo ? Math.min(1, .4 + tFim / 900) : 1; q.globalAlpha = forca; q.drawImage(riscado, 0, 0); q.globalAlpha = 1; 
  if (modo === 'abre' && !FASE) for (const [n, x, y, a] of BRINCA) { q.save(); q.translate((W >> 1) + x, alto + y - 5 + sobraAbre() * .5); q.rotate(a); q.drawImage(Figuras.figura(n), -24, -24); q.restore(); }
  for (const f of flocos) { const x = Math.round(f.x), y = Math.round(f.y), k = Math.round(f.r); q.globalAlpha = .8; R(ESTOFO2, x - k, y, k * 2 + 1, k + 1); R(ESTOFO, x - k + 1, y - 1, k * 2 - 1, k + 1); } q.globalAlpha = 1;
  const voam = quais => { q.save(); q.beginPath(); q.rect(-2, 0, W + 4, dobra + 1); q.clip(); for (const o of partida.notas) { if (o.t > t) break; if (!o.fim && quais(o.tipo)) coisa(o, t); } q.restore(); }; 
  if (modo === 'joga') voam(n => n !== 'bexiga' && n !== 'laser'); for (const p of pecas) peca(p); if (rolo) desenhaRolo(); unhas(); if (modo === 'joga') { voam(n => n === 'laser'); voam(n => n === 'bexiga'); const s = partida.estado().dobro; if (s) laranja(s); } 
  if (lenta) verde(Math.min(lenta * 2, (Regras.NUMEROS.lenta - lenta) * 5)); q.restore();
  if (modo === 'joga') { licao(t); naGrossa(licaoEmbalo); } agua(); if (modo === 'joga') { naGrossa(letreiros); licaoRolo(); }
  naGrossa(() => { const C = W > 170 ? 130 : W, xF = W > 170 ? Math.round((W - 124) / 2) - 3 : 0;
  if (modo === 'abre' && G) { if (FASE) Fase.abertura(0, 0, '', G); else Letra.nome(q, 'na-unha', G.esq[2], alto + 30); { const ate = Deitado.convite(G); if (comUnhas()) escolhaDeitada(ate); } }
  else if (modo === 'abre') { let topo = 0; if (FASE) topo = Fase.abertura(W >> 1, alto + 24 + Math.round(sobraAbre() * .25), '') + 2 + Math.round(sobraAbre() * .3); else Letra.nome(q, 'na-unha', W >> 1, alto + 28 + Math.round(sobraAbre() * .25)); const y1 = H - baixo - 34, cabe = !comUnhas() || escolha(topo, y1 - F.alt); fala ||= null; const f = fala; fala = { frase: frase0, cara: 'desdem', tempos: [], t: performance.now() % 5200, fim: 0, boca: 0, piscar: 4600 }; fala.tempos = [...fala.frase].map(() => -1); if (cabe) caixaFala(y1, xF, C); fala = f;
    const s = 'Toque para começar', w = mede(s) + 16, Y = H - baixo - 27; RR(AZUL, (W >> 1) - (w >> 1), Y, w, 20); RR(VINHO, (W >> 1) - (w >> 1) + 1, Y + 1, w - 2, 18); centro(s, W >> 1, Y + 6, OSSO); }
  if (modo === 'joga' && jaFala(fala) && G) falaDeitada(); else if (modo === 'joga' && fala) caixaFala(H - baixo - 3, xF, C);
  if (modo === 'sofa' && tFim > 700) { const n = partida.estado().riscos, k = Math.round(n * Math.min(1, (tFim - 700) / 700)); Letra.placa(q, `${k} ${k === 1 ? 'risco' : 'riscos'}`, G ? G.esq[2] : W >> 1, Math.round(alto + 34 + (1 - Math.min(1, (tFim - 700) / 150)) * 4)); const m = partida.estado().metros; if (m && tFim > 1300) placa(`${m} m de papel`, G ? G.esq[2] : W >> 1, alto + 58, OSSO, 1); }
  if (modo === 'fim') desenhaFim(); if (modo !== 'sofa') hud();
  Parada.pinta(LETRAS, G ? G.W : W, G ? G.H : H, baixo, G);
  window.Toque?.pinta(q); });
  if (window.dedoDe) { const [x, y] = dedoDe; q.globalAlpha = .85; q.fillStyle = '#fff'; q.beginPath(); q.arc(cx0 + x, cy0 + y, 5, 0, 7); q.fill(); q.globalAlpha = 1; }
  g.imageSmoothingEnabled = false; g.drawImage(cena, 0, 0, W * z, H * z); if (G) g.drawImage(grossa, 0, 0, G.W * G.z, G.H * G.z); naGrossa(poeBotoes);
}

 
const B = {}; function faz(k, nome, f) { const b = B[k] = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', nome); b.onclick = f; b.addEventListener('pointerdown', () => window.Toque?.aperta(areas[k])); $('botoes').append(b); }
const proQuarto = () => window.Passagem ? Passagem.vai('../../jogo/') : location.href = '../../jogo/', adiante = () => { if (!(FASE && modo === 'fim' && Fase.vai())) proQuarto(); }; 
faz('volta', 'Voltar ao quarto', proQuarto); faz('som', 'Som', () => { if (!NO_APARELHO || !Aparelho.soLiga()) Sons.mudo(!Sons.mudo()); postos = ''; }); faz('novo', 'Rasgar de novo', () => comeca()); faz('quarto', 'Voltar ao quarto', adiante); faz('unhas', 'Escolher a unha', () => { escolheFrase(); abre(); postos = ''; }); for (const u of Regras.UNHAS) faz('unha-' + u.id, `Unha: ${u.nome}${ficha.ganhas.includes(u.id) ? '' : '. ' + u.pede}`, () => escolhe(u.id));
function poeBotoes() {
  const k = [modo, W, H, z, modo === 'fim' && tFim > 320, String(areas.novo), String(areas['unha-casa']), ficha.unha, ficha.ganhas.length].join(); if (k === postos) return; postos = k;
  for (const n in B) { const a = areas[n], fora = !a || (n === 'novo' || n === 'quarto' || n === 'unhas') && (modo !== 'fim' || tFim < 320) || n.startsWith('unha-') && modo !== 'abre'; B[n].hidden = fora; if (fora) continue; const topo = n === 'som' || n === 'volta', cresce = topo ? Math.max(3, Math.ceil(44 * d / z - a[3] - 3)) : n === 'unhas' ? 3 : 1; const lado44 = topo ? Math.max(0, Math.ceil((44 * d / z - a[2]) / 2)) : 0; Object.assign(B[n].style, { left: Math.max(0, a[0] - lado44) * z / d + 'px', top: Math.max(0, a[1] - 3) * z / d + 'px', width: (a[2] + 2 * lado44) * z / d + 'px', height: (a[3] + 3 + cresce) * z / d + 'px' }); if (n === 'som') B[n].setAttribute('aria-pressed', !Sons.mudo()); if (n.startsWith('unha-')) { const u = Regras.UNHAS.find(u => 'unha-' + u.id === n); B[n].setAttribute('aria-pressed', u.id === ficha.unha); B[n].setAttribute('aria-label', unhaDita(u) + (ficha.ganhas.includes(u.id) ? '' : '. ' + u.pede)); } }
}
addEventListener('resize', () => { medir(); if (modo === 'abre') abre(); mostra(); });
medir(); escolheFrase(); abre(); for (const n of Figuras.nomes) Figuras.figura(n); mostra(); window.pronto = true; window.Passagem?.abre();
if (GRAVAR) window.passoDe = (s, ms, cego) => { manual = s; anda(ms); if (!cego) mostra(); };
else { Sons.adianta(EFEITOS); let ant = null; const roda = a => { visto = performance.now(); const ms = ant === null ? 0 : Math.min(100, a - ant); if (!Parada.passo(ms)) anda(ms); ant = a; const t0 = performance.now(); mostra(); window.anota?.(performance.now() - t0, a); Sossego.pede(roda, modo === 'abre' || Parada.espera); }; requestAnimationFrame(roda); }
