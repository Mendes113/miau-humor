Object.assign(RONROM.base, PECASCASA.base); Object.assign(RONROM.pecas, PECASCASA.pecas); Object.assign(RONROM.cartoes, PECASCASA.cartoes); Object.assign(COR, PECASCASA.base);
for (const t of [PAREDES, TAPETES]) Object.setPrototypeOf(t, null); 
let deProva = null, semNoQuarto = []; 
 
let chuvaPedida = null; 
const chove = () => deProva ? !!deProva.chuva : chuvaPedida ?? (GRAVAR ? false : choveEm(agoraMesmo()));
 
function contaDaChuva() { if (!chove()) return false; const hoje = new Date(agoraMesmo()).toDateString(), ja = le('jogo-chuva') === hoje; poeEm('jogo-chuva', hoje); return !ja || sorte() < 1 / 3; }
 
const DISCOS = [
  { id: 'casa', nome: 'A música da casa' }, 
 
];
const DISCO = 'jogo-disco'; let disco = null;
 
function preparaCasa() {
  if (busca.has('chuva')) chuvaPedida = busca.get('chuva') !== '0'; Detalhes.prepara();
  const g = le(DISCO); disco = g === '' ? null : DISCOS.find(x => x.id === g) || DISCOS[0]; som.disco(disco);
}
 
const gira = () => deProva ? deProva.disco !== false : !!disco && !Sons.mudo();
function trocaDisco() {
  if (disco && Sons.mudo()) trocaSom(); else { disco = disco ? DISCOS[DISCOS.indexOf(disco) + 1] || null : DISCOS[0]; if (disco && Sons.mudo()) trocaSom(); som.disco(disco, true); }
  poeEm(DISCO, disco ? disco.id : ''); $('lido').textContent = disco ? disco.nome : 'Música parada'; sujo = true;
}
const alargado = (x0, y0, x1, y1) => { const l = Math.ceil(44 * d / z), w = Math.max(l, x1 - x0), h = Math.max(l, y1 - y0), [cx, cy] = emCena((x0 + x1) / 2, (y0 + y1) / 2); return { x0: Math.round(cx - w / 2), y0: Math.round(cy - h / 2), x1: Math.round(cx - w / 2) + w, y1: Math.round(cy - h / 2) + h }; };
const toqueDisco = () => alargado(94, 143, 113, 168), toqueRadio = () => prontas().includes('prateleira') ? alargado(83, 97, 96, 106) : alargado(17, 53, 31, 62);
const botaoDisco = () => { const b = $('bdisco'); poeEmCima(b, toqueDisco()); b.setAttribute('aria-pressed', String(gira())); b.setAttribute('aria-label', 'Toca-discos'); };
function noToqueDaCasa(p) { 
  if (!v || noQuarto(p) || naFala(p)) return null; if (temPassaro() && dentro(alargado(72, 63, 89, 80), p.x, p.y)) return 'passaro'; return dentro(toqueDisco(), p.x, p.y) || dentro(toqueRadio(), p.x, p.y) ? 'disco' : TelaAv.naJanela(p) ? 'janela' : coisaEm(p);
}
 
const COISAS = {
  abajur: { zona: [112, 126, 130, 160], nome: 'Abajur', fala: 'Apaga não. Eu tava vendo.' }, bolinha: { zona: [101, 225, 111, 236], nome: 'Bolinha', fala: 'Ela rolou sozinha. Acontece.' },
  planta: { zona: [0, 104, 56, 130], nome: 'Planta', fala: 'Essa planta já estava assim.' }, janela: { zona: [70, 24, 109, 111], nome: 'Janela', fala: 'A janela é minha televisão.' },
  sofa: { zona: [0, 130, 41, 200], nome: 'Sofá', fala: 'Esse lado do sofá é meu. O outro também.' },
};
let luzMao = null; const mexido = { planta: -1e9, bolinha: -1e9 }; 
 
