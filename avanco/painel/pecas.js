(raiz => {
const RAIZ = new URL('../../', document.currentScript.src).href, CASAS = ['quarto', 'cozinha', 'varanda', 'banheiro', 'lavanderia'];
const novo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, figura = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('nao chegou ' + src)); i.src = src; });
const FIGURAS = { quebraNoite: 'minigames/quebra-tudo/fundo-noite.png', quebraJanela: 'minigames/quebra-tudo/fundo-janela.png', quebraCozinha: 'minigames/quebra-tudo/fundo-cozinha.png', quebraTelhado: 'minigames/quebra-tudo/fundo-telhado.png', quebraQuintal: 'minigames/quebra-tudo/fundo-quintal.png', quebraManha: 'avanco/painel/arte/fundo-manha.png', quebraSofa: 'avanco/painel/arte/fundo-sofa.png', dia: 'minigames/caixa-em-caixa/fundo-dia.png', tarde: 'minigames/caixa-em-caixa/fundo-tarde.png', noite: 'minigames/caixa-em-caixa/fundo-noite.png', ...Object.fromEntries(CASAS.map(c => ['folha:' + c, `minigames/cade/comodos/${c}.png`])) };
let guardadas = null;
const PEIXE = ['..ooo...o', '.okooo.oo', 'ooooooooo', '.ooooo.oo', '..ooo...o'], SETINHA = ['....#', '..###', '#####', '..###', '....#'], CADEADO = ['.###.', '#...#', '#####', '##.##', '#####'];
 
const COR_MINI = { k: '#2e2320', w: '#fffaf0', p: '#d8607a', P: '#a83f5c', q: '#ee8fa0', y: '#e8b63f', Y: '#b57f24', v: '#d9483e', o: '#ee8f45', O: '#cc6a30', b: '#f8e3bd' }, BRINQUEDOS = {
  novelo: ['...kkkkk.....', '..kqpqpqk....', '.kqpqpqppk...', 'kpqpqpppqpk..', 'kqpqpppqpPk..', 'kpqpppqpPpk..', 'kqpppqpPpPk..', '.kppqpPpPk...', '..kqpPpPkqqq.', '...kkkkk...q.'],
  guizo: ['.kkk.kkk.', 'kvvvkvvvk', '.kkkvkkk.', '..kyyyk..', '.kywyyYk.', 'kywyyyyYk', 'kYYYYYYYk', 'kyyykyyYk', '.kyykyYk.', '..kkkkk..'],
  peixe: ['....kkk........', '..kkoOkkk...kk.', '.kobooboOk.kok.', 'kookobooboOook.', 'koobooboobook..', 'kOObOObOObOOk..', '.kObOObOOkkOOk.', '..kkOOkkk..kkk.', '....kkk........'] };
const LUGAR = { quarto: 'No quarto', cozinha: 'Na cozinha', varanda: 'Na varanda', banheiro: 'No banheiro', lavanderia: 'Na lavanderia' };
const claro = h => [1, 3, 5].reduce((v, i, k) => v + parseInt(h.slice(i, i + 2), 16) * [.3, .59, .11][k], 0);

const LACO = 15, GENTE = '#bfe0e2', MAO = ['......wwwwwwbb.', '.....wwwwwwwbbb', '....kwkwkwwwbbb', '....kwkwkwk.bb.', '.....k.k.k.....'], COR_MAO = { w: '#fbeecb', k: '#2e2320', b: '#6f9fb8' };
 
function LacoAvanco({ gato, desenho, branco = 0 }) {
  const CARA = { rajado: ['m.....m', 'mm...mm', 'mmmDmmm', 'mkmmmkm', 'DmmmmmD', 'mmmmmmm', '.mmmmm.'], siames: ['D.....D', 'DD...DD', 'mmmmmmm', 'mkmDmkm', 'mmDDDmm', 'mmmDmmm', '.mmmmm.'], tricolor: ['D.....m', 'DD...mm', 'DDDWmmm', 'DkDWmkm', 'DDWWWmm', 'WWWWWWW', '.WWWWW.'], escama: ['D.....m', 'DD...mm', 'DDDDmDD', 'DkDDDkD', 'mmmmmmm', 'mmmmmmm', '.mmmmm.'] }; CARA.laranja = CARA.rajado; CARA.preto = CARA.cinza = CARA.rajado.map(l => l.replaceAll('D', 'm'));
  const c = gato.cor, T = { m: c.m, D: { rajado: c.d, laranja: c.d, siames: c.f, tricolor: c.p }[desenho] || c.m, W: c.W || c.w }, escuro = claro(c.m) < 90 || desenho === 'tricolor'; T.k = escuro ? c.y : '#2e2320';
  const l = CARA[desenho === 'tricolor' && c.W && branco < 3 ? 'escama' : desenho].map(s => [...s]); if (branco) for (const x of [2, 3, 4]) l[6][x] = 'W'; 
  if (branco === 3 || branco && (desenho === 'rajado' || desenho === 'laranja')) { l[4][3] = 'W'; for (const x of [2, 3, 4]) l[5][x] = 'W'; } if (branco === 3) for (const y of [2, 3]) l[y][3] = 'W';
  const f = novo(LACO, 11), p = f.getContext('2d'), poe = (cor, x, y) => { p.fillStyle = cor; p.fillRect(x, y, 1, 1); }, todos = faz => l.forEach((s, y) => s.forEach((v, x) => { if (v !== '.') faz(x + 1, y + 3, v); }));
  todos((x, y) => { for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) poe('#c9bfb6', x + a, y + b); });
  todos((x, y, v) => poe(T[v], x, y));
 
  MAO.forEach((s, y) => [...s].forEach((v, x) => { if (v !== '.') poe(COR_MAO[v], x, y); })); return (x, y) => q.drawImage(f, x, y - 2);
}

