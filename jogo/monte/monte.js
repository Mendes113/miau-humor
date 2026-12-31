const PASSOS_MONTE = ['Gato', 'Cor', 'Branco', 'Olhos', 'Idade', 'Nome'], RUBRO = '#dc5f4b', FUNDO1 = '#a9bcc0', FUNDO2 = '#ccd8d2', NOME_DESENHO = { rajado: 'Rajado', laranja: 'Laranja', preto: 'Pelo liso', siames: 'Siamês', tricolor: 'Tricolor', cinza: 'Peludo' };
const FALAS_MONTE = { comeco: 'Capricha. Eu vou me olhar depois.', cor: 'Essa cor me emagrece.', olhos: 'Olha bem. Eu não vou piscar.', nome: 'Bonito. Não vou atender.', espera: '...', adulto: 'Na flor da idade.' };
 
function falaDoPasso(i, E, entrou) {
  if (i === 0) return entrou || E.desenho === 'rajado' ? [FALAS_MONTE.comeco, 'normal'] : [SO_DELE[E.desenho].abriu[0], 'normal'];
  if (i === 1) return [FALAS_MONTE.cor, 'desdem']; if (i === 3) return [FALAS_MONTE.olhos, 'normal'];
  if (i === 2) return E.cor === 'branco' && !E.branco ? [FALAS_MONTE.espera, 'normal'] : [[E.ela ? 'Sem branco. Discreta.' : 'Sem branco. Discreto.', 'Babador não. Peitoral.', 'Isso não é meia. É pata de gala.', 'De terno. Todo dia.'][E.branco], 'normal']; 
  if (i === 4) return E.idoso ? [E.ela ? 'Velha não. Experiente.' : 'Velho não. Experiente.', 'desdem'] : [FALAS_MONTE.adulto, 'contente']; return nomeVale(E.nome) ? [FALAS_MONTE.nome, 'sono'] : [FALAS_MONTE.espera, 'sono'];
}
 
function abreMonte(modo) {
  const B = modo === 'B', E = B ? { ...meu } : { v: 1, desenho: 'rajado', cor: CORES.rajado[0].id, branco: 0, olhos: OLHOS_DE.rajado, idoso: false, ela: false, nome: '' }; delete E.de;
  monte = { modo, passo: 0, E, boa: { ...E }, olhosDele: B, elaDele: B, brancoDele: false, branco0: E.branco, eraTri: E.desenho === 'tricolor', mais: 0, G: null, minis: new Map(), sala: Cena(SALA, null, RONROM), feita: '', desde: 0, frase: '', cara: 'normal', tempos: [], dedo: null, baixando: null, segue: false, fim: null, sai: false, a: null, y1: 0, oy: oyBase, lx: 0, dx: 0, digitou: 0, disseNome: B, lista: '' };
  try { history.pushState({ monte: B ? 'mudar' : 0 }, ''); } catch { } $('bescolha').hidden = true; $('bmonte').hidden = false; veste(); const a = arrumaMonte(); monte.y1 = lado ? a.y1 : H + 80; monte.lx = lado ? W - lado.x + 4 : 0; antesSala = ''; fala(true); $('tela').setAttribute('aria-label', B ? 'Mudar o meu gato' : 'Montar o meu gato');
}
 
const partes = (de, F) => { const r = {}; for (const k in de) { let c = null; Object.defineProperty(r, k, { enumerable: true, get: () => c ||= pintaJa(de[k], F.cor, F.larg) }); } return r; };
function pintaJa(linhas, cor, w) { const c = novo(w, linhas.length), p = c.getContext('2d'), m = p.createImageData(w, linhas.length), t = {}; linhas.forEach((l, y) => { for (let x = 0; x < w; x++) { const v = l[x]; if (v === '.') continue; const n = t[v] ||= parseInt(cor[v].slice(1), 16), i = (y * w + x) * 4; m.data[i] = n >> 16; m.data[i + 1] = n >> 8 & 255; m.data[i + 2] = n & 255; m.data[i + 3] = 255; } }); p.putImageData(m, 0, 0); return c; }
function veste() { const M = monte, G = M.G = monta(M.E, GATOS, MONTE_DADOS), F = G.rosto; Object.assign(G.cor, { 1: '#5a2426', 2: '#c9705f' }); gato = G; rosto = partes(F.camadas, F); muda = { normal: {} }; for (const n in F.expressoes) muda[n] = partes(F.expressoes[n], F); M.sala.troca(G); M.feita = ''; M.boa = { ...M.E }; sujo = true; }
function fala(entrou) {
  const M = monte, [frase, cara] = falaDoPasso(M.passo, M.E, entrou); let ms = 60; M.frase = frase; M.cara = cara; M.desde = relogio; M.tempos = [...frase].map(c => { const s = ms; ms += quieto ? 0 : '.?!'.includes(c) ? 420 : ',;:'.includes(c) ? 240 : 52; return s; }); som.chama(vozDaReceita(M.E), frase, cara); if (frase !== FALAS_MONTE.espera) $('lido').textContent = frase; sujo = true;
}
function poePasso(n) { 
  const M = monte; if (n === M.passo || M.sai) return; M.dx = quieto ? 0 : (n > M.passo ? 1 : -1) * (lado ? lado.w : W); M.passo = n; M.segue = false; M.dedo = null; const l = opcoesMonte(); M.mais = l.findIndex(o => o.sim) > 3 ? 1 : 0; if (n !== 5) largaTeclado(); fala(true);
}
function vaiPasso(n) { if (monte.modo === 'A') try { history.pushState({ monte: n }, ''); } catch { } poePasso(n); if (n === 5) abreTeclado(); }
 