const naBola = p => { if (!v || flagra || TelaAv.atras() || naFala(p) || noQuarto(p) === 'gato') return false; const l = Math.max(16, Math.ceil(44 * d / z)), livre = !(casa.e.chao[0] && prontas().includes('caminha')); return dentro({ x0: livre ? Math.min(99, 114 - l) : 99, y0: 237 - l, x1: 114, y1: 237 }, p.qx, p.qy); };
function coisaEm(p) {
  if (flagra || TelaAv.atras()) return null; const tem = prontas(), na = (n, r) => n !== 'comedouro' && dentro(r, p.qx, p.qy), { pecas } = window.quartoTem(); if (tem.some(n => n !== 'manta' && pecas[n] && na(n, pecas[n]))) return null;
  for (const k in COISAS) { const [a, b, c, e] = COISAS[k].zona; if (k === 'abajur' || k === 'bolinha' ? dentro(alargado(a, b, c, e), p.x, p.y) : dentro({ x0: a, y0: b, x1: c, y1: e }, p.qx, p.qy)) return k; }
  return p.qx >= 41 && p.qx < 58 && p.qy >= 130 && p.qy < 150 ? 'planta' : null;
}
const acesoPelaHora = () => sala.estado({ hora: horaAgora(), chuva: chove() }).ab > .5;
function fazCoisa(k) {
  if (k === 'bolinha' && (Andar.longe() || Andar.naPortaLonge())) { mexido[k] = relogio; sujo = true; return Andar.chama(); } 
  if (k === 'abajur') { const hora = acesoPelaHora(), quer = !(luzMao === null ? hora : luzMao); luzMao = quer === hora ? null : +quer; Escuro.mao(quer); $('lido').textContent = quer ? 'Abajur aceso' : 'Abajur apagado'; }
  else if (k === 'planta' || k === 'bolinha') { mexido[k] = relogio; if (k === 'planta' && Sons.ligado) som.pano(); } else { jogo.olhaPara(k === 'sofa' ? 'e' : 'c'); if (k === 'janela') TelaAv.trocaChuva(); }
  sujo = true; const c = Avanco.A && Avanco.A.conf.e, J = jogo.estado(); if (!c || J.ato || J.pose || J.quer || J.fala !== 'nada') return; 
  const d = new Date(agoraMesmo()), dia = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5, t = c.toques && c.toques.dia === dia && Array.isArray(c.toques.l) ? c.toques : { dia, l: [] }; if (t.l.includes(k)) return; c.toques = { dia, l: [...t.l, k] }; Avanco.A.guarda('conf'); if (k !== 'abajur' || !Escuro.diz(COISAS[k].fala)) jogo.comenta(COISAS[k].fala);
}
 
function mexidas() {
  const a = relogio - mexido.planta, b = relogio - mexido.bolinha; return { areca: quieto ? +(a < 300) : a < 720 ? [1, 0, -1, 0][Math.floor(a / 90) % 4] : 0, bola: quieto ? b < 400 ? -6 : 0 : b < 900 ? -Math.round(6 * Math.sin(Math.PI * b / 900)) : 0 };
}
function botoesDasCoisas() { for (const k in COISAS) { if (k === 'janela') continue; const b = $('b' + k), [x0, y0, x1, y1] = COISAS[k].zona, [X, Y] = emCena(x0, y0); poeEmCima(b, { x0: X, y0: Y, x1: X + x1 - x0, y1: Y + y1 - y0 }); } $('babajur').setAttribute('aria-pressed', String(luzMao === null ? acesoPelaHora() : !!luzMao)); }
 
const VISITA = 46000, POUSA = 7000, SAI = 24000, VOA = 700; let espantou = -1;
const espanta = () => { espantou = relogio; som.asa(); };
 
const usoDaCasa = () => deProva || !window.Uso || !Avanco.A ? null : { dias: Avanco.A.conf.e.dias };
 
const jaTocou = k => !!(Avanco.A && Avanco.A.conf.e.tocou && Avanco.A.conf.e.tocou[k]), tocouEm = k => { if (window.Uso && Avanco.A && Uso.tocou(Avanco.A.conf.e, k)) Avanco.A.guarda('conf'); }; 
const respondeEm = (k, qx, qy) => { const p = { x: qx + ox + M, y: qy + oy, qx, qy }; return p.y > (lado ? 2 : lugarRonrom().y + 17) && p.y < H - 3 && !jaTocou(k) && !dentro(toqueSom(), p.x, p.y) && !dentro(toqueJogos(), p.x, p.y) && (noToqueCasa(p) || alvo(p)) === k; };
const brilhoDaCasa = () => deProva || !window.Uso || quieto || !casa || !v || v.fala || flagra || Andar.fora() || Andar.desl() || ganho || dono !== null || papelDoArco() ? null : Uso.brilho(relogio, respondeEm);
const temPassaro = () => { const p = passaro(); return !!p && p.n !== 2; };
function passaro() {
  if (deProva) return deProva.passaro || null; const h = horaAgora(); if (h < 6 || h >= 18.3 || chove() || !prontas().includes('comedouro')) return null;
  const c = relogio % VISITA, de = relogio - c, X = 76, Y = 70, voa = (u, vai) => ({ n: 2, x: X + Math.round((vai ? u * u : (1 - u) ** 2) * (vai ? 34 : 30)), y: Y - Math.round((vai ? u : 1 - u) * 34) + (Math.floor(relogio / 90) % 2) });
  if (espantou >= de + POUSA - VOA) { const u = (relogio - espantou) / VOA; return u < 1 && !quieto && espantou < de + SAI ? voa(u, true) : null; }
  if (c < POUSA - VOA || c > SAI + VOA) return null; if (c < POUSA) return quieto ? null : voa((c - POUSA + VOA) / VOA, false); if (c > SAI) return quieto ? null : voa((c - SAI) / VOA, true);
  const b = (c - POUSA) % 2300; return { n: !quieto && (b > 900 && b < 1100 || b > 1250 && b < 1450) ? 1 : '', x: X, y: Y };
}
 
