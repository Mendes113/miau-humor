let livro = null; 
const { temDiario, lugarAreia, toqueAreia, vesteDiario, doDiario, pintaDiario, noToqueDiario, toqueFolhinha, botoesDiario, abreLivro, passoLivro, apertaLivro, arrastaLivro, soltaLivro, rolaForm, popLivro, voltaDoLivro, zeraDiario, sustoDe, carinhaDaParede, folhinhaDe, diaDaFolhinha } = (() => {
const { nomesDosMeses, DIARIO, RESPOSTAS, CAMPOS, diaDe, minutoDe, dataDe, semana, domingo, conta, temIda, itensDe, vale, leDiario, limpaRespostas, hojeDe, resumo, podeMudar, guardaDia, marca, desfaz, premia } = Contas;
 
const FALAS = { abrir: ['Anota aí. Com capricho.', 'Escreve direito. Vai pra posteridade.', 'Começa pelo meu melhor lado.', 'Eu falo, você anota.', 'Hoje tem assunto. Eu.'],
  guardar: ['Registrado. Contra a minha vontade.', 'Guardou? Agora é documento.', 'Pronto. Virou prova.', 'Não mostra pra ninguém. Mostra, vai.', 'Assinado por mim. Com a pata.'],
  igual: ['Igual. Perfeito, no caso.', 'Copiou de ontem. Eu vi.', 'Nada mudou. Dá trabalho.', 'Mesma rotina. Mesma excelência.', 'Igual a ontem. Ontem foi ótimo.'],
  folga: 'Ontem não conta. Eu também sumi.', sete: 'Sete dias falando de mim. Justo.', sete2: 'Duas semanas. Já é biografia.', sete3: 'Três semanas. Quero minha parte.', sete4: 'Continue. Eu mereço.', vazio: 'Um ano inteiro sobre mim. Começa hoje.', recomeco: 'Voltou. Eu nem reparei.', privado: 'Privacidade zero nesta casa.', anotou: 'Anotou até isso. Impressionante.' };
const RUBRO = '#dc5f4b', FUNDO1 = '#a9bcc0', FUNDO2 = '#ccd8d2', FOLHA = '#fbf5e6', NADA = '#e6dcc2', MUDO = '#5b5a52', FRACO = '#c9cfc2', SEM_JEITO = '#8f9c98', FOLGA_COR = '#a48d6a', OURO2 = '#d79a3f';
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'], SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
 
const JEITOS = { nadele: [['Na dele', 'Na dela'], 'normal', '#7fb2d0'], grudento: [['Grudento', 'Grudenta'], 'contente', '#d9808a'], eletrico: [['Elétrico', 'Elétrica'], 'susto', '#f0c56a'], demal: [['De mal', 'De mal'], 'desdem', '#b9553f'], preguica: [['Preguiçoso', 'Preguiçosa'], 'sono', '#3a5262'], sumido: [['Sumido', 'Sumida'], 'sumido', '#2e2320'] };
const APRONTOS = { derrubou: 'derrubou coisa', miou: 'miou de madrugada', vomitou: 'vomitou', teclado: 'dormiu no teclado', nadinha: 'caçou o nada', roubou: 'roubou comida', santo: 'nada' }, CURTO = { derrubou: 'Derrubou', miou: 'Miou à noite', vomitou: 'Vomitou', teclado: 'Teclado', nadinha: 'Caçou o nada', roubou: 'Roubou' };
const OPCOES = ['menos', 'igual', 'mais', 'não vi'], LINHAS = [['Comeu', 'comeu'], ['Brincou', 'brincou'], ['Areia', 'areia']], maiuscula = s => s[0].toUpperCase() + s.slice(1);
 
const temDiario = () => id === 'rajado' || id === 'meu', dela = () => !!ELA[id], doJeito = j => j ? JEITOS[j][0][+dela()] : 'Sem jeito', genero = (o, a) => dela() ? a : o, caraDoDia = j => j ? JEITOS[j][1] : 'normal';
 
const EXEMPLO = busca0().get('diario') === 'exemplo', PASSA = EXEMPLO ? Math.max(0, Math.min(400, parseInt(busca0().get('passa')) || 0)) * 864e5 : 0; function busca0() { return new URLSearchParams(location.search); }
const GAVETA = 'jogo-gato-diario:', gavetaDe = () => GAVETA + (id === 'meu' ? 'meu' + (testeMeu ? '-teste' : '') : id) + (EXEMPLO ? '-exemplo' : ''), agoraDiario = () => agoraMesmo() + PASSA;
const daSemana = n => ['sete', 'sete', 'sete2', 'sete3'][Math.floor(n / DIARIO.presente)] || 'sete4'; 
let e = null, onde = '', vestido = false, diaPosto = -1, ditas = {}, balaoFora = null;
function leGaveta() {
  if (!temDiario()) { e = null; return; } onde = gavetaDe(); const texto = le(onde); let r = leDiario(texto);
  if (r.como === 'futuro') { onde += '-v1'; r = leDiario(le(onde)); } 
  if (r.como === 'estragado') { poeEm(onde + '-estragado', le(onde)); } 
  e = r.e; const h = hojeAgora(); for (const k in e.rascunho) if (!podeMudar(+k, h)) delete e.rascunho[k]; if (EXEMPLO && (r.como !== 'ok' || !Object.keys(e.dias).length)) { e = anoDeExemplo(diaDe(agoraMesmo())); guarda(); }
}
function guarda() { if (!e) return true; const s = JSON.stringify(e); poeEm(onde, s); return le(onde) === s; } 
const hojeAgora = () => e ? hojeDe(e, agoraDiario()) : diaDe(agoraDiario());
function zeraDiario(quem) { for (const g of quem) for (const s of ['', '-exemplo']) for (const f of ['', '-v1', '-estragado']) tira(GAVETA + g + s + f); }
 
function anoDeExemplo(hoje) {
  let s = 41; const x = Contas.vazio(), r = () => { s = s * 1103515245 + 12345 >>> 0; return (s >>> 8) / 16777216; }, de = (...p) => { let u = r() * p.reduce((a, k) => a + k[1], 0); for (const [v, k] of p) if ((u -= k) < 0) return v; return p[0][0]; }, w0 = semana(hoje), falta = n => { const w = w0 - semana(n), d = dataDe(n).s; return w === 2 ? d === 3 || d === 4 : [1, 3, 5, 6, 8, 11].includes(w) && d === (w * 3 + 1) % 7; };
  const poe = (a, b) => { for (let n = a; n <= b; n++) if (!falta(n)) { const longe = hoje - n, agitado = longe >= 50 && longe <= 64, jeito = agitado ? de(['eletrico', 7], ['nadele', 1], ['grudento', 1], ['preguica', 1]) : de(['nadele', 7], ['preguica', 6], ['grudento', 5], ['eletrico', 1.4], ['demal', .7], ['sumido', .7]), itens = de([5, 6], [4, 4], [3, 2], [2, 1.2], [1, .7]), v = { jeito };
    if (itens > 1) v.comeu = de(['igual', 7], ['mais', 1], ['menos', 1], ['não vi', .5]); if (itens > 2) v.areia = de(['igual', 7], ['não vi', 2], ['mais', .6]); if (itens > 3) v.brincou = agitado ? 'mais' : de(['igual', 5], ['menos', 2], ['mais', 2], ['não vi', 1]); if (itens > 4) v.aprontou = de(['santo', 4], ...Object.keys(APRONTOS).filter(a => a !== 'vomitou').map(a => [a, 1])); if (longe < 12 && r() < .6) v.idas = [['x', 480], ['x', 870], ['c', 1130]].slice(0, 1 + r() * 3 | 0);
    if (longe >= 35 && longe <= 37) Object.assign(v, { jeito: longe === 36 ? 'sumido' : 'demal', comeu: 'menos', brincou: 'menos', areia: 'menos', aprontou: longe === 37 ? 'vomitou' : 'santo' }); v.guardou = true; v.pago = vale(v); x.dias[n] = v; } };
  poe(hoje - 296, hoje - 278); poe(hoje - 86, hoje - 1); const k = resumo(x, hoje); x.visto = hoje - 1; if (k.n >= 7) premia(x, hoje); return x;
}

 
const CARAS = {
  normal: {}, contente: { olho: ['........', '........', '..kkkk..', '.kk..kk.', 'kk....kk', '........'] },
  desdem: { olho: ['........', 'kkkkkkkk', 'kkkkkkkk', '.kkyyyyk', '..ggggk.', '........'], dir: 1 }, sono: { olho: ['........', '........', '........', 'kkkkkkkk', '..ykkyk.', '........'], esq: 1, dir: 1 },
  susto: { olho: ['.kkkkkk.', 'kkyyyykk', 'kyykkyyk', 'kyykkyyk', 'kkyyyykk', '.kggggk.'], esq: 2, dir: 2 } };
 
const ORELHA = { 1: { 3: '.ss', 4: '.smss', 5: '..smess', 6: '..smeeess', 7: '..ssmeeess' }, 2: { 6: '....ssss', 7: '.sssmmmss', 8: 'smeeeemss', 9: '.sseeesdd' } }, CLARA = { s: 'q', m: 'l', e: 'o', d: 'd' }; let caras = {};
 
const CABECA = { preto: { x: 16, w: 23, olho: [2, 5, 13, 16], pelo: 'm', base: 8, esq: 8, dir: 13 }, laranja: { x: 17, w: 31, olho: [5, 6, 14, 17], pelo: 'm', base: 7, esq: 9, dir: 21 }, siames: { x: 13, w: 30, olho: [8, 5, 15, 18], pelo: 'z', base: 9, esq: 10, dir: 17 },
  tricolor: { x: 16, w: 19, olho: [2, 4, 12, 15], pelo: null, base: 8, esq: 7, dir: 10 }, cinza: { x: 20, w: 33, olho: [7, 5, 13, 15], pelo: 'm', base: 6, esq: 10, dir: 22 } };
const claridade = c => [1, 3, 5].reduce((s, i, k) => s + parseInt(c.slice(i, i + 2), 16) * [.3, .59, .11][k], 0);
function olhoDe(n, w, t) { 
  const r = (c, k) => c.repeat(k), pupila = w % 2 ? 'k' : 'kk', lado1 = (w - pupila.length) / 2; return n === 'contente' ? ['.' + r(t === 'k' ? t : 'y', w - 2) + '.', (t === 'k' ? t : 'y') + r('.', w - 2) + (t === 'k' ? t : 'y'), r('.', w)] : n === 'desdem' ? [r(t, w), 'kk' + r('y', w - 2), '.' + r('g', w - 2) + '.'] : n === 'sono' ? [r(t, w), '.' + r('y', lado1 - 1) + pupila + r('y', lado1 - 1) + '.']
    : ['.' + r('k', w) + '.', 'k' + r('y', w) + 'k', 'k' + r('y', lado1) + pupila + r('y', lado1) + 'k', 'k' + r('y', lado1) + pupila + r('y', lado1) + 'k', 'k' + r('y', w) + 'k', '.' + r('g', w) + '.'];
}
function caraDe(n) {
  const C = CABECA[gato.id], F = 4, w = C.w + 2 * F, e = CARAS[n] || {}, a = gato.quadros['sentado-111'].linhas.slice(0, 27).map(l => [...'.'.repeat(F) + l.slice(C.x, C.x + C.w).padEnd(C.w, '.') + '.'.repeat(F)]);
  if (e.olho) { const [x0, l, y0, y1] = C.olho; for (const col of [i => F + x0 + i, i => w - 1 - F - x0 - i]) { 
    const pelo = C.pelo || a[y0 - 1][col(l >> 1)], o = olhoDe(n, l, claridade(gato.cor[C.pelo ? 'm' : pelo]) < 90 ? 'h' : 'k'), g = o[0].length - l >> 1; for (let y = y0; y <= y1; y++) for (let i = 0; i < l; i++) a[y][col(i)] = C.pelo || a[y0 - 1][col(i)]; o.forEach((s, j) => [...s].forEach((c, i) => { if (c !== '.') a[y1 - o.length + 1 + j][col(i - g)] = c; })); } }
  for (const [k, dir] of [['esq', 0], ['dir', 1]]) if (e[k]) { 
    const [altura, abre] = e[k] === 1 ? [.65, .25] : [.5, .6], de = dir ? F + C.dir : 0, ate = dir ? w : F + C.esq + 1, antes = a.map(l => l.slice()); for (let y = 0; y < C.base; y++) for (let x = de; x < ate; x++) a[y][x] = '.';
    for (let y = 0; y < C.base; y++) { const t = C.base - y, s = Math.round(C.base - t / altura), dx = Math.round(t * abre) * (dir ? 1 : -1); if (s < 0) continue; for (let x = de; x < ate; x++) { const X = x + dx; if (antes[s][x] !== '.' && X >= 0 && X < w) a[y][X] = antes[s][x]; } }
  }
  return pinta(a.map(l => l.join('')), gato.cor, w);
}
 
function caraPronta(n) {
  const Q = gato.quadros, k = Q[{ normal: 'sentado-111', dorme: 'sentado-131' }[n] || 'diario-' + n];
  return caras[n] = pinta(Array.from({ length: 27 }, (_, y) => Array.from({ length: 35 }, (_, x) => (k.linhas[190 + y - k.y] || '')[59 + x - k.x] || '.').join('')), gato.cor, 35);
}
function cara(n) {
  if (caras[n]) return caras[n]; if (gato.novo) return caraPronta(n); if (gato.id !== 'rajado') return caras[n] = caraDe(n); const e = CARAS[n] || {}, a = gato.quadros['sentado-111'].linhas.slice(0, 27).map(l => [...l.slice(12, 39)]);
  if (e.olho) { for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const c = e.olho[j][i], v = c === '.' ? 'm' : c; a[14 + j][4 + i] = v; if (i) a[14 + j][24 - i] = v; } for (let j = 14; j < 16; j++) for (let i = 12; i < 17; i++) a[j][i] = 'm'; }
  for (const [k, dir] of [['esq', 0], ['dir', 1]]) if (e[k]) { const o = ORELHA[e[k]]; for (let y = 0; y < 10; y++) for (let i = 0; i < 9; i++) { const c = (o[y] || '')[i] || '.', x = dir ? 26 - i : i, antes = a[y][x]; if (o[y] || y < 8) a[y][x] = c === '.' ? (y >= 8 ? (i > 2 ? 'd' : '.') : '.') : dir ? CLARA[c] : c; } }
  return caras[n] = pinta(a.map(l => l.join('')), gato.cor, 27);
}
let expressoes = {};
function sustoDe() { 
  if (muda.susto) return id === 'rajado' ? { pescoco: pinta(SUSTO_DIARIO.pescoco, gato.rosto.cor, gato.rosto.larg), ...muda.susto } : muda.susto;
 
  const S = SUSTO_DIARIO, F = gato.rosto, L = F.larg, c = {}; if (gato.id === 'rajado') { for (const k in S) c[k] = pinta(S[k], F.cor, L); return c; }
  const olho = S['olhos-1'], linhas = F.camadas['olhos-1'], ys = linhas.map((l, y) => /[^.]/.test(l) ? y : -1).filter(y => y >= 0), x0 = Math.min(...ys.map(y => linhas[y].search(/[^.]/))), meio = l => [...l.slice(0, L >> 1)].map((v, x) => v === '.' ? -1 : x), x1 = Math.max(...ys.flatMap(y => meio(linhas[y]))), a = linhas.map(() => Array(L).fill('.')), dx = Math.round((x0 + x1) / 2) - 14, dy = Math.round((ys[0] + ys.at(-1)) / 2) - 37;
  olho.forEach((l, y) => [...l.slice(0, L >> 1)].forEach((v, x) => { if (v !== '.' && a[y + dy]) { const X = x + dx; a[y + dy][X] = a[y + dy][L - 1 - X] = v; } })); c['olhos-1'] = pinta(a.map(l => l.join('')), F.cor, L);
  for (const k of ['orelha-esquerda-1', 'orelha-direita-1']) { const o = F.expressoes.sono[k], y = o.map((l, i) => /[^.]/.test(l) ? i : -1).filter(i => i >= 0), b = y.at(-1), n = o.map(() => '.'.repeat(L)), f = .62; for (let i = Math.round(b - (b - y[0]) * f); i <= b; i++) n[i] = o[Math.max(y[0], Math.round(b - (b - i) / f))]; c[k] = pinta(n, F.cor, L); }
  return c;
}
 
 
 
const NUCA = {
  rajado: { p: [8, 26], g: [16, 60], esq: 's', dir: 'l', orelha: ['ssmml', 'ssmlh'], risca: 'k' }, laranja: { p: [4, 26], g: [19, 62], esq: 's', dir: 'l', orelha: ['dsmml', 'dsmlh'], risca: 'f' },
  preto: { p: [6, 23], g: [25, 61], esq: 's', dir: 'h', orelha: ['dssmh', 'dssmh'] }, siames: { p: [8, 23], g: [23, 60], esq: 'z', dir: 'h', orelha: ['uuvvx', 'uuvfo'] },
  tricolor: { p: [8, 21], g: [28, 62], esq: 'c', dir: 'h', orelha: ['ffmml', 'kkpjs'] }, cinza: { p: [4, 26], g: [18, 62], esq: 's', dir: 'h', orelha: ['dssmh', 'dssmh'] }
};
const dente = (x, p) => Math.abs(((x + p * .3 * Math.sin(x / p / 1.7)) / p % 1 + 1) % 1 * 2 - 1), pontas = l => [l.search(/[^.]/), l.length - 1 - [...l].reverse().join('').search(/[^.]/)]; 
 
function nuca(cab, or, n, topo, fim, testa) {
  const C = NUCA[n], w = Math.max(...cab.map(l => l.length)), alt = fim - topo, g = alt / 42, frente = cab[testa], [t0, t1] = pontas(frente), meio = (t0 + t1) / 2, tri = n === 'tricolor', neve = /[wch]/.test(frente);
  const classe = c => 'kpjsD'.includes(c) ? 'p' : 'mlfeoq'.includes(c) ? 'm' : 'wchWCHA'.includes(c) ? 'w' : '', daTesta = x => classe(frente[Math.max(t0, Math.min(t1, Math.round(x)))]) || 'p';
 
  let M = tri && cab.map((l, y) => [...l].map((c, x) => { if (c === '.') return ''; const d = x - meio, D = Math.abs(d) / g, u = (y - topo) / alt, X = 2 * meio - x, f = !neve && classe((l[Math.round(X)] || '.').replace('.', 'y')), p = f && f !== 'w' ? f : daTesta(X + g * (2.6 * Math.sin(y / g / 2.9 + 1) + 1.3 * Math.sin(y / g / 1.1))); return neve && u > .66 + .07 * Math.sin(d / g / 3.2) - .12 * dente(x, 4.2 * g) - (D < 6 ? .14 : 0) ? 'w' : p; }));
  for (let k = 0; tri && k < 7; k++) M = M.map((l, y) => l.map((c, x) => { if (!c) return c; const n = {}; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const v = (M[y + b] || '')[x + a]; if (v) n[v] = (n[v] || 0) + 1; } return n[c] > 4 ? c : Object.keys(n).sort((a, b) => n[b] - n[a])[0]; }));
  const o = cab.map((l, y) => {
    const r = Array(w).fill('.'); if (!/[^.]/.test(l)) return r; const [a, b] = pontas(l), u = (y - topo) / alt, O = or(y);
    for (let x = a; x <= b; x++) {
      if ((l[x] || '.') === '.') continue; const e = x - a, f = b - x, d = x - meio, D = Math.abs(d) / g, borda = Math.min(e, f), curva = Math.sin(Math.max(0, Math.min(1, u)) * Math.PI / 1.1);
      const escuro = e < (u > 1 ? 7 * g : (1.4 + 3.6 * curva) * g), claro = f < (u > 1 ? 7 * g : (1.2 + 2.8 * curva) * g); let v = 'm';
      if (tri) {
        v = M[y][x];
        v = v === 'w' ? escuro || u > .97 - .0011 * D * D && u < 1.04 + .06 * dente(d, 6 * g) - .0014 * D * D ? 'c' : 'w' : v === 'p' ? claro ? 'j' : e < 2 * g ? 'k' : 'p' : escuro ? 'f' : claro ? 'l' : 'm';
      } else if (n === 'siames') { 
        const q = u + .11 * dente(d, 7.5 * g) - .0014 * D * D; v = q < .5 ? 'm' : q < .78 ? 'z' : q < 1.16 ? 'x' : q < 1.4 ? 'z' : 'm'; if (claro) v = { m: 'l', z: 'm', x: 'z' }[v]; else if (escuro) v = { m: 'z', z: 'x', x: 'x' }[v];
      } else { v = escuro ? 's' : claro ? 'l' : 'm'; if (!C.risca) { const a = d / g - 4, b = u - .13 - .0022 * a * a; if (v === 'm' && Math.abs(a) < 9.5 && b > 0 && b < .1 - .0008 * a * a + .05 * dente(d, 4.5 * g)) v = 'l'; const p = u - .98 + .0011 * D * D; if (p > 0 && p < .11 + .13 * dente(d, 7 * g) - .0006 * D * D) v = v === 'l' ? 'm' : 's'; } }
      if (C.risca && borda >= g) { 
        const c = 9.5 - 4 * Math.min(1, u) ** 2; if (D < 1.4 && (u < .93 || u > 1.08) || u < .8 && Math.abs(D - c) < 1) v = C.risca;
        else for (const [s, t] of [[.42, 9], [.66, 11], [1.35, 9], [1.7, 11]]) if (borda < t * g && Math.abs(y - topo - s * alt - borda * .35) < .9 * g) v = C.risca;
      }
      if (e < g) v = tri ? { p: 'k', k: 'k', j: 'k', m: 'f', f: 'f', l: 'f' }[v] || 's' : C.esq; else if (f < g) v = tri ? { p: 'j', k: 'j', j: 's', m: 'l', f: 'l', l: 'l' }[v] || 'h' : C.dir;
      r[x] = v;
    }
    return r;
  });
  const poe = (x, y, v) => { x = Math.round(x); y = Math.round(y); if (o[y] && o[y][x] && o[y][x] !== '.') o[y][x] = v; };
 
  const linhas = o.map((_, y) => or(y)), na = (x, y) => (linhas[y] || []).some((_, i, L) => !(i % 2) && x >= L[i] && x <= L[i + 1]), S = Math.max(1, Math.round(2 * g)), fundo = tri ? { m: 'f', l: 'm', p: 'k', j: 'p', w: 'c', h: 'c' } : n === 'siames' ? { m: 'z', l: 'z', z: 'x', h: 'z' } : { m: 's', l: 'm', h: 'm' };
  o.forEach((r, y) => r.forEach((v, x) => { if (v === '.' || na(x, y)) return; for (let k = 1; k <= S; k++) if (na(x - k, y) || na(x + k, y) || na(x, y - k)) { r[x] = fundo[v] || v; return; } }));
 
  linhas.forEach((L, y) => { for (let i = 0; i < L.length; i += 2) { const [a, b] = [L[i], L[i + 1]], c = C.orelha[a < meio ? 0 : 1], vazio = (x, y) => !na(x, y) && ((cab[y] || '')[x] || '.') === '.'; for (let x = a; x <= b; x++) { const s = (x - a) / Math.max(1, b - a); if (o[y][x] === undefined) continue; o[y][x] = vazio(x + 1, y) || !vazio(x - 1, y) && vazio(x, y - 1) && a < meio ? c[4] : !na(x - 1, y) || !na(x, y + 1) || vazio(x, y - 1) ? c[0] : !na(x + 1, y) ? c[1] : s < .3 ? c[1] : s < .66 ? c[2] : c[3]; } } });
  if (n === 'cinza') { 
 
    const P = 10.5, beira = d => .8 + .2 * (1 - Math.abs(((d / P + .5) % 1 + 1) % 1 * 2 - 1)) ** .75 - .0009 * d * d, y1 = u => topo + u * alt;
    cab.forEach((c, y) => { for (let x = 0; x < w; x++) { const d = (x - meio) / g, u = (y - topo) / alt - beira(d); if (Math.abs(d) < 17 && (o[y][x] === 's' || o[y][x] === 'l')) o[y][x] = 'm'; if (Math.abs(d) < 17 && u > 0 && u < .13 - .0003 * d * d) poe(x, y, 's'); } });
    for (const k of [-1.5, -.5, .5, 1.5]) for (let y = y1(beira(k * P) + .02), n = y, h = (Math.abs(k) > 1 ? .3 : .4) * alt; y > n - h; y--) { const t = (n - y) / h, X = meio + g * k * P * (1 - .3 * t * t); poe(X, y, 's'); if (t < .3 && g > .7) poe(X + 1, y, 's'); if (t > .15 && t < .8) { poe(X - 1, y, 'l'); if (g > .7 && t > .3 && t < .65) poe(X - 2, y, 'l'); } }
    const passo = Math.max(3, Math.round(5 * g)); cab.forEach((l, y) => { if (y < topo + 7 * g || y > fim + 2 || (y - topo) % passo) return; const [a, b] = pontas(l); if (a > 0) o[y][a - 1] = 's'; if (b < w - 1) o[y][b + 1] = 'h'; });
  }
  return o.map(l => l.join(''));
}
function nucaPequena(ls, n) {
  const [t, f] = NUCA[n].p, w = ls[0].length, G = []; let W = [0, 0], y0 = 0;
  ls.forEach((l, y) => { const p = [...l.matchAll(/[^.]+/g)].map(m => [m.index, m.index + m[0].length - 1]); if (p.length > 1 && y < t + 3) { const a = p[0], b = p.at(-1); W = [a[1] - a[0] + 1, b[1] - b[0] + 1]; y0 = y; G[y] = [...a, ...b]; } });
  ls.forEach((l, y) => { if (G[y]) return; G[y] = []; const i = y - y0, k = 6; if (y0 && i > 0 && i < k) { const [a, b] = pontas(l), c = Math.sqrt(1 - (i / k) ** 2), e = Math.round(W[0] * c), d = Math.round(W[1] * c); G[y] = [a, a + e - 1, b - d + 1, b]; } });
  return nuca(ls, y => G[y], n, t, f, n === 'tricolor' ? 10 : t + 3);
}
function nucaGrande(cam, n) {
  const [t, f] = NUCA[n].g, e = cam['orelha-esquerda'], d = cam['orelha-direita-1'];
  const largo = [e, d].map(o => { const [a, b] = pontas(o[t]); return b - a + 1; }), K = 14, or = y => [e, d].flatMap((o, i) => { if (!/[^.]/.test(o[y] || '')) return []; const [a, b] = pontas(o[y]); if (y <= t) return [a, b]; if (y - t >= K) return []; const l = Math.round(largo[i] * 1.1 * (1 - ((y - t) / K) ** 1.7)); return b - a < l ? [a, b] : i ? [b - l + 1, b] : [a, a + l - 1]; });
  return nuca(cam.cabeca, or, n, t, f, n === 'tricolor' ? 36 : t + 6);
}
 