function opcoesMonte(i = monte.passo) {
  const { E } = monte, com = (m, nome, sim) => ({ E: { ...E, ...m }, m, nome, sim });
  if (i === 0) return DESENHOS.map(n => ({ m: { desenho: n }, ...(monte.eraTri && n === 'tricolor' ? { E: n === E.desenho ? E : { ...E, desenho: n, cor: CORES[n][0].id, branco: monte.brancoDele ? E.branco : monte.branco0 } } : { vitrine: n }), nome: NOME_DESENHO[n], sim: n === E.desenho })); if (i === 1) return CORES[E.desenho].map(c => com({ cor: c.id }, c.nome, c.id === E.cor)); if (i === 2) return BRANCOS.map((n, b) => com({ branco: b }, n === 'Nenhum' ? 'Sem branco' : n, b === E.branco));
  if (i === 3) return OLHOS.map(o => com({ olhos: o[0] }, 'Olhos: ' + o[1], o[0] === E.olhos)); if (i === 4) return [false, true].map(v => com({ idoso: v }, v ? E.ela ? 'Idosa' : 'Idoso' : E.ela ? 'Adulta' : 'Adulto', v === E.idoso)); return [];
}
function escolhe(i) {
  const M = monte, o = opcoesMonte()[i], { E } = M; if (!o || o.sim) return; Object.assign(E, o.m); M.segue = false; 
  if (M.passo === 3) M.olhosDele = true; if (M.passo === 2) M.brancoDele = true;
  if (M.passo === 0) { 
    E.cor = CORES[E.desenho][0].id; if (!M.brancoDele) E.branco = E.desenho === 'tricolor' && !M.branco0 && !M.eraTri ? 3 : M.branco0; if (!M.olhosDele) E.olhos = OLHOS_DE[E.desenho]; if (!M.elaDele) E.ela = E.desenho === 'tricolor'; const quer = M.baixando = {}, n = E.desenho; sujo = true;
    if (GATOS[n] && window.MONTE_DADOS && MONTE_DADOS[n]) M.baixando = null; else return void pegaDesenho(n).then(() => { if (monte !== M || M.baixando !== quer) return; M.baixando = null; M.minis.clear(); veste(); fala(); if (M.segue) vaiPasso(M.passo + 1); }, () => { if (monte !== M || M.baixando !== quer) return; M.baixando = null; M.segue = false; M.E = { ...M.boa }; sujo = true; }); 
  }
  M.minis.clear(); veste(); fala();
}
 