let previa = null; 
 
const daCasa = () => { const fora = TelaAv.fora(); return { uso: usoDaCasa(), chuva: previa && previa.chuva || chove(), cores: deProva ? deProva.cores || {} : casa ? { ...casa.e.cores, ...(previa ? previa.cores : null) } : {}, disco: gira(), passaro: passaro(), ...fora, sem: fora.visita ? [...semNoQuarto, 'caneca'] : semNoQuarto, abajur: deProva ? null : luzMao, mexe: deProva ? null : mexidas(), det: Detalhes.camadas() }; };
 
const CORES_DA_CASA = [['parede', PAREDES, 'par', 'rodE', { azul: 'azul', salvia: 'sálvia', pessego: 'pêssego' }], ['tapete', TAPETES, 'tpt', 'tptE', { barro: 'barro', noite: 'azul', musgo: 'musgo' }]].flatMap(([o, de, cor, borda, nome]) => Object.keys(de).map(c => ({ k: o + ':' + c, o, c, cor: de[c][cor], borda: de[c][borda], diz: `${o === 'parede' ? 'Parede' : 'Tapete'} ${nome[c]}` })));
const corAtual = k => { const [o, c] = k.split(':'), t = o === 'parede' ? PAREDES : TAPETES, tem = casa.e.cores[o]; return c === (t[tem] ? tem : Object.keys(t)[0]); };
 
const corLivre = k => corAtual(k) || Avanco.tem(k), nivelDaCor = k => NIVEIS.find(x => x.da.includes(k)).n;
function pintaCasaDe(k) { if (!corLivre(k)) { loja.aviso = { k, desde: relogio }; $('lido').textContent = `${CORES_DA_CASA.find(x => x.k === k).diz}: no nível ${nivelDaCor(k)}`; sujo = true; return; } const [o, c] = k.split(':'); casa.e.cores = { ...casa.e.cores, [o]: c }; guardaCasa(); $('lido').textContent = CORES_DA_CASA.find(x => x.k === k).diz; repinta(); olhaPara(null); }
 
function repinta() { if (v && sala) { const o = { hora: horaAgora(), t: relogio / 1000, quieto, ...moveis() }, F = flagra && v.tF !== undefined, e = F ? estadoDoF(o, v) : sala.estado({ ...o, ...v, ...Andar.semEle() }); img.data.set(poeQuadroF((F ? flagra.sala : sala).pinta(e), e)); pq.putImageData(img, 0, 0); } antesSala = ''; sujo = true; }
 
