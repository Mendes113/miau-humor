const busca = new URLSearchParams(location.search), $ = id => document.getElementById(id), tela = $('tela'), g = tela.getContext('2d'), GRAVAR = busca.has('gravar');
const novo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let q = null; const cena = novo(1, 1), folha = novo(1, 1), qCena = q = cena.getContext('2d'), qFolha = folha.getContext('2d'), { W: SW, H: SH, M } = SALA, quarto = novo(SW, SH), pq = quarto.getContext('2d'), img = pq.createImageData(SW, SH);
const pinta = (linhas, cor, w) => { const c = novo(w, linhas.length), p = c.getContext('2d'); linhas.forEach((l, y) => [...l].forEach((v, x) => { if (v !== '.') { p.fillStyle = cor[v]; p.fillRect(x, y, 1, 1); } })); return c; };
let semente = +busca.get('gravar') || 3; const sorte = GRAVAR ? () => { semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } : Math.random;
let HORA_FIXA = busca.has('hora') && isFinite(parseFloat(busca.get('hora'))) ? Math.min(23.99, Math.max(0, parseFloat(busca.get('hora')))) : null;
const horaAgora = () => { if (HORA_FIXA !== null) return HORA_FIXA; const d = new Date(); return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; }, noite = () => { const h = horaAgora(); return h >= 20 || h < 6; };
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
let id = null, salva = () => {}, t0 = 0, lado = null, escolha = null, biblio = null, sala, jogo, regras, gato, rosto = {}, muda = { normal: {} }, W = 130, H = 282, z = 1, d = 1, BW = 130, bx = 0, larga = null, luzLarga = '', ox = 0, oyBase = 0, oy = 0, sujo = true, v = null, relogio = 0, dedo = null;

 
const diario = []; if (window.Som) Sons.jeito = 'b';
const anota = n => (...a) => { const i = diario.push([relogio, n, a]) - 1; return { para() { diario.push([relogio, 'para', i]); } }; };
const DAQUI = '../../' + location.pathname.split('/').at(-2) + '/'; 
const MUDA = { para() { } }, som = Som(GRAVAR ? Object.fromEntries(['toca', 'fala', 'ronrona', 'respira', 'musica', 'volta', 'quarto'].map(n => [n, anota(n)])) : { ...Sons, toca: (n, o) => Sons.ligado ? Sons.toca(['chega', 'trinco', 'agulha', 'rasgar', 'polpa', 'lambe'].includes(n) ? DAQUI + n : n, o) : MUDA, fala: (...a) => Sons.ligado ? Sons.fala(...a) : MUDA }); 
const caladoAgora = () => Sons.mudo(), trocaSom = () => { if (!Aparelho.soLiga()) Sons.mudo(!Sons.mudo()); $('bsom').setAttribute('aria-pressed', String(!Sons.mudo())); sujo = true; };
 
function lugarSom() {
  const seg = Math.ceil($('topo').offsetHeight * d / z), L = 13; if (escolha && !monte && !lado) { const { casas: { laranja: c }, cols } = arruma(); if (cols === 2) return { x: c.x + 22, y: Math.max(seg + 3, c.y - 23), L }; }
  return { x: (lado ? W : bx + BW) - 3 - L, y: seg + 3, L };
}
function toqueSom() { const { x, y, L } = lugarSom(), l = Math.max(L + 4, Math.ceil(44 * d / z)), x0 = Math.min(W - l, Math.round(x + L / 2 - l / 2)), y0 = Math.max(0, Math.round(y + L / 2 - l / 2)); return { x0, y0, x1: x0 + l, y1: y0 + l }; }
const ALTO_FALANTE = ['...#...', '..##...', '####...', '####...', '####...', '..##...', '...#...'], ONDAS = ['.....#.', '......#', '....#.#', '....#.#', '....#.#', '......#', '.....#.'], RISCO = ['.......', '....#.#', '....#.#', '.....#.', '....#.#', '....#.#', '.......'];
function iconeSom() {
  const { x, y, L } = lugarSom(), cor = caladoAgora() ? '#a89a90' : '#eaeadb'; q.globalAlpha = .72; R('#2e2320', x + 1, y, L - 2, L); R('#2e2320', x, y + 1, 1, L - 2); R('#2e2320', x + L - 1, y + 1, 1, L - 2); q.globalAlpha = 1;
  for (const m of [ALTO_FALANTE, caladoAgora() ? RISCO : Aparelho.ondas() ? ONDAS : []]) m.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') R(cor, x + 3 + i, y + 3 + j, 1, 1); }));
}
 
 
 
const lados = { e: 0, d: 0, b: 0 };
function medeLados(empe) { const f = getComputedStyle($('folga')), n = k => parseFloat(f[k]) || 0; lados.e = n('paddingLeft'); lados.d = n('paddingRight'); lados.b = Math.min(n('paddingBottom'), empe ? 26 : 13); document.body.style.transform = lados.e ? `translateX(${lados.e}px)` : ''; }
function medir() {
  if ((monte && document.activeElement === $('bnome') || document.activeElement === $('bpessoa')) && innerWidth === medir.w && innerHeight < medir.h) { sujo = true; return; } medir.w = innerWidth; medir.h = innerHeight; 
  d = devicePixelRatio || 1; const empe = innerWidth / innerHeight < .8; medeLados(empe); const tw = Math.ceil(innerWidth * d), th = Math.ceil(innerHeight * d), w = Math.ceil((innerWidth - lados.e - lados.d) * d), h = Math.ceil((innerHeight - lados.b) * d);
  z = Math.max(1, empe ? Math.min(Math.floor(h / 256), Math.floor(w / 129)) : Math.floor(h / 256)); medir.perto = querPerto(); if (medir.perto) z = Math.max(z, Math.floor(h / (medir.perto === 2 ? 230 : lados.b ? 188 : 190))); W = Math.ceil(w / z); H = Math.ceil(h / z); BW = W > 170 ? SW : W; bx = Math.round((W - BW) / 2);
  tela.width = tw; tela.height = th; tela.style.width = tw / d + 'px'; tela.style.height = th / d + 'px'; tela.style.left = -lados.e + 'px'; cena.width = folha.width = W; cena.height = folha.height = H; ox = Math.round((W - SW) / 2);
 
  const MOVEL = M + 146, x = Math.min(ox, W - MOVEL - 4 - 126 - 3); lado = W > H && x >= 40 ? { x: x + MOVEL + 4, w: 0 } : null; if (lado) { ox = x; lado.w = Math.min(150, W - lado.x - 3); }
  const falta = SH - H; if (medir.perto && falta > 0) oyBase = -vistaPerto(1e9); else if (lado && falta > 0) oyBase = 0; else if (falta <= 0) oyBase = Math.round(-falta * .6); else { const corta = t => SALA.luzes.some(([, y]) => y < t && y + 3 > t); let t = Math.min(16, Math.round(falta * .6)); while (corta(t)) t--; oyBase = -t; }
  if (W > SW && !window.SALA_LARGA && !medir.pediu) { medir.pediu = true; const s = document.createElement('script'); s.src = 'sala-larga.js?v=3'; s.onload = () => { const D = SALA_LARGA, c = novo(D.W, D.H), p = c.getContext('2d'); const salas = {}; larga = { get sala() { return salas[larga.qual = +Andar.naTelaLarga()] ??= salaLarga(D, larga.qual); }, qual: 0, c, p, img: p.createImageData(D.W, D.H), M: D.M, W: D.W }; luzLarga = ''; sujo = true; }; document.head.append(s); }
  sujo = true;
}
 
SALA.fonte['·'] ||= ['..', '..', '..', '##', '##'];
const ACENTO = { '\u0301': ['.#', '#.'], '\u0300': ['#.', '.#'], '\u0302': ['.#.', '#.#'], '\u0303': ['.#.#', '#.#.'], '\u0308': ['#.#', '...'] };
function letra(c) { const [b, ...ac] = c.normalize('NFD'), f = SALA.fonte[ac.length && b === 'i' && ac[0] !== '\u0327' ? 'ı' : b] || SALA.fonte['?']; return { f, w: f[0].length, ac, alto: b >= 'A' && b <= 'Z' }; }
const larg = c => c === ' ' ? 3 : letra(c).w + 1, mede = l => [...l].reduce((s, c) => s + larg(c), 0) - 1;
function escreve(c, x, y) {
  if (c === ' ') return; const l = letra(c), risca = (m, a, b) => m.forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') q.fillRect(a + i, b + j, 1, 1); }));
  risca(l.f, x, y); for (const a of l.ac) a === '\u0327' ? risca(['.#', '#.'], x + (l.w >> 1) - 1, y + 7) : ACENTO[a] && risca(ACENTO[a], x + Math.max(0, Math.round((l.w - ACENTO[a][0].length) / 2)), y - (l.alto ? 3 : 1));
}
 
 
const curtaSo = l => /^[^ .,;:!?]{1,3}[.,;:!?]*$/.test(l);
function quebra(frase, cabe) {
  const p = frase.split(' '); let bom = null, nota = 1e12;
  const tenta = (i, feitas) => {
    if (i === p.length) { const v = feitas.length * 1e7 + feitas.reduce((s, l) => s + (cabe - mede(l)) ** 2, 0) + (feitas.length > 1 && !feitas.at(-1).includes(' ') && !(feitas.at(-1).length > 7 && /[.?!]$/.test(feitas.at(-2))) ? 1e6 : 0) - 1800 * feitas.slice(0, -1).filter(l => /[.?!]$/.test(l)).length + (feitas.length > 1 && /^.{1,6}$/.test(feitas[0]) && !/[ .?!,]/.test(feitas[0]) ? 1500 : 0) + 1e4 * feitas.slice(0, -1).filter(l => /(^| )[^ée]$/.test(l)).length + 1500 * feitas.slice(1, -1).filter(l => /^[^ .?!,]{1,6}$/.test(l)).length + (feitas.length > 1 ? 3e7 * feitas.filter(curtaSo).length + 1e8 * Math.max(0, feitas.length - 4) : 0); if (v < nota) { nota = v; bom = feitas; } return; }
    for (let j = i + 1; j <= p.length; j++) { const l = p.slice(i, j).join(' '); if (mede(l) > cabe && j > i + 1) break; tenta(j, [...feitas, l]); }
  };
  tenta(0, []); return bom;
}
 