const DEITA = { rajado: [23, 14], laranja: [21, 15], preto: [21, 12], siames: [23, 10], tricolor: [21, 9], cinza: [21, 15] }, DEITA_NOVO = [22, 12];
function caraPequena(n) { 
  if (caras[n]) return caras[n]; if (gato.novo) return caraPronta(n); const g = gato.id, { x, w } = CABECA[g] || { x: 12, w: 27 }, ls = gato.quadros[n === 'dorme' ? 'sentado-131' : 'sentado-111'].linhas.slice(0, 27).map(l => l.slice(x, x + w).padEnd(w, '.'));
  return caras[n] = pinta(n === 'dorme' ? ls : nucaPequena(ls, g), gato.cor, w);
}
const retratoDeCostas = () => caras.retrato ||= pinta(nucaGrande(gato.rosto.camadas, gato.id), gato.rosto.cor, gato.rosto.larg);
 
function patasNaBeira(cx, y, l, d) { const c = gato.cor, p = GatoAtual.pelo(gato.id, gato, id === 'meu' ? meu : null), r = p && (p.neve ? [0, 0, [248, 241, 228]] : p.ponta || p.base), cor = r ? `rgb(${r[2].map(Math.round)})` : c.m, h = Math.round(l * .55), e = Math.round(cx - d - l / 2); for (const X of [e, Math.round(2 * cx) - l - e]) { R(ESC, X + 1, y - h - 1, l - 2, 1); R(ESC, X, y - h, l, h); R(cor, X + 1, y - h, l - 2, h); for (const k of [1, 2]) R(ESC, X + Math.round(l * k / 3), y - Math.ceil(h * .55), 1, Math.ceil(h * .55)); } }
 
