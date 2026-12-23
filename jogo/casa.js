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
  if (busca.has('chuva')) chuvaPedida = busca.get('chuva') !== '0';
  const g = le(DISCO); disco = g === '' ? null : DISCOS.find(x => x.id === g) || DISCOS[0]; som.disco(disco);
}
 
const gira = () => deProva ? deProva.disco !== false : !!disco && !Sons.mudo();
function trocaDisco() {
  if (disco && Sons.mudo()) trocaSom(); else { disco = disco ? DISCOS[DISCOS.indexOf(disco) + 1] || null : DISCOS[0]; if (disco && Sons.mudo()) trocaSom(); som.disco(disco, true); }
  poeEm(DISCO, disco ? disco.id : ''); $('lido').textContent = disco ? disco.nome : 'Música parada'; sujo = true;
}
const alargado = (x0, y0, x1, y1) => { const l = Math.ceil(44 * d / z), w = Math.max(l, x1 - x0), h = Math.max(l, y1 - y0), [cx, cy] = emCena((x0 + x1) / 2, (y0 + y1) / 2); return { x0: Math.round(cx - w / 2), y0: Math.round(cy - h / 2), x1: Math.round(cx - w / 2) + w, y1: Math.round(cy - h / 2) + h }; };
const toqueDisco = () => alargado(94, 159, 113, 184), toqueRadio = () => prontas().includes('prateleira') ? alargado(83, 97, 96, 106) : alargado(17, 53, 31, 62);
const botaoDisco = () => { const b = $('bdisco'); poeEmCima(b, toqueDisco()); b.setAttribute('aria-pressed', String(gira())); b.setAttribute('aria-label', 'Toca-discos'); };
function noToqueDaCasa(p) { 
  if (!v || noQuarto(p) || naFala(p)) return null; if (temPassaro() && dentro(alargado(72, 63, 89, 80), p.x, p.y)) return 'passaro'; return dentro(toqueDisco(), p.x, p.y) || dentro(toqueRadio(), p.x, p.y) ? 'disco' : null;
}
 
const VISITA = 46000, POUSA = 7000, SAI = 24000, VOA = 700; let espantou = -1;
const espanta = () => { espantou = relogio; som.asa(); };
const temPassaro = () => { const p = passaro(); return !!p && p.n !== 2; };
function passaro() {
  if (deProva) return deProva.passaro || null; const h = horaAgora(); if (h < 6 || h >= 18.3 || chove() || !prontas().includes('comedouro')) return null;
  const c = relogio % VISITA, de = relogio - c, X = 76, Y = 70, voa = (u, vai) => ({ n: 2, x: X + Math.round((vai ? u * u : (1 - u) ** 2) * (vai ? 34 : 30)), y: Y - Math.round((vai ? u : 1 - u) * 34) + (Math.floor(relogio / 90) % 2) });
  if (espantou >= de + POUSA - VOA) { const u = (relogio - espantou) / VOA; return u < 1 && !quieto && espantou < de + SAI ? voa(u, true) : null; }
  if (c < POUSA - VOA || c > SAI + VOA) return null; if (c < POUSA) return quieto ? null : voa((c - POUSA + VOA) / VOA, false); if (c > SAI) return quieto ? null : voa((c - SAI) / VOA, true);
  const b = (c - POUSA) % 2300; return { n: !quieto && (b > 900 && b < 1100 || b > 1250 && b < 1450) ? 1 : '', x: X, y: Y };
}
 
const daCasa = () => ({ chuva: chove(), cores: deProva ? deProva.cores || {} : casa ? casa.e.cores : {}, disco: gira(), passaro: passaro(), sem: semNoQuarto });
 
const CORES_DA_CASA = [['parede', PAREDES, 'par', 'rodE', { azul: 'azul', salvia: 'sálvia', pessego: 'pêssego' }], ['tapete', TAPETES, 'tpt', 'tptE', { barro: 'barro', noite: 'azul', musgo: 'musgo' }]].flatMap(([o, de, cor, borda, nome]) => Object.keys(de).map(c => ({ k: o + ':' + c, o, c, cor: de[c][cor], borda: de[c][borda], diz: `${o === 'parede' ? 'Parede' : 'Tapete'} ${nome[c]}` })));
const corAtual = k => { const [o, c] = k.split(':'), t = o === 'parede' ? PAREDES : TAPETES, tem = casa.e.cores[o]; return c === (t[tem] ? tem : Object.keys(t)[0]); };
function pintaCasaDe(k) { const [o, c] = k.split(':'); casa.e.cores = { ...casa.e.cores, [o]: c }; guardaCasa(); $('lido').textContent = CORES_DA_CASA.find(x => x.k === k).diz; repinta(); }
 
function repinta() { if (v && sala) { const e = sala.estado({ hora: horaAgora(), t: relogio / 1000, quieto, ...moveis(), ...v }); img.data.set(sala.pinta(e)); pq.putImageData(img, 0, 0); } antesSala = ''; sujo = true; }
 