const R = (c, x, y, w, h) => { q.fillStyle = c; q.fillRect(x, y, w, h); };
const parte = (n, k) => muda[n][k] || rosto[k] || (k.startsWith('orelha-esquerda') ? rosto['orelha-esquerda'] : k === 'orelha-direita-meio' ? rosto['orelha-direita-1'] : null);
const recuo = () => Math.max(-2, Math.min(2, BW - 132));
 
 
const NA_PAREDE_LIVRE = [[48, 150], [52, 146], [44, 112], [62, 112], [90, 112]], rosada = [169, 188, 192]; let parede = rosada, luzRosto = [1, 1, 1], TETO_PELO = [250, 226, 190], tingidos = new WeakMap();
function luzDoRosto(e) {
  const l = NA_PAREDE_LIVRE.map(([x, y]) => { const i = (y * SW + x + M) * 4; return [...img.data.slice(i, i + 3)]; }).sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]); parede = l[2]; const u = .5 + .5 * e.ab, n = luzNoPelo(e).map(v => Math.round(100 + (Math.min(1 + .08 * e.ab, v) - 1) * u * 100) / 100 * (1 - .3 * Escuro.forca(e))); if (n.join() !== luzRosto.join()) { luzRosto = n; tingidos = new WeakMap(); }
}
function naLuz(c) {
  if (luzRosto.every(v => v === 1)) return c; let f = tingidos.get(c); if (f) return f; f = novo(c.width, c.height); const p = f.getContext('2d'), olho = ['y', 'g', 'I', 'J', 'B'].map(k => gato.rosto.cor[k]).filter(Boolean).map(h => parseInt(h.slice(1), 16)); p.drawImage(c, 0, 0); const i = p.getImageData(0, 0, c.width, c.height), a = i.data;
  for (let k = 0; k < a.length; k += 4) if (a[k + 3] && !olho.includes(a[k] << 16 | a[k + 1] << 8 | a[k + 2])) for (let j = 0; j < 3; j++) a[k + j] = Math.round(Math.min(a[k + j] * luzRosto[j], Math.max(a[k + j], TETO_PELO[j]))); p.putImageData(i, 0, 0); tingidos.set(c, f); return f;
}
let escuro = 0; const CREME = [234, 234, 219], QUENTE = [232, 214, 172], creme = () => lado && escuro ? `rgb(${CREME.map((v, i) => Math.round(v + (QUENTE[i] - v) * escuro))})` : '#eaeadb';
const naFolha = (alfa, faz) => { qFolha.clearRect(0, 0, W, H); q = qFolha; faz(); q = qCena; q.globalAlpha = alfa; q.drawImage(folha, 0, 0); q.globalAlpha = 1; };
let falaAEsq = null; const xFala = () => falaAEsq || lado.x; 
const yLado = () => oy + 188; 
function caixa(f) {
  if (!lado) return caixaEm(f, bx, BW, H - 5 + Math.round((1 - f.alt) * (gato.rosto.alt + 8)));
  naFolha(Math.min(1, Math.ceil(f.alt * 5) / 4), () => caixaEm(f, xFala(), lado.w, yLado())); 
}
function caixaEm(f, bx, BW, y1) {
  const { larg: FL, alt: FA } = gato.rosto, y0 = y1 - 54, h = 55, cx = lado ? (BW < 129 ? -1 : 1) : recuo(), cy = y1 - FA, m = cx + FL, r = f.rosto;
  q.save(); q.translate(bx, 0); if (bx) { R('#3a5262', -1, y0, BW + 2, h); if (lado) R('#7b3f38', BW, y1 + 1, 1, 1); }
  R('#7b3f38', 0, y1 + 1, BW, 1); R('#3a5262', 0, y0, BW, h); R(creme(), m + 1, y0 + 1, BW - m - 1, h - 2); R(`rgb(${parede})`, 0, y0 + 1, m, h - 2); R(`rgb(${parede.map((v, i) => Math.min(255, Math.round(v * [1.207, 1.149, 1.094][i] + 4)))})`, 0, y0 + 1, m, 3);
  const orelha = (l, k) => k === 'reta' ? parte('normal', `orelha-${l}-1`) : parte(r.cara, `orelha-${l}-${k}`);
  for (const c of [parte(r.cara, 'pescoco'), orelha('esquerda', r.esq), orelha('direita', r.dir), r.pidao ? muda.pidao['c1 c2 p2'.includes(r.pidao) ? 'cabeca-1' : 'cabeca-2'] : parte(r.cara, 'cabeca'), parte(r.cara, r.boca === 3 ? 'boca-bocejo' : r.boca ? `boca-2-${r.boca === 1 ? 'meio' : 'aberta'}` : 'boca-fechada'), r.pidao ? muda.pidao['olhos-' + r.pidao] : parte(r.cara, 'olhos-' + r.olhos)]) if (c) q.drawImage(naLuz(c), cx, cy);
  if (f.letras) escreveFala(f, m, y0, h, cx, BW); q.restore();
}
const FOLGA = 3; 
function escreveFala(f, m, y0, h, cx, BW) {
  const linhas = quebra(f.frase, BW - m - 1 - 2 * FOLGA); let y = y0 + Math.round((h - (linhas.length * 12 - 5)) / 2) + (linhas.length < 4), i = 0; q.fillStyle = '#2e2320';
  for (const l of linhas) { let x = m + 1 + FOLGA; for (const c of l) { if (i++ >= f.letras) return; escreve(c, x, y); x += larg(c); } i++; y += 12; }
}
 
const NOMES = { rajado: 'Tigrinho', laranja: 'Laranja', preto: 'Preto', siames: 'Siamês', tricolor: 'Tricolor', cinza: 'Cinza' }, BARRA = 17;
const ICONES = { barriga: ['..ooo..', '.ooooo.', 'ccccccc', 'ccccccc', '.ccccc.', '..ccc..'], paciencia: ['.vv.vv.', 'vvvvvvv', 'vvvvvvv', '.vvvvv.', '..vvv..', '...v...'] }, TINTA = { o: '#c98a4a', c: '#eaeadb', v: '#d9808a' };
function medidas() { 
  const e = jogo.estado(), { com_fome: c, fome_max: x, paciencia_s: p } = regras.n, b = e.fome < c ? 1 - .7 * e.fome / c : .3 * (x - e.fome) / (x - c), cheia = v => Math.max(0, Math.min(BARRA, Math.ceil(v * BARRA)));
  return [cheia(b), e.fome >= c, cheia(1 - e.gasto / p), e.fora];
}
 