function poeCara(j, x, y, w, h) { if (j === 'demal' || j === 'preguica') { const dorme = j === 'preguica', c = caraPequena(dorme ? 'dorme' : 'costas'), [linhas, d] = gato.novo ? DEITA_NOVO : DEITA[gato.id]; return recorta(x, y, w, h, () => { q.drawImage(c, Math.round(x + (w - c.width) / 2), y + h - (dorme ? linhas : 27)); if (dorme) patasNaBeira(x + w / 2, y + h, 7, Math.min(w / 2 - 4, d)); }); } const n = caraDoDia(j), c = cara(n === 'sumido' ? 'normal' : n); recorta(x, y, w, h, () => q.drawImage(c, Math.round(x + (w - c.width) / 2), n === 'sumido' ? y + h - 9 : y + h - 27)); }
function poeRosto(j, x, y, w, h, sobe = 60) { if (gato.novo) sobe = Math.max(56, Math.min(sobe, h)); const n = caraDoDia(j), c = n === 'sumido' ? 'normal' : n, dorme = j === 'preguica'; recorta(x, y, w, h, () => { if (j === 'demal') return void q.drawImage(retratoDeCostas(), x + Math.round((w - 57) / 2), y + h - sobe); const Y = dorme ? y + h - 53 : n === 'sumido' ? y + h - 7 - gato.rosto.camadas.cabeca.findIndex(l => /[^.]/.test(l)) : y + h - sobe, X = x + Math.round((w - 57) / 2); for (const k of ['pescoco', 'orelha-esquerda-1', 'orelha-direita-1', 'cabeca', 'boca-fechada', dorme ? 'olhos-3' : 'olhos-1']) { const l = expressoes[c] && expressoes[c][k] || rosto[k] || (k === 'orelha-esquerda-1' ? rosto['orelha-esquerda'] : null); if (l) q.drawImage(l, X, Y); } if (dorme) patasNaBeira(x + w / 2, y + h, 13, Math.min(w / 2 - 8, 1 + (([a, b]) => (b - a + 1) / 2)(pontas(gato.rosto.camadas.cabeca[50])))); }); }

 
Object.assign(RONROM.base, { fhPapel: '#f7efda', fhBeira: '#b9a57e', fhNum: '#c8402f', fhCeu: '#8fbccb', fhSol: '#f0c56a', fhMorro: '#5f8f6c', fhMorro2: '#3d6b56', fhMarca: '#7b3f38', fhVerde: '#3d6b68', fhVerde2: '#2a4d4e', fhPata: '#fbeecb', fhPrego: '#5f4326', fhgK: '#2e2320' });
function folhinha(feito, dia) {
  const w = 19, h = 34, a = [...Array(h)].map(() => Array(w).fill('.')), r = (m, x, y, l, k) => { for (let j = 0; j < k; j++) for (let i = 0; i < l; i++) a[y + j][x + i] = m; }, risca = (ls, m, x, y) => ls.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') a[y + j][x + i] = m; }));
  r('fhPrego', 9, 0, 1, 2); r('fhBeira', 8, 2, 3, 1); r('fhBeira', 0, 3, w, h - 3); r('fhCeu', 1, 4, 17, 9); r('fhSol', 13, 5, 3, 3); for (let i = 0; i < 17; i++) { const k = Math.round(2.5 + 1.6 * Math.sin(i * .55 + 1)), k2 = Math.round(1.5 + 1.2 * Math.sin(i * .4 + 4)); r('fhMorro', 1 + i, 13 - k, 1, k); r('fhMorro2', 1 + i, 13 - k2, 1, k2); } carinhaDaParede().l.slice(0, 8).filter((_, j) => j !== 5).forEach((l, j) => l.forEach((v, i) => { if (v !== '.') a[5 + j][2 + i] = 'fhg' + v; })); r('fhMorro2', 1, 12, 17, 1); r('fhMarca', 1, 13, 17, 2);
  if (feito) { r('fhVerde', 1, 15, 17, 18); r('fhVerde2', 1, 32, 17, 1); risca(['...##..##...', '...##..##...', '##.##..##.##', '##........##', '##..####..##', '...######...', '..########..', '..########..', '...##..##...'], 'fhPata', 3, 19); }
  else { r('fhPapel', 1, 15, 17, 18); const n = String(dataDe(dia).d); [...n].forEach((c, k) => { const f = SALA.fonte[c]; f.forEach((l, j) => [...l].forEach((v, i) => { if (v === '#') { r('fhNum', 3 + k * 7 + i, 17 + j * 2, 1, 2); if (i < f[0].length - 1) a[17 + j * 2][4 + k * 7 + i] = 'fhNum', a[18 + j * 2][4 + k * 7 + i] = 'fhNum'; } })); }); for (let i = 0; i < 4; i++) for (let k = 0; k <= i; k++) a[29 + i][17 - i + k] = k === 0 ? 'fhBeira' : 'fhSol'; }
  return { x: 38, y: 69, linhas: a };
}
 
const PAZINHA = ['........##', '.......##.', '......##..', '...ww##...', '..wwww#...', '.wwwww#...', '#######...', '.#####....'];
const COR_ICO = { k: ESC, m: '#a8703f', M: '#7d4e2a', y: '#d79a3f', w: '#ffffff' };
const GOTA = ['...k...', '..kyk..', '..kyk..', '.kyyyk.', 'kywyyyk', 'kywyyyk', 'kyyyyyk', '.kyyyk.', '..kkk..'], MONTE = ['....k....', '...kmk...', '..kmmk...', '..kmmmk..', '.kmMMmmk.', '.kmmmmMk.', 'kmmMMmmmk', 'kmmmmmmmk', '.kkkkkkk.'];
const quantos = (n, s) => `${n} ${s}${n === 1 ? '' : 's'}`, contaEscrita = v => [conta(v, 'x') && quantos(conta(v, 'x'), 'xixi'), conta(v, 'c') && quantos(conta(v, 'c'), 'cocô')].filter(Boolean).join(', ');
 
function vesteDiario() { caras = {}; expressoes = { ...muda, susto: sustoDe() }; leGaveta(); vestido = true; ditas = {}; balaoFora = null; vesteFolhinha(); }
 
 
const CARA_PAREDE = (() => { const risca = ['O.......O', 'OO.....OO', 'GGRGRGRGG', 'GGRGRGRGG', 'GYYGGGYYG', 'GYKGGGKYG', 'GGGWKWGGG', '.GWWWWWG.', '..GGGGG..', '.GGGGGGG.'], lisa = risca.map(l => l.replaceAll('R', 'G')); return { rajado: risca, laranja: risca, preto: lisa, siames: lisa, cinza: lisa,
  tricolor: ['D.......G', 'DD.....GG', 'DDDDBGGGG', 'DDDDBGGGG', 'DYYDBGYYG', 'DYKBBBKYG', 'BBBBKBBBB', '.BBBBBBB.', '..DBBBG..', '.DDBBBGG.'], escama: ['D.......G', 'DD.....GG', 'DDDDGGDGG', 'DDDDGGDDG', 'DYYDGGYYD', 'DYKGGGKYG', 'GGGGKGGGG', '.GGGGGGG.', '..DGGGG..', '.DDGGGDG.'] }; })();
const BRANCO_PAREDE = (peito => [[], peito, peito, [[2, '....B....'], [3, '....B....'], [4, '....B....'], [5, '...BBB...'], [6, '.BBB.BBB.'], [7, '.BBBBBBB.'], ...peito]])([[7, '..BBBBB..'], [8, '...BBB...'], [9, '...BBB...']]);
function carinhaDaParede() {
  const c = gato.cor, d = id === 'meu' ? meu.desenho : id, b = id === 'meu' ? meu.branco || 0 : 0, l = CARA_PAREDE[d === 'tricolor' && c.W && b < 3 ? 'escama' : d].map(s => [...s]); if (d !== 'tricolor' || c.W && b < 3) for (const [y, s] of BRANCO_PAREDE[b]) [...s].forEach((v, x) => { if (v !== '.') l[y][x] = v; });
  return { l, T: { O: d === 'siames' ? c.u : c.s || c.m, G: c.m, R: d === 'laranja' ? c.f : c.k, Y: c.y, W: d === 'siames' ? c.v : c.w || c.l, D: c.p || c.m, B: c.W || c.w || c.l } };
}
function vesteFolhinha() {
  diaPosto = hojeAgora(); const { T } = carinhaDaParede(); for (const v in T) RONROM.base['fhg' + v] = T[v];
  RONROM.chao.folhinhaFalta = folhinha(false, diaPosto); RONROM.chao.folhinhaFeita = folhinha(true, diaPosto);
}
const feito = () => !!(e && e.dias[diaPosto] && e.dias[diaPosto].guardou);
 