const campoNome = $('bnome'), comTeclado = () => document.activeElement === campoNome;
const abreTeclado = () => { campoNome.hidden = false; campoNome.value = monte.E.nome; poeEmCima(campoNome, arrumaMonte().campo); try { campoNome.focus({ preventScroll: true }); const n = campoNome.value.length; campoNome.setSelectionRange(n, n); } catch { } sujo = true; }, largaTeclado = () => { if (comTeclado()) campoNome.blur(); campoNome.hidden = true; sujo = true; };
campoNome.addEventListener('input', ev => { if (!monte) return; const n = nomeLimpo(campoNome.value); if (n !== campoNome.value && !ev.isComposing) { const c = campoNome.selectionStart - (campoNome.value.length - n.length); campoNome.value = n; campoNome.setSelectionRange(Math.max(0, c), Math.max(0, c)); } if (n !== monte.E.nome) { monte.E.nome = n; monte.digitou = relogio; } sujo = true; });
campoNome.addEventListener('compositionend', () => { if (!monte) return; const n = nomeLimpo(campoNome.value); if (n !== campoNome.value) campoNome.value = n; monte.E.nome = n; sujo = true; });
campoNome.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); fazMonte('pronto'); } }); for (const e of ['focus', 'blur', 'keyup', 'select', 'pointerup']) campoNome.addEventListener(e, () => { sujo = true; });
document.addEventListener('selectionchange', () => { if (monte) sujo = true; }); addEventListener('mousedown', ev => { if (monte && ev.target !== campoNome) ev.preventDefault(); }); 
if (window.visualViewport) for (const e of ['resize', 'scroll']) visualViewport.addEventListener(e, () => { if (monte) { if (comTeclado() && (scrollX || scrollY)) scrollTo(0, 0); sujo = true; } });
const alturaLivre = () => comTeclado() ? Math.min(H, Math.floor(Math.min(innerHeight, window.visualViewport ? visualViewport.height : 1e9) * d / z)) : H; 
 
const tecladoNaTela = () => comTeclado() && (alturaLivre() < H - 20 || relogio - (monte.foco ?? -1e9) < 700); campoNome.addEventListener('focus', () => { if (monte) monte.foco = relogio; });
 