const ordemDaLoja = () => [...PECAS.filter(p => !casa.e.pecas.includes(p.id)), ...PECAS.filter(p => casa.e.pecas.includes(p.id))];
function fundoDoCartao(id, X, y, h) {
  if (id === 'comedouro') { R('#93b7c6', X, y, 48, h); R('#c4dcde', X, y, 48, h >> 1); R('#a5bbbd', X, y + h - 13, 16, 13); R('#bccdcd', X + 16, y + h - 18, 13, 18); R('#a5bbbd', X + 29, y + h - 9, 19, 9); R('#efe1c6', X + 44, y, 4, h); R('#b8937a', X + 43, y, 1, h); return true; }
  return id === 'manta' || id === 'prateleira';
}
function pintaListaDaLoja(a) {
  const { x, w, corpo, lista } = a, meio = x + (w >> 1), cy = corpo + 18 + (a.cab - 27 >> 1);
  recorta(x + 1, lista.y0, w - 2, lista.y1 - lista.y0, () => { const y = a.linhas[0] - PORHORA; if (y + PORHORA > lista.y0) noMeio('Ronrom por hora', meio, y, VINHO); }); recorta(x + 1, lista.y0, w - 2, lista.y1 - lista.y0, () => loja.ordem.forEach((p, i) => { if (a.linhas[i] < lista.y1 && a.linhas[i] + a.FILA > lista.y0) cartaoPeca(p, i, a); }));
 
  noMeio('Parede', x + w / 4, corpo + 3, ESC); noMeio('Tapete', x + 3 * w / 4, corpo + 3, ESC); R('#c9cfc2', meio, corpo + 3, 1, a.cab - 6);
  CORES_DA_CASA.forEach((c, i) => { const r = a.cores[i], cx = Math.round((r.x0 + r.x1) / 2), sim = corAtual(c.k), bola = (n, cor) => { q.fillStyle = cor; for (let j = -n; j <= n; j++) { const l = Math.floor(Math.sqrt((n + .4) ** 2 - j * j)); q.fillRect(cx - l, cy + j, 2 * l + 1, 1); } }; if (sim) { bola(7, ESC); bola(6, OSSO); } bola(5, c.borda); bola(4, c.cor); if (sim) icone(VISTO, cx - 3, cy - 3, ESC); else if (!corLivre(c.k)) { q.globalAlpha = .55; R(OSSO, cx - 5, cy - 5, 11, 11); q.globalAlpha = 1; icone(['.###.', '#...#', '#####', '##.##', '#####'], cx - 2, cy - 2, ESC); } });
  if (loja.aviso && relogio - loja.aviso.desde < 1800) { const i = CORES_DA_CASA.findIndex(c => c.k === loja.aviso.k), r = a.cores[i], s = `Nível ${nivelDaCor(loja.aviso.k)}`, w_ = mede(s) + 10, X = Math.max(x + 2, Math.min(x + w - 2 - w_, Math.round((r.x0 + r.x1 - w_) / 2))); redondo(ESC, X, cy + 8, w_, 13); escreveEm(s, X + 5, cy + 11, OURO); }
  R('#9aa79f', x + 1, lista.y0 - 1, w - 2, 1); if (a.vista) pintaVista(a);
  pintaRolo(a, OSSO);
}
 
const pontoDaVista = k => { const l = k ? Object.entries(RONROM.pecas).filter(([n]) => n === k || n === k + 'tras' || n === k + 'frente').map(e => e[1]) : []; if (!l.length) { const g = v && !Andar.fora() ? quadroAgora() : { x0: 40, x1: 80, y0: 170, y1: 225 }; return [(g.x0 + g.x1) / 2 + 14, g.y0 + 32]; } const x0 = Math.min(...l.map(p => p.x)), x1 = Math.max(...l.map(p => p.x + p.linhas[0].length)), y0 = Math.min(...l.map(p => p.y)), y1 = Math.max(...l.map(p => p.y + p.linhas.length)); return [(x0 + x1) / 2, (y0 + y1) / 2]; };
function olhaPara(k) { if (!loja) return; const de = ondeVista(); loja.vista = { de, para: pontoDaVista(k), desde: relogio }; sujo = true; }
function ondeVista() { const o = loja.vista || (loja.vista = { de: null, para: pontoDaVista(null), desde: -1e9 }), u = quieto || !o.de ? 1 : Math.min(1, (relogio - o.desde) / 280), k = 1 - (1 - u) ** 2; return o.para.map((p, i) => Math.round(o.de ? o.de[i] + (p - o.de[i]) * k : p)); }
function pintaVista(a) {
  const y = a.corpo + a.cab, w = a.w - 2, h = a.vista - 1, [cx, cy] = ondeVista(), sx = Math.max(0, Math.min(SW - w, cx + M - (w >> 1))), sy = Math.max(0, Math.min(SH - h, cy - (h >> 1)));
  R(AZUL, a.x + 1, y - 1, w, h + 2); q.drawImage(quarto, sx, sy, w, h, a.x + 1, y, w, h);
}
 
function pintaRolo({ x, w, janela: { y0, y1 }, sobra }, fundo, dele = null) {
  if (!sobra) return; const rola = dele ?? loja.rola, meio = dele === null ? x + w - 9 : x + (w >> 1), T = y1 - y0 - 4, h = Math.max(10, Math.round(T * (T / (T + sobra)))), y = y0 + 2 + Math.round((T - h) * rola / sobra); R('#c9cfc2', x + w - 3, y0 + 2, 1, T); R(AZUL, x + w - 3, y, 1, h);
 
  if (rola < sobra - 2) { for (const [k, u] of [[12, .35], [9, .6], [6, .85]]) { q.globalAlpha = u; R(fundo, x + 1, y1 - k, w - 5, 3); } q.globalAlpha = 1; R(fundo, x + 1, y1 - 3, w - 5, 3); for (let j = 0; j < 4; j++) R(VINHO, meio - 3 + j, y1 - 7 + j, 7 - 2 * j, 1); }
}
 