const nomeLongo = () => id === 'meu' && !lado && mede(NOMES.meu) > BW - 18 - 3 - 5 - 62 - 3;
function hud([b, fome, p, fora]) {
  const y = Math.ceil($('topo').offsetHeight * d / z) + 3, canto = !!lado, longo = nomeLongo(), nw = mede(NOMES[id] || id) + 10, x0 = canto ? 3 : bx + 3, x1 = canto ? x0 + (id === 'meu' ? Math.max(47, nw) : 47) : longo ? x0 + (emPainel() ? nw : Math.max(nw, 67)) : bx + BW - 18, alto = canto ? 35 : 13; 
  q.globalAlpha = .72; R('#2e2320', x0 + 1, y, x1 - x0 - 2, alto); R('#2e2320', x0, y + 1, 1, alto - (longo && !emPainel() ? 1 : 2)); R('#2e2320', x1 - 1, y + 1, 1, alto - 2); if (longo && !emPainel()) { R('#2e2320', x0, y + 13, 67, 10); R('#2e2320', x0 + 1, y + 23, 65, 1); } q.globalAlpha = 1;
  q.fillStyle = '#eaeadb'; let x = x0 + 5; for (const c of NOMES[id] || id) { escreve(c, x, y + 3); x += larg(c); }
  const medidor = (icone, X, y2, n, ruim, boa) => { ICONES[icone].forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') R(TINTA[c], X + i, y2 + 4 + j, 1, 1); })); R('#6d5f5c', X + 9, y2 + 5, BARRA, 4); if (n) R(ruim ? '#dc5f4b' : boa, X + 9, y2 + 5, n, 4); };
  if (longo) { if (!emPainel()) { medidor('barriga', x0 + 5, y + 11, b, fome, '#e0b05a'); medidor('paciencia', x0 + 5 + BARRA + 14, y + 11, p, fora, '#d9808a'); } return; } 
  medidor('barriga', canto ? x0 + 5 : x1 - 5 - 2 * (BARRA + 9) - 5, canto ? y + 11 : y, b, fome, '#e0b05a'); medidor('paciencia', canto ? x0 + 5 : x1 - 4 - (BARRA + 9), canto ? y + 21 : y, p, fora, '#d9808a');
}
 
const PATA = ['..#.#..', '#.#.#.#', '#.....#', '..###..', '.#####.', '.#####.', '..#.#..'];
const placa = (x, y, w, h) => { q.globalAlpha = .72; R('#2e2320', x + 1, y, w - 2, h); R('#2e2320', x, y + 1, 1, h - 2); R('#2e2320', x + w - 1, y + 1, 1, h - 2); q.globalAlpha = 1; };
const escreveEm = (s, x, y, cor) => { q.fillStyle = cor; for (const c of s) { escreve(c, x, y); x += larg(c); } };
 
 
const PALAVRA = { calma: 500, fica: 3000, abre: 160 }, aberta = { jogos: 0, areia: 0 }; let resta = PALAVRA.calma + PALAVRA.fica;
function andaPalavra(dt, falando) {
  const chama = k => TelaAv.chama(k) || chamaDaLista(k), c = { jogos: chama('jogos'), areia: chama('areia') }; resta = falando ? PALAVRA.calma + PALAVRA.fica : c.jogos || c.areia ? PALAVRA.fica + 1 : resta - dt;
  for (const k in aberta) { const sim = c[k] || resta > 0 && resta <= PALAVRA.fica && !Avanco.usou(k); aberta[k] = quieto ? +sim : Math.max(0, Math.min(1, aberta[k] + (sim ? dt : -dt) / PALAVRA.abre)); }
}
const linhaHud = () => { const s = lugarSom(); return s.y + s.L + 3; };
function doAlto() {
  const s = lugarSom(), x1 = s.x + s.L, livre = Math.max(TelaAv.menor(), nomeLongo() ? bx + 73 : 0), r = {}, c = casa && v && Andar.caixa() ? TelaAv.cabecaDele() : null, naFrente = !!c && x1 - 20 - mede('Jogos') < c.x1 + ox + M && c.y0 + oy < linhaHud() + 48; let y = linhaHud();
  for (const [k, nome] of [['jogos', 'Jogos'], ['areia', 'Areia']]) { if (k === 'areia' && !temDiario()) continue; const larga = 20 + mede(nome), so = Avanco.usou(k) || naFrente, vai = k === 'jogos' ? livre : casa && Math.abs(lugarRonrom().y - y) < 13 ? TelaAv.menor() : 0, desce = x1 - (so ? 13 : larga) < vai; if (desce) y = Math.max(y, casa ? lugarRonrom().y : 0) + 16;
    const tapa = so && !desce && x1 - larga < vai, rr = tapa && lugarRonrom(), u = naFrente || tapa && !(k === 'jogos' && TelaAv.cede() && x1 - larga > Math.max(rr.x + rr.w, nomeLongo() ? bx + 72 : 0)) ? 0 : Math.ceil(aberta[k] * 4) / 4, w = Math.round(13 + (larga - 13) * u); r[k] = { x: x1 - w, y, w, h: 13, curto: u < 1, tapa: tapa && u > 0, ate: x1 - (so ? w : larga) }; y += 16; } 
  return r;
}
function lugarJogos() { const s = lugarSom(); if (!lado) return doAlto().jogos; const w = 5 + 7 + 3 + mede('Jogos') + 5; return { x: s.x - 3 - w, y: s.y, w, h: 13 }; }
function toqueJogos() { 
  const r = lugarJogos(), s = toqueSom(), l = Math.ceil(44 * d / z), w = Math.max(l, r.w + 4), h = Math.max(l, r.h + 4);
  if (lado) return { x0: s.x0 - w, y0: 0, x1: s.x0, y1: Math.max(h, r.y + r.h + 2) }; const x1 = Math.min(W, r.x + r.w + 3), y0 = Math.max(s.y1, Math.round(r.y + 6.5 - h / 2)); return { x0: x1 - w, y0, x1, y1: y0 + h };
}
function botaoJogos() { const { x, y, w, h, curto } = lugarJogos(), a = curto ? 3 : 5; placa(x, y, w, h); PATA.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') R('#e0b05a', x + a + i, y + 3 + j, 1, 1); })); if (!curto) escreveEm('Jogos', x + 15, y + 3, '#eaeadb'); }
 
let antes = '', antesSala = '', lida = '', luzPintada = ''; 
function passo(t, real) {
  const dt = t - relogio; relogio = t; if (querPerto() !== medir.perto) medir(); passoCasa(t); if (passoArco(t)) return; if (TelaAv.passo(t, Math.min(100, dt))) return; if (monte) return passoMonte(t, dt); if (escolha) return passoEscolha(t); if (biblio) return passoBiblio(t); if (loja) return passoLoja(); if (visita) return passoVisita(t); if (livro) return passoLivro(t); if (album) return passoAlbum(t); vestePendente(); if (flagra) { Andar.busca(); v = vFlagra(Math.min(100, dt)); } else v = Detalhes.quadro(Brincar.passo(t, Math.min(100, dt), Andar.passo(t, real, Math.min(100, dt)))); const o = { hora: horaAgora(), t: t / 1000, quieto, ...moveis() }, e = flagra ? estadoDoF(o, v) : sala.estado({ ...o, ...v, ...TelaAv.semEle(), ...Andar.semEle(), brilho: brilhoDaCasa() }), f = v.fala, noQuarto_ = !Andar.fora() || !!Andar.desl(); falaAEsq = f ? falaAEsq ?? Andar.falaAEsq() : null; TelaAv.viuQuarto(e); Brincar.luz(Escuro.luz(e)); andaPalavra(Math.min(100, dt), !!f);
  const J = jogo.estado(); som.quarto(horaAgora(), e, t); if (!Andar.longe()) som.passo(t - t0, J, regras.e.refeicao, GRAVAR || Sons.ligado); Avanco.passo(t, Math.min(100, dt), Andar.longe() ? null : J);
 
  if (medir.perto && H < SH) oyBase = -vistaPerto(dt); const alto = lado ? oyBase : Math.min(oyBase, H - 320); escuro = Math.max(0, Math.min(1, (e.L.expo - .42) / .58)); oy = Math.round(oyBase + (sobeMais(f, dt, alto) - oyBase) * Andar.alt(f, Math.min(100, dt)));
  if (noQuarto_ ? e.chave !== antesSala : e.luz !== luzPintada) { luzPintada = e.luz; antesSala = e.chave; img.data.set(poeQuadroF((flagra ? flagra.sala : sala).pinta(e), e)); pq.putImageData(img, 0, 0); luzDoRosto(e); sujo = true; }
  if (f && f.letras > 1 && lida !== f.frase) $('lido').textContent = lida = f.frase; if (!f) lida = '';
  const m = medidas(), nova = [oy, m.join(), f && [Math.round(f.alt * 200), f.letras, f.frase, Object.values(f.rosto)].join(), dedo && dedo.join(), caladoAgora(), chaveCasa(), chaveSache(), chaveArco(), chaveFlagra(), TelaAv.chave(), Andar.chave(), Brincar.chave(), aberta.jogos, aberta.areia].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false;
  fundo(); if (!Andar.fora() && !Andar.desl()) TelaAv.pintaCortina(); Brincar.pinta(); hud(m); iconeSom(); botaoJogos(); pintaCasa(); if (!Andar.desl()) pintaSache(); TelaAv.pinta(); Andar.pinta(); pintaFlagra(); pintaArco(); if (f) caixa(f); if (flagra && flagra.foto) pintaFoto();
  if (dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; }
  mostra(); botoes(); botaoSache(); poeBotaoSom(); poeEmCima($('bjogos'), toqueJogos()); if (!modalF()) { botoesCasa(); Andar.botoes(); Brincar.botoes(); } else { const a = arrumaFoto(flagra.foto.c, opcoesF()); for (const b of $('balbum').children) poeEmCima(b, a.botoes[b.dataset.k].zona); }
}
const mostra = () => {
  Toque.pinta(q); g.imageSmoothingEnabled = false; const x0 = Math.round(lados.e * d), w = W * z, h = H * z, x1 = x0 + w, r = tela.width - x1, b = tela.height - h; g.drawImage(cena, x0, 0, w, h);
  const c = beiras.usa ? beiras.c : cena, e = beiras.usa ? 1 : W - 1; beiras.usa = false; if (x0) g.drawImage(c, 0, 0, 1, H, 0, 0, x0, h); if (r > 0) g.drawImage(c, e, 0, 1, H, x1, 0, r, h); if (b > 0) g.drawImage(tela, 0, h - 1, tela.width, 1, 0, h, tela.width, b);
};
 
const beiras = { usa: false, c: novo(2, 1) }, guardaBeiras = () => { if (!lados.e && !lados.d) return; beiras.c.width = 2; beiras.c.height = H; const p = beiras.c.getContext('2d'); p.drawImage(cena, 0, 0, 1, H, 0, 0, 1, H); p.drawImage(cena, W - 1, 0, 1, H, 1, 0, 1, H); beiras.usa = true; };
const fundo = () => Andar.fundo(); 
function fundoDoQuarto() {
  q.imageSmoothingEnabled = false; 
 
  const poe = (c, x, w) => { q.drawImage(c, x, oy); if (oy > 0) q.drawImage(c, 0, 0, w, 1, x, 0, w, oy); if (oy + SH < H) q.drawImage(c, 0, SH - 1, w, 1, x, oy + SH, w, H - oy - SH); };
  if (W > SW && larga) { const l = luzDoArco(larga.sala.estado({ hora: arco && arco.t === 'abre' ? 22 : horaAgora(), quieto: true, ...(arco && arco.t === 'abre' ? {} : paraALarga()) })); if (l.sala + larga.qual !== luzLarga) { luzLarga = l.sala + larga.qual; larga.img.data.set(larga.sala.pinta(l)); larga.p.putImageData(larga.img, 0, 0); } const x0 = ox + M - larga.M, x1 = x0 + larga.W; poe(larga.c, x0, larga.W);
    for (const [cx, x, w] of [[0, 0, x0], [larga.W - 1, x1, W - x1]]) if (w > 0) { const alto = Math.min(SH, H - oy); q.drawImage(larga.c, cx, 0, 1, alto, x, oy, w, alto); if (oy > 0) q.drawImage(larga.c, cx, 0, 1, 1, x, 0, w, oy); if (oy + SH < H) q.drawImage(larga.c, cx, SH - 1, 1, 1, x, oy + SH, w, H - oy - SH); } } 
  poe(quarto, ox, SW);
}
 
const pontos = ev => { const x = (ev.clientX - lados.e) * d / z, y = ev.clientY * d / z; return { x, y, qx: x - ox - M, qy: y - oy }; };
const quadroAgora = () => { const k = gato.quadros[v.quadro] || gato.quadros['sentado-111'], { dx, dy, vao } = v.lugar || PARADO; if (vao) return { x0: vao[0] - vao[2], y0: vao[1] - vao[3], x1: vao[0] + vao[2] + 1, y1: vao[1] + vao[3] + 4 }; return { x0: k.x - 3 + dx, y0: k.y - 3 + dy, x1: k.x + k.linhas[0].length + 3 + dx, y1: Math.min(235, k.y + k.linhas.length + 3) + dy }; }, PARADO = { dx: 0, dy: 0 };
const ALVO = { quadro: { x0: 7, y0: 70, x1: 37, y1: 105 }, pote: { x0: 82, y0: 235, x1: 110, y1: 257 }, saco: { x0: 110, y0: 215, x1: 131, y1: 260 } }, dentro = (r, x, y) => x >= r.x0 && x < r.x1 && y >= r.y0 && y < r.y1;
const alvo = p => naFala(p) ? 'fala' : noQuarto(p);
function naFala(p) {
  const f = v.fala; if (lado) { if (f && f.alt > .5 && p.x >= xFala() && p.x < xFala() + lado.w && p.y > yLado() - 72 && p.y < yLado() + 2) return true; } else if (f && f.alt > .5 && p.x >= bx && p.x < bx + BW && (p.y > H - 60 || p.x < bx + 57 && p.y > H - 76)) return true; return false;
}
function noQuarto(p) {
  if (Andar.fora()) return Andar.noComodo(p);
  if (dentro(ALVO_SACHE(), p.qx, p.qy)) return 'sache'; if (dentro(ALVO.saco, p.qx - v.saco.x, p.qy - v.saco.y)) return 'saco'; if (dentro(casa && casa.e.chao[1] ? { ...ALVO.pote, y0: 230 } : ALVO.pote, p.qx, p.qy)) return 'pote'; return !Andar.longe() && dentro(quadroAgora(), p.qx, p.qy) ? 'gato' : dentro(ALVO.quadro, p.qx, p.qy) ? 'quadro' : null;
}
function regiao(p) { if (!v.quadro.startsWith('sentado') && !v.quadro.startsWith('orelha')) return 'cabeca'; const { dx, dy } = v.lugar || PARADO; p = { qx: p.qx - dx, qy: p.qy - dy }; return p.qx < 62 && p.qy > 212 ? 'rabo' : p.qy < 214 ? 'cabeca' : p.qy < 226 ? 'peito' : 'pata'; }
 
let oyGesto = 0, dono = null, ult = null, de = null, onde = '';
addEventListener('pointerdown', ev => { if (Andar.puxando(ev)) return; if (ev.button <= 0 && andando) { const p = pontos(ev); if (apertaArco(ev, p) || TelaAv.aperta(ev, p)) return; if (livro) { apertaLivro(ev, p); return; } if (modalF()) { apertaAlbum(ev, p); return; } if (dentro(toqueSom(), p.x, p.y)) { trocaSom(); return; } if (monte) { apertaMonte(ev, p); return; } if (biblio) { apertaBiblio(ev, p); return; } if (loja) { apertaLoja(ev, p); return; } if (visita) { apertaVisita(ev, p); return; } if (!escolha && Brincar.aperta(ev, p)) return; if (!escolha && (Detalhes.aperta(ev, p) || Andar.comeca(ev, p))) return; if (!escolha && dentro(toqueJogos(), p.x, p.y)) { dedoJogos = ev.pointerId; return; } if (!escolha && v && dono === null && apertaCasa(ev, p)) return; if (!escolha && v && TelaAv.noRabo(p)) { TelaAv.sai(); return; } } if (escolha) { if (ev.button <= 0 && !monte) tocaEscolha(pontos(ev), ev); return; } if (dono !== null || !v || ev.button > 0 || flagra && tocaFlagra(ev, pontos(ev))) return; dono = ev.pointerId; oyGesto = oy; const p = pontos(ev); onde = alvo(p); if (!flagra && Andar.antesDe(onde)) { dono = null; return; } de = { x: p.x - v.saco.x, y: p.y - v.saco.y, mexeu: false, ox: ev.clientX, oy: ev.clientY }; ult = { x: ev.clientX, y: ev.clientY, t: ev.timeStamp }; tocouEm(onde); if (!Andar.espera(onde)) jogo.aperta(onde, onde === 'gato' ? regiao(p) : null); });
addEventListener('pointermove', ev => {
  if (Detalhes.arrasta(ev)) return; if (livro) return arrastaLivro(ev); if (biblio) return arrastaBiblio(ev); if (loja) return arrastaLoja(ev); if (monte || visita || Andar.arrasta(ev)) return; { const p = dedoCasa && dedoCasa.id === ev.pointerId && (COISAS[dedoCasa.onde] || dedoCasa.onde.startsWith('coisa:')) && !flagra && v ? pontos(ev) : null; if (p && alvo(p) === 'gato') { dedoCasa = null; dono = ev.pointerId; onde = null; ult = { x: ev.clientX, y: ev.clientY, t: ev.timeStamp }; de = { x: 0, y: 0, mexeu: false, ox: ev.clientX, oy: ev.clientY }; } } 
  if (ev.pointerId !== dono) return; const p = pontos(ev), anda = Math.hypot(ev.clientX - ult.x, ev.clientY - ult.y);
  if (onde === null && !flagra && v && alvo(p) === 'gato') { onde = 'gato'; oyGesto = oy; jogo.aperta('gato', regiao(p)); }
  if (onde === 'gato' && anda > 1.5) { p.qy = p.y - oyGesto; jogo.esfrega(regiao(p), Math.min(.12, Math.max(0, ev.timeStamp - ult.t) / 1000)); ult = { x: ev.clientX, y: ev.clientY, t: ev.timeStamp }; }
  if (onde === 'saco') { if (Math.hypot(ev.clientX - de.ox, ev.clientY - de.oy) > 8) de.mexeu = true; if (de.mexeu) jogo.arrasta(p.x - de.x, p.y - de.y - 4); }
});
const solta = ev => { if (ev.pointerId !== dono) return; dono = null; jogo.solta(); if (onde === 'sache' && !temSache()) pulinho = relogio; if (onde === 'quadro' && ev.type === 'pointerup' && Math.hypot(ev.clientX - de.ox, ev.clientY - de.oy) < 14) abreAlbum(); }; addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
 
let dedoJogos = null; const largou = ev => { if (Detalhes.larga(ev) || soltaArco(ev) || TelaAv.larga(ev) || Andar.larga(ev)) return; if (monte) return soltaMonte(ev); if (escolha) return soltaEscolha(ev); if (biblio) return soltaBiblio(ev); if (loja) return soltaLoja(ev); if (visita) return soltaVisita(ev); if (livro) return soltaLivro(ev); if (modalF()) return soltaAlbum(ev); if (soltaFlagra(ev)) return; if (soltaCasa(ev)) return; if (ev.pointerId !== dedoJogos) return; dedoJogos = null; const p = pontos(ev); if (ev.type === 'pointerup' && dentro(toqueJogos(), p.x, p.y)) abreBiblio(); }; addEventListener('pointerup', largou); addEventListener('pointercancel', largou);
addEventListener('contextmenu', ev => ev.preventDefault());
 
const poeEmCima = (b, r) => Object.assign(b.style, { left: r.x0 * z / d + 'px', top: r.y0 * z / d + 'px', width: (r.x1 - r.x0) * z / d + 'px', height: (r.y1 - r.y0) * z / d + 'px' }), poeBotaoSom = () => poeEmCima($('bsom'), toqueSom());
let postos = ''; function botoes() { const k = [oy, ox, z, v.quadro.split('-')[0], v.lugar && [v.lugar.dx, v.lugar.dy]].join(); if (k === postos) return; postos = k; for (const [b, r] of [['bgato', quadroAgora()], ['bpote', ALVO.pote], ['bquadro', ALVO.quadro]]) Object.assign($(b).style, { left: ((r.x0 + ox + M) * z) / d + 'px', top: (r.y0 + oy) * z / d + 'px', width: (r.x1 - r.x0) * z / d + 'px', height: (r.y1 - r.y0) * z / d + 'px' }); }
for (const [b, a] of [['bgato', 'gato'], ['bpote', 'pote'], ['bsache', 'sache']]) $(b).onclick = () => { if (TelaAv.sai()) return; if (a === 'gato' && Andar.noCanto()) return Andar.saiDoCanto(); if (!flagra && Andar.antesDe(a)) return; if (a === 'sache' && !temSache()) { pulinho = relogio; $('lido').textContent = 'Amanhã tem outro'; } if (flagra) { if (a === 'gato') return flagra.fase === 'fala' ? pulaFalaF() : tiraFoto(); if (flagra.fase !== 'vendo') return; acabaFlagra(); } tocouEm(a); jogo.aperta(a, 'cabeca'); jogo.solta(); };
$('bsom').onclick = () => { if (!abreAjustes()) trocaSom(); }; $('bsom').setAttribute('aria-pressed', String(!Sons.mudo()));
$('bquadro').onclick = () => { tocouEm('quadro'); abreAlbum(); }; $('bjogos').onclick = () => abreBiblio(); for (const [b, k] of [['bronrom', 'ronrom'], ['bpegar', 'pegar'], ['bpresente0', 'presente0'], ['bpresente1', 'presente1'], ['bmaleta', 'maleta'], ['bdiario', 'folhinha'], ['bareia', 'areia'], ['bdisco', 'disco'], ['bavanco', 'avanco'], ['bpedidos', 'pedidos'], ['bdia', 'dia'], ['bchama', 'chama'], ['bjanela', 'janela'], ['babajur', 'abajur'], ['bbolinha', 'bolinha'], ['bplanta', 'planta'], ['bsofa', 'sofa']]) $(b).onclick = () => fazCasa(k);

 
const le = k => { try { return localStorage.getItem(k); } catch { return null; } }, poeEm = (k, x) => { try { localStorage.setItem(k, x); } catch { } }, tira = k => { try { localStorage.removeItem(k); } catch { } };
const CHAVE = 'jogo-gato:', ULTIMO = 'jogo-gato', ENSINOU = 'jogo-gato-quadro', agoraMesmo = () => GRAVAR ? 1.8e12 + relogio : Date.now();
function abre(n) {
  id = n; gato = window.GATOS[id]; poeCarasDoSache(gato); poeCaraDePidao(gato, id === 'meu'); const F = gato.rosto; rosto = {}; muda = { normal: {} }; for (const k in F.camadas) rosto[k] = pinta(F.camadas[k], F.cor, F.larg); for (const n in F.expressoes) { muda[n] = {}; for (const k in F.expressoes[n]) muda[n][k] = pinta(F.expressoes[n][k], F.cor, F.larg); } muda.pidao = {}; for (const k in F.pidao) muda.pidao[k] = pinta(F.pidao[k], F.cor, F.larg);
  let guardado = null; const testaPidao = busca.get('pidao') === '1'; if (!testaPidao) try { guardado = JSON.parse(le(chaveDe(n))); } catch { }
  const agora = agoraMesmo(); if (!casa) { abreCasa(agora); testaVet(); if (guardado && foraDe) for (const k of ['refeicao', 'visto', 'gastoEm']) guardado[k] -= foraDe; } if (esperaFlagra(n) || TelaAv.esperaCortina(n, () => abre(n))) return; const volta = chegouAgora ? 'pronto' : decidido && decidido.k ? 'calado' : Sempre.frase(daVolta); daVolta = null; chegouAgora = false; if (!Passagem.fechada && !passouNome && !(history.state && (history.state.jogos || history.state.ronrom || history.state.vet || history.state.livro || history.state.avanco))) nomePassa(); passouNome = true; regras = Regras({ guardado, agora, rapido: busca.get('rapido') === '1', sorte, gato: n, mais: k => falasDoTempo(Avanco.A.conf.hoje().dias, n, k) }); if (testaPidao) regras.n.pede_min = 1 / 6; salva = testaPidao ? () => {} : e => poeEm(chaveDe(n), JSON.stringify(e));
  if (escolha) regras.jaDisse(...naEscolha(n));
  vesteDiario(); vestePremios(); TelaAv.veste(); sala = Cena(SALA, gato, RONROM); Andar.entrou(); t0 = relogio; jogo = Jogo({ regras, agora, quieto, noite, salva, sorte, volta, avisa: Avanco.aviso, casa: paraOJogo(), ensina: { falta: () => !Andar.fora() && !le(ENSINOU), feito: () => poeEm(ENSINOU, '1'), get fala() { return Avanco.podeTrocar() ? 'quadro' : 'quadro_cedo'; } }, maleta: { falta: () => !Andar.fora() && !le(CONTOU), feito: () => poeEm(CONTOU, '1') } });
  som.troca(vozDe(n)); $('bgato').setAttribute('aria-label', ELA[n] ? 'Fazer carinho na gata' : 'Fazer carinho no gato'); rotulaQuadro(); soltaAbertura(); fechaEscolha(); comecaFlagra(); if (flagra) $('bgato').setAttribute('aria-label', `${NOME_F[flagra.k]}. Tirar uma foto`); window.jogo = jogo; window.regras = regras; $('tela').setAttribute('aria-label', `${NOMES[id]} no tapete do quarto, com o pote, o saco de ração e o sachê`); TelaAv.entrou(); comeca();
  if (history.state && (history.state.ronrom && !loja || history.state.vet && !visita)) history.back(); 
  if (history.state && history.state.album && !album) history.go(-history.state.album);
  if (history.state && history.state.livro && !livro) history.go(-history.state.livro); 
  if (history.state && history.state.arco && !arco) history.back();
  if (history.state && history.state.jogos) abreBiblio(true); 
}
let passouNome = false, sumiuEm = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) sumiuEm = Date.now(); else if (sumiuEm && Date.now() - sumiuEm > 30 * 60e3 && jogo && noQuartoAgora()) nomePassa(); });
 