function arrumaMonte() {
  const M = monte, B = M.modo === 'B', i = M.passo, fim = i === 5 && !lado && !tecladoNaTela(), nome = i === 5 && !fim, seg = Math.ceil($('topo').offsetHeight * d / z), l = Math.ceil(44 * d / z), x = lado ? lado.x : bx, w = lado ? lado.w : BW, ex = lado ? 0 : Math.min(30, Math.max(0, H - 282 >> 1)), livre = alturaLivre(), z0 = {}, ops = opcoesMonte(), a = { x, w, seg, l, zonas: z0, rs: {} };
  const aperto = H < 278 && !lado, cols = ops.length > 4 ? 3 : 2, cw = Math.floor((w - 6 - 3 * (cols - 1)) / cols), ch = cols === 3 ? aperto ? 43 : 47 : B ? aperto ? 46 : 52 : aperto ? 46 : 50, pula = cols === 3 ? aperto ? 5 : 7 : 3, conta = 2 * (aperto ? 46 : B ? 52 : 50) + 3, rotulo = i === 4; 
  if (B) a.y1 = lado ? nome ? Math.max(seg + 20, Math.min(40, livre - 74)) : seg + 40 : nome ? Math.max(50, Math.min(116 + ex, livre - 73)) : Math.min(116 + ex, H - 39 - conta - 20);
  else a.y1 = lado ? nome ? Math.max(75, Math.min(seg + 92, livre - 40)) : seg + 98 : nome ? Math.max(75, Math.min(142 + ex, livre - 40)) : Math.min(153 + ex, H - 5 - conta - 22);
  a.pe = lado ? nome && livre < H ? Math.min(oyBase + 235, Math.max(60, livre - 8)) : oyBase + 235 : B ? nome ? Math.max(a.y1 - 6, Math.min(88, a.y1 + 14)) : a.y1 - 6 : a.y1 - (nome ? livre < H ? 57 : 64 : aperto ? 64 : 75); const y = a.y1 + (B ? 39 : 5);
  const zona = (k, r, x0 = 0, x1 = W) => { const zw = Math.max(l, r.w), zh = Math.max(l, r.h), X = Math.max(x0, Math.min(x1 - zw, Math.round(r.x + (r.w - zw) / 2))), Y = Math.min(H - zh, Math.round(r.y + (r.h - zh) / 2)); a.rs[k] = r; z0[k] = { x0: X, y0: Y, x1: X + zw, y1: Y + zh }; return r; }, lin = (xs, y, h, ns) => { a.bot ||= {}; ns.forEach(([k, bw], j) => { a.bot[k] = zona(k, { x: xs[j], y, w: bw, h }); }); };
  if (B) { const tw = Math.floor((w - 10) / 3); a.abas = PASSOS_MONTE.map((_, j) => zona('aba' + j, { x: x + 3 + j % 3 * (tw + 2), y: a.y1 + 3 + (j / 3 | 0) * 17, w: tw, h: 15 })); a.alto = lado ? nome ? 75 : 172 : H - a.y1 + 2; }
  if (nome) {
    const c = a.campo = { x: x + 3, y: y - (B ? 2 : 0), w: w - 6, h: 15 }, y2 = c.y + 18, pw = 58; z0.campo = { x0: c.x, y0: Math.min(c.y, c.y + 15 - l), x1: c.x + c.w, y1: c.y + 16 }; a.rs.campo = c;
    if (B) lin([x + 3], y2, 15, [['pronto', w - 6]]); else lin([x + 3, x + w - 3 - pw], y2, 15, [['volta', pw], ['pronto', pw]]);
    return a;
  }
  if (fim) { 
    const c = a.campo = { x: x + 3, y: y - (B ? 2 : 0), w: w - 6, h: 15 }, by = Math.max(y + conta + 4, H - 17), y0 = c.y + 19, h = Math.min(24, Math.floor((by - 2 - y0) / 5)); z0.campo = { x0: c.x, y0: c.y, x1: c.x + c.w, y1: c.y + 16 }; a.rs.campo = c;
    a.feitas = [0, 1, 2, 3, 4].map(j => zona('ver' + j, { x: x + 3, y: y0 + j * h, w: w - 6, h: h - 1, j })); if (B) lin([x + 3], by, 15, [['pronto', w - 6]]); else lin([x + 3, x + w - 61], by, 15, [['volta', 58], ['pronto', 58]]); return a;
  }
  const mostra = ops, base = 0, dy = rotulo ? Math.round((conta - ch - 13 - 19) / 2) : cols === 3 ? B ? 2 : 1 : 0;
  a.cartoes = mostra.map((o, j) => ({ ...o, i: base + j, x: x + 3 + j % cols * (cw + 3), y: y + dy + (j / cols | 0) * (ch + pula), w: cw, h: ch, rotulo })); for (const c of a.cartoes) z0['op' + c.i] = { x0: c.x, y0: c.y, x1: c.x + c.w, y1: c.y + c.h + 1 };
  if (rotulo) { const gw = Math.min(40, cw - 8), m = x + 3 + cw + 1; lin([m - 4 - gw, m + 5], y + dy + ch + 19, 15, [['ele', gw], ['ela', gw]]); } 
  if (B) lin([x + 3], y + conta + 4, 15, [['pronto', w - 6]]);
  else { const mais = false, bw = 58; lin(mais ? [x + 3, Math.round(x + w / 2 - 19), x + w - 3 - bw] : [x + 3, x + w - 3 - bw], y + conta + 4, 15, mais ? [['volta', bw], ['mais', 38], ['segue', bw]] : [['volta', bw], ['segue', bw]]); }
  return a;
}
 
 
const naMonte = p => { const { zonas, rs } = arrumaMonte(), longe = k => { const r = rs[k]; return r ? Math.hypot(Math.max(r.x - p.x, 0, p.x - r.x - r.w), Math.max(r.y - p.y, 0, p.y - r.y - r.h)) : 0; }; return Object.keys(zonas).filter(k => dentro(zonas[k], p.x, p.y)).sort((a, b) => longe(a) - longe(b))[0] || null; };
function apertaMonte(ev, p) { const M = monte; if (M.dedo || M.sai) return; const k = naMonte(p); if (!k) return; if (/^op/.test(k)) return escolhe(+k.slice(2)); M.dedo = { id: ev.pointerId, k }; sujo = true; }
function soltaMonte(ev) { const M = monte, o = M.dedo; if (!o || ev.pointerId !== o.id) return; M.dedo = null; sujo = true; if (ev.type === 'pointerup' && !M.sai && naMonte(pontos(ev)) === o.k) fazMonte(o.k); }
function fazMonte(k) {
  const M = monte, { E } = M; if (!M || M.sai) return; sujo = true; if (k === 'volta') return history.back(); if (/^op/.test(k)) return escolhe(+k.slice(2)); if (/^ver/.test(k)) { const n = +k.slice(3); if (M.modo === 'A') history.go(n - 5); else poePasso(n); return; } if (/^aba/.test(k)) { const n = +k.slice(3); if (n !== M.passo) { poePasso(n); if (n === 5) abreTeclado(); } return; }
  if (k === 'mais') { M.mais = 1 - M.mais; M.dx = quieto ? 0 : (M.mais ? 1 : -1) * (lado ? lado.w : W); return; } if (k === 'segue') { if (M.baixando) M.segue = true; else vaiPasso(M.passo + 1); return; }
  if (k === 'ele' || k === 'ela') { const troca = E.ela !== (k === 'ela'); E.ela = M.boa.ela = k === 'ela'; M.elaDele = true; if (troca && E.idoso) fala(); return; } 
  if (k === 'campo') return abreTeclado(); if (k !== 'pronto' || M.baixando) return; if (!nomeVale(E.nome)) { if (M.passo !== 5) poePasso(5); return abreTeclado(); } terminaMonte();
}
 