function doDiario() {
  if (!vestido) return []; if (hojeAgora() !== diaPosto) { vesteFolhinha(); if (jogo) sala = Cena(SALA, gato, RONROM); if (livro) livro.salas = {}; antesSala = ''; sujo = true; }
  return [{ id: feito() ? 'folhinhaFeita' : 'folhinhaFalta', x: 0, y: 0 }];
}

 
const seg = () => Math.ceil($('topo').offsetHeight * d / z), dedo44 = () => Math.ceil(44 * d / z), L = () => Math.min(medir.perto === 1 ? 27 : 20, dedo44()); 
const lugarAreia = () => { if (!lado) return doAlto().areia; const j = lugarJogos(), w = 20 + mede('Areia'); return { x: j.x + j.w - w, y: j.y + 16, w, h: 13 }; }, toqueAreia = () => { const t = toqueJogos(), r = lugarAreia(); return { x0: Math.min(t.x0, r.x - 2), x1: t.x1, y0: t.y1, y1: Math.max(t.y1 + dedo44(), r.y + 15) }; };
function toqueFolhinha() { const [x, y] = emCena(37, 67), l = dedo44(), h = Math.max(38, l), y0 = Math.round(y + 19 - h / 2); return { x0: x, y0, x1: x + Math.max(21, l), y1: y0 + h }; }
const noToqueDiario = p => !vestido ? null : temDiario() && dentro(toqueAreia(), p.x, p.y) ? 'areia' : dentro(toqueFolhinha(), p.x, p.y) ? 'folhinha' : null;
function pintaDiario() {
  if (temDiario()) { const { x, y, w, h, curto } = lugarAreia(); placa(x, y, w, h); icone(PAZINHA, x + (curto ? 2 : 4), y + 2, { '#': '#e0b05a', w: '#fbeecb' }); if (!curto) escreveEm('Areia', x + 15, y + 3, OSSO); if (EXEMPLO) etiqueta('Exemplo', x + w - mede('Exemplo') - 8, y + 16); }
  if (balaoFora) { if (relogio - balaoFora.desde > 3200 || v.fala) { balaoFora = null; sujo = true; } else { const k = quadroAgora(), [x, y] = emCena(Math.round((k.x0 + k.x1) / 2), k.y0); balao(balaoFora.s, x, y - 1, 118); } }
}
function botoesDiario() { const f = $('bdiario'), a = $('bareia'); poeEmCima(f, toqueFolhinha()); f.setAttribute('aria-label', `Folhinha: diário ${genero('do', 'da')} ${NOMES[id]}. ${!temDiario() ? '' : feito() ? 'Hoje está anotado' : 'Hoje falta anotar'}`); a.hidden = !temDiario(); if (!a.hidden) { poeEmCima(a, toqueAreia()); a.setAttribute('aria-label', 'Areia: marcar xixi ou cocô'); } }

 
const topoDe = () => livro.pilha.at(-1);
function abreLivro(qual) {
  if (livro || loja || biblio || escolha || visita || monte || !jogo) return; Andar.emCasa(); if (dono !== null) { dono = null; jogo.solta(); } som.pausa(relogio - t0); leGaveta(); balaoFora = null;
  livro = { pilha: [], desde: relogio, hoje: hojeAgora(), dedo: null, indo: false, aoVoltar: null, salas: {}, feita: '', zonas: [], nomes: '', pinta: null, fala: null, desdobra: 0, ganhou: null, marcou: false, grade: null, ruins: [] };
  someBotoesCasa(); for (const b of DO_QUARTO) $(b).hidden = true; $('blivro').hidden = false; $('tela').setAttribute('aria-label', `Diário ${genero('do', 'da')} ${NOMES[id]}`);
  if (!temDiario()) return entra1({ t: 'convite' }); if (qual === 'areia') { Avanco.usa('areia'); entra1({ t: 'painel' }); return diz('privado', true); } entra1({ t: 'cal', sel: null, rola: 0 }); const k = resumo(e, livro.hoje); if (!k.total) diz('vazio', true); else if (!k.n) diz('recomeco', true); else if (!feito()) diz('abrir', true);
}
function entra1(tela) { livro.pilha.push(tela); livro.dedo = livro.fala = null; som.cala(); try { history.pushState({ livro: livro.pilha.length }, ''); } catch { } antes = ''; sujo = true; }
function volta(n = 1, depois = null) { if (!livro || livro.indo) return; const l = livro, fica = Math.max(0, l.pilha.length - n); l.indo = true; l.aoVoltar = depois; history.go(fica - l.pilha.length); setTimeout(() => { if (livro === l && l.indo) corta(fica); }, 600); }
const voltaDoLivro = () => { if (livro) volta(); };
function corta(n) { const l = livro, f = l.aoVoltar; l.indo = false; l.aoVoltar = null; l.dedo = null; l.pilha.length = Math.min(n, l.pilha.length); if (!l.pilha.length) fechaLivro(); antes = ''; sujo = true; if (f) f(); }
 
function popLivro(estado) { const n = estado && Number.isInteger(estado.livro) ? estado.livro : 0; if (!livro) { if (!n) return false; history.back(); return true; } if (n > livro.pilha.length) { history.back(); return true; } corta(n); return true; } 
function fechaLivro() {
  const { desde, marcou } = livro; t0 += relogio - desde; livro = null; som.cala(); som.pausa(relogio - t0); $('blivro').hidden = true; $('blivro').replaceChildren(); $('bsom').hidden = false; for (const b of DO_QUARTO) $(b).hidden = false;
  $('tela').setAttribute('aria-label', `${NOMES[id]} no tapete do quarto, com o pote e o saco de ração`); antes = antesSala = postos = ''; sujo = true;
  if (marcou) { const s = jogo.estado(), ganhou = premiar().length; if (!s.dormindo && (ganhou || !ditas.anotou)) { ditas.anotou = true; const f = FALAS[ganhou ? daSemana(resumo(e, hojeAgora()).n) : 'anotou']; balaoFora = { s: f, desde: relogio }; som.chama(vozDe(id), f); $('lido').textContent = f + (ganhou ? ' Chegou um presente no chão.' : ''); } }
}
function diz(k, umaVez) { if (umaVez && ditas[k]) return; ditas[k] = true; const f = FALAS[k]; livro.fala = { k, s: Array.isArray(f) ? regras.emVez('diario_' + k, f) : f, desde: relogio, soou: false }; if (Array.isArray(f)) salva(regras.e); sujo = true; }
 
function recebe(n) { if (!n || EXEMPLO) return; casa.e.total += n; guardaCasa(); livro.ganhou = { n, desde: relogio }; }
function premiar() { const n = premia(e, livro ? livro.hoje : hojeAgora()); if (!n) return []; guarda(); if (EXEMPLO) return Array(n).fill(null); const l = [...Array(n)].map(() => casa.traz()); guardaCasa(); return l; }
const respostas = dia => ({ ...limpaRespostas(e.dias[dia]), ...(e.rascunho[dia] || {}) });
function abreForm(dia) { entra1({ t: 'anotar', dia, r: respostas(dia) }); }
const rascunha = f => { e.rascunho[f.dia] = { ...f.r }; if (!Object.keys(f.r).length) delete e.rascunho[f.dia]; guarda(); };
function guardar(f) {
  const era = resumo(e, livro.hoje), pago = guardaDia(e, f.dia, f.r, livro.hoje); if (pago === null) return; const ficou = guarda(), pres = premiar(), k = resumo(e, livro.hoje), novo = f.dia; recebe(pago); if (!EXEMPLO) Avanco.aviso('diario', { r: { ...f.r } });
  $('lido').textContent = ficou ? `Guardado. ${k.n} ${k.n === 1 ? 'dia seguido' : 'dias seguidos'}, ${k.total} no total.` : 'Este aparelho não deixou guardar.'; for (const t of livro.pilha) if (t.t === 'cal' || t.t === 'dia') t.rola = 0;
  if (pres.length) { livro.pilha[livro.pilha.length - 1] = { t: 'sete', desde: relogio, vaga: pres[0], n: Math.floor(k.n / DIARIO.presente) * DIARIO.presente }; livro.pinta = null; antes = ''; sujo = true; return diz(daSemana(k.n)); }
  volta(livro.pilha.length - 1, () => { livro.pinta = { dia: novo, desde: relogio }; if (!ficou) livro.fala = { s: 'Este aparelho não deixou guardar.', desde: relogio, soou: true }; else diz(novo === livro.hoje && k.folgas.has(novo - 1) && k.n > 1 ? 'folga' : k.n === 1 && era.total > 0 && !itensSo(novo) ? 'recomeco' : 'guardar'); });
}
const itensSo = dia => itensDe(e.dias[dia - 1]) > 0;
function marcar(tipo) { livro.hoje = hojeAgora(); const n = marca(e, tipo, livro.hoje, minutoDe(agoraDiario())); guarda(); recebe(n); if (tipo !== 't') livro.marcou = true; sujo = true; $('lido').textContent = tipo === 't' ? 'Anotado: tentou e não saiu nada.' : `Hoje: ${contaEscrita(e.dias[livro.hoje])}.`; }
function escolheDia(n) {
  const k = resumo(e, livro.hoje), T = topoDe(), de = Math.min(k.primeiro ?? livro.hoje, livro.hoje - 1); n = Math.max(de, Math.min(livro.hoje, n)); if (T.t === 'dia' && T.sel === n && n !== livro.hoje && livro.grade.tocado) return volta();
  if (T.t === 'dia') T.sel = n; else entra1({ t: 'dia', sel: n, rola: T.rola || 0 }); mostraDia(n); livro.fala = null; $('lido').textContent = textoDia(n).join('. '); sujo = true;
}
function mostraDia(n) { const T = topoDe(), g = livro.grade; if (!g) return; const fim = semana(livro.hoje) - T.rola, c = semana(n); if (c > fim) T.rola -= c - fim; else if (c < fim - g.cols + 1) T.rola += fim - g.cols + 1 - c; T.rola = Math.max(0, Math.min(g.max, T.rola)); }
 
function fazLivro(k, p) {
  if (!livro || livro.indo) return; const T = topoDe(), [a, b] = k.split(':'); if (a === 'voltar' || a === 'pronto' || a === 'entendi') return volta(); if (a === 'som') return trocaSom();
  if (a === 'grade') { const g = livro.grade; if (!p) return escolheDia(livro.hoje); const c = Math.max(0, Math.min(g.cols - 1, Math.floor((p.x - g.x + .5) / 6))), s = Math.max(0, Math.min(6, Math.floor((p.y - g.y + .5) / 6))); g.tocado = true; escolheDia(g.dom + c * 7 + s); g.tocado = false; return; }
  if (a === 'dia') return escolheDia(T.sel + (b === '>' ? 1 : -1)); if (a === 'anota') return abreForm(+b); if (a === 'lista') return entra1({ t: 'lista', dia: T.dia });
  if (a === 'quando') { T.dia = livro.hoje - (b === 'ontem' ? 1 : 0); T.r = respostas(T.dia); sujo = true; return; }
  if (a === 'r') { const v = k.slice(k.indexOf(':', 2) + 1), f = T.t === 'lista' ? livro.pilha.at(-2) : T, sim = f.r[b] !== v; if (sim) f.r[b] = v; else delete f.r[b]; rascunha(f); livro.fala = null; sujo = true; if (T.t === 'lista') return volta(); if (b === 'areia' && v === 'nada' && sim) entra1({ t: 'aviso' }); return; }
  if (a === 'igual') { for (const [, c] of LINHAS) T.r[c] = 'igual'; rascunha(T); return diz('igual'); } if (a === 'guardar') return guardar(T);
  if (a === 'x' || a === 'c') return marcar(a); if (a === 'tentou') { marcar('t'); return entra1({ t: 'aviso', tentou: true }); } if (a === 'desfazer') { desfaz(e, livro.hoje); guarda(); livro.marcou = itensDe(e.dias[livro.hoje]) > 0 && livro.marcou; $('lido').textContent = 'Desfeito. Hoje: ' + (contaEscrita(e.dias[livro.hoje]) || 'nada ainda') + '.'; sujo = true; return; }
  if (a === 'abrir') { const vaga = T.vaga; return volta(livro.pilha.length, () => { if (vaga !== null) fazCasa('presente' + vaga); }); }
  if (a === 'montar') return volta(livro.pilha.length, () => { if (!Avanco.podeTrocar()) return TelaAv.abrePainel('ele'); abreEscolha(); abreMontagem('A'); }); if (a === 'ir') return volta(livro.pilha.length, () => { regras.e.visto = agoraMesmo(); salva(regras.e); som.troca(null); lembra('meu'); carrega('meu'); });
}

 
const cabeEm = (s, w) => { if (mede(s) > w && livro) livro.ruins.push(`nao cabe: ${s} (${mede(s)} em ${w})`); return s; };
 