function compasso() {
  if (!v || !noQuartoAgora() || flagra || v.fala || dono !== null || dedo || dedoCasa || dedoJogos !== null) return 0; const J = jogo.estado(), p = passaro();
  if (!J.dormindo || J.sonho || J.fala !== 'nada' || J.sache || J.saco !== 'chao' || ganho || voo || chegando || aberta.jogos % 1 || aberta.areia % 1 || typeof chaveArco() === 'number' || p && p.n === 2 || !TelaAv.parado() || Brincar.vivo() || !Andar.parado() || brilhoDaCasa()) return 0;
  return subiu ? 1000 / 24 : Andar.fora() && !chove() ? 50 : 1000 / 12; 
}
let andando = false; window.pontoDe = (x, y) => [((x + ox + M) * z) / d + lados.e, (y + oy) * z / d];
function comeca() {
  antes = antesSala = postos = ''; sujo = true; if (andando) return; andando = true; medir(); addEventListener('resize', medir); if (!GRAVAR) setInterval(() => { if (Math.ceil(innerWidth * d) !== tela.width || (parseFloat(getComputedStyle($('folga')).paddingLeft) || 0) !== lados.e) medir(); }, 700); 
  if (GRAVAR) { window.passoDe = t => passo(t, 1.8e12 + t); passoDe(0); window.pronto = true; return; }
 
 
 
  let t = 0, ant = null, espera = 0, mexeu = -1e9; const agora = () => roda(performance.now()), chama = () => { espera = 0; requestAnimationFrame(agora); }, roda = q0 => { if (!cena.width || !cena.height || !innerWidth || !innerHeight) return requestAnimationFrame(roda); if (ant !== null && q0 < ant) q0 = ant; t += Math.min(100, ant === null ? 0 : q0 - ant); ant = q0; passo(t, Date.now()); if (!window.pronto) { window.pronto = true; Passagem.abre(); } const c = t - mexeu > 4000 && compasso(); if (c) espera = setTimeout(chama, Math.ceil(c - t % c)); else requestAnimationFrame(roda); };
  const acorda = () => { mexeu = t; if (!espera) return; clearTimeout(espera); espera = 0; agora(); }; 
  for (const a of ['pointerdown', 'keydown', 'click', 'wheel', 'popstate', 'resize']) addEventListener(a, acorda, { capture: true, passive: true }); document.addEventListener('visibilitychange', () => { if (!document.hidden) acorda(); }); requestAnimationFrame(roda);
}
function carrega(n) { if (n === 'meu') return carregaMeu(); if (!NOMES[n]) return location.replace('./'); if (GatosNovos.pronto(n)) return abre(n); GatosNovos.pega(n).then(() => abre(n), deNovo); }

 
const TODOS = Object.keys(NOMES), retratos = {}, DO_QUARTO = ['bfora', 'bgato', 'bandar', 'bpote', 'bsache', 'bquadro', 'bjogos', 'bronrom', 'bmaleta', 'bdiario', 'bareia', 'bdisco', 'bavanco', 'bpedidos', 'bdia', 'bchama', 'bjanela', 'babajur', 'bbolinha', 'bplanta', 'bsofa'];
function abreEscolha() {
  som.troca(null, 0, true); if (jogo) { regras.e.visto = agoraMesmo(); salva(regras.e); }
  for (const n of TODOS) if (!retratos[n]) { retratos[n] = {}; for (const k in CABECAS[n].camadas) retratos[n][k] = pinta(CABECAS[n].camadas[k], CABECAS[n].cor, 57); }
  escolha = { qual: null, desde: 0, sala: Cena(SALA, null, RONROM), pote: jogo ? regras.e.pote : 0, dedo: null }; dono = null; if (meu) chamaRetrato();
  const c = $('bescolha'); c.hidden = false; c.replaceChildren(...[...TODOS, 'meu', 'montar', 'mudar', 'fica'].map(n => { const b = document.createElement('button'); b.dataset.n = n; b.textContent = ''; b.setAttribute('aria-label', NOMES[n] || (n === 'montar' ? 'Montar o meu gato' : n === 'mudar' ? 'Mudar o meu gato' : 'Ficar')); b.onclick = () => fazEscolha(n); return b; }));
  someBotoesCasa(); for (const b of [...DO_QUARTO, 'bvarinha']) $(b).hidden = true; $('tela').setAttribute('aria-label', meu ? `Seis gatos e ${NOMES.meu} para escolher` : 'Seis gatos para escolher, ou montar o seu'); comeca();
}
 