function terminaMonte() {
  const M = monte, r = { ...M.E, nome: M.E.nome.trim(), v: 1, ...(testeMeu ? { de: testeMeu } : {}) }; if (M.modo === 'A') tira(chaveDe('meu')); poeEm(chaveMeu(), JSON.stringify(r)); usaMeu(r); GATOS.meu = monta(r, GATOS, MONTE_DADOS); lembra('meu');
  largaTeclado(); M.sai = true; M.saiu = relogio; const f = M.fim = { historico: false }; setTimeout(() => { f.historico = true; }, 700); history.go(M.modo === 'A' ? -M.passo - 1 : -1); $('lido').textContent = `${r.nome}. Sob medida. De nada.`;
}
function saiMonte() { const M = monte; if (M.sai) return; largaTeclado(); som.cala(); M.sai = true; M.saiu = relogio; } 
function acabaMonte() {
  const { fim } = monte; monte = null; $('bmonte').hidden = true; $('bmonte').replaceChildren(); campoNome.hidden = true; antes = antesSala = postos = ''; sujo = true; if (fim) { chegouAgora = true; return abre('meu'); }
  $('bescolha').hidden = false; $('tela').setAttribute('aria-label', meu ? `Seis gatos e ${NOMES.meu} para escolher` : 'Seis gatos para escolher, ou montar o seu');
}
 
function miniDe(o) {
  const k = o.vitrine || JSON.stringify(o.m); if (monte.minis.has(k)) return monte.minis.get(k); const g = o.vitrine ? VITRINE[o.vitrine] : null, m = g ? null : monta(o.E, GATOS, MONTE_DADOS, 'sentado-111'), ls = g ? g.linhas : m.quadros['sentado-111'].linhas, cor = g ? g.cor : m.cor, w = ls[0].length;
  let e = 1e9, f = 0; ls.slice(0, 14).forEach(l => [...l].forEach((c, x) => { if (c !== '.') { e = Math.min(e, x); f = Math.max(f, x); } })); const meio = Math.round((e + f) / 2), h = ls.length - 10, busto = ls.slice(0, h).map((l, y) => { if (y < 14) return l; let a = meio, b = meio; while (a > 0 && l[a - 1] !== '.') a--; while (b < w - 1 && l[b + 1] !== '.') b++; return '.'.repeat(a) + l.slice(a, b + 1) + '.'.repeat(w - 1 - b); });
  const r = { c: pintaJa(ls, cor, w), w, h: ls.length, busto: pintaJa(busto, cor, w), meio: (e + f + 1) / 2, alto: h }; monte.minis.set(k, r); return r;
}
 
function rostoDe(o) {
  const k = 'r' + JSON.stringify(o.m); if (monte.minis.has(k)) return monte.minis.get(k); const F = monta(o.E, GATOS, MONTE_DADOS, 'rosto').rosto, ls = F.camadas['olhos-1'], ys = ls.flatMap((l, y) => /[^.]/.test(l) ? [y] : []), c = novo(F.larg, F.camadas.cabeca.length), p = c.getContext('2d');
  for (const n of ['orelha-esquerda', 'orelha-direita-1', 'cabeca', 'boca-fechada', 'olhos-1']) p.drawImage(pintaJa(F.camadas[n], F.cor, F.larg), 0, 0); const r = { c, olho: Math.round((ys[0] + ys.at(-1)) / 2) }; monte.minis.set(k, r); return r;
}
function cartaoMonte(o, dx) {
  const { y, w, h, sim } = o, x = o.x + dx, perto = 'olhos' in o.m || 'idoso' in o.m, m = perto ? rostoDe(o) : miniDe(o); R(VINHO, x, y + h, w, 1); R(sim ? RUBRO : AZUL, x, y, w, h); R(sim ? CLARO : FUNDO1, x + 1, y + 1, w - 2, h - 2); if (!sim) R(FUNDO2, x + 1, y + 1, w - 2, 3); if (sim) { R(RUBRO, x + 1, y + 1, w - 2, 1); R(RUBRO, x + 1, y + 1, 1, h - 2); R(RUBRO, x + w - 2, y + 1, 1, h - 2); R(RUBRO, x + 1, y + h - 2, w - 2, 1); }
  if (perto) { const k = sim ? 2 : 1; recorta(x + k, y + k, w - 2 * k, h - 2 * k, () => q.drawImage(m.c, x + Math.round((w - m.c.width) / 2), y + Math.round(h * .42) - m.olho)); } else if (w < 50) { const k = sim ? 2 : 1; recorta(x + k, y + k, w - 2 * k, h - 2 * k, () => q.drawImage(m.busto, Math.round(x + w / 2 - m.meio), y + h - 1 - m.alto)); } else recorta(x + 1, y - 9, w - 2, h + 8, () => q.drawImage(m.c, x + Math.round((w - m.w) / 2), y + h - 2 - m.h));
  if (o.rotulo) { const B = monte.modo === 'B', rw = mede(o.nome) + 10; if (lado && !B) placa(Math.round(x + (w - rw) / 2), y + h + 3, rw, 13); noMeio(o.nome, x + w / 2, y + h + 6, B ? ESC : CLARO); } 
}
 