async function PecasAvanco({ gato, desenho, branco = 0, ela = false, nome = '', hora = () => 18.4 }) {
  guardadas ||= Object.fromEntries(await Promise.all(Object.entries(FIGURAS).map(async ([k, s]) => [k, await figura(RAIZ + s + '?v=2')]))); const F = { ...guardadas, capas: Object.fromEntries(await Promise.all(Object.entries(CAPAS).map(async ([k, s]) => [k, await figura(s)]))) };
  await CapaCade.pronta; F.capas.cade = novo(134, 70); CapaCade.pinta(F.capas.cade.getContext('2d'), 0, 0, gato);
  const horaCade = () => { const h = hora(); return h < 6 || h >= 19 ? 'noite' : h >= 16.5 ? 'tarde' : 'dia'; }, meu = { G: gato, d: desenho, branco };

 
  const laco = LacoAvanco({ gato, desenho, branco });
  const peixe = (x, y, sim, noite) => icone(PEIXE, x, y, sim ? { o: '#ee8f45', k: ESC } : noite ? { o: '#6d5f5c', k: '#4b3d3a' } : { o: '#b3b3a4', k: '#8d8f86' }), marca = (x, y, sim) => { R(AZUL, x, y, 9, 9); R('#fffaf0', x + 1, y + 1, 7, 7); if (sim) icone(VISTO, x + 1, y + 2, VERDE); };
  const barra = (x, y, w, u, noite) => { R(noite ? '#6d5f5c' : AZUL, x, y, w, 7); R(noite ? '#4b3d3a' : '#c9cfc2', x + 1, y + 1, w - 2, 5); R(noite ? OURO : '#d79a3f', x + 1, y + 1, Math.round((w - 2) * Math.max(0, Math.min(1, u))), 5); };
  const mil = n => String(Math.floor(n)).replace(/\B(?=(\d{3})+$)/g, '.'), dir = (s, x1, y, c) => escreveEm(s, x1 - mede(s), y, c), veu = (a, x, y, w, h, c = ESC) => { q.globalAlpha = a; R(c, x, y, w, h); q.globalAlpha = 1; };
  const fala = [...(gato.rosto ? Object.keys(gato.rosto.camadas) : [])], parteDe = {};
  if (gato.rosto) { const Z = gato.rosto, pinta = l => { const c = novo(Z.larg, l.length), p = c.getContext('2d'); l.forEach((s, y) => [...s].forEach((v, x) => { if (v !== '.') { p.fillStyle = Z.cor[v]; p.fillRect(x, y, 1, 1); } })); return c; }; for (const k of fala) parteDe[k] = pinta(Z.camadas[k]); for (const e in Z.expressoes) for (const k in Z.expressoes[e]) parteDe[e + '|' + k] = pinta(Z.expressoes[e][k]); }
 
  const rosto = (x, y, { cara = 'normal', olhos = 1, boca = 0 } = {}) => { for (const k of ['pescoco', 'orelha-esquerda-1', 'orelha-direita-1', 'cabeca', boca ? 'boca-2-' + (boca === 1 ? 'meio' : 'aberta') : 'boca-fechada', 'olhos-' + olhos]) { const c = parteDe[cara + '|' + k] || parteDe[k] || (k.startsWith('orelha-esquerda') ? parteDe['orelha-esquerda'] : null); if (c) q.drawImage(c, x, y); } };
 
  const naLuz = {}, sentadoNaLuz = (cx, pe, quadro = 'sentado-111') => { const k = quadro + horaCade(), f = naLuz[k] ||= CenaCade.pintaPedaco(CenaCade.pedacos.corpo(gato, desenho, { x: 66, y: 241, quadro }), gato, horaCade(), { perto: .6 }); q.drawImage(f.c, cx + f.x - 66, pe + f.y - 241); };
  const corpo = (n, x, y) => gato.quadros[n].linhas.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') R(gato.cor[c], x + i, y + j, 1, 1); }));

 
  const palcos = {}, luzes = {}, palco = (c, canto = null, h = horaCade()) => { const k = c + '|' + canto + '|' + h; if (palcos[k]) return palcos[k]; const p = Palco({ comodo: c, hora: h, gato: meu, folha: F['folha:' + c], xMin: -40, xMax: 170, id: canto, luz: luzes[c + h] }); luzes[c + h] = p.luz; return palcos[k] = p; };
  const vistos = {}, meioDo = canto => vistos[canto] ||= (r => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2])(palco(LugaresCade.LUGARES[canto].comodo, canto).visto().q);
 
  const comodo = (c, x, y, w, h, ex, ey, canto = null) => recorta(x, y, w, h, () => { R('#17111c', x, y, w, h); palco(c, canto).desenha(q, x - ex, y - ey); });
  const noCanto = (canto, x, y, w, h, desce = 0) => { const [a, b] = meioDo(canto), c = LugaresCade.LUGARES[canto].comodo; comodo(c, x, y, w, h, Math.round(Math.max(0, Math.min(130 - w, a - w / 2))), Math.round(Math.max(0, Math.min(282 - h, b - h / 2 + desce))), canto); };
 
  const JANELA = { quarto: [48, 199], cozinha: [66, 145], varanda: [100, 120], banheiro: [52, 165], lavanderia: [70, 180] }, daPlanta = (c, x, y, w, h, canto) => canto ? noCanto(canto, x, y, w, h) : comodo(c, x, y, w, h, Math.round(Math.max(0, Math.min(130 - w, JANELA[c][0] - w / 2))), Math.round(JANELA[c][1] - h / 2));
 
  const ALU = { branco: '#eceade', fio: '#6f8791', puxador: '#4b4149' }, ATRAS = { dia: ['#f3e2b4', '#e0b878', '#8a4f38', '#5d8a5c', '#3f6b4c'], tarde: ['#f2c98a', '#d79a62', '#7d4433', '#587d52', '#3c6146'], noite: ['#39466e', '#2f3557', '#5a3a3f', '#3f6354', '#2c4a45'] };
  const vistas = {}, daVaranda = (w, h) => { const k = [w, h, horaCade()].join(); if (vistas[k]) return vistas[k]; const c = novo(w, h), era = q; q = c.getContext('2d'); try { montado(w * 1.7, (a, b) => daPlanta('varanda', 0, 0, a, b))(0, 0, w, h); } finally { q = era; } return vistas[k] = c; };
  function varandinha(x, y, w, h) {
    const [ceu, vao, grade, folha, escura] = ATRAS[horaCade()], g = y + Math.round(h * .46), pe = y + h; R(ceu, x, y, w, h); R(vao, x, g, w, pe - g); for (let i = 1; i < w; i += 3) R(grade, x + i, g, 1, pe - g); R(grade, x, g, w, 2);
    for (const [u, a] of [[.24, .24], [.74, .38]]) { const X = x + Math.round(w * u), A = Math.round(h * a), Y = pe - Math.round(h * .09); for (const d of [-2, 2, -1, 1, 0]) { const L = Math.round(A * (1 - Math.abs(d) * .2)); for (let k = 0; k < L; k++) R(d % 2 ? escura : folha, X + Math.round(d * (k / L) ** 1.4 * w * .085), Y - k, k > 1 && k < L - 2 && !d ? 2 : 1, 1); } }
  }
  function folhaDeVidro(x, y, w, h, corre) {
    const m = w > 13 ? 2 : 1, pe = Math.max(3, Math.round(h * .09)); recorta(x + m, y + 1, w - 2 * m, h - pe - 1, () => { R('rgba(243,242,230,.16)', x, y, w, h); for (let j = 0; j < h; j++) for (const d of w > 13 ? [0, Math.round(h * .5)] : [Math.round(h * .12)]) R('rgba(255,255,255,.4)', x + w - 2 - Math.floor((j - d) / 2), y + j, h > 34 ? 2 : 1, 1); });
    R(ALU.branco, x, y, m, h); R(ALU.branco, x + w - m, y, m, h); R(ALU.branco, x, y, w, m); R(ALU.branco, x, y + h - pe, w, pe); R(ALU.fio, x + m, y + h - pe, w - 2 * m, 1); if (w > 25) { R(ALU.fio, x + m, y + m, 1, h - pe - m); R(ALU.fio, x + w - m - 1, y + m, 1, h - pe - m); R(ALU.fio, x + m, y + m, w - 2 * m, 1); } if (corre) { R(ALU.fio, x - 1, y, 1, h); R(ALU.fio, x + w, y, 1, h); R(ALU.puxador, x + w - m, y + Math.round(h * .46), 1, Math.max(3, Math.round(h * .13))); }
  }
  function portaDeVidro(x, y, w, h, abre = 0) { const f = (w >> 1) + (w & 1); R(ALU.fio, x - 2, y - 2, w + 4, h + 2); R(ALU.branco, x - 1, y - 1, w + 2, h + 1); if (w > 30) q.drawImage(daVaranda(w, h), x, y); else { varandinha(x, y, w, h); if (abre) { const v = Math.round((w - f) * abre * .86); R('#ffe3a0', x + w - v, y, v, h); }; } recorta(x, y, w, h, () => { folhaDeVidro(x, y, f, h); folhaDeVidro(x + w - f - Math.round((w - f) * abre * .86), y, f, h, true); }); }
 
  function porta(x, y, w, h, abre = 0, c = null) { if (c === 'varanda') return portaDeVidro(x, y, w, h, abre); R('#4a2a22', x - 2, y - 2, w + 4, h + 2); R(abre ? '#ffe3a0' : '#241a1c', x, y, w, h); const l = Math.max(2, Math.round(w * (1 - abre * .8))); R('#8a5636', x, y, l, h); if (l > 8) { const a = Math.round(h * .32); R('#6d4029', x + 3, y + 4, l - 6, a); R('#6d4029', x + 3, y + 8 + a, l - 6, h - 12 - a); } R(OURO, x + l - 3, y + (h >> 1), 1, 2); }

 
  let cenaQ = null; const quartos = {}, noQuarto = (o, x, y, w, h, ex, ey) => { const k = JSON.stringify(o) + hora(); if (!quartos[k]) { cenaQ ||= Cena(SALA, gato, RONROM); const c = novo(SALA.W, SALA.H), p = c.getContext('2d'), i = p.createImageData(SALA.W, SALA.H); i.data.set(cenaQ.pinta(cenaQ.estado({ hora: hora(), t: 0, quieto: true, pote: 2, pecas: [], ...o }))); p.putImageData(i, 0, 0); quartos[k] = c; } q.drawImage(quartos[k], ex + SALA.M, ey, w, h, x, y, w, h); };
 
  const noVidro = (x, y) => y < 97 && (y < 58 || y > 61) && (x > 70 && x < 88 || x > 90 && x < 108), GOTAS = [[75, 73], [84, 86], [95, 82], [103, 70], [80, 52], [98, 49]], chuvaMini = (x, y, w, h) => {
    const ex = Math.min(145 - w, Math.round(91 - w / 2)), ey = h < 40 ? 65 : 42, p = (c, a, b) => { if (noVidro(a, b)) R(c, x + a - ex, y + b - ey, 1, 1); }; noQuarto({ chuva: true, hora: 15 }, x, y, w, h, ex, ey); for (let b = 36; b < 97; b++) for (let a = 70; a < 109; a++) p('rgba(70,98,124,.3)', a, b);
    for (let i = 0; i < 40; i++) { const a = 72 + (i % 8) * 6 + (i >> 3) % 2 * 3, b = 34 + (i >> 3) * 13 + (i * 5) % 9; for (let k = 0; k < 7; k++) p('#d5e4ea', a - (k >> 1), b + k); }
    for (const [a, b] of GOTAS) { for (let k = 3; k < 12; k++) p('rgba(52,84,112,' + (.62 - k * .04) + ')', a + (k > 7 ? 1 : 0), b - k); for (const [i, k] of [[0, -2], [-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [0, 1]]) p('#2f5676', a + i, b + k); p('#ffffff', a, b - 1); }
  };
  const pedaco = (img, mx, my, x, y, w, h) => q.drawImage(img, Math.round(Math.max(0, Math.min(img.width - w, mx - w / 2))), Math.round(Math.max(0, Math.min(img.height - h, my - h / 2))), w, h, x, y, w, h);
  const emTiras = (l, x, y, w, h) => l.forEach((f, i) => { const a = Math.round(i * w / l.length), b = Math.round((i + 1) * w / l.length); recorta(x + a, y, b - a, h, () => f(x + a, y, b - a, h)); if (i) R(ESC, x + a, y, 1, h); });
  const ALTO = gato.novo ? -3 : 2; 
  const noTapete = (n, x, y, w, h, cabeca) => { R('#b0604a', x, y, w, h); R('#7b3f38', x, y + h - 3, w, 3); const l = gato.quadros[n].linhas, lw = l[0].length; corpo(n, w > lw || cabeca === 'meio' ? x + Math.round((w - lw) / 2) : cabeca ? x + 2 : x + w - 2 - lw, y + h - 2 - l.length + Math.max(0, l.length - h + 4)); };
 
  const sentado = (n, x, y, w, h) => { R('#a9bcc0', x, y, w, h); R('#7f979f', x, y + h - 3, w, 1); R('#b0744c', x, y + h - 2, w, 2); const l = gato.quadros[n].linhas; corpo(n, x + Math.round((w - 39) / 2) - (l[0].length - 39), y + (h < 52 ? ALTO : h - 2 - l.length)); }, coracao = (x, y) => icone(ICONES.paciencia, x, y, TINTA);
 
  const deLonge = (img, mx, my, l, x, y, w, h) => { const sw = Math.max(l, w), sh = sw * h / w; q.save(); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.drawImage(img, Math.round(Math.max(0, Math.min(img.width - sw, mx - sw / 2))), Math.round(Math.max(0, Math.min(img.height - sh, my - sh / 2))), sw, sh, x, y, w, h); q.restore(); };
 
  const montado = (l, f) => (x, y, w, h) => { const W_ = Math.max(l, w), H_ = Math.round(W_ * h / w), c = novo(W_, H_), era = q; q = c.getContext('2d'); try { f(W_, H_); } finally { q = era; } deLonge(c, W_ / 2, H_ / 2, W_, x, y, w, h); };
  const fundoDe = { janela: ['quebraJanela', 441, 200, 150], cozinha: ['quebraCozinha', 480, 200, 130], telhado: ['quebraTelhado', 417, 180, 130], quintal: ['quebraQuintal', 500, 200, 150], manha: ['quebraManha', 415, 200, 150], sofa: ['quebraSofa', 385, 246, 260], noite: ['quebraNoite', 415, 200, 130] }, mesa = n => (x, y, w, h) => { const [f, a, b, l] = fundoDe[n]; deLonge(F[f], a, b, l, x, y, w, h); };
 
  const cai = (n, l = [['novelo', .04, .5], ['guizo', .74, .06]]) => (x, y, w, h) => { mesa(n)(x, y, w, h); for (const [b, a, c] of l) mini(b, Math.round(x + w * a), Math.round(y + h * c)); };
  const mini = (id, x, y) => icone(BRINQUEDOS[id], x, y, COR_MINI), trilhinha = (x, y, w, h, tem) => { comodo('quarto', x, y, w, h, 10, 154); veu(.5, x, y, w, h); const n = Math.max(3, Math.min(5, Math.floor(w / 15))); let a = null; for (let i = 0; i < n; i++) { const X = Math.round(x + w * (i + .5) / n), Y = Math.round(y + h / 2 + (i % 2 ? -1 : 1) * h * .2); if (a) for (let u = .25; u < 1; u += .25) R(OURO, Math.round(a[0] + (X - a[0]) * u), Math.round(a[1] + (Y - a[1]) * u), 2, 1); a = [X, Y]; } for (let i = 0; i < n; i++) { const X = Math.round(x + w * (i + .5) / n), Y = Math.round(y + h / 2 + (i % 2 ? -1 : 1) * h * .2); redondo(ESC, X - 6, Y - 5, 13, 10); peixe(X - 4, Y - 3, i < (tem === undefined ? 2 : Math.ceil(tem * n)), true); } }; 
 
  const portinha = c => (x, y, w, h) => { R('#3a2f33', x, y, w, h); const pw = w - 8, ph = h - 4; if (c === 'varanda') return portaDeVidro(x + 4, y + 4, pw, ph, 1); const folha = Math.max(5, Math.round(pw * .18)); porta(x + 4, y + 4, pw, ph, 1); montado((pw - folha) * 1.7, (a, b) => daPlanta(c, 0, 0, a, b))(x + 4 + folha, y + 4, pw - folha, ph); R('#8a5636', x + 4, y + 4, folha, ph); R('#6d4029', x + 5, y + 8, folha - 3, Math.round(ph * .3)); R('#6d4029', x + 5, y + 12 + Math.round(ph * .3), folha - 3, Math.round(ph * .3)); R(OURO, x + 2 + folha, y + 4 + (ph >> 1), 1, 2); };
 
  const lugarDoSeu = (x, y, w, h) => { R('#a9bcc0', x, y, w, h); R('#7f979f', x, y + h - 3, w, 1); R('#b0744c', x, y + h - 2, w, 2); const l = gato.quadros['sentado-111'].linhas, X = x + Math.round((w - 39) / 2) - (l[0].length - 39), Y = y + (h < 52 ? ALTO : h - 2 - l.length); recorta(x, y, w, h - 2, () => l.forEach((s, j) => [...s].forEach((c, i) => { if (c !== '.') R('#6f8a93', X + i, Y + j, 1, 1); }))); const a = X + l[0].length - 18, b = Y + (h < 52 ? 13 : 14); R(CLARO, a + 3, b, 3, 9); R(CLARO, a, b + 3, 9, 3); };
  const ARTE = {
    gato: lugarDoSeu,
    'pose:esticado': montado(90, (w, h) => noTapete('esticado-1', 0, 0, w, h)), 'pose:escondida': (...a) => noTapete('escondida-1', ...a, gato.novo && raiz.POSES_NOVAS[desenho].quadros['escondida-1'] ? 'meio' : true), trilha: trilhinha,
    'fundo:janela': cai('cozinha'), 'fundo:telhado': cai('telhado', [['novelo', .04, .1], ['guizo', .74, .5]]), 'fundo:manha': cai('manha'), 'fundo:sofa': cai('sofa', [['novelo', .02, .06], ['guizo', .76, .1]]),
    'fundo:escolhe': (x, y, w, h) => { const a = w >> 1, b = h >> 1; ['noite', 'cozinha', 'telhado', 'quintal'].forEach((n, i) => mesa(n)(x + (i % 2) * a, y + (i >> 1) * b, a, b)); R(ESC, x + a, y, 1, h); R(ESC, x, y + b, w, 1); },
 
    'tapete:noite': (x, y, w, h) => ['noite', 'musgo'].forEach((c, i) => { const a = Math.round(h / 2); montado(126, (l, k) => noQuarto({ cores: { tapete: c } }, 0, 0, l, k, 0, Math.round(231 - k / 2)))(x, y + i * a, w, a); if (i) R(ESC, x, y + a, w, 1); }),
    'parede:salvia': (...a) => emTiras(['salvia', 'pessego'].map(c => montado(50, (w, h) => noQuarto({ cores: { parede: c } }, 0, 0, w, h, -4, 56))), ...a),
    'jeito:pisca': (...a) => sentado('sentado-131', ...a), 'jeito:nome': (...a) => sentado('orelha-2', ...a), 'jeito:paciencia': (x, y, w, h) => { sentado('sentado-121', x, y, w, h); for (const [a, b] of [[.08, .2], [.8, .1], [.86, .6]]) coracao(Math.round(x + w * a), Math.round(y + h * b)); },
    'jeito:cortina': montado(64, (w, h) => comodo('quarto', 0, 0, w, h, Math.round(105 - w / 2), Math.round(123 - h / 2), 'cortina')), 'jeito:dormindo': (x, y, w, h) => { noTapete('paozinho-2', x, y, w, h); coracao(x + w - 11, y + 3); }, 'jeito:junto': (...a) => emTiras(['cozinha', 'banheiro'].map(c => montado(44, (w, h) => { daPlanta(c, 0, 0, w, h); corpo('sentado-111', Math.round((w - 39) / 2), h - 50); })), ...a), 'jeito:ronrona': (x, y, w, h) => { sentado('sentado-131', x, y, w, h); ronrom(x + w - 12, y + 3); },
    'caixa:hora': (x, y, w, h) => { emTiras(['dia', 'noite'].map(n => (x, y, w, h) => deLonge(F[n], 400, 790, 90, x, y, w, h)), x, y, w, h); q.drawImage(F.capas['caixa-em-caixa'], 80, 38, 40, 16, x + Math.round((w - 40) / 2), y + h - 17, 40, 16); }, 'quebra:peixe': (x, y, w, h) => { mesa('cozinha')(x, y, w, h); veu(.35, x, y, w, h); for (const [a, b] of w > 70 ? [[.12, .15], [.55, .1], [.33, .45], [.72, .55], [.1, .7]] : [[.06, .1], [.55, .3], [.15, .6]]) mini('peixe', Math.round(x + w * a), Math.round(y + h * b)); },
    'lugar:geladeira': montado(66, (w, h) => noCanto('geladeira', 0, 0, w, h, 9)), 'lugar:rede': (...a) => noCanto('rede', ...a), 'lugar:banheira': (...a) => noCanto('banheira', ...a), 'lugar:cesto': (...a) => noCanto('cesto', ...a),
    'casa:chuva': chuvaMini, fim: (x, y, w, h) => { R('#a9bcc0', x, y, w, h); recorta(x, y, w, h, () => gente(x + Math.round(w / 2) - 2, y + 3, Math.min(1, h / 62))); recorta(x, y, w, h, () => corpo('sentado-111', x + Math.round(w / 2) - 33, y + (h < 52 ? ALTO + 1 : 3))); },
    ...Object.fromEntries(CASAS.slice(1).map(c => ['porta:' + c, portinha(c)])),
  };
 
  const arte = (id, x, y, w, h, ...mais) => recorta(x, y, w, h, () => ARTE[id] ? ARTE[id](x, y, w, h, ...mais) : (R('#a9bcc0', x, y, w, h), redondo(ESC, x + (w >> 1) - 9, y + (h >> 1) - 7, 19, 14), laco(x + (w >> 1) - 6, y + (h >> 1) - 3)));
 
 
  const PESSOA = [
    '...........hh.....hhhhhhhhhh..........................', '..........hhhhhhhhhhhhhhhhhhhhh.......................', '..........hhhhhhhhhhhhhhhhhhhhhhh.....................', '.........hhhhhhhhbbbhhhhhhhhhbhkkkk...................',
    '..........hhhhhbbhhhhhhhhhkhhhbhkkkk..................', '.........hhhhhbhhhhhhhhhhhkhhhhhhkkkk.................', '..........hhhbhhhhhhhhhhhhkhhhhhhhhkkkk...............', '.........hhhhhhhhhhhhhhhhhkhhhhkhhhkkkk...............',
    '.........hhhhhhhhhhhhkhhhkhhhhhhkhhhkkkk..............', '.........hhhhhhhhhhhhhhhkhhhhhhhhkhhhhkk..............', '........hhhhhhhhhhhkhhhhhhhsphhhhhhhhhkk..............', '........hhhhhhhhhhkhhhhhhspppphhhhhhhhkk..............',
    '........hhkhhhhhhhhhhhhspppppppphhhhhhhkk.............', '........hhkhhhhhhhhhhsppppppppppphhhhhhkk.............', '........hhhkhhhhhhhspppppppppppppphhhhhkk.............', '........hhhhhhhhhspppppppppppppppphhhhhkk.............',
    '........hhhhhhhhspppppppppppppppppshhhhkk.............', '.........hhhhhhhsppppppppppppppppppshhhhkk............', '.........hhhkhhhsppppppppppppppppppshhhhkk............', '.........hhhkhhspppppppppppppppppppshhhhkk............',
    '.........hhhhhhspppppppppppppppppppsshhkk.............', '..........hhhhhspppppppppppppppppppsshhkk.............', '..........hhhhhspppppppppppppppppppsshhkk.............', '...........hhhhspppppppppppppppppppsshkk..............',
    '...........hhhspppppppppppppppppppssskk...............', '............hsqppppppppppppppppppssssk................', '..............pppppppppppppppppppssss.................', '..............pppppppppppppppppppssss.................',
    '................pppppppppppppppppssss.................', '.................pppppppppppppppssss..................', '..................ppppppppppppppsss...................', '..................sppppppppppppssss...................',
    '..................sssppppppppssssss...................', '..................sssssppppssssssss...................', '..................sssssssssssssssss...................', '..................pppssssssssssssss...................',
    '..................ppppppsssssssssss...................', '..................ppppppppppppsssss...................', '..................ppppppppppppsssss...................', '..................ppppppppppppsssss...................',
    '.................llpppppppppppsssscc..................', '...............llcllpppppppppssssllee.................', '............llccccllpppppppppssssllceeee..............', '.........llccccccccllpppppppssssllccccceeee...........',
    '.......lccccccccccccllpppppssssllcccccccceeee.........', '.....lcccccccccccccccllppppsssllccccccccccceeee.......', '....lcccccccccccccccccllpppssllcccccccccceeeeeee......', '...lccccccccccccccccccllpppssllccccccccccceeeeeee.....',
    '..lccccccccccccccccccccllppsllccccccccccccceeeeeee....', '.lccccccccccccccccccccccllpllccccccccccccccceeeeeee...', '.lccccccccccccccccccccccclllcccccccccccccccceeeeeee...', '.lcccccccecccccccccccccccccccccccccccccecccceeeeeee...',
    '.lcccccccecccccccccccccccccccccccccccccecceeeeeeeee...', '.lcccccccecccccccccccccccccccccccccccccecceeeeeeeee...', '.lcccccccecccccccccccccccccccccccccccccecceeeeeeeee...', 'lcccccccceccccccccccccccccccccccccccccceccceeeeeeeee..',
    'lcccccccccecccccccccccccccccccccccccccceccceeeeeeeee..', 'lcccccccccecccccccccccccccccccccccccccecccceeeeeeeee..', 'lcccccccccecccccccccccccccccccccccccccecccceeeeeeeee..', 'lcccccccccecccccccccccccccccccccccccccecccceeeeeeeee..',
    'lcccccccccecccccccccccccccccccccccccccecccceeeeeeeee..',
  ], BRACO = [
    '..................................................', '..................................................', '..................................................', '......................................l...........',
    '.....................................lc...........', '...................................llcc...........', '..................................lcccc...........', '.................................lccccc...........',
    '................................lcccccc...........', '..............................llcccccccccee.......', '...........pp................lllccccccccce........', '..........qppp............llllccccccccccee........',
    '..qppppp..qppp..........lllllccceccccccce.........', '.qpppppppppppppllellllllllcccccccecccceee.........', '..sppppppppppppslellllllccccccccccecceee..........', '...zzzzzpppppppplecccccccceccccccceeeeee..........',
    '..qppppppppppppplecccccccccecccccceeeee...........', '..sppppppppppppsleccccccccccecccceeeeee...........', '...zzzzzpppppppplecccccccccccccceeeeee............', '...qpppppppppppplecccccccccccceeeeeeee............',
    '....spppppppppssleccccccccccceeeeeeeee............', '.....ssssssssssllecccccccceeeeeeeeeee.............', '...............llecccccceeeeeeeeeeeee.............', '...............lleeeeeeeeeeeeeeeeeee..............',
    '.................eeeeeeeeeeeeeeeeeee..............',
  ], QUEIXO = { rajado: 60, laranja: 62, preto: 61, siames: 62, tricolor: 62, cinza: 61 };
  const COR_PESSOA = { p: GENTE, q: '#d6eced', s: '#93bfc4', z: '#6b9ba3', h: '#4d4364', k: '#3a324d', b: '#756a90', c: '#5b7a88', e: '#3a5262', l: '#86a3aa' };
  function gente(x, y, k = 1) { const w = Math.round(PESSOA[0].length * k), h = Math.round(PESSOA.length * k), x0 = x + Math.round(21 * k) - Math.round(26 * k); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = PESSOA[Math.min(PESSOA.length - 1, Math.floor((j + .5) / k))][Math.min(PESSOA[0].length - 1, Math.floor((i + .5) / k))]; if (c !== '.') R(COR_PESSOA[c], x0 + i, y + j, 1, 1); } }
 
  const braco = (x, y) => icone(BRACO, x + 21, y + QUEIXO[desenho] - 11, COR_PESSOA);

 
  const zona = (l, k, s, x, y, w, h, vis) => { const a = Math.max(w, l), b = Math.max(h, l); return { k, s, x0: Math.round(x - (a - w) / 2), y0: Math.round(y - (b - h) / 2), x1: Math.round(x - (a - w) / 2) + a, y1: Math.round(y - (b - h) / 2) + b, vis: vis || [x, y, w, h] }; };
  function botao(s, x, y, w, h, jeito = 'forte') { const cor = { forte: VERDE, calmo: AZUL, claro: OSSO, mudo: '#c3c6b8' }[jeito]; R(jeito === 'mudo' ? '#a8ab9c' : VINHO, x, y + h, w, 1); redondo(jeito === 'mudo' ? '#7c817a' : ESC, x, y, w, h); redondo(cor, x + 1, y + 1, w - 2, h - 2); noMeio(s, x + w / 2, y + Math.ceil((h - 8) / 2), jeito === 'claro' ? ESC : jeito === 'mudo' ? '#5b5a52' : CLARO); }
  return { gato, desenho, branco, ela, nome, hora, F, LACO, GENTE, laco, peixe, marca, barra, mil, dir, veu, rosto, corpo, sentadoNaLuz, palco, comodo, noCanto, daPlanta, porta, arte, gente, braco, zona, botao, mini, pedaco, mesa, noQuarto, novo, SETINHA, CADEADO, PEIXE, LUGAR, CASAS, horaCade, dele: s => ela ? s.replace(/\bele\b/g, 'ela').replace(/\bEle\b/g, 'Ela').replace(/\bdele\b/g, 'dela') : s, suave: u => 1 - (1 - Math.max(0, Math.min(1, u))) ** 3, entre: (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))) };
}
 
const temposDaFala = s => { let t = 60; return [...s].map(c => { const v = t; t += '.?!'.includes(c) ? 420 : ',;:'.includes(c) ? 240 : 52; return v; }); };
raiz.PecasAvanco = PecasAvanco; raiz.LacoAvanco = LacoAvanco; raiz.temposDaFala = temposDaFala; raiz.LACO = LACO; raiz.GENTE = GENTE;
})(window);