function chamaRetrato() { fazMeu().then(foi => { sujo = true; if (!foi || retratos.meu) return; const { camadas, cor } = GATOS.meu.rosto, k = GATOS.meu.quadros['sentado-111']; retratos.meu = { corpo: pinta(k.linhas, GATOS.meu.cor, k.linhas[0].length) }; for (const l in CABECAS.rajado.camadas) retratos.meu[l] = pinta(camadas[l], cor, 57); }, () => {}); }
function fechaEscolha() { escolha = null; $('bescolha').hidden = true; $('bescolha').replaceChildren(); for (const b of DO_QUARTO) $(b).hidden = false; }
function chama(n) { escolha.qual = n; escolha.desde = relogio; som.chama(vozDe(n), naEscolha(n)[1]); $('lido').textContent = naEscolha(n)[1]; $('bescolha').lastChild.setAttribute('aria-label', FICAR(n)); }
function fica() { if (!escolha || !escolha.qual || escolha.indo || escolha.abrindo) return; escolha.indo = true; lembra(escolha.qual); carrega(escolha.qual); }
const fazEscolha = n => n === 'fica' ? fica() : n === 'montar' ? abreMontagem('A') : n === 'mudar' ? abreMontagem('B') : chama(n);
const FICAR = n => 'Ficar com ' + NOMES[n]; 
 
const naSombra = new WeakMap(), sombraDe = c => { if (!naSombra.has(c)) { const s = novo(c.width, c.height), p = s.getContext('2d'); p.drawImage(c, 0, 0); p.globalCompositeOperation = 'source-atop'; p.globalAlpha = .42; p.fillStyle = '#26363d'; p.fillRect(0, 0, c.width, c.height); naSombra.set(c, s); } return naSombra.get(c); };
 
 
const TOPO = GatosNovos.antigo ? { rajado: 0, laranja: 12, preto: 11, siames: 4, tricolor: 12, cinza: 13 } : { rajado: 0, laranja: 3, preto: 9, siames: 4, tricolor: 11, cinza: 2 };
 
function arruma() {
  const cols = W >= 6 * 61 ? 6 : W >= 3 * 60 ? 3 : 2, filas = 6 / cols, sobe = [...Array(filas)].map((_, j) => 20 - Math.min(...TODOS.slice(j * cols, j * cols + cols).map(n => TOPO[n]))), soma = sobe.reduce((a, b) => a + b), seu = cols === 6, tem = !!meu, ph = tem && !seu ? 52 : 41;
  const passo = Math.min(cols === 6 ? 70 : 74, Math.floor((W - 1) / cols)), seg = Math.ceil($('topo').offsetHeight * d / z), usa = filas * 56 + soma + 44, folga = Math.max(0, H - seg - usa); let vao = Math.min(12, Math.floor(folga / (filas + 2))), alto = 56;
  let y = seg + Math.max(1, Math.round((folga - vao * filas) / 2)); const pede = () => filas * (alto + vao) + soma + ph + 2; while (seg + 1 + pede() > H && vao > 0) vao--; while (seg + 1 + pede() > H && alto > 46) alto--; y = Math.max(seg + 1, Math.min(y, H - pede()));
  const x0 = Math.round((W - passo * cols) / 2 + (passo - 57) / 2), casas = {}; if (seu) y = Math.max(seg + 1, y - 44); const cima = y;
  TODOS.forEach((n, i) => { const c = i % cols; if (!c) y += sobe[i / cols] + (i ? alto + vao : 0); casas[n] = { x: x0 + c * passo, y }; });
  const w = Math.min(W - 6, 168), p = { x: Math.round((W - w) / 2), y: y + alto + vao + 1 + (seu ? 82 : 0), w, h: ph }; if (seu) p.y = Math.min(p.y, H - p.h - 2);
  const a = { cols, alto, casas, painel: p }, nw = tem ? mede(NOMES.meu) : 0; let tx = p.x, tw = w; 
  if (seu) { const cw = Math.max(76, nw + 6); a.meu = { x: W - cw >> 1, y: y + 84, w: cw }; if (H < 240) { const T = seg + Math.max(1, Math.round((H - seg - 158) / 2)) + 20; for (const n of TODOS) casas[n].y = T; a.meu.x = W - cw - 8 - w >> 1; a.meu.y = T + 80; p.x = tx = a.meu.x + cw + 8; p.y = T + 88; } } else if (tem) { const f = Math.max(26, Math.min(46, w - nw - 4)); a.foto = { x: p.x, y: p.y, w: f, h: p.h }; tx += f; tw -= f; }
  const cx = tx + tw / 2, by = p.y + p.h - 18 + (ph === 41 ? 2 : 0), bw = Math.min(56, (tw - 7) >> 1); const q0 = escolha && escolha.qual, sobra = tw - (!seu && !tem ? 22 : 6), txt = q0 && q0 !== 'meu' && mede(FICAR(q0)) + 10 <= sobra ? FICAR(q0) : 'Ficar', fw = Math.min(sobra, Math.max(70, mede(txt) + 10)), fx = Math.round(!seu && !tem ? cx - (fw + 16) / 2 : cx - fw / 2); Object.assign(a, { tx, tw, cx, fica: { x: fx, y: by, w: fw, h: 14, txt }, montar: { x: Math.round(cx - 44), y: p.y + 22, w: 88, h: 15 }, mais: { x: fx + fw + 3, y: by, w: 13, h: 14 }, par: [{ x: Math.round(cx - bw - 1), y: by, w: bw, h: 15 }, { x: Math.round(cx + 1), y: by, w: bw, h: 15 }] }); return a;
}
 
function zonasEscolha() {
  const a = arruma(), E = escolha, l = Math.ceil(44 * d / z), z0 = {}, p = a.painel, cresce = (r, x0 = 0, x1 = W) => { const w = Math.max(l, r.w), h = Math.max(l, r.h), cx = r.x + r.w / 2, cy = r.y + r.h / 2, X0 = Math.max(x0, Math.min(x1 - w, Math.round(cx - w / 2))), Y1 = Math.min(H, Math.round(cy + h / 2)); return { x0: X0, y0: Y1 - h, x1: Math.min(x1, X0 + w), y1: Y1 }; };
  if (E.qual === 'meu') { const m = Math.round(a.cx); z0.mudar = cresce(a.par[0], a.tx, m); z0.fica = cresce(a.par[1], m, p.x + p.w); } else if (E.qual) { z0.fica = cresce({ x: a.fica.x - 6, y: a.fica.y - 3, w: a.fica.w + 12, h: 20 }, a.foto ? a.tx : 0, meu || a.cols === 6 ? W : a.mais.x - 1); if (!meu && a.cols < 6) z0.montar = cresce(a.mais, a.mais.x - 1); } else if (!meu && a.cols < 6) z0.montar = cresce(a.montar);
  if (a.foto) z0.meu = { x0: a.foto.x, y0: a.foto.y, x1: a.foto.x + a.foto.w, y1: a.foto.y + a.foto.h }; else if (a.meu) z0[meu ? 'meu' : 'montar'] = { x0: a.meu.x - 1, y0: a.meu.y - 16, x1: a.meu.x + a.meu.w + 1, y1: a.meu.y + 57 };
  for (const n of TODOS) { const c = a.casas[n]; z0[n] = { x0: c.x - 1, y0: c.y - 20 + TOPO[n], x1: c.x + 58, y1: c.y + a.alto }; } return z0;
}
function tocaEscolha({ x, y }, ev) { if (escolha.indo || escolha.abrindo) return; const l = zonasEscolha(), n = Object.keys(l).find(k => dentro(l[k], x, y)); if (!n) return; if (n === 'montar' || n === 'mudar') { escolha.dedo = { id: ev.pointerId, onde: n }; sujo = true; } else fazEscolha(n); }
 