function pedacoDe(j, w, h) {
  const k = 'p' + j + [w, h]; if (monte.minis.has(k)) return monte.minis.get(k); const c = novo(w, h), p = c.getContext('2d'); p.fillStyle = FUNDO1; p.fillRect(0, 0, w, h);
  if (j > 2) { const r = rostoDe({ m: { rosto: 1 }, E: monte.E }), F = monte.G.rosto, ls = F.camadas['olhos-1'], xs = ls.flatMap(l => [...l].flatMap((v, x) => v === '.' ? [] : [x])), meio = Math.round((Math.min(...xs) + Math.max(...xs)) / 2); p.drawImage(r.c, j === 3 ? Math.round(w / 2) - Math.round((Math.min(...xs) + meio) / 2) : Math.round(w / 2) - meio, j === 3 ? Math.round(h / 2) - r.olho : Math.round(h / 2) - r.olho - 13); }
  else { const g = monte.G.quadros['sentado-111'], ls = g.linhas, W0 = ls[0].length, m = pintaJa(ls, monte.G.cor, W0); let e = 1e9, f = 0; ls.slice(0, 14).forEach(l => [...l].forEach((v, x) => { if (v !== '.') { e = Math.min(e, x); f = Math.max(f, x); } })); const cab = Math.round((e + f + 1) / 2); p.drawImage(m, Math.round(w / 2) - (j === 1 ? cab - 5 : cab), [-Math.max(0, 15 - (h >> 1)), -(ls.length - h - 5), -(ls.length - h)][j]); }
  monte.minis.set(k, c); return c;
}
function feitaMonte(b, dx, dy) { 
  const x = b.x + dx, y = b.y + dy, B = monte.modo === 'B', cw = 30, o = opcoesMonte(b.j).find(o => o.sim), s = o ? o.nome.replace('Olhos: ', '') : '', m = y + (b.h - 7 >> 1); R(B ? '#cfc7ae' : '#2d4250', x, y, b.w, b.h); R(CLARO, x + 1, y + 1, b.w - 2, b.h - 2); q.drawImage(pedacoDe(b.j, cw, b.h - 2), x + 1, y + 1); R(B ? '#cfc7ae' : '#2d4250', x + cw + 1, y + 1, 1, b.h - 2); escreveEm(s, x + cw + 6, m, ESC); ['#...', '##..', '###.', '####', '###.', '##..', '#...'].forEach((l, k) => [...l].forEach((p, j) => { if (p === '#') R('#8b7f68', x + b.w - 9 + j, m + k, 1, 1); }));
}
function botaoMonte(s, k, b, dx, dy, forte, apaga) { const x = b.x + dx, y = b.y + dy, sim = monte.dedo && monte.dedo.k === k && !apaga; R(VINHO, x, y + b.h, b.w, 1); R(apaga ? '#5b6a70' : ESC, x, y, b.w, b.h); R(apaga ? '#8b9a9c' : sim ? '#2b4a45' : forte ? VERDE : '#46647a', x + 1, y + 1, b.w - 2, b.h - 2); noMeio(s, x + b.w / 2, y + 4, apaga ? '#4c5a60' : CLARO); }
const abaMonte = (s, b, dx, dy, sim) => { R(sim ? RUBRO : AZUL, b.x + dx, b.y + dy, b.w, b.h); R(sim ? CLARO : FUNDO1, b.x + dx + 1, b.y + dy + 1, b.w - 2, b.h - 2); noMeio(s, b.x + dx + b.w / 2, b.y + dy + 4, ESC); };
function balaoMonte(letras, cx, y1, min, max, cabe) {
  const M = monte, ls = quebra(M.frase, cabe), w = Math.max(...ls.map(mede)) + 12, h = ls.length * 11 + 6, x = Math.max(min, Math.min(max - w, Math.round(cx - w / 2))), y = y1 - h; redondo(AZUL, x, y, w, h); redondo(creme(), x + 1, y + 1, w - 2, h - 2); R(AZUL, cx - 4, y1 - 1, 7, 1); [5, 3, 1].forEach((n, i) => { R(AZUL, cx - 2 - (n >> 1), y1 + i, n + 2, 1); R(creme(), cx - 1 - (n >> 1), y1 + i - 1, n, 1); }); R(AZUL, cx - 1, y1 + 3, 1, 1);
  let i = 0; q.fillStyle = ESC; ls.forEach((l, j) => { let X = Math.round(x + w / 2 - mede(l) / 2); for (const c of l) { if (i++ >= letras) return; escreve(c, X, y + 4 + j * 11); X += larg(c); } i++; }); return { x, y };
}
function passoMonte(t, dt) {
  const M = monte, E = M.E, B = M.modo === 'B', hora = horaAgora(), u = t - M.desde, a = arrumaMonte();
  if (M.passo === 5 && !M.disseNome && nomeVale(E.nome) && t - M.digitou > 700) { M.disseNome = true; fala(); return passoMonte(t, 0); } 
 
  const leva = (v, alvo, ms) => { if (quieto || Math.abs(alvo - v) < .6) return alvo; return v + (alvo - v) * (1 - Math.exp(-dt / ms)); }, fora = M.sai;
  M.oy = leva(M.oy, fora ? oyBase : a.pe - 235, 80); M.y1 = leva(M.y1, fora && !lado ? H + 80 : a.y1, 80); M.lx = leva(M.lx, fora && lado ? W - lado.x + 4 : 0, 80); M.dx = leva(M.dx, 0, 70); oy = Math.round(M.oy); const dy = Math.round(M.y1) - a.y1, lx = Math.round(M.lx), dx = Math.round(M.dx) + lx;
  if (fora && (quieto || M.oy === oyBase && (lado ? M.lx === W - lado.x + 4 : M.y1 === H + 80) || t - M.saiu > 900) && (!M.fim || M.fim.historico)) return acabaMonte();
  const letras = M.tempos.filter(s => s <= u).length, ult = M.frase[letras - 1], falando = letras && letras < M.frase.length && !'.?! '.includes(ult), boca = falando && !quieto ? [1, 2, 2, 1, 0, 2, 1][Math.floor(u / 95) % 7] : 0;
  const p = (t + 900) % 3900, fixo = M.passo === 3 && u < M.tempos.at(-1) + 2500, pisca = quieto || fixo ? 1 : p < 70 || p >= 170 && p < 240 ? 2 : p < 170 ? 3 : 1, troca = quieto || u >= 140 || M.cara === M.antes ? 0 : u < 70 ? 2 : 3; if (u >= 140) M.antes = M.cara; const olhos = troca || pisca;
 
  const s = t / 1000 % 4.2, r = quieto ? 1 : s < .35 ? 2 : s < 1.35 ? 3 : s < 1.85 ? 2 : 1, rb = (t + 2000) % 5600, rabo = quieto ? 1 : rb < 170 || rb >= 760 && rb < 940 ? 2 : rb < 760 ? 3 : 1, quadro = comBoca(M.G, `sentado-${r}${olhos}${rabo}`, B ? boca : 0);
  const e = M.sala.estado({ hora, t: t / 1000, quieto, quadro, pote: escolha.pote, ...moveis(), lugar: null }); som.quarto(hora, e, t); escuro = Math.max(0, Math.min(1, (e.L.expo - .42) / .58)); if (e.chave !== M.feita) { M.feita = e.chave; img.data.set(M.sala.pinta(e)); pq.putImageData(img, 0, 0); sujo = true; }
  const caret = M.passo === 5 && comTeclado() ? 1 + Math.floor(t / 530) % 2 : 0, nova = ['monte', oy, dy, dx, lx, letras, boca, olhos, caret, a.y1, !!a.feitas, dedo && dedo.join(), caladoAgora()].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false;
  fundo(); const x = a.x + lx, w = a.w, f0 = M.G.quadros['sentado-111'], cabx = ox + SALA.M + f0.x + f0.linhas[0].length - 17, titulo = B ? E.ela ? 'A minha gata' : 'O meu gato' : `${PASSOS_MONTE[M.passo]}  ·  ${M.passo + 1} de 6`, tx = lado ? 3 : bx + 3, ty = a.seg + 3, tw = mede(titulo) + 10; let livreTitulo = lado || oy + f0.y > ty + 12 || cabx - 14 > tx + tw; 
  if (!B) {
    if (!lado) R(AZUL, 0, a.y1 + dy, W, H + 90); caixaEm({ alt: 1, frase: M.frase, letras, rosto: { cara: M.cara, olhos, boca, esq: '1', dir: '1' } }, x, w, a.y1 + dy);
  } else {
    if (!fora && lx < 2) { const b = balaoMonte(letras, cabx, oy + f0.y - (M.G.novo ? 2 : 5), lado ? 3 : bx + 3, lado ? lado.x - 3 : bx + BW - 3, lado ? 100 : 112); livreTitulo &&= lado || b.y > ty + 13 || b.x > tx + tw; }
    const y = a.y1 + dy; R(VINHO, x, y + a.alto, w, 1); R(AZUL, x, y, w, a.alto); R(creme(), x + 1, y + 1, w - 2, a.alto - 2); PASSOS_MONTE.forEach((s, i) => abaMonte(s, a.abas[i], lx, dy, i === M.passo));
  }
  if (livreTitulo && !fora) { placa(tx, ty, tw, 13); escreveEm(titulo, tx + 5, ty + 3, OSSO); }
  recorta(lado ? x + 1 : 0, lado ? 0 : 0, lado ? w - 2 : W, H, () => { if (a.cartoes) for (const c of a.cartoes) cartaoMonte({ ...c, y: c.y + dy }, dx); });
  if (a.feitas) for (const b of a.feitas) feitaMonte(b, lx, dy);
  if (a.campo) { const c = a.campo, X = c.x + lx, Y = c.y + dy, at = campoNome.selectionStart ?? 99; R(VINHO, X, Y + 15, c.w, 1); R(ESC, X, Y, c.w, 15); R(CLARO, X + 1, Y + 1, c.w - 2, 13); escreveEm(E.nome || (caret ? '' : 'Nome'), X + 5, Y + 4, E.nome ? ESC : '#a3947f'); if (caret === 1) R(RUBRO, X + 5 + (E.nome ? mede([...E.nome].slice(0, at).join('') || ' ') + (at ? 2 : -4) : 0), Y + 3, 1, 9); }
  const vale = nomeVale(E.nome), n = a.bot; for (const k in n) { if (k === 'ele' || k === 'ela') abaMonte(k === 'ele' ? 'Ele' : 'Ela', n[k], lx, dy, E.ela === (k === 'ela')); else botaoMonte({ volta: 'Voltar', mais: M.mais ? 'Mais 4' : 'Mais ' + (opcoesMonte().length - 4), segue: 'Seguir', pronto: 'Pronto' }[k], k, n[k], lx, dy, k === 'segue' || k === 'pronto', k === 'pronto' && !vale); }
  iconeSom(); if (dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; } mostra(); poeBotaoSom(); botoesMonte(a);
}
 