const querPerto = () => { const r = devicePixelRatio || 1, w = Math.ceil(innerWidth * r), h = Math.ceil(innerHeight * r); return w / h >= .8 && h / r < 480 && (!!v || !!escolha || !!arco || !!biblio || !!visita || !!livro) ? monte ? 2 : 1 : 0; }; 
 
let vista = null; function vistaPerto(dt) { const no = Andar.caixa(), chao = Math.max(0, Math.max(262, no ? Math.min(SH, no.y1 + 5) : 0) - H), alvo = Math.max(0, Math.min(chao, v && gato && !Andar.longe() ? (no || quadroAgora()).y0 - 8 : chao)); vista = vista === null || quieto || dt > 1e6 ? alvo : Math.abs(alvo - vista) < .5 ? alvo : vista + (alvo - vista) * Math.min(1, dt / 260); return Math.round(vista); }
 
 
function pecasDaPassagem() {
  const { larga: { fiolargo: f, degraus: g }, luzes, facho } = PECASCASA, folha_ = (x, y, w, h, pontos) => { const l = Array.from({ length: h }, () => Array(w).fill('.')); for (const [a, b, n] of pontos) l[b - y][a - x] = n; return { x, y, linhas: l }; }, de = (p, vai) => p.linhas.flatMap((l, j) => l.flatMap((n, i) => { const r = n !== '.' && vai(p.x + i, p.y + j, n); return r ? [r] : []; }));
  const fio = [], novas = []; for (let i = 0; i <= 60; i++) { const u = i / 60; fio.push([Math.round(-20 - 30 * u), Math.round(4 + 2 * u + 28 * u * (1 - u)), 'fio']); } for (let i = 0; i < 4; i++) { const u = (i + .5) / 4, x = Math.round(-20 - 30 * u), y = Math.round(4 + 2 * u + 28 * u * (1 - u)) + 1; novas.push([x, y]); for (let j = 0; j < 6; j++) fio.push([x + j % 2, y + (j >> 1), 'luz' + (25 + i)]); } for (const [x, y] of [[-20, 4], [-50, 6]]) for (let j = 0; j < 4; j++) fio.push([x - j % 2, y - (j >> 1), 'madE']);
  return { luzes: [...luzes.slice(0, 7), ...novas], facho: facho.map(p => p.map(([x, y]) => [x - 26, y])), larga: { fiolargo: folha_(-52, 2, 270, 24, [...de(f, (x, y, n) => x > 100 && x < 215 && [x, y, n]), ...fio]), degraus: folha_(140, 48, 62, 74, de(g, (x, y, n) => x < 196 ? [x - 24, y, n] : x < 230 ? [x - 32, y, n] : [x - 92, y - 2, n])) } };
}
function salaLarga(D, passagem) { const P = passagem ? pecasDaPassagem() : PECASCASA; return Cena({ ...D, nluz: D.luzes.length, luzes: [...D.luzes, ...P.luzes.map(([x, y]) => [x + D.M, y])], facho: P.facho }, null, { base: { ...RONROM.base, ...PECASCASA.largaBase }, pecas: P.larga, chao: {} }); }
const paraALarga = () => { const { chuva, cores } = daCasa(); return { chuva, cores, abajur: luzMao, det: Detalhes.camadas(true), disco: false, pecas: ['fiolargo', ...(prontas().includes('prateleira') ? ['degraus'] : [])] }; };
 
 
window.pecasNovas = () => casa ? casa.novas() : 0;
 
window.quartoTem = () => {
  const caixa = n => { const p = RONROM.pecas[n]; return { x0: p.x, y0: p.y, x1: p.x + p.linhas[0].length, y1: p.y + p.linhas.length }; }, tem = prontas(), p = tem.includes('prateleira');
  return { pecas: Object.fromEntries(tem.map(n => [n, caixa(n)])), livros: p ? { onde: 'parapeito', ...caixa('mudanca') } : { onde: 'prateleira', x0: 3, y0: 46, x1: 34, y1: 68 }, planta: !p, chuva: chove(), passaro: passaro() };
};
 
window.quartoSem = (l = []) => { semNoQuarto = [...l]; antesSala = ''; sujo = true; };
 
window.chovendo = () => chove();