function soltaEscolha(ev) { const o = escolha.dedo; if (!o || ev.pointerId !== o.id) return; escolha.dedo = null; sujo = true; const p = pontos(ev), l = zonasEscolha(); if (ev.type === 'pointerup' && l[o.onde] && dentro(l[o.onde], p.x, p.y)) fazEscolha(o.onde); }
const BOCAS = ['boca-2-meio', 'boca-2-aberta', 'boca-2-aberta', 'boca-2-meio', 'boca-fechada', 'boca-2-aberta', 'boca-2-meio'];
function passoEscolha(t) {
  const E = escolha, e = E.sala.estado({ hora: horaAgora(), t: t / 1000, quieto, pote: E.pote, frente: true, ...moveis() }); oy = oyBase; escuro = Math.max(0, Math.min(1, (e.L.expo - .42) / .58));
  const n = E.qual, frase = n ? naEscolha(n)[1] : ''; let ms = 60, letras = 0; for (const c of frase) { if (quieto || t - E.desde >= ms) letras++; ms += '.?!'.includes(c) ? 420 : 52; }
  const c = frase[letras - 1], falando = letras < frase.length && c && !'.?! '.includes(c), boca = falando ? BOCAS[Math.floor((t - E.desde) / 95) % 7] : 'boca-fechada', olho = i => { const p = (t + i * 1370) % (3900 + i * 310); return quieto ? 1 : p < 70 || p > 170 && p < 240 ? 2 : p <= 170 ? 3 : 1; };
  som.quarto(horaAgora(), e, t);
  const olhos = TODOS.map((_, i) => olho(i)); if (e.chave !== antesSala) { antesSala = e.chave; img.data.set(E.sala.pinta(e)); pq.putImageData(img, 0, 0); sujo = true; }
  const olhoMeu = olho(6), nova = ['escolha', n, letras, boca, olhos, olhoMeu, dedo, E.dedo && E.dedo.onde, E.abrindo, caladoAgora(), Olhares.chave(E)].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false; fundo(); const a = arruma();
  naFolha(1, () => {
    const cartao = (r, nome, x, y, w, sim, olho) => { const A = a.alto, longe = !!n && !sim && !!r; if (sim) R('#dc5f4b', x - 2, y - 1, w + 4, A + 2); R('#7b3f38', x - 1, y + A, w + 2, 1); R(sim ? '#dc5f4b' : '#3a5262', x - 1, y, w + 2, A); R(sim ? '#fbeecb' : longe ? '#728389' : '#a9bcc0', x, y + 1, w, A - 13); if (!sim) R(longe ? '#81918f' : '#ccd8d2', x, y + 1, w, 3); R(sim ? '#fbeecb' : longe ? '#a9aa9f' : creme(), x, y + A - 11, w, 10); if (sim) R('#dc5f4b', x, y + A - 12, w, 1);
      if (r) for (const l of ['orelha-esquerda', 'orelha-direita-1', 'cabeca', sim ? boca : 'boca-fechada', 'olhos-' + olho]) q.drawImage(longe ? sombraDe(r[l]) : r[l], 0, 0, 57, A + 8, x + (w - 57 >> 1), y - 20, 57, A + 8); noMeio(nome, x + w / 2, y + A - 10, ESC); };
    TODOS.forEach((k, i) => cartao(Olhares.veste(k, retratos[k], CABECAS[k], a, E), NOMES[k], a.casas[k].x, a.casas[k].y, 57, k === n, olhos[i]));
    const p = a.painel, preso = E.dedo && E.dedo.onde || E.abrindo && (meu ? 'mudar' : 'montar'), mais = (x, y, c = CLARO) => { R(c, x + 3, y, 3, 9); R(c, x, y + 3, 9, 3); }, bot = (s, b, forte, sim) => { R(VINHO, b.x, b.y + b.h, b.w, 1); R(ESC, b.x, b.y, b.w, b.h); R(sim ? '#2b4a45' : forte ? VERDE : AZUL, b.x + 1, b.y + 1, b.w - 2, b.h - 2); noMeio(s, b.x + b.w / 2, b.y + (b.h - 7 >> 1), CLARO); };
    if (a.meu) { const { x, y, w } = a.meu; cartao(meu ? Olhares.veste('meu', retratos.meu, GATOS.meu && GATOS.meu.rosto, a, E) : null, meu ? NOMES.meu : 'Montar o meu', x, y, w, n === 'meu' || preso === 'montar', olhoMeu); if (!meu) { q.drawImage(sombraDoMeu(), 0, 0, 57, a.alto + 8, x + (w - 57 >> 1), y - 20, 57, a.alto + 8); mais(x + (w >> 1) - 4, y + 20); } }
    R('#7b3f38', p.x, p.y + p.h, p.w, 1); R('#3a5262', p.x, p.y, p.w, p.h); R(creme(), p.x + 1, p.y + 1, p.w - 2, p.h - 2);
    if (a.foto) { const f = a.foto, r = retratos.meu && retratos.meu.corpo; R(n === 'meu' ? '#dc5f4b' : '#3a5262', f.x, f.y, f.w, f.h); R('#a9bcc0', f.x + 1, f.y + 1, f.w - 2, f.h - 2); R('#ccd8d2', f.x + 1, f.y + 1, f.w - 2, 3); if (r) recorta(f.x + 1, f.y - 6, f.w - 2, f.h + 5, () => q.drawImage(r, f.x + f.w - 3 - r.width, f.y + f.h - 1 - r.height)); }
    const linhasDe = txt => quebra(txt, a.tw - (a.foto ? 6 : 8)), poeLinhas = (ls, ate, y, passo) => { let i = 0; q.fillStyle = ESC; ls.forEach((l, j) => { let X = a.tx + Math.round((a.tw - mede(l)) / 2); for (const c of l) { if (i++ >= ate) return; escreve(c, X, y + j * passo); X += larg(c); } i++; }); };
    if (!n) { if (a.foto) poeLinhas(['Quem fica?'], 99, p.y + 23, 11); else if (a.meu) poeLinhas(['Quem fica?'], 99, p.y + 17, 11); else { poeLinhas(['Quem fica?'], 99, p.y + 8, 11); bot('', a.montar, true, preso === 'montar'); mais(a.montar.x + 3, a.montar.y + 3); noMeio('Montar o meu', a.montar.x + 50, a.montar.y + 4, CLARO); } }
    else {
      const ls = linhasDe(frase); if (n === 'meu') { if (a.foto) { noMeio(NOMES.meu, a.cx, p.y + 4, VINHO); poeLinhas(ls, letras, p.y + 14 + (ls.length < 2 ? 5 : 0), 10); } else poeLinhas(ls, letras, p.y + 4 + (ls.length < 2 ? 5 : 0), 11); bot('Mudar', a.par[0], false, preso === 'mudar'); bot('Ficar', a.par[1], true); }
      else { poeLinhas(ls, letras, p.y + 4 + (ls.length < 2 ? 5 : 0) + (a.foto && ls.length === 2 ? 4 : 0), ls.length > 2 ? 10 : 11); const b = a.fica; R('#2e2320', b.x, b.y, b.w, b.h); R('#4d7072', b.x + 1, b.y + 1, b.w - 2, b.h - 2); noMeio(b.txt, b.x + b.w / 2, b.y + 3, CLARO); if (!meu && !a.meu) { const m = a.mais; R('#2e2320', m.x, m.y, m.w, m.h); R(preso === 'montar' ? '#2b4a45' : '#3a5262', m.x + 1, m.y + 1, m.w - 2, m.h - 2); mais(m.x + 2, m.y + 2); } }
    }
  });
  iconeSom(); if (dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; }
  mostra(); poeBotaoSom(); const zs = zonasEscolha(); for (const b of $('bescolha').children) { const r = zs[b.dataset.n]; b.hidden = !r; if (r) poeEmCima(b, r); }
}
let sombraMeu = null; function sombraDoMeu() { if (sombraMeu) return sombraMeu; sombraMeu = novo(57, 64); const k = sombraMeu.getContext('2d'); for (const l of ['orelha-esquerda', 'orelha-direita-1', 'cabeca']) k.drawImage(retratos.rajado[l], 0, 0, 57, 64, 0, 0, 57, 64); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#6f8a93'; k.fillRect(0, 0, 57, 64); return sombraMeu; }
 
const CENA = { w: 134, h: 70 }, capas = {}; let capasDeQuem = null;
 
const figuraPronta = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
function capasDe() {
  const quem = id === 'meu' ? JSON.stringify(meu) : id; if (quem === capasDeQuem) return; capasDeQuem = quem; const p = GatoAtual.pelo(id === 'meu' ? meu.desenho : id, gato, id === 'meu' ? meu : null);
  delete capas.trilha; for (const j of JOGOS) { const m = p && CAPAS_MOLDE[j.id]; delete capas[j.id];
    (j.capa ? j.capa(gato).catch(() => null) : m ? Promise.all([figuraPronta(m.fundo), figuraPronta(m.molde)]).then(([f, o]) => { if (!f || !o) return figuraPronta(CAPAS[j.id]); const c = document.createElement('canvas'); c.width = CENA.w; c.height = CENA.h; const x = c.getContext('2d'); x.drawImage(f, 0, 0); x.drawImage(GatoAtual.pata(o, p, m.luz), 0, 0); return c; }) : figuraPronta(CAPAS[j.id])).then(c => { if (c && capasDeQuem === quem) { capas[j.id] = c; sujo = true; } }); }
}
 
const TRILHA = { id: 'trilha', nome: 'Trilha', progresso() { const T = Avanco.A.trilha, ab = Avanco.A.comodos.abertos(), f = FASES.find(f => T.aberta(f.n, ab) && !T.peixinhos(f.n)); return `${f ? `Fase ${f.n} · ` : ''}${T.total()} de ${FASES.length * 3} peixinhos`; } };
const cartoesDaBiblio = () => Avanco.A && Avanco.tem('trilha') ? [TRILHA, ...JOGOS] : JOGOS, noBiblio = () => biblio ? biblio.cartoes : cartoesDaBiblio();
function abreBiblio(jaEsta) { Avanco.usa('jogos');
  if (biblio || escolha || loja || visita || !jogo) return; Andar.emCasa(); if (dono !== null) { dono = null; jogo.solta(); } regras.e.visto = agoraMesmo(); salva(regras.e); som.pausa(relogio - t0);
  try { if (!jaEsta) { if (window.navigation) biblioDe = navigation.currentEntry.key; history.pushState({ jogos: biblioDe || 1 }, ''); } else if (typeof history.state.jogos === 'string') biblioDe = history.state.jogos; } catch { }
  capasDe(); delete capas.trilha; 
  biblio = { desde: relogio, sala: Cena(SALA, null, RONROM), rola: 0, dedo: null, indo: null, cartoes: cartoesDaBiblio(), linhas: cartoesDaBiblio().map(j => { if (j === TRILHA) return j.progresso(); let g = null; try { g = JSON.parse(le(j.guardado)); } catch { } return j.progresso(g); }) };
  const c = $('bbiblio'); c.hidden = false; c.replaceChildren(...[...biblio.cartoes, null].map((j, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', j ? `${j.nome}. ${biblio.linhas[i]}` : 'Voltar ao quarto'); b.onclick = () => j ? entra(j) : voltaDaBiblio(); if (j) b.onfocus = () => mostraCartao(i); return b; }));
  someBotoesCasa(); for (const b of [...DO_QUARTO, 'bvarinha']) $(b).hidden = true; $('tela').setAttribute('aria-label', 'Biblioteca de jogos'); antes = antesSala = ''; sujo = true;
}
let biblioDe = null;
function fechaBiblio() {
  if (!biblio) return; t0 += relogio - biblio.desde; biblio = null; $('bbiblio').hidden = true; $('bbiblio').replaceChildren(); for (const b of DO_QUARTO) $(b).hidden = false;
  $('tela').setAttribute('aria-label', `${NOMES[id]} no tapete do quarto, com o pote, o saco de ração e o sachê`); antes = antesSala = postos = ''; sujo = true;
}
 
function voltaDaBiblio() { if (!biblio || biblio.indo) return; const b = biblio; b.indo = 'quarto'; history.back(); setTimeout(() => { if (biblio === b) fechaBiblio(); }, 600); }
addEventListener('popstate', ev => { if (popArco(ev.state) || popMonte(ev.state) || popLivro(ev.state) || popAlbum(ev.state)) return; if (ev.state && ev.state.jogos) return abreBiblio(true); fechaBiblio(); if (ev.state && ev.state.ronrom) abreLoja(true); else fechaLoja(); if (ev.state && ev.state.avanco) TelaAv.abrePainel(ev.state.avanco === 'trilha' ? 'trilha' : 'ele', true); else TelaAv.fechaPainel(); if (ev.state && ev.state.vet) abreVisita(true); else fechaVisita(); });
addEventListener('keydown', ev => { if (ev.key === 'Escape') { if (monte && !monte.fim) return history.back(); if (TelaAv.tecla()) return; voltaDoArco(); voltaDaBiblio(); voltaDaLoja(); voltaDaVisita(); voltaDoLivro(); if (album) { if (album.grande) history.back(); else voltaDoAlbum(); } else if (flagra && flagra.foto) fechaFoto(flagra.foto.era ? 'deixar' : 'guardar'); } });
addEventListener('passagem-parada', () => { if (biblio) { biblio.indo = null; sujo = true; } }); 
function entra(j) {
  if (!biblio || biblio.indo) return; if (j === TRILHA) { try { history.replaceState({ avanco: 'trilha' }, ''); } catch { } fechaBiblio(); return TelaAv.abrePainel('trilha', true); } const b = biblio; b.indo = j.id; sujo = true; lembra(id); regras.e.visto = agoraMesmo(); salva(regras.e);
  try { if (biblioDe) sessionStorage.setItem('jogo-quarto', biblioDe); } catch { } Passagem.vai(j.onde + (testeMeu && id === 'meu' ? '?meu=' + testeMeu : '')); setTimeout(() => { if (biblio === b) { b.indo = null; sujo = true; } }, 5000);
}
 
 
 
const colunasBiblio = n => { const max = Math.max(1, Math.min(n, Math.floor(W / 126))), filas = Math.ceil(n / max); return Math.ceil(n / filas); };
function arrumaBiblioDeLado() {
  const n = noBiblio().length, w = CENA.w + 2, seg = Math.ceil($('topo').offsetHeight * d / z), passo = w + 8, linhas = (biblio ? biblio.linhas : []).map(l => mede(l) > w - 10 ? l.split(' · ') : [l]), texto = 16 + 11 * Math.max(1, ...linhas.map(l => l.length)), bh = Math.max(18, Math.ceil(44 * d / z)), cena = Math.min(CENA.h, H - seg - 8 - 13 - 9 - texto - 2 - 11 - bh), h = cena + texto + 2;
  const vao = Math.max(9, Math.min(12, Math.floor((H - seg - 13 - h - bh) / 4))), y0 = seg + Math.max(4, Math.round((H - seg - 13 - h - bh - 2 * vao) / 2)), topo = y0 + 13 + vao, base = topo + h, tudo = n * passo - 8, sobra = Math.max(0, tudo + 2 * BORDA - W), x0 = sobra ? BORDA : Math.round((W - tudo) / 2), tw = 5 + 7 + 3 + mede('Jogos') + 5, bw = mede('Voltar ao quarto') + 24;
  if (biblio) biblio.rola = Math.max(0, Math.min(sobra, biblio.rola)); const cartoes = noBiblio().map((_, i) => ({ x: x0 + i * passo - (biblio ? biblio.rola : 0), y: topo, w, h }));
  return { deLado: true, passo, linhas, cena, titulo: { x: Math.round((W - tw) / 2), y: y0, w: tw, h: 13 }, cartoes, topo, base, sobra, volta: { x: Math.round((W - bw) / 2), y: base + vao, w: bw, h: bh } };
}
const BORDA = 14, temAntes = a => a.deLado && biblio.rola > 3;
 
const andaBiblio = lado_ => { const a = arrumaBiblio(), era = biblio.desce ?? biblio.rola; biblio.desce = Math.max(0, Math.min(a.sobra, (lado_ > 0 ? Math.floor(era / a.passo + .01) + 1 : Math.ceil(era / a.passo - .01) - 1) * a.passo)); sujo = true; };
 
let restoForm = 0; addEventListener('wheel', ev => { if (!livro) return; restoForm += ev.deltaY * (ev.deltaMode ? 24 : 1) * d / z; const n = Math.trunc(restoForm); restoForm -= n; if (n) rolaForm(n); }, { passive: true });
addEventListener('keydown', ev => { const k = livro && !arco && { ArrowDown: [24], ArrowUp: [-24], PageDown: [1, 'pagina'], PageUp: [-1, 'pagina'], Home: [-1, 'ponta'], End: [1, 'ponta'] }[ev.key]; if (k && rolaForm(...k)) ev.preventDefault(); });
addEventListener('wheel', ev => { if (!biblio || biblio.indo || biblio.dedo) return; const a = arrumaBiblio(); if (!a.deLado) return; const px = (Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY) * (ev.deltaMode ? 24 : 1); biblio.desce = null; biblio.roda = (biblio.roda || 0) + px * d / z; const n = Math.trunc(biblio.roda); biblio.roda -= n; if (n) { biblio.rola += n; sujo = true; } }, { passive: true });
addEventListener('keydown', ev => { if (biblio && !biblio.indo && !arco && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && arrumaBiblio().deLado) { ev.preventDefault(); andaBiblio(ev.key === 'ArrowRight' ? 1 : -1); } });
function arrumaBiblio() {
  if (medir.perto) return arrumaBiblioDeLado();
 
  const n = noBiblio().length, w = Math.min(CENA.w + 2, Math.floor(W / colunasBiblio(n)) - 8), seg = Math.ceil($('topo').offsetHeight * d / z), cols = colunasBiblio(n), filas = Math.ceil(n / cols), cabe = H - seg - 8;
  const linhas = (biblio ? biblio.linhas : []).map(l => mede(l) > w - 10 ? l.split(' · ') : [l]), texto = 16 + 11 * Math.max(1, ...linhas.map(l => l.length)), cabeCena = Math.min(CENA.h, Math.floor((cabe - 29 - (filas + 1) * 4) / filas) - texto - 2), cena = cabeCena >= 52 ? cabeCena : cenaQueRola(cabe - 41, texto + 6), h = cena + texto + 2, fixo = 13 + 16 + filas * h, vao = Math.max(4, Math.min(12, Math.floor((cabe - fixo) / (filas + 1)))), usa = fixo + (filas + 1) * vao;
  const y0 = seg + 4 + Math.max(0, Math.round((cabe - usa) / 2)), topo = y0 + 13 + vao, base = Math.min(topo + filas * (h + vao) - vao, H - 4 - 16 - vao), sobra = topo + filas * (h + vao) - vao - base, tw = 5 + 7 + 3 + mede('Jogos') + 5, bw = mede('Voltar ao quarto') + 16;
  if (biblio) biblio.rola = Math.max(0, Math.min(sobra, biblio.rola));
  const cartoes = noBiblio().map((_, i) => { const f = Math.floor(i / cols), nesta = Math.min(cols, n - f * cols); return { x: Math.round((W - nesta * (w + 8) + 8) / 2) + i % cols * (w + 8), y: topo + f * (h + vao) - (biblio ? biblio.rola : 0), w, h }; });
  return { linhas, cena, titulo: { x: Math.round((W - tw) / 2), y: y0, w: tw, h: 13 }, cartoes, topo, base, sobra, volta: { x: Math.round((W - bw) / 2), y: base + vao, w: bw, h: 16 } };
}
 
function cenaQueRola(area, resto) { let bom = 60, nota = 1; for (let c = CENA.h; c >= 58; c--) { const u = area / (c + resto) % 1, n = Math.abs(u - .5) + (CENA.h - c) * .01; if (n < nota) { nota = n; bom = c; } } return bom; }
const temMais = a => a.sobra > 0 && biblio.rola < a.sobra - 3, zonaMais = a => a.deLado ? { x0: W - 28, y0: a.topo, x1: W, y1: a.base } : ({ x0: (W >> 1) - 17, y0: a.base + 1 - Math.max(18, Math.ceil(44 * d / z)), x1: (W >> 1) + 17, y1: a.base + 1 });
const mostraCartao = i => { const a = arrumaBiblio(), c = a.cartoes[i]; biblio.desce = null; if (a.deLado) { if (c.x < BORDA) biblio.rola -= BORDA - c.x; else if (c.x + c.w > W - BORDA) biblio.rola += c.x + c.w - W + BORDA; } else if (c.y < a.topo) biblio.rola -= a.topo - c.y; else if (c.y + c.h > a.base) biblio.rola += c.y + c.h - a.base; sujo = true; };
function noDedo({ x, y }) { 
  const a = arrumaBiblio(), b = a.volta, l = Math.ceil(44 * d / z), y0 = Math.max(a.base, Math.min(Math.round(b.y + (b.h >> 1) - l / 2), H - l)); if (y >= y0 && y < y0 + l && x >= b.x - 6 && x < b.x + b.w + 6) return 'volta';
  if (y < a.topo || y >= a.base) return null; if (temMais(a) && dentro(zonaMais(a), x, y)) return 'mais'; if (temAntes(a) && x < 28) return 'antes'; const i = a.cartoes.findIndex(c => dentro({ x0: c.x, y0: c.y, x1: c.x + c.w, y1: c.y + c.h }, x, y)); return i < 0 ? null : i;
}
function apertaBiblio(ev, p) { if (biblio.dedo || biblio.indo) return; biblio.desce = null; biblio.dedo = { id: ev.pointerId, onde: noDedo(p), x: p.x, y: p.y, rola: biblio.rola, andou: false }; sujo = true; }
function arrastaBiblio(ev) { const b = biblio.dedo; if (!b || ev.pointerId !== b.id) return; const p = pontos(ev); if (Math.hypot(p.x - b.x, p.y - b.y) * z / d > 10) b.andou = true; if (b.andou) { biblio.rola = b.rola + Math.round(medir.perto ? b.x - p.x : b.y - p.y); sujo = true; } }
function soltaBiblio(ev) { const b = biblio.dedo; if (!b || ev.pointerId !== b.id) return; biblio.dedo = null; sujo = true; if (ev.type !== 'pointerup' || b.andou || noDedo(pontos(ev)) !== b.onde) return; if (b.onde === 'volta') voltaDaBiblio(); else if (medir.perto && (b.onde === 'mais' || b.onde === 'antes')) andaBiblio(b.onde === 'mais' ? 1 : -1); else if (b.onde === 'mais') biblio.desce = biblio.rola + arrumaBiblio().cartoes[0].h; else if (b.onde !== null) entra(biblio.cartoes[b.onde]); }
function passoBiblio(t) {
  const B = biblio, e = B.sala.estado({ hora: horaAgora(), t: t / 1000, quieto, pote: regras.e.pote, frente: true, ...moveis() }); oy = oyBase; escuro = Math.max(0, Math.min(1, (e.L.expo - .42) / .58)); som.quarto(horaAgora(), e, t);
  if (e.chave !== antesSala) { antesSala = e.chave; img.data.set(B.sala.pinta(e)); pq.putImageData(img, 0, 0); sujo = true; }
  if (B.desce != null) { const era = B.rola, max = arrumaBiblio().sobra, ate = Math.min(max, B.desce); B.rola = quieto ? ate : ate < era ? Math.max(ate, era - Math.max(1, Math.ceil((era - ate) / 5))) : Math.min(ate, B.rola + Math.max(1, Math.ceil((ate - B.rola) / 5))); if (B.rola === ate || B.rola === era) B.desce = null; sujo = true; }
  const pulo = !quieto && (a => temMais(a) || temAntes(a))(arrumaBiblio()) && t % 1400 < 260 ? 1 : 0, nova = ['biblioteca', dedo, caladoAgora(), pulo].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false; fundo(); guardaBeiras(); const a = arrumaBiblio(), preso = B.indo || B.dedo && !B.dedo.andou && (B.dedo.onde === 'volta' ? 'quarto' : B.dedo.onde === 'mais' || B.dedo.onde === 'antes' ? B.dedo.onde : B.dedo.onde !== null && B.cartoes[B.dedo.onde].id);
  naFolha(1, () => {
    q.save(); q.beginPath(); q.rect(0, a.topo, W, a.base - a.topo + 1); q.clip();
    B.cartoes.forEach((j, i) => { if (j === TRILHA && !capas.trilha) capas.trilha = TelaAv.capaTrilha(); const { x, y, w, h } = a.cartoes[i], sim = preso === j.id; R('#7b3f38', x, y + h, w, 1); R(sim ? '#dc5f4b' : '#3a5262', x, y, w, h); if (capas[j.id]) q.drawImage(capas[j.id], CENA.w - w + 2 >> 1, CENA.h - a.cena >> 1, w - 2, a.cena, x + 1, y + 1, w - 2, a.cena); R(sim ? '#fbeecb' : creme(), x + 1, y + a.cena + 2, w - 2, h - a.cena - 3); escreveEm(j.nome, x + 5, y + a.cena + 6, '#2e2320'); a.linhas[i].forEach((l, k) => escreveEm(l, x + 5, y + a.cena + 17 + 11 * k, '#7b3f38')); });
 
    if (a.deLado) { for (const [tem, k, X, s] of [[temMais(a), 'mais', W - 17 + pulo, 1], [temAntes(a), 'antes', 5 - pulo, -1]]) if (tem) { for (const [k, u] of [[28, .12], [21, .24], [14, .4], [7, .58]]) { q.globalAlpha = u; R(ESC, s > 0 ? W - k : k - 7, a.topo, 7, a.base - a.topo + 1); } q.globalAlpha = 1; const Y = Math.round((a.topo + a.base) / 2) - 11; redondo(ESC, X, Y, 12, 23); R(preso === k ? AZUL : VERDE, X + 1, Y + 1, 10, 21); for (let j = 0; j < 4; j++) R(CLARO, s > 0 ? X + 4 + j : X + 7 - j, Y + 8 + j, 1, 7 - 2 * j); } }
    else if (temMais(a)) { for (const [k, u] of [[16, .12], [12, .24], [8, .4], [4, .58]]) { q.globalAlpha = u; R(ESC, 0, a.base - k + 1, W, 4); } q.globalAlpha = 1; const X = W >> 1, Y = a.base - 13 + pulo; redondo(ESC, X - 11, Y, 23, 12); R(preso === 'mais' ? AZUL : VERDE, X - 10, Y + 1, 21, 10); for (let j = 0; j < 4; j++) R(CLARO, X - 3 + j, Y + 4 + j, 7 - 2 * j, 1); }
    q.restore();
    if (a.deLado) { if (a.sobra > 0) { const T = 60, l = Math.round(T * W / (W + a.sobra)), X = (W - T) >> 1; q.globalAlpha = .5; R(ESC, X, a.base + 4, T, 2); q.globalAlpha = 1; R(OURO, X + Math.round((T - l) * B.rola / a.sobra), a.base + 4, l, 2); } }
    else if (a.sobra > 0) { const c = a.cartoes[0], X = c.x + c.w + 1, T = a.base - a.topo, l = Math.round(T * T / (T + a.sobra)); q.globalAlpha = .5; R(ESC, X, a.topo, 2, T); q.globalAlpha = 1; R(OURO, X, a.topo + Math.round((T - l) * B.rola / a.sobra), 2, l); }
    const p = a.titulo; placa(p.x, p.y, p.w, p.h); PATA.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') R('#e0b05a', p.x + 5 + i, p.y + 3 + j, 1, 1); })); escreveEm('Jogos', p.x + 15, p.y + 3, '#eaeadb');
    const b = a.volta; R('#7b3f38', b.x, b.y + b.h, b.w, 1); R('#2e2320', b.x, b.y, b.w, b.h); R(preso === 'quarto' ? '#3a5262' : '#4d7072', b.x + 1, b.y + 1, b.w - 2, b.h - 2); escreveEm('Voltar ao quarto', b.x + (b.w - mede('Voltar ao quarto') >> 1), b.y + (b.h - 8 >> 1), '#fbeecb');
  });
  iconeSom(); if (dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; }
  mostra(); poeBotaoSom(); [...$('bbiblio').children].forEach((b, i) => { const r = a.cartoes[i] || a.volta; poeEmCima(b, { x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }); });
}
 
const pedido = /^[a-z]+$/.test(busca.get('gato') || '') ? busca.get('gato') : null;
Aparelho.aoMudar = () => { sujo = true; }; 
if (busca.get('zerar') === '1') { if (!GRAVAR) { const u = new URL(location.href); u.searchParams.delete('zerar'); history.replaceState(history.state, '', u); } 
  Sons.mudo(false); for (const k of ['musica', 'sons', 'voz']) Sons.canal(k, true); tira('pet-mudo'); tira('pet-som'); 
  tira(DA_CASA); tira(DISCO); tira('jogo-chuva'); tira('jogo-varinha'); Detalhes.zera(); for (const n of pedido ? [pedido] : [...TODOS, 'meu', 'meu-teste']) tira(CHAVE + n); zeraDiario(pedido ? [pedido] : ['rajado', 'meu', 'meu-teste']); if (!pedido) { Avanco.zera(); zeraLista(); zeraFlagras(); tira(MEU); tira(MEU + '-teste'); tira(ULTIMO); tira(ENSINOU); tira(CONTOU); } }
if (EXEMPLOS_MEU[busca.get('meu')]) { testeMeu = busca.get('meu'); const g = leMeu(le(chaveMeu())); if (!g || g.de !== testeMeu) { tira(chaveDe('meu')); poeEm(chaveMeu(), JSON.stringify({ ...EXEMPLOS_MEU[testeMeu], de: testeMeu })); } usaMeu(leMeu(le(chaveMeu())) || EXEMPLOS_MEU[testeMeu]); } else usaMeu(leMeu(le(MEU)));
{ const m = history.state && history.state.monte; if (m !== undefined && m !== null) history.go(typeof m === 'number' ? -m - 1 : -1); } 
const Brincar = GatosNovos.antigo && COM_VARINHA && typeof Varinha === 'function' ? Varinha() : GatosNovos.quarto({ passo: (t, dt, w) => w, luz() {}, chave: () => '', pinta() {}, botoes() {}, aperta: () => false, vivo: () => false }); 
preparaCasa(); Avanco.abre({ zerou: busca.get('zerar') === '1' && !pedido });
const ultimo = testeMeu ? 'meu' : pedido ? pedido === 'meu' && !meu ? null : pedido : le(ULTIMO) === 'meu' && !meu ? null : (NOMES[le(ULTIMO)] ? le(ULTIMO) : le(CHAVE + 'rajado') || GRAVAR && !busca.has('escolha') ? 'rajado' : null);
if (window.CABECAS && window.Som && window.Cena && window.Regras && window.Jogo && window.Casa && typeof RONROM === 'object' && typeof fechaLoja === 'function' && typeof preparaCasa === 'function' && typeof Detalhes === 'object' && typeof Escuro === 'object' && typeof Vidro === 'object' && typeof Olhares === 'object' && typeof Lua === 'object' && typeof Folhinha === 'object' && typeof Sempre === 'object' && typeof PECASCASA === 'object' && typeof PATACASA === 'function' && typeof PECASVET === 'object' && window.Vet && typeof popMonte === 'function' && typeof fechaVisita === 'function' && typeof passoLivro === 'function' && window.Flagras && typeof passoAlbum === 'function' && typeof passoArco === 'function' && window.AvancoGuardado && window.ronromDaPartida && typeof Avanco === 'object' && typeof TelaAv === 'object' && window.PecasAvanco && window.HudAvanco && window.CenaTrinta && window.falasDoTempo && typeof JOGOS === 'object' && typeof CAPAS_MOLDE === 'object' && window.CapaCade && window.GatoAtual) { if (ultimo) carrega(ultimo); else abreArco(); } 