const zona = (nome, x, y, w, h, rotulo, sim) => { const k = { nome, rotulo: rotulo || nome, sim, x0: x, y0: y, x1: x + w, y1: y + h }, c = livro.corte; if (c) { k.real = [y, y + h]; const a = Math.max(y, c.y0), b = Math.min(y + h, c.y1); if (b - a < 6) k.fora = true; else { k.y0 = a; k.y1 = b; k.parte = b - a < h; } } livro.zonas.push(k); };
const grande = (s, x, y, cor, k = 2) => { q.save(); q.translate(x, y); q.scale(k, k); escreveEm(s, 0, 0, cor); q.restore(); return mede(s) * k; };
const botao = (s, x, y, w, h, nome, forte = true, rotulo = s) => { const p = livro.dedo && livro.dedo.onde === nome; R(VINHO, x, y + h, w, 1); R(forte ? ESC : AZUL, x, y, w, h); R(forte ? p ? AZUL : VERDE : p ? FUNDO2 : FUNDO1, x + 1, y + 1, w - 2, h - 2); noMeio(cabeEm(s, w - 4), x + w / 2, y + (h - 7 >> 1), forte ? CLARO : ESC); if (nome) zona(nome, x, y, w, h, rotulo); };
const barraNoPe = (s, y, nome) => { const p = livro.dedo && livro.dedo.onde === nome; R(ESC, 0, y, W, H - y); R(p ? AZUL : VERDE, 0, y + 1, W, H - y - 1); R(p ? VERDE : '#5f8f85', 0, y + 1, W, 1); noMeio(s, W / 2, y + (H - y - 6 >> 1), CLARO); zona(nome, 0, y, W, H - y, s); };
const moldura = (x, y, w, h, n = 1) => { R(RUBRO, x, y, w, n); R(RUBRO, x, y + h - n, w, n); R(RUBRO, x, y, n, h); R(RUBRO, x + w - n, y, n, h); };
const escolhe = (s, x, y, w, h, sim, nome, rotulo = s) => { R(sim ? RUBRO : AZUL, x, y, w, h); R(sim || livro.dedo && livro.dedo.onde === nome ? CLARO : '#f1ebd9', x + 1, y + 1, w - 2, h - 2); if (sim) moldura(x, y, w, h, 2); if (s) noMeio(cabeEm(s, w - 2), x + w / 2, y + (h - 7 >> 1), ESC); zona(nome, x, y, w, h, rotulo, !!sim); };
function papel(x, y, w, h, m) { redondo('#223532', x, y, w, h); redondo('#4f8076', x + 1, y + 1, w - 2, h - 2); R(FOLHA, x + 2, y + 2, w - 4, h - 5); R('#d9c9a4', x + 2, y + h - 3, w - 4, 1); if (m) { R('#e9dfc6', m - 4, y + 2, 8, h - 5); R('#d3c4a0', m, y + 2, 1, h - 5); } else for (let i = Math.max(0, x) + 6; i < x + w - 8; i += 12) { R('#a48d6a', i, y + 3, 2, 1); R('#7f8a88', i, y - 2, 2, 5); R('#d3d5cb', i, y - 2, 1, 4); } }
const veu = a => { q.globalAlpha = a; R(ESC, 0, 0, W, H); q.globalAlpha = 1; }, etiqueta = (s, x, y) => { redondo('#8fa3a6', x, y, mede(s) + 8, 13); escreveEm(s, x + 4, y + 3, '#26363d'); };
function alto(somSim = true, tagSim = true) { 
  const w = mede('Voltar') + 10, T = seg(); placa(3, T + 3, w, 13); escreveEm('Voltar', 8, T + 6, OSSO); zona('voltar', 0, 0, Math.max(w + 6, L()), T + Math.max(17, L()), 'Voltar'); if (somSim) { iconeSom(); const s = toqueSom(); zona('som', s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0, caladoAgora() ? 'Ligar o som' : 'Desligar o som'); } if (!tagSim) return;
  const g = livro.ganhou, meio = w1 => lado ? W - 24 - w1 : Math.round((W + w - 13 - w1) / 2); if (g) { const s = '+' + g.n, w1 = mede(s) + 21, x = meio(w1); placa(x, T + 3, w1, 13); ronrom(x + 4, T + 5); escreveEm(s, x + 16, T + 6, LUZ_X2); } else if (EXEMPLO) etiqueta('Exemplo', meio(mede('Exemplo') + 8), T + 3);
}
 
function balao(s, cx, y1, max, umaLinha, ponta = cx) {
  const fr = s.match(/[^.?!]+[.?!]/g).flatMap(f => quebra(f.trim(), max)), ls = umaLinha && mede(s) <= max ? [s] : fr.length < 3 && !fr.some(curtaSo) ? fr : quebra(s, max), w = Math.max(...ls.map(mede)) + (umaLinha && ls.length === 1 ? 8 : 12), h = ls.length * 11 + 6, x = Math.max(3, Math.min(W - 3 - w, Math.round(cx - w / 2))), y = Math.round(y1 - h); cx = Math.max(x + 7, Math.min(x + w - 7, Math.round(ponta))); redondo(AZUL, x, y, w, h); redondo(creme(), x + 1, y + 1, w - 2, h - 2); R(VINHO, x + 2, y + h, w - 4, 1);
  [[5, 3], [3, 2], [1, 1]].forEach(([n], i) => { R(AZUL, cx - 1 - (n >> 1) - 1, y + h - 1 + i, n + 2, 1); R(creme(), cx - 1 - (n >> 1), y + h - 1 + i, n, 1); }); R(AZUL, cx - 1, y + h + 2, 1, 1); ls.forEach((l, i) => noMeio(l, x + w / 2, y + 4 + i * 11, ESC));
}

 
function falaNoAlto(y) { const f = livro.fala, g = livro.ganhou, x0 = 50, x1 = W - 28 - (g ? mede('+' + g.n) + 21 : EXEMPLO ? mede('Exemplo') + 8 : 0), k = gato.quadros['sentado-111'], c = ox + M + k.x + k.linhas[0].length - 11, m = mede(f.s) + 8 >> 1; f.visto = true; balao(f.s, Math.max(x0 + m, Math.min(x1 - m, c)), y - 2, x1 - x0 - 8, true, c); }
const falaDele = (max, minY = 0, topo) => { const f = livro.fala; if (!f) return; const k = gato.quadros['sentado-111'], alto = k.y + (gato.novo ? 3 : 0); if (oy + alto - 34 < minY) { if (lado) falaNoAlto(topo); return; } f.visto = true; balao(f.s, ox + M + k.x + k.linhas[0].length - 11, oy + alto - 3, max); };
const porExtenso = n => { const { d: D, m, a, s } = dataDe(n); return a === dataDe(livro.hoje).a ? `${SEMANA[s]}, ${D} ${MESES[m]}` : `${D} ${MESES[m]} ${a}`; };
const area = () => { const cheio = !lado && W <= 160; if (cheio) return { cheio, x: -3, w: W + 6, X: 4, util: W - 8 }; const w = Math.min(lado ? 354 : 176, W - 8), x = Math.round((W - w) / 2); return { cheio, x, w, X: x + 9, util: w - 18 + (lado ? 8 : 0) }; };

 
function grade(x, y, util, k, T) {
  const P = 6, hoje = livro.hoje, cols = Math.min(53, Math.floor((util - 20) / P)), prim = domingo(Math.min(k.primeiro ?? hoje, hoje - (podeMudar(hoje - 1, hoje) && T.sel === hoje - 1 ? 1 : 0))), total = semana(hoje) - semana(prim) + 1, max = Math.max(0, total - cols); T.rola = Math.max(0, Math.min(max, T.rola)); const dom = total <= cols ? prim : domingo(hoje) - 7 * (cols - 1 + T.rola), gx = x + 21; const comeco = Math.min(k.primeiro ?? hoje, hoje); const meses = nomesDosMeses({ dom, cols, comeco, esq: x, x: gx, passo: P, ate: gx + cols * P + 2, nomes: MESES, mede }).map(n => { escreveEm(n.s, n.X, y, MUDO); return n.s; });
  y += 11; for (const s of [1, 3, 5]) escreveEm(SEMANA[s], x, y + s * P - 1, MUDO); const pinta0 = livro.pinta;
  for (let c = 0; c < cols; c++) for (let s = 0; s < 7; s++) {
    const n = dom + c * 7 + s, X = gx + c * P, Y = y + s * P, v = e.dias[n], tem = itensDe(v) > 0, cor = tem ? v.jeito ? JEITOS[v.jeito][2] : SEM_JEITO : null; if (n > hoje) { R('#efe7d2', X, Y, 5, 5); continue; } R(NADA, X, Y, 5, 5);
    if (tem) { const u = pinta0 && pinta0.dia === n ? Math.min(1, Math.max(0, relogio - pinta0.desde - 180) / 420) : 1, h = Math.ceil(5 * u); if (h) R(cor, X, Y + 5 - h, 5, h); if (u === 1 && v.jeito === 'sumido') R(FOLHA, X + 2, Y + 2, 1, 1); } else if (k.folgas.has(n)) { R(FOLGA_COR, X, Y, 5, 5); R(FOLHA, X + 1, Y + 1, 3, 3); }
  }
  const dentroDela = n => n >= dom && n < dom + cols * 7, marcaDia = (n, cor) => { if (!dentroDela(n)) return; const i = n - dom, X = gx + (i / 7 | 0) * P, Y = y + i % 7 * P; for (const [f, o] of [[cor, 2], [FOLHA, 1]]) { R(f, X - o, Y - o, 5 + 2 * o, 1); R(f, X - o, Y + 4 + o, 5 + 2 * o, 1); R(f, X - o, Y - o, 1, 5 + 2 * o); R(f, X + 4 + o, Y - o, 1, 5 + 2 * o); } };
  marcaDia(hoje, RUBRO); if (T.sel && T.sel !== hoje) marcaDia(T.sel, ESC); if (T.sel === hoje) { const i = hoje - dom; R(ESC, gx + (i / 7 | 0) * P - 2, y + i % 7 * P + 7, 9, 1); }
  if (max) { const w = cols * P - 1, l = Math.max(12, Math.round(w * cols / total)); R(NADA, gx, y + 45, w, 2); R(FOLGA_COR, gx + Math.round((w - l) * (1 - T.rola / max)), y + 45, l, 2); }
  livro.grade = { x: gx, y, cols, dom, max, meses, tocado: false }; zona('grade', x, y - 11, util, 57, `Os dias. ${k.total} ${k.total === 1 ? 'anotado' : 'anotados'}`); return y + 47;
}
function placar(x, y, util, k) {
  const n = String(k.n), dias = k.n === 1 ? 'dia seguido' : 'dias seguidos', anot = k.total === 1 ? 'anotado' : 'anotados', recomeca = k.n < 7 && k.maior > k.n, maior = `A maior: ${k.maior} ${k.maior === 1 ? 'dia' : 'dias'}`;
  if (!lado) { const x2 = x + util - mede(anot) - 3; grande(n, x, y, VINHO); escreveEm(dias, x, y + 17, ESC); grande(String(k.total), x2, y, VINHO); escreveEm(anot, x2, y + 17, ESC); if (recomeca) escreveEm(maior, x, y + 28, MUDO); return y + (recomeca ? 36 : 25); }
  let X = x; for (const [a, s] of [[n, dias], [String(k.total), anot]]) { const l = grande(a, X, y, VINHO); escreveEm(s, X + l + 4, y + 4, ESC); X += l + 4 + mede(s) + 18; } if (recomeca && X + mede(maior) < x + util - 84) escreveEm(maior, X, y + 4, MUDO); return y + 18;
}
function legenda(x, y, util) { 
  const J = Object.keys(JEITOS), quadro = (j, X, Y, l, h) => { R(ESC, X, Y, l, h); R(JEITOS[j][2], X + 1, Y + 1, l - 2, h - 2); R(FUNDO1, X + 3, Y + 3, l - 6, h - 6); poeCara(j, X + 3, Y + 3, l - 6, h - 6); };
  if (lado) { const l = Math.min(54, Math.floor((util + 2) / 6) - 2), vao = Math.floor((util - 6 * l) / 5); J.forEach((j, i) => { const X = x + i * (l + Math.min(3, vao)); quadro(j, X, y, l, 30); noMeio(cabeEm(doJeito(j), l + 1), X + l / 2, y + 33, ESC); }); return y + 42; }
  molduras(x, util, 35).forEach(([X, l, tx], i) => { const j = J[i], cor = JEITOS[j][2], Y = y + (i / 3 | 0) * 42; R(ESC, X, Y, l, 41); R(cor, X + 1, Y + 1, l - 2, 39); R(FUNDO1, X + 2, Y + 2, l - 4, 26); poeCara(j, X + 2, Y + 2, l - 4, 26); escreveEm(doJeito(j), tx, Y + 30, Contas.letraSobre(cor, [ESC, '#ffffff'])); }); return y + 83;
}
 