function botoesMonte(a) {
  const M = monte, ks = Object.keys(a.zonas).filter(k => k !== 'campo'), lista = [M.modo, M.passo, M.mais, ks].join(), cx = $('bmonte'), ops = opcoesMonte(), nome = { volta: 'Voltar', mais: 'Mais opções', segue: 'Seguir', pronto: 'Pronto', ele: 'Ele', ela: 'Ela' };
  if (lista !== M.lista) { M.lista = lista; cx.replaceChildren(...ks.map(k => { const b = document.createElement('button'); b.dataset.k = k; b.onclick = () => fazMonte(k); return b; })); }
  for (const b of cx.children) { const k = b.dataset.k, o = /^op/.test(k) && ops[+k.slice(2)]; poeEmCima(b, a.zonas[k]); b.setAttribute('aria-label', o ? o.nome : /^aba/.test(k) ? PASSOS_MONTE[+k.slice(3)] : /^ver/.test(k) ? 'Mudar ' + PASSOS_MONTE[+k.slice(3)].toLowerCase() : nome[k]); if (o || k === 'ele' || k === 'ela' || /^aba/.test(k)) b.setAttribute('aria-pressed', String(o ? o.sim : k === 'ele' ? !M.E.ela : k === 'ela' ? M.E.ela : +k.slice(3) === M.passo)); if (k === 'pronto') b.setAttribute('aria-disabled', String(!nomeVale(M.E.nome))); }
  if (M.passo === 5 && !M.sai) { campoNome.hidden = false; poeEmCima(campoNome, a.zonas.campo); if (!comTeclado() && campoNome.value !== M.E.nome) campoNome.value = M.E.nome; } else campoNome.hidden = true;
}