const ordemDaLoja = () => [...PECAS.filter(p => !casa.e.pecas.includes(p.id)), ...PECAS.filter(p => casa.e.pecas.includes(p.id))];
function fundoDoCartao(id, X, y, h) {
  if (id === 'comedouro') { R('#93b7c6', X, y, 48, h); R('#c4dcde', X, y, 48, h >> 1); R('#a5bbbd', X, y + h - 13, 16, 13); R('#bccdcd', X + 16, y + h - 18, 13, 18); R('#a5bbbd', X + 29, y + h - 9, 19, 9); R('#efe1c6', X + 44, y, 4, h); R('#b8937a', X + 43, y, 1, h); return true; }
  return id === 'manta' || id === 'prateleira';
}
function pintaListaDaLoja(a) {
  const { x, w, corpo, lista } = a, meio = x + (w >> 1), cy = corpo + 18 + (a.cab - 27 >> 1);
  recorta(x + 1, lista.y0, w - 2, lista.y1 - lista.y0, () => loja.ordem.forEach((p, i) => { if (a.linhas[i] < lista.y1 && a.linhas[i] + a.FILA > lista.y0) cartaoPeca(p, i, a); }));
 
  noMeio('Parede', x + w / 4, corpo + 3, ESC); noMeio('Tapete', x + 3 * w / 4, corpo + 3, ESC); R('#c9cfc2', meio, corpo + 3, 1, a.cab - 6);
  CORES_DA_CASA.forEach((c, i) => { const r = a.cores[i], cx = Math.round((r.x0 + r.x1) / 2), sim = corAtual(c.k), bola = (n, cor) => { q.fillStyle = cor; for (let j = -n; j <= n; j++) { const l = Math.floor(Math.sqrt((n + .4) ** 2 - j * j)); q.fillRect(cx - l, cy + j, 2 * l + 1, 1); } }; if (sim) { bola(7, ESC); bola(6, OSSO); } bola(5, c.borda); bola(4, c.cor); if (sim) icone(VISTO, cx - 3, cy - 3, ESC); });
  R('#9aa79f', x + 1, lista.y0 - 1, w - 2, 1);
  pintaRolo(a, OSSO);
}
 
function pintaRolo({ x, w, janela: { y0, y1 }, sobra }, fundo, rola = loja.rola) {
  if (!sobra) return; const meio = x + (w >> 1), T = y1 - y0 - 4, h = Math.max(10, Math.round(T * (T / (T + sobra)))), y = y0 + 2 + Math.round((T - h) * rola / sobra); R('#c9cfc2', x + w - 3, y0 + 2, 1, T); R(AZUL, x + w - 3, y, 1, h);
 
  if (rola < sobra - 2) { for (const [k, u] of [[12, .35], [9, .6], [6, .85]]) { q.globalAlpha = u; R(fundo, x + 1, y1 - k, w - 5, 3); } q.globalAlpha = 1; R(fundo, x + 1, y1 - 3, w - 5, 3); for (let j = 0; j < 4; j++) R(VINHO, meio - 3 + j, y1 - 7 + j, 7 - 2 * j, 1); }
}
 
const querPerto = () => { const r = devicePixelRatio || 1, w = Math.ceil(innerWidth * r), h = Math.ceil(innerHeight * r); return w / h >= .8 && h / r < 480 && (!!v || !!escolha || !!arco || !!biblio || !!visita || !!livro) ? monte ? 2 : 1 : 0; }; 
 
let vista = null; function vistaPerto(dt) { const chao = Math.max(0, 262 - H), alvo = Math.max(0, Math.min(chao, v && gato ? quadroAgora().y0 - 8 : chao)); vista = vista === null || quieto || dt > 1e6 ? alvo : Math.abs(alvo - vista) < .5 ? alvo : vista + (alvo - vista) * Math.min(1, dt / 260); return Math.round(vista); }
 
const LARGA_MAIS = { base: { ...RONROM.base, ...PECASCASA.largaBase }, pecas: PECASCASA.larga, chao: {} };
function vesteLarga(D) { D.nluz = D.luzes.length; D.luzes = [...D.luzes, ...PECASCASA.luzes.map(([x, y]) => [x + D.M, y])]; D.facho = PECASCASA.facho; return D; }
const paraALarga = () => { const { chuva, cores } = daCasa(); return { chuva, cores, disco: false, pecas: ['fiolargo', ...(prontas().includes('prateleira') ? ['degraus'] : [])] }; };
 
 
window.pecasNovas = () => casa ? casa.novas() : 0;
 
window.quartoTem = () => {
  const caixa = n => { const p = RONROM.pecas[n]; return { x0: p.x, y0: p.y, x1: p.x + p.linhas[0].length, y1: p.y + p.linhas.length }; }, tem = prontas(), p = tem.includes('prateleira');
  return { pecas: Object.fromEntries(tem.map(n => [n, caixa(n)])), livros: p ? { onde: 'parapeito', ...caixa('mudanca') } : { onde: 'prateleira', x0: 3, y0: 46, x1: 34, y1: 68 }, planta: !p, chuva: chove(), passaro: passaro() };
};
 
window.quartoSem = (l = []) => { semNoQuarto = [...l]; antesSala = ''; sujo = true; };
 
window.chovendo = () => chove();