function textoDia(n) {
  const v = e.dias[n], k = resumo(e, livro.hoje), t = [porExtenso(n)]; if (!itensDe(v)) { if (n === livro.hoje) t.push('Por anotar'); else if (k.folgas.has(n)) t.push('Dia de folga', 'Não quebrou', 'a sequência'); else t.push('Sem anotar'); } else { if (v.jeito) t.push(doJeito(v.jeito)); for (const [s, c] of LINHAS) if (v[c]) t.push(v[c] === 'nada' ? `${s}: não fez` : `${s} ${v[c]}`); if (temIda(v)) t.push(contaEscrita(v)); }
  if (conta(v, 't')) t.push('Tentou na areia'); if (v && v.aprontou && v.aprontou !== 'santo') t.push(CURTO[v.aprontou]); return t;
}
function caixaDia(n) { 
  const v = e.dias[n], a = area(), w = a.cheio ? W : 150, x = a.cheio ? 0 : Math.round((W - w) / 2), y1 = H - (a.cheio ? 3 : medir.perto === 1 ? 4 : 8), t = textoDia(n), h = Math.max(67, 7 + t.length * 9), y0 = y1 - h + 1, m = x + 54, c = a.cheio ? 1 : 0, b = L() > 15 ? L() : 15; R('#7b3f38', x, y1 + 1, w, 1); R('#3a5262', x, y0, w, h); R(creme(), m + 1, y0 + 1, x + w - m - 2 + c, h - 2); R(FUNDO1, x + 1 - c, y0 + 1, m - x - 1 + c, h - 2); R(FUNDO2, x + 1 - c, y0 + 1, m - x - 1 + c, 3);
  if (itensDe(v)) poeRosto(v.jeito, x + 1 - c, y1 - 76, 53 + c, 76, 74); else noMeio('?', x + 27, y0 + (h >> 1) - 3, AZUL);
  t.forEach((s, i) => escreveEm(cabeEm(s, x + w - m - 6), m + 3, y0 + (t.length > 6 ? 3 + i * 9 : 4 + i * 10 + (i ? 1 : 0)), i ? ESC : VINHO));
  const ao = medir.perto === 1, by = ao ? y1 - b : y0 - b - 3, x2 = ao ? x + w + 4 : x + w - 2 * b - 1 - c; 
  for (const [i, s] of ['<', '>'].entries()) { const X = x2 + i * (b + 1); placa(X, by, b, b); ['...#', '..##', '.###', '####', '.###', '..##', '...#'].forEach((l, k) => [...l].forEach((p, j) => { if (p === '#') R(OSSO, X + (b - 4 >> 1) + (i ? 3 - j : j), by + (b - 7 >> 1) + k, 1, 1); })); zona('dia:' + s, X, by, b, b, i ? 'Dia seguinte' : 'Dia anterior'); }
  if (podeMudar(n, livro.hoje)) { const s = itensDe(v) && v.guardou ? 'Mudar' : 'Anotar'; if (ao) botao(s, x2, by - b - 4, 2 * b + 1, b, 'anota:' + n); else botao(s, m + 3, by, Math.max(b, x2 - m - 6), b - 1 > 14 ? b : 15, 'anota:' + n); }
}
function telaCal(T) {
  const k = resumo(e, livro.hoje), a = area(), { X, util } = a, sel = T.t === 'dia' ? T.sel : null, tela = seg(), y = tela + 21, curto = H - tela < 270, l = Math.max(17, L()), falta = !feito() && !sel, anota = 'anota:' + livro.hoje; fundo(); alto();
  if (!k.total && !sel) {
    const s = lado ? ['Um quadradinho por dia.', 'O primeiro é o de hoje.'] : quebra('Um quadradinho por dia. O primeiro é o de hoje.', util), alt = 14 + 9 + 64 + s.length * 11 + (lado ? 8 : l + 10); papel(a.x, y, a.w, alt); let Y = y + 8; escreveEm(cabeEm(`O diário ${genero('do', 'da')} ${NOMES[id]}`, util), X, Y, VINHO); Y = grade(X, Y + 14, util, k, T) + 1; s.forEach((c, i) => escreveEm(c, X, Y + i * 11, ESC)); Y += s.length * 11; if (lado) { botao('Anotar hoje', X + util - 98, Y - 19, 90, 17, medir.perto ? null : anota); if (medir.perto) zona(anota, X + util - 98, Y - 19, 90, l, 'Anotar hoje'); } else botao('Anotar hoje', X, Y + 1, util, l, anota); return falaDele(lado ? 150 : 118, y + alt, y);
  }
  const topo = lado ? 9 : curto ? 5 : 7, vao = lado ? 5 : curto ? 3 : 4, corpo = topo + (lado ? 18 : k.n < 7 && k.maior > k.n ? 36 : 25) + vao + 58, leg = lado || !sel && !livro.fala, inteira = 87 + (curto ? 0 : 1), alt = corpo + (lado ? 49 : !leg ? 4 : livro.desdobra && !quieto ? 4 + Math.round((inteira - 4) * Math.min(1, (relogio - livro.desdobra) / 240)) : inteira); papel(a.x, y, a.w, alt); let Y = placar(X, y + topo, util, k) + vao; Y = grade(X, Y, util, k, T); if (leg) recorta(0, y, W, alt - 3, () => legenda(X, y + corpo + (lado ? 2 : 1), util)); 
  if (falta) { if (lado) { const Y1 = y + topo + 16; botao('Anotar hoje', X + util - 82, Y1 - 17, 74, 17, medir.perto ? null : anota); if (medir.perto) zona(anota, X + util - 82, Y1 - l, 74, l, 'Anotar hoje'); } else { const w = a.cheio ? util : 122, k = gato.quadros['sentado-111'], pe = oy + k.y + k.linhas.length + 1; if (H - 5 - l >= pe + 1) botao('Anotar hoje', a.cheio ? X : Math.round((W - w) / 2), H - 5 - l, w, l, anota); else barraNoPe('Anotar hoje', Math.min(pe, H - l), anota); } } 
  if (sel) caixaDia(sel); else falaDele(lado ? 150 : 118, y + alt, y);
}
 
const abas = (x, T) => { ['ontem', 'hoje'].forEach((s, i) => { const X = x + i * 37, sim = T.dia === livro.hoje - 1 + i, t = seg(); R(ESC, X, t + 2, 36, 15); R(sim ? CLARO : '#6d5f5c', X + 1, t + 3, 34, 13); noMeio(maiuscula(s), X + 18, t + 6, sim ? ESC : OSSO); zona('quando:' + s, X, 0, 36, t + Math.max(17, L()), maiuscula(s), sim); }); };
const comIdas = T => ({ ...T.r, ...(e.dias[T.dia] && e.dias[T.dia].idas ? { idas: e.dias[T.dia].idas } : {}) });
function rodape(x, y, w, h, T) {
  const r = comIdas(T), n = itensDe(r), deu = (e.dias[T.dia] || {}).pago || 0, falta = Math.max(0, vale(r) - deu), s = EXEMPLO || falta || !deu ? '+' + (EXEMPLO ? vale(r) : falta) : 'Já veio'; R(FRACO, x, y, w, 1); ronrom(x + 1, y + 5, !falta); escreveEm(s, x + 14, y + 5, falta ? ESC : MUDO); for (let i = 0; i < 5; i++) R(n > i ? OURO2 : '#d8cfb6', x + 1 + i * 8, y + 16, 7, 3);
  if (n) botao('Guardar', x + w - 74, y + 3, 74, h, 'guardar'); else { R('#d9d2be', x + w - 74, y + 3, 74, h); noMeio('Guardar', x + w - 37, y + 3 + (h - 7 >> 1), '#8d8f86'); }
}
function idasNoForm(x, y, w, h, v, largo) { R(RUBRO, x, y, w, h); R(CLARO, x + 2, y + 2, w - 4, h - 4); if (largo) return noMeio('Hoje: ' + contaEscrita(v), x + w / 2, y + (h - 7 >> 1), ESC); const t = y + (h - 9 >> 1), p = n => n > 9 ? '9+' : String(n); icone(GOTA, x + 3, t, COR_ICO); escreveEm(p(conta(v, 'x')), x + 11, t + 1, ESC); icone(MONTE, x + 19, t, COR_ICO); escreveEm(p(conta(v, 'c')), x + 29, t + 1, ESC); }
const molduras = (x, w, lado) => Contas.trincas(Object.keys(JEITOS).map(j => mede(doJeito(j))), x, w, lado);
function telaAnotar(T) {
  fundo(); veu(.4); const duas = lado && W >= 370; alto(!!lado, !!lado); if (medir.perto === 1) return anotarDePerto(T); if (duas) return anotarLargo(T); const a = area(), w = a.cheio ? W - 6 : 146, x = a.cheio ? 3 : Math.round((W - w) / 2), y0 = seg() + (H < 262 ? 19 : 21), l0 = Math.max(15, L()), g = Math.max(17, L()), sobra = H - 4 - y0 - (4 + 11 + 2 * 34 + 2 + 9 + 4 * l0 + 1 + l0 + 3 + l0 + 3 + 3 + g + 3), duasLinhas = sobra >= 13, F0 = 24 + Math.max(0, Math.min(5, sobra - 13 >> 1)), l = l0 + Math.max(0, Math.min(2, Math.floor((sobra - 13 - 2 * (F0 - 24)) / 6))), l1 = Math.floor((w - 2) * .29), justo = molduras(x, w, l1)[0][0] < x, quadros = justo ? molduras(x - 2, w + 4, l1) : molduras(x, w, l1), F = F0 + (justo ? Math.max(0, Math.min(4, sobra - 13 - 2 * (F0 - 24) - 6 * (l - l0) >> 1)) : 0), r = T.r; 
  abas(a.cheio ? 56 : x + 60, T); papel(a.cheio ? -3 : x - 4, y0, a.cheio ? W + 6 : w + 8, H - y0 - (a.cheio ? 3 : 4)); let y = y0 + (H < 262 ? 4 : 5), olho = null; const per = genero('Como ele estava?', 'Como ela estava?'); if (livro.fala); else if (escreveEm(per, x + 1, y, VINHO), duasLinhas) escreveEm(porExtenso(T.dia), x + 1, y + 12, MUDO); else if (mede(per) + mede(porExtenso(T.dia)) + 6 < w) escreveEm(porExtenso(T.dia), x + w - 1 - mede(porExtenso(T.dia)), y, MUDO); y += duasLinhas ? 24 - (F > F0) : 11;
  Object.keys(JEITOS).forEach((j, i) => { const c = i % 3, [X, cw, tx] = quadros[i], Y = y + (i / 3 | 0) * (F + 10), sim = r.jeito === j; R(ESC, X, Y, cw, F + 11); R(sim ? VINHO : AZUL, X + 1, Y + 1, cw - 2, F + 9); R(FUNDO1, X + 1, Y + 1, cw - 2, F - 2); poeCara(j, X + 2, Y + 1, cw - 4, F - 2); if (sim) olho = [X + cw / 2, Y]; escreveEm(doJeito(j), tx, Y + F, CLARO); zona('r:jeito:' + j, c ? X : x - 3, Y, c === 1 ? cw - 1 : c ? x + w + 3 - X : X + cw + 2 - x, F + 10, doJeito(j), sim); }); if (olho) { const i = Object.keys(JEITOS).indexOf(r.jeito); moldura(quadros[i][0], olho[1], quadros[i][1], F + 11, 1); }
  y += 2 * (F + 10) + 2; const cw = Math.floor((w - 4) / 3), cx = i => x + i * (cw + 2), v = comIdas(T); LINHAS.forEach(([n, k], i) => { noMeio(n, cx(i) + cw / 2, y, VINHO); OPCOES.forEach((o, j) => escolhe(o, cx(i), y + 9 + j * l, cw, l, r[k] === o, `r:${k}:${o}`, `${n}: ${o}`)); });
  y += 9 + 4 * l + 1; botao('Tudo igual', cx(0), y, 2 * cw + 2, l, 'igual'); if (temIda(v)) idasNoForm(cx(2), y, cw, l, v); else escolhe('não fez', cx(2), y, cw, l, r.areia === 'nada', 'r:areia:nada', 'Areia: não fez');
  y += l + 3; escolhe(!r.aprontou ? 'Aprontou?' : r.aprontou === 'santo' ? 'Aprontou: nada' : maiuscula(APRONTOS[r.aprontou]), x, y, w, l, !!r.aprontou, 'lista', 'Aprontou? ' + (r.aprontou ? APRONTOS[r.aprontou] : '')); y += l + 3; rodape(x, H - 7 - g - 3, w, g, T); if (H - 10 - g < y) livro.ruins.push('form passou do fim ' + (y - H + 10 + g)); if (livro.fala && olho) balao(livro.fala.s, olho[0], olho[1] - 3, 119, true); else if (livro.fala) balao(livro.fala.s, W / 2, y0 + 20, 119, true); if (livro.fala) livro.fala.visto = true;
}
 
function anotarDePerto(T) {
  const r = T.r, v = comIdas(T), l = L(), w = Math.min(386, W - 8), x = Math.round((W - w) / 2), y0 = seg() + l + 2, yb = H - 11 - l, xe = x + 8, wd = w - 22, J = { y0: y0 + 3, y1: yb }, V = J.y1 - J.y0, f = Math.max(40, Math.min(70, Math.round(V - 34 - l * 1.8))), alt = 34 + f + 4 * (l + 3) + 3 + 14 + 2 * (l + 2) + 3, sobra = Math.max(0, alt - V); T.rola = Math.max(0, Math.min(sobra, T.rola || 0)); livro.form = { janela: J, sobra };
  papel(x, y0, w, H - y0 - 4); q.save(); q.beginPath(); q.rect(x + 2, J.y0, w - 4, V); q.clip(); livro.corte = J; let y = J.y0 + 3 - T.rola, olho = null; const data = porExtenso(T.dia); escreveEm(genero('Como ele estava?', 'Como ela estava?'), xe, y, VINHO); escreveEm(data, xe + wd - mede(data), y, MUDO); y += 13;
  const fw = Math.floor((wd - 10) / 6); Object.keys(JEITOS).forEach((j, i) => { const X = xe + i * (fw + 2), sim = r.jeito === j; R(sim ? RUBRO : AZUL, X, y, fw, f); R(FUNDO1, X + 1, y + 1, fw - 2, f - 2); poeRosto(j, X + 1, y + 1, fw - 2, f - 2); if (sim) { moldura(X, y, fw, f, 2); olho = X + (fw >> 1); } noMeio(cabeEm(doJeito(j), fw + 2), X + fw / 2, y + f + 3, sim ? VINHO : ESC); zona('r:jeito:' + j, X, y, fw, f + 12, doJeito(j), sim); }); y += f + 17;
  const lw = 44, bw = Math.floor((wd - lw - 6) / 4); LINHAS.forEach(([n, k]) => { escreveEm(n, xe, y + (l - 7 >> 1), VINHO); OPCOES.forEach((o, j) => escolhe(o, xe + lw + j * (bw + 2), y, bw, l, r[k] === o, `r:${k}:${o}`, `${n}: ${o}`)); y += l + 3; });
  if (temIda(v)) idasNoForm(xe + lw, y, 4 * bw + 6, l, v, true); else escolhe('não fez nada', xe + lw, y, 4 * bw + 6, l, r.areia === 'nada', 'r:areia:nada', 'Areia: não fez nada'); y += l + 6; 
  escreveEm('Aprontou?', xe, y, VINHO); y += 11; for (const f1 of [['derrubou', 'vomitou', 'santo'], ['miou', 'nadinha', 'teclado', 'roubou']]) { const folga = (wd - 2 * (f1.length - 1) - f1.reduce((s, k) => s + mede(APRONTOS[k]), 0)) / f1.length; let X = xe; f1.forEach((k, i) => { const c = i === f1.length - 1 ? xe + wd - X : Math.round(mede(APRONTOS[k]) + folga); escolhe(APRONTOS[k], X, y, c, l, r.aprontou === k, 'r:aprontou:' + k, 'Aprontou: ' + APRONTOS[k]); X += c + 2; }); y += l + 2; }
  livro.corte = null; q.restore(); pintaRolo({ x, w, janela: J, sobra }, FOLHA, T.rola);
  ['ontem', 'hoje'].forEach((s, i) => escolhe(maiuscula(s), xe + i * 48, yb + 3, 46, l, T.dia === livro.hoje - 1 + i, 'quando:' + s)); R(FRACO, x + 3, yb, w - 6, 1); rodape(xe + 106, yb, wd - 106, l, T); botao('Tudo igual', xe + wd - 154, yb + 3, 76, l, 'igual'); 
  if (livro.fala) { const g = mede(livro.fala.s) + 8 >> 1, c = olho || W >> 1; balao(livro.fala.s, Math.max(50 + g, Math.min(W - 78 - g, c)), y0 - 2, 300, true, c); livro.fala.visto = true; }
}
 
function rolaForm(n, modo) { if (!livro || livro.indo || livro.dedo || topoDe().t !== 'anotar' || !livro.form || medir.perto !== 1) return false; const T = topoDe(), { sobra, janela: J } = livro.form; T.rola = Math.max(0, Math.min(sobra, modo === 'ponta' ? n < 0 ? 0 : sobra : (T.rola || 0) + n * (modo === 'pagina' ? J.y1 - J.y0 - 30 : 1))); sujo = true; return true; }
 
function mostraZona(nome) { const k = livro && livro.zonas.find(k => k.nome === nome); if (!k || !k.real || !livro.form) return; const { janela: J, sobra } = livro.form, T = topoDe(), [a, b] = k.real, sobe = J.y0 + 18 - a, desce = b - J.y1 + 16; T.rola = Math.max(0, Math.min(sobra, (T.rola || 0) + (sobe > 0 ? -sobe : desce > 0 ? desce : 0))); sujo = true; }
function anotarLargo(T) {
  const r = T.r, v = comIdas(T), t = seg(), F0 = Math.round((W - 386) / 2), x = F0, w = 386, y0 = t + 21, xe = x + 8, m = xe + 175, xd = m + 9, wd = x + w - 8 - xd, l = Math.max(17, L()), per = genero('Como ele estava?', 'Como ela estava?'); abas(48, T); papel(x, y0, w, H - y0 - 4, m); let y = y0 + 8, olho = null; if (!livro.fala) { escreveEm(per, xe, y, VINHO); escreveEm(porExtenso(T.dia), xe, y + 12, MUDO); } y = Math.min(y + 42, H - 4 - 6 - 160 - 2); const A = Math.min(82, H - 8 - y >> 1), f = A - 16;
  Object.keys(JEITOS).forEach((j, i) => { const X = xe + i % 3 * 56, Y = y + (i / 3 | 0) * A, sim = r.jeito === j; R(sim ? RUBRO : AZUL, X, Y, 54, f); R(FUNDO1, X + 1, Y + 1, 52, f - 2); poeRosto(j, X + 1, Y + 1, 52, f - 2); if (sim) { moldura(X, Y, 54, f, 2); olho = [X + 27, Y]; } noMeio(doJeito(j), X + 27, Y + f + 3, sim ? VINHO : ESC); zona('r:jeito:' + j, X, Y, 54, f + 12, doJeito(j), sim); });
  y = y0 + 8; const lw = 38, bw = Math.floor((wd - lw - 6) / 4); LINHAS.forEach(([n, k]) => { escreveEm(n, xd, y + 5, VINHO); OPCOES.forEach((o, j) => escolhe(o, xd + lw + j * (bw + 2), y, bw, l, r[k] === o, `r:${k}:${o}`, `${n}: ${o}`)); y += l + 3; });
  if (temIda(v)) idasNoForm(xd + lw, y, 4 * bw + 6, l, v, true); else escolhe('não fez nada', xd + lw, y, 4 * bw + 6, l, r.areia === 'nada', 'r:areia:nada', 'Areia: não fez nada'); y += l + 5; botao('Tudo igual', xd, y, wd, l, 'igual'); y += l + 8; const g = Math.max(17, L()), yr = H - 7 - g - 4;
  if (y + 11 + 3 * (l + 2) <= yr) { escreveEm('Aprontou?', xd, y, VINHO); y += 11; for (const f1 of [['derrubou', 'vomitou', 'santo'], ['miou', 'nadinha'], ['teclado', 'roubou']]) { const larg0 = f1.reduce((s, k) => s + mede(APRONTOS[k]), 0), sobra = (wd - 2 * (f1.length - 1) - larg0) / f1.length; let X = xd; f1.forEach((k, i) => { const c = i === f1.length - 1 ? xd + wd - X : Math.round(mede(APRONTOS[k]) + sobra); escolhe(APRONTOS[k], X, y, c, l, r.aprontou === k, 'r:aprontou:' + k, 'Aprontou: ' + APRONTOS[k]); X += c + 2; }); y += l + 2; } }
  else escolhe(r.aprontou ? 'Aprontou: ' + APRONTOS[r.aprontou] : 'Aprontou?', xd, y, wd, l, !!r.aprontou, 'lista'); rodape(xd, yr, wd, g, T); if (livro.fala) balao(livro.fala.s, olho ? olho[0] : xe + 84, (olho ? olho[1] : y0 + 50) - 3, 130), livro.fala.visto = true;
}
function telaLista(T) {
  fundo(); veu(.4); alto(false, false); const r = livro.pilha.at(-2).r, a = area(), dois = medir.perto === 1 ? 2 : 1, cw = Math.min(a.util, 140), w = cw * dois + (dois - 1) * 4, x = Math.round((W - w) / 2), y = seg() + Math.max(21, L() + 2), l = Math.max(18, L()), h = 24 + Math.ceil(7 / dois) * (l + 3); papel(a.cheio ? a.x : x - 8, y, a.cheio ? a.w : w + 16, h); escreveEm('Aprontou?', x, y + 9, VINHO); Object.keys(APRONTOS).forEach((k, i) => escolhe(APRONTOS[k], x + i % dois * (cw + 4), y + 21 + (i / dois | 0) * (l + 3), cw, l, r.aprontou === k, 'r:aprontou:' + k));
}
 
function telaPainel() {
  fundo(); alto(); const v = e.dias[livro.hoje], n = temIda(v), ult = v && v.idas && v.idas.at(-1), w = 128, x = lado ? Math.min(W - w - 3, 247 + (W - 394 >> 1)) : Math.round((W - w) / 2), y = seg() + (lado ? 26 : 21), X = x + 5, l = Math.max(16, L()), h = 103 + 2 * l + 8; redondo('#223532', x, y, w, h); redondo('#4f8076', x + 1, y + 1, w - 2, h - 2); R(FOLHA, x + 2, y + 2, w - 4, h - 4); escreveEm('Areia', X, y + 7, VINHO);
  [['x', 'Xixi', GOTA], ['c', 'Cocô', MONTE]].forEach(([t, s, ic], i) => { const B = X + i * 60, Y = y + 18, p = livro.dedo && livro.dedo.onde === t; R(VINHO, B, Y + 41, 58, 1); R(ESC, B, Y, 58, 41); R(p ? AZUL : VERDE, B + 1, Y + 1, 56, 39); q.save(); q.translate(B + 6, Y + 6); q.scale(2, 2); icone(ic, 0, 0, COR_ICO); q.restore(); grande(String(conta(v, t)), B + 31, Y + 8, CLARO); noMeio(s, B + 29, Y + 29, CLARO); zona(t, B, Y, 58, 41, `${s}: ${conta(v, t)}. Marcar mais um`); });
  escreveEm(n ? `Hoje: ${contaEscrita(v)}.` : 'Hoje: nada ainda.', X, y + 65, ESC); if (ult) escreveEm(`${ult[0] === 't' ? 'Tentou' : 'Último'} às ${ult[1] / 60 | 0}h${String(ult[1] % 60).padStart(2, '0')}.`, X, y + 76, MUDO);
  if (ult) botao('Desfazer', X, y + 90, 58, l, 'desfazer', false, 'Desfazer a última marca'); else { R('#d9d2be', X, y + 90, 58, l); noMeio('Desfazer', X + 29, y + 90 + (l - 7 >> 1), '#8d8f86'); } botao('Pronto', X + 60, y + 90, 58, l, 'pronto'); R(FRACO, X, y + 96 + l, w - 10, 1); escolhe('Tentou e nada saiu', X, y + 102 + l, w - 10, l, false, 'tentou'); falaDele(118, y + h);
}
 
const FECHA = 90, CHEGA = 7 * FECHA + 120, QUEDA = 280;
function presenteFechado(x, y) { const w = 42, h = 30, Y = y + 14; R(ESC, x + 2, Y, w - 4, h); R('#c98a4a', x + 3, Y + 1, w - 6, h - 2); R('#b27a3a', x + 3, Y + 1, w - 6, 5); R('#a86f34', x + 3, Y + h - 5, w - 6, 4); R(ESC, x, Y - 6, w, 9); R('#dda45f', x + 1, Y - 5, w - 2, 7); R('#e8b878', x + 1, Y - 5, w - 2, 1); const c = x + (w >> 1) - 3; R('#b9553f', c, Y - 5, 6, h + 4); R('#dc5f4b', c, Y - 5, 2, h + 4); R(ESC, x, Y + 3, w, 0); for (const [a, k] of [[-1, 1], [1, 0]]) { const X = c + (k ? -9 : 6); R(ESC, X, Y - 13, 9, 7); R('#dc5f4b', X + 1, Y - 12, 7, 5); R('#8c3a2c', X + (k ? 5 : 2), Y - 11, 2, 3); } R(ESC, c, Y - 12, 6, 7); R('#dc5f4b', c + 1, Y - 11, 4, 5); }
function telaSete(T) {
  const u = quieto ? 1e6 : relogio - T.desde, w = 122, l = Math.max(17, L()), h = 103 + l, x = lado ? Math.max(3, lado.x - 140) : Math.round((W - w) / 2), y = seg() + (lado ? 40 : 21); fundo(); veu(.3); alto(); papel(x, y, w, h); const n = grande(String(T.n), x + 7, y + 10, VINHO); escreveEm('dias seguidos', x + 7 + n + 5, y + 14, ESC);
  for (let i = 0; i < 7; i++) { const X = x + 7 + i * 16, sim = u >= i * FECHA, ouro = i === 6, pula = sim && u < i * FECHA + 90 ? 1 : 0; redondo(sim ? ouro ? OURO2 : '#3d6b68' : NADA, X, y + 30 - pula, 13, 13); if (sim) PATA.forEach((m, j) => [...m].forEach((c, k) => { if (c === '#') R(ouro ? ESC : CLARO, X + 3 + k, y + 33 + j - pula, 1, 1); })); }
  R(FRACO, x + 7, y + 49, w - 14, 1); const c = u - CHEGA; if (c >= 0) { const p = Math.min(1, c / QUEDA); recorta(x + 2, y + 50, w - 4, h - 53, () => presenteFechado(x + 9, y + 57 - Math.round(50 * (1 - p * p)))); if (!T.pousou && p === 1) { T.pousou = true; som.chega(); } }
  if (c >= QUEDA) { escreveEm('Chegou um', x + 60, y + 58, ESC); escreveEm('Presente.', x + 60, y + 69, ESC); botao('Abrir', x + 60, y + 84, 54, l, 'abrir'); } if (livro.fala) caixa({ alt: 1, frase: livro.fala.s, letras: 99, rosto: { cara: 'contente', olhos: 1, boca: 0, esq: '1', dir: '1' } }), livro.fala.visto = true;
}
 
const AVISO_AREIA = 'Gato que não faz xixi precisa de veterinária hoje.';
function telaAviso(T) {
  fundo(); veu(.72); const w = lado ? 190 : 122, x = Math.round((W - w) / 2), ts = quebra(T.tentou ? 'Areia: tentou e não saiu nada' : 'Areia: não fez nada', w - 20), ls = quebra(AVISO_AREIA, w - 20), b = Math.max(19, L()), t0 = 19 + ts.length * 11, h = t0 + 11 + ls.length * 13 + b, y = Math.round((H - h) / 2) - 8; redondo('#26363d', x, y, w, h); redondo(FOLHA, x + 1, y + 1, w - 2, h - 2); ts.forEach((s, i) => escreveEm(s, x + 10, y + 11 + i * 11, MUDO)); ls.forEach((s, i) => escreveEm(s, x + 10, y + t0 + i * 13, ESC)); botao('Entendi', x + 10, y + h - 11 - b, w - 20, b, 'entendi'); etiqueta('Texto provisório', Math.round(W / 2 - mede('Texto provisório') / 2 - 4), y + h + 10);
}
 
function telaConvite() {
  fundo(); alto(); const w = lado ? 190 : Math.min(150, W - 8), x = Math.round((W - w) / 2), y = seg() + 21, l = Math.max(17, L()), tem = !!meu, ls = [...quebra('O diário é para gato de verdade.', w - 16), '', ...quebra(tem ? `O ${ELA.meu ? 'da' : 'do'} ${NOMES.meu} está aqui.` : 'Monte o seu e conte o dia dele aqui.', w - 16)], h = 24 + ls.length * 11 + l; papel(x, y, w, h); let Y = y + 10; for (const s of ls) { escreveEm(s, x + 8, Y, ESC); Y += s ? 11 : 5; } botao(tem ? ELA.meu ? 'Ficar com ela' : 'Ficar com ele' : 'Montar o meu gato', x + 8, y + h - 9 - l, w - 16, l, tem ? 'ir' : 'montar');
}
const DESENHA = { cal: telaCal, dia: telaCal, anotar: telaAnotar, lista: telaLista, painel: telaPainel, sete: telaSete, aviso: telaAviso, convite: telaConvite };

 
const ALTURA = { cal: 254, painel: 262 };
function passoLivro(t) {
  const l = livro, hora = horaAgora(), n = hojeAgora(); if (n !== l.hoje) { 
    l.hoje = n; sujo = true; for (const T of l.pilha) if (T.t === 'anotar' && !podeMudar(T.dia, n)) { T.dia = n; T.r = respostas(n); } }
  const T = topoDe(), aoLado = !!lado, some = T.t === 'dia' || T.t === 'aviso' || T.t === 'sete', k = some ? 'vazia' : 'comEle', S = l.salas[k] ||= Cena(SALA, some ? null : gato, RONROM), p = t % 3700, olho = quieto ? 1 : p < 70 || p >= 170 && p < 240 ? 2 : p < 170 ? 3 : 1;
  const E = S.estado({ hora, t: t / 1000, quieto, pote: regras.e.pote, frente: some, ...moveis(), cai: null, ...(some ? {} : { quadro: `sentado-1${olho}1` }), lugar: null }); som.quarto(hora, E, t); escuro = Math.max(0, Math.min(1, (E.L.expo - .42) / .58));
  if (l.fala) { if (l.fala.visto && !l.fala.soou) { l.fala.soou = true; som.chama(vozDe(id), l.fala.s); $('lido').textContent = l.fala.s; } if (T.t !== 'sete' && t - l.fala.desde > 3600) { l.fala = null; if (T.t === 'cal') l.desdobra = t; sujo = true; } } if (l.desdobra && t - l.desdobra > 260) { l.desdobra = 0; sujo = true; } if (l.ganhou && t - l.ganhou.desde > 2400) { l.ganhou = null; sujo = true; } if (l.pinta && t - l.pinta.desde > 700) { l.pinta = null; sujo = true; }
  const anima = (l.pinta || l.desdobra) && !quieto && t || T.t === 'sete' && t - T.desde < 1500 && t, chave = k + E.chave, nova = ['livro', T.t, anima, l.dedo && l.dedo.onde, dedo && dedo.join(), caladoAgora(), l.indo].join(); if (chave !== l.feita) { l.feita = chave; img.data.set(S.pinta(E)); pq.putImageData(img, 0, 0); sujo = true; } if (nova === antes && !sujo) return; antes = nova; sujo = false; antesSala = '';
  const pe = gato.quadros['sentado-111'].y; oy = aoLado ? Math.min(0, oyBase) : T.t === 'painel' ? Math.max(H - 262, seg() + 21 + 111 + 2 * Math.max(16, L()) + 34 - pe) : T.t === 'cal' || T.t === 'dia' ? H - ALTURA.cal + (T.t === 'cal' && !Object.keys(e.dias).length ? 5 : 0) : T.t === 'sete' ? Math.min(oyBase, H - 320) : T.t === 'convite' ? H - 262 : oyBase;
  l.zonas = []; l.form = null; q = qCena; DESENHA[T.t](T); if (dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; } mostra(); poeZonas();
}
function poeZonas() { 
  const l = livro, c = $('blivro'), nomes = l.zonas.map(k => k.nome).join(); $('bsom').hidden = true; if (nomes !== l.nomes) { const foco = [...c.children].indexOf(document.activeElement), era = foco < 0 ? null : c.children[foco].dataset.zona; l.nomes = nomes; c.replaceChildren(...l.zonas.map(k => { const b = document.createElement('button'); b.dataset.zona = k.nome; b.onclick = () => fazLivro(k.nome); b.onfocus = () => mostraZona(k.nome); return b; })); if (era) { const b = [...c.children].find(b => b.dataset.zona === era); if (b) b.focus(); } } 
  l.zonas.forEach((k, i) => { const b = c.children[i]; b.setAttribute('aria-label', k.rotulo); if (k.sim !== undefined) b.setAttribute('aria-pressed', String(k.sim)); poeEmCima(b, k); });
}
 
const naZona = p => { const k = livro.zonas.find(r => !r.fora && dentro(r, p.x, p.y)); return k ? k.nome : null; };
function apertaLivro(ev, p) { if (livro.dedo || livro.indo) return; const o = naZona(p), T = topoDe(); livro.dedo = { id: ev.pointerId, onde: o, x: p.x, y: p.y, rola: T.rola || 0, andou: false }; sujo = true; }
function arrastaLivro(ev) { const o = livro.dedo; if (!o || ev.pointerId !== o.id) return; const p = pontos(ev); if (livro.form && topoDe().t === 'anotar') { if (Math.abs(p.y - o.y) * z / d > 8 && !o.andou) { o.andou = true; o.onde = null; o.y = p.y; } if (o.andou) { topoDe().rola = Math.max(0, Math.min(livro.form.sobra, o.rola + Math.round(o.y - p.y))); sujo = true; } return; } if (topoDe().t !== 'anotar' && Math.hypot(p.x - o.x, p.y - o.y) * z / d > 10) o.andou = true; if (o.onde === 'grade' && o.andou) { topoDe().rola = Math.max(0, Math.min(livro.grade.max, o.rola + Math.round((p.x - o.x) / 6))); sujo = true; } }
function soltaLivro(ev) { const o = livro.dedo; if (!o || ev.pointerId !== o.id) return; livro.dedo = null; sujo = true; const p = pontos(ev); if (ev.type === 'pointerup' && !o.andou && o.onde && naZona(p) === o.onde) fazLivro(o.onde, p); }
return { temDiario, lugarAreia, toqueAreia, vesteDiario, doDiario, pintaDiario, noToqueDiario, toqueFolhinha, botoesDiario, abreLivro, passoLivro, apertaLivro, arrastaLivro, soltaLivro, rolaForm, popLivro, voltaDoLivro, zeraDiario, sustoDe, carinhaDaParede, folhinhaDe: folhinha, diaDaFolhinha: hojeAgora };
})();
