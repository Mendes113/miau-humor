const Andar = (() => {
const DE = '../casa/comodos/', V_AND = '?v=6', V_PAS = '?v=6', FILA_ = ['varanda', 'cozinha', 'quarto', 'banheiro', 'lavanderia'], NOME_C = { quarto: 'Quarto', cozinha: 'Cozinha', varanda: 'Varanda', banheiro: 'Banheiro', lavanderia: 'Lavanderia' }, NO = { quarto: 'no quarto', cozinha: 'na cozinha', varanda: 'na varanda', banheiro: 'no banheiro', lavanderia: 'na lavanderia' };
let aqui = 'quarto', dele = 'quarto', desl = 0, indo = null, canto = null, vem = null, chegou = -1e9, saindo = null, pires = 0, fimDoPires = -1e9, nome = null, cartao = null, gesto = null, ultimoCanto = null, ultimaFala = -1e9, tocadas = 0, altura = 0, Z = []; 
const cena = {}, ditas = {}, falou = {}, A = () => Avanco.A, abertos = () => A() ? A().comodos.abertos() : ['quarto'], aberto = n => abertos().includes(n), pronto = n => n === 'quarto' || !!cena[n], fora = () => aqui !== 'quarto', longe = () => dele !== aqui, junto = () => !!A() && A().conf.tem('jeito:junto'), l44 = () => Math.ceil(44 * d / z);
const comodo = n => ComodosDaCasa.COMODOS[n], quemE = () => ({ desenho: id === 'meu' ? meu.desenho : id, branco: id === 'meu' ? meu.branco || 0 : 0 });

 
let vindo = null, falhouEm = -1e9, querIr = null, quis = null; 
function prepara() {
  if (vindo || !gato || !abertos().some(n => !pronto(n)) || relogio - falhouEm < 8000) return;
  vindo = (async () => {
    await TelaAv.dosCantos(); if (!window.CenaComodo) for (const n of ['fichas', 'comodos', 'cena-comodo', 'passagem']) await pega(DE + n + '.js' + (n === 'passagem' || n === 'cena-comodo' ? V_PAS : V_AND));
    for (const n of abertos()) if (!pronto(n)) { const f = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `${DE}folhas/${n}.png${V_AND}`; }); cena[n] = CenaComodo(comodo(n), FICHAS[n], f, gato, quemE()); }
    arruma(); sujo = true; if (querIr) { const n = querIr; querIr = null; vaiPara(n); }
  })().catch(e => { console.warn('comodos: nao chegou', e); falhouEm = relogio; }).then(() => { vindo = null; });
}
 
const meusCantos = () => ['geladeira', 'rede', 'banheira', 'cesto'].filter(k => A().conf.tem('lugar:' + k)).concat(Object.keys(A().comodos.e.cantos)), arruma = () => { for (const n in cena) cena[n].arruma(meusCantos().filter(k => CantosDaCasa.CANTOS[k].comodo === n)); };
const achados = () => { const e = A().comodos.e; if (!e.achou || typeof e.achou !== 'object' || Array.isArray(e.achou)) e.achou = {}; return e.achou; };
function sorteiaCanto(n) { if (n === 'quarto' || TelaAv.papel()) return null; const tem = meusCantos().filter(k => CantosDaCasa.CANTOS[k] && CantosDaCasa.CANTOS[k].comodo === n), novos = tem.filter(k => !achados()[k]); return novos.length ? novos[Math.min(novos.length - 1, sorte() * novos.length | 0)] : CantosDaCasa.sorteia(n, { tem, ultimo: ultimoCanto, sorte }); }

 
const OCUPA = ['comer', 'cheirar', 'olhando', 'terminando', 'sache'], ocupado = () => { const J = jogo.estado(); return !!J.sache || OCUPA.includes(J.ato) || J.quer === 'comer' || J.pose === 'comer' || J.saco !== 'chao'; };
 
const preso = () => ocupado() || dele === 'quarto' && TelaAv.comVisita();
 
const paraOJogo = base => ({ ...base, comVisita: () => emFesta() || TelaAv.falaEspera() || !!(base.comVisita && base.comVisita()), segura: a => emFesta() ? a.frase !== festa.frase : TelaAv.falaEspera(),
  lar: () => dele === 'quarto' ? base.lar() : jogo && (jogo.estado().sache || relogio < fimDoPires + 260) ? 'prato' : 'sentado',
  cama: () => { if (dele === 'quarto') return base.cama(); const L = comodo(dele).lugares, l = Object.keys(L).filter(k => L[k].poses); return l[Math.min(l.length - 1, sorte() * l.length | 0)]; },
  poses: n => dele === 'quarto' ? base.poses(n) : comodo(dele).lugares[n].poses, tem: n => dele !== 'quarto' || base.tem(n), recado: () => dele === 'quarto' ? base.recado() : null, onde: c => dele === 'quarto' ? c || 'tapete' : dele + ':' + c,
 
  aoPote() { if (dele === 'quarto') return false; if (!longe()) saindo = { v: { ...v }, n: dele, desde: relogio }; dele = 'quarto'; canto = null; rotulo(); return true; },
});
 
 
let festa = null; const jaFoi = {}, FESTA = { luz: 300, placa: 850, fim: 3000, fala: 3100, desiste: 25000 }, emFesta = () => !!festa;
function entradas() { const e = A().comodos.e; if (!e.entrou || typeof e.entrou !== 'object' || Array.isArray(e.entrou)) e.entrou = { ...e.abertos }; return e.entrou; }
const estreou = n => n === 'quarto' || !A() || n in entradas(), porEntrar = () => A() && abertos().find(n => !estreou(n) && !jaFoi[n]) || null;
 
function abriu(n) { prepara(); if (flagra && !flagra.foto) acabaFlagra(); if (ocupado()) return false; dele = n; canto = vem = null; jogo.muda(); chegou = -1e9; if (v) v = { ...v, quadro: 'sentado-131', noComodo: { nome: 'sentado', pose: 'sentado' }, fala: null, sache: undefined, molho: 0 }; rotulo(); return true; }
 
function estreiaEm(n) { jaFoi[n] = 1; festa = { n, desde: null, frase: null }; nome = null; quis = null; TelaAv.sai(); jogo.largaOPote(); jogo.baixa(); if (longe()) abriu(n); Avanco.aviso('comodo', { id: n }); }
function andaFesta(t) {
  if (!festa) return; const n = festa.n; if (n !== aqui || desl || indo) { festa = null; return; } if (festa.desde === null) { festa.desde = t; if (!longe()) chegou = t - 240; } const u = t - festa.desde, J = jogo.estado(); if (u < FESTA.fim + 100) sujo = true;
  if (longe() && !vem && !ocupado()) vem = { em: t + 350 }; if (u > FESTA.luz && !festa.luz) { festa.luz = true; somDaCoisa('toc'); }
  if (!festa.frase) { if (u > FESTA.fala && !longe() && !J.ato && J.fala === 'nada') { const f = festa.frase = comodo(n).falas[0]; falou[n] = ultimaFala = t; ditas[n] = [f]; jogo.comenta(f); entradas()[n] = 1; A().guarda('comodos'); } }
  else if (J.fala !== 'nada') festa.falou = true; else if (festa.falou) { festa = null; TelaAv.mostraFases(n); return; }
  if (u > FESTA.desiste) festa = null;
}
 
function escuroDaFesta() { if (!festa || festa.n !== aqui) return 0; if (festa.desde === null) return .72; const u = relogio - festa.desde - FESTA.luz; if (u < 0) return .72; if (quieto) return u < 480 ? .72 - .12 * Math.ceil(u / 96) : 0; return u < 120 ? .14 : u < 250 ? .4 : u < 380 ? .07 : u < 510 ? .2 : 0; }
const placaNaTela = () => !!festa && festa.desde !== null && relogio - festa.desde >= FESTA.placa && relogio - festa.desde <= FESTA.fim;
 
function longeDoRosto(x, y, w, h, topo_ = y) {
  const c = TelaAv.cabecaDele(); if (!c || x >= c.x1 + ox + M || x + w <= c.x0 + ox + M || y >= c.y1 + oy || y + h <= c.y0 + oy) return y; const cima = c.y0 + oy - h - 1; return cima >= topo_ ? cima : c.y1 + oy + 1;
}
const lugarNome = () => { const w = mede(nome.s) + 14, x = Math.round((lado ? ox + SW / 2 : W / 2) - w / 2), y = lado ? topo() : Math.max(topo() + 17, ...Object.values(doAlto()).map(b => b.y + b.h + 3)); return { x, y: longeDoRosto(x, y, w, 15), w, h: 15 }; }; 
function pintaFesta() {
  if (!placaNaTela()) return; const u = relogio - festa.desde - FESTA.placa, s = `${festa.n === 'banheiro' ? 'O' : 'A'} ${NOME_C[festa.n].toLowerCase()} abriu`, w = mede(s) + 30, x = Math.round((lado ? ox + SW / 2 : W / 2) - w / 2); const p = quieto ? 1 : Math.min(1, u / 260), fim = FESTA.fim - FESTA.placa; let y = (lado ? topo() + 4 : Math.max(topo() + 17, ...Object.values(doAlto()).map(b => b.y + b.h + 5))) - Math.round((1 - p) ** 2 * 12); y = longeDoRosto(x - 2, y - 2, w + 4, 23) + 2;
  if (!quieto) for (let i = 0; i < 16; i++) { const k = u - i * 45, a = i * 2.4; if (k < 0 || k > 1300) continue; const r = 1 - (1 - k / 1300) ** 2, X = Math.round(x + w / 2 + Math.cos(a) * (w / 2 + 6) * (.55 + .6 * r)), Y = Math.round(y + 9 + Math.sin(a) * 20 * r + 26 * (k / 1300) ** 2); if (k > 950 && Math.floor(k / 70) % 2) continue; R(i % 3 ? OURO : CLARO, X, Y, i % 2 ? 1 : 2, i % 2 ? 1 : 2); }
  q.globalAlpha = quieto ? 1 : Math.max(.01, Math.min(1, Math.ceil(Math.min(u / 160, (fim - u) / 240) * 4) / 4)); redondo(OURO, x - 2, y - 2, w + 4, 23); redondo(ESC, x - 1, y - 1, w + 2, 21); PATA.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') { R(OURO, x + 5 + i, y + 6 + j, 1, 1); R(OURO, x + w - 12 + i, y + 6 + j, 1, 1); } })); escreveEm(s, x + 15, y + 6, CLARO); q.globalAlpha = 1;
}
 
const naPorta = n => { pagina(n, 0); passagens(n); q.globalAlpha = .72; R('#17111c', 0, 0, W, H); q.globalAlpha = 1; };
function entrei(n) { cartao = null; if (flagra && !flagra.foto) acabaFlagra(); aqui = n; desl = 0; indo = null; vem = null; saindo = null; antesSala = ''; $('lido').textContent = `${n === 'banheiro' ? 'O' : 'A'} ${NOME_C[n].toLowerCase()} abriu`; estreiaEm(n); rotulo(); }

function rotulo() { postos = ''; sujo = true; const l = ELA[id] ? 'na gata' : 'no gato'; $('bgato').setAttribute('aria-label', canto && !longe() ? 'Achar ' + (ELA[id] ? 'a gata' : 'o gato') : 'Fazer carinho ' + l); $('tela').setAttribute('aria-label', fora() ? `${NOME_C[aqui]}. ${NOMES[id]} está ${longe() ? NO[dele] : 'aqui'}` : `O quarto. ${NOMES[id]} está ${longe() ? NO[dele] : 'aqui'}, com o pote, o saco de ração e o sachê`); document.body.classList.toggle('fora', fora()); }
 
function traz(escondido = false, qual = null) {
  vem = null; if (!longe() && !canto && !escondido) return; dele = aqui; canto = null; saindo = null; fimDoPires = -1e9; pires = 0; jogo.muda(); chegou = relogio; const J = jogo.estado(), c = qual || escondido && J.fala === 'nada' && !J.porDizer && sorteiaCanto(aqui); 
  if (c) { canto = { id: c, sai: null }; ultimoCanto = c; } else recebe(); if (fora()) Avanco.aviso('comodo', { id: aqui }); rotulo();
}
 
function recebe() { if (festa || !fora() || longe() || canto || jogo.estado().porDizer || jogo.estado().fala !== 'nada' || relogio - (falou[aqui] ?? -1e9) < 90000) return; falou[aqui] = relogio; const l = comodo(aqui).falas, a = ditas[aqui] ||= [], p = l.filter(x => !a.includes(x)), f = p[Math.min(p.length - 1, sorte() * p.length | 0)]; ditas[aqui] = [...a, f].slice(-2); ultimaFala = relogio; jogo.comenta(f); }
function chama() { if (!longe() || vem) return; if (preso()) return vaiPara(dele); vem = { em: relogio + (quieto ? 0 : 350) }; $('lido').textContent = `${NOMES[id]} vem vindo`; sujo = true; }
 
function antesDe(alvo) {
  if (!['sache', 'pote', 'saco'].includes(alvo)) return false; if (longe()) { if (alvo === 'sache' && !temSache()) { pulinho = relogio; return true; } if (jogo.estado().sache || TelaAv.comVisita() && dele === 'quarto') { vaiPara(dele); return true; } traz(); return false; }
  if (canto && alvo === 'sache' && temSache()) { saiDoCanto(() => { jogo.aperta('sache'); jogo.solta(); }); return true; } return false;
}
 
const somDaCoisa = n => { if (Sons.ligado) Sons.toca('../../casa/comodos/som/' + n, { volume: .8 }); };
function saiDoCanto(depois = null) { if (!canto) return; if (depois) canto.depois = depois; if (canto.sai !== null) return; canto.sai = relogio; somDaCoisa(cena[dele].assusta(canto.id, relogio / 1000)); const a = achados(); if (!a[canto.id]) { a[canto.id] = 1; A().guarda('comodos'); } sujo = true; }
function andaCanto() { if (!canto || canto.sai === null || relogio - canto.sai < (quieto ? 0 : SAIDA_DO_CANTO)) return; const { id: k, depois } = canto; canto = null; chegou = relogio; rotulo(); if (depois) depois(); else { ultimaFala = falou[aqui] = relogio; jogo.comenta(CantosDaCasa.CANTOS[k].fala); } }
function tocaCoisa(n) {
  const c = cena[aqui]; if (!c) return; somDaCoisa(c.toca(n, relogio / 1000)); sujo = true; const J = jogo.estado(); if (longe() || canto || relogio - ultimaFala < 6000 || J.ato || J.pose || J.quer || J.fala !== 'nada' || tocadas++ && sorte() < .5) return; ultimaFala = relogio; jogo.comenta(c.D.coisas[n][1]);
}

 
const vaoAte = n => PassagemDaCasa.larga(...emOrdem(n)), emOrdem = n => FILA_.indexOf(n) > FILA_.indexOf(aqui) ? [aqui, n] : [n, aqui], passoAte = n => { const s = FILA_.indexOf(n) - FILA_.indexOf(aqui); return vaoAte(n) + (s === 1 ? ponta(aqui, 1) - ponta(n, -1) : s === -1 ? ponta(n, 1) - ponta(aqui, -1) : W); }; 
const vizinho = s => FILA_[FILA_.indexOf(aqui) + s] || null, podeIr = n => !!n && aberto(n) && pronto(n), livre = () => noQuartoAgora() && !arco && !flagra && !chegando && !desl && !indo;
function vai(s) { const n = vizinho(s); if (!n || indo) return; if (!aberto(n)) return mostraPorta(n); vaiPara(n); }
function vaiPara(n, qual = null) {
  if (!FILA_.includes(n) || indo || flagra && flagra.foto) return; quis = qual && meusCantos().includes(qual) ? { n, qual } : null; if (n === aqui) return void (quis && mostraCanto()); if (!podeIr(n)) { if (aberto(n)) { querIr = n; prepara(); } return; } cartao = null; TelaAv.sai(); if (flagra) acabaFlagra(); jogo.baixa(); 
  if (quieto) { desl = 0; return chega(n); } const s = FILA_.indexOf(n) > FILA_.indexOf(aqui) ? 1 : -1; indo = { de: desl, ate: -s * passoAte(n), desde: relogio, para: n }; sujo = true;
}
function chega(n) {
  aqui = n; desl = 0; indo = null; vem = null; saindo = null; antesSala = ''; nome = { s: NOME_C[n], desde: relogio }; som.pausa(relogio - t0); $('lido').textContent = NOME_C[n]; rotulo();
  if (!estreou(n)) return estreiaEm(n); if (quis && quis.n === n && mostraCanto()) return; quis = null; if (longe()) return; if (fora()) Avanco.aviso('comodo', { id: n }); const J = jogo.estado(); if (fora() && !canto && !J.ato && !J.quer && !J.pose && J.fala === 'nada') { const c = sorteiaCanto(n); if (c) return traz(true, c); } recebe();
}
 
function mostraCanto() { const c = quis; quis = null; if (!c || !pronto(c.n) || preso()) return false; traz(true, c.qual); return true; }
 
function emCasa() { cartao = null; if (!fora() && !desl) return; aqui = 'quarto'; desl = 0; indo = null; vem = null; if (junto() && longe() && !preso()) traz(); saindo = null; rotulo(); repinta(); }
function andaTela() { if (!indo) return; const u = Math.min(1, (relogio - indo.desde) / (120 + 200 * Math.abs(indo.ate - indo.de) / W)), s = 1 - (1 - u) ** 3; desl = Math.round(indo.de + (indo.ate - indo.de) * s); sujo = true; if (u === 1) { const p = indo.para; indo = null; desl = 0; if (p) chega(p); } }

 
function passo(t, real, dt) {
  andaTela(); if (abertos().length > 1) prepara(); else preparaPorta(); if (cartao && t - cartao.desde > 7000) cartao = null; andaFesta(t); andaVazio(dt); if (nome && t - nome.desde > 1700) nome = null; if (saindo && t - saindo.desde > 260) saindo = null; andaCanto();
  if (vem && t >= vem.em) { if (festa ? ocupado() : preso()) vem.em = t + 400; else traz(!festa); } else if (!vem && longe() && !desl && !indo && !preso() && (junto() || !fora() && (TelaAv.pendente() || TelaAv.comVisita()))) vem = { em: t + 600 };
  if (dele !== 'quarto' && !cena[dele]) { t0 += dt; return { ...jogo.passo(t - t0, real, sacheNoChao()), lugar: null, fala: null, sache: undefined }; }
  if (longe() && !ocupado() || canto) t0 += dt; const c = dele !== 'quarto' ? cena[dele].come : { dx: 0, dy: 0 }, chao = sacheNoChao(), r = jogo.passo(t - t0, real, { x: chao.x - c.dx, y: chao.y - c.dy }), la = dele !== 'quarto'; 
  if (la) {
    if (r.sache) { const s = r.sache = { ...r.sache, x: r.sache.x + c.dx, y: r.sache.y + c.dy }; if (s.tira) s.tira = [s.tira[0] + c.dx, s.tira[1] + c.dy]; if (s.cai) s.cai = s.cai.map(([x, y, l]) => [x + c.dx, y + c.dy, l]); }
    const { dx, dy } = cena[dele].posicao(r.lugar); r.noComodo = r.lugar; r.lugar = { dx, dy, frente: [] }; r.peso = 0; const e = jogo.estado(), quer = e.sache || e.pose === 'comer' || t < fimDoPires ? 1 : 0; if (e.sache) fimDoPires = t + 700; pires = quieto ? quer : pires + Math.max(-dt / 220, Math.min(dt / 220, quer - pires));
  } else { r.peso = r.lugar ? r.lugar.peso : 0; r.lugar = r.lugar && posicao(gato, r.lugar); }
 
  if (!longe() && t - chegou < 420 && !quieto && r.quadro.startsWith('sentado-')) r.quadro = t - chegou < 330 ? 'sentado-131' : 'sentado-121'; if (longe() || canto) r.fala = null; return r;
}
 
let vazio = 0; const VAZIO = 6000, quietoNoCanto = () => { const J = jogo.estado(); return preso() || !!J.pose || J.dormindo || J.ato === 'sono' || !!flagra; };
function andaVazio(dt) { if (!longe() || desl || indo || festa || cartao || vem) { vazio = 0; return; } if ((vazio += dt) >= VAZIO && !quietoNoCanto()) { vazio = 0; chama(); } }
const some = () => quieto ? 1 : Math.min(1, Math.ceil((relogio - chegou) / 60) / 4);
 
const alt = (f, dt) => altura = f && !f.fica ? f.alt : quieto ? 0 : Math.max(0, altura - dt / 260);
const semEle = () => dele === 'quarto' ? {} : { quadro: null, frente: true, lugar: null, sache: sacheParado(), molho: 0, graos: [], peso: 0 };

 
function pagina(n, X, vazio = null) { 
  q.save(); q.beginPath(); q.rect(X, 0, W, H); q.clip();
  if (n === 'quarto') { q.translate(X, 0); fundoDoQuarto(); if (desl && !vazio) pintaSache(); q.restore(); return; }
  const c = cena[n]; c.hora(horaAgora(), { chuva: chove(), ...(vazio && { faixa: vazio.map((x, i) => x - X - ox - M + (i ? 24 : -24)) }) }); const t = relogio / 1000, mora = dele === n && !!v && !biblio && !vazio, esc = mora && canto, sai = saindo && saindo.n === n && !vazio, w = mora && !esc ? { ...v, lugar: v.noComodo } : sai ? { ...saindo.v, quadro: 'sentado-131', lugar: saindo.v.noComodo, sache: null, molho: 0 } : null;
  c.desenha(q, X + ox + M, oy, { t, v: w, some: sai && !mora ? Math.max(0, 1 - Math.ceil((relogio - saindo.desde) / 60) / 4) : mora ? some() : 1, pires: mora ? pires : 0, quieto: quieto || vazio && !chove(), larga: naTelaLarga(), canto: esc ? canto.id : null, sai: esc && canto.sai !== null ? Math.min(1, (relogio - canto.sai) / SAIDA_DO_CANTO) : 0 });
  for (let y = oy; y > 0; y -= 2) q.drawImage(q.canvas, X, oy, W, 2, X, y - 2, W, 2); if (oy + SH < H) q.drawImage(q.canvas, X, oy + SH - 1, W, 1, X, oy + SH, W, H - oy - SH); if (!vazio) c.sache(q, X + ox + M, oy, mora && v.sache || sacheParado()); if (desl && !vazio) { q.translate(X, 0); pintaSache(); } q.restore();
}
 
function paginaDaPorta(n, X, s) {
  const y0 = oy + (aqui === 'quarto' ? 200 : 216), P = TelaAv.pecas(), w = 42, h = 92, x = s > 0 ? X + 9 : X + W - 9 - w; q.save(); q.beginPath(); q.rect(X, 0, W, H); q.clip(); R('#4c3d49', X, 0, W, H); R('#5a4a56', X, y0 - 6, W, 6); R('#3a2a2c', X, y0, W, H - y0); R('#2c1f22', s > 0 ? X : X + W - 2, 0, 2, H);
  if (P) P.porta(x, y0 - h, w, h, 0); else { R('#4a2a22', x - 2, y0 - h - 2, w + 4, h + 2); R('#8a5636', x, y0 - h, w, h); R(OURO, x + w - 3, y0 - (h >> 1), 1, 2); } q.restore();
}
 
 
const LUGAR = { quarto: { '-1': [-80, -101], 1: [221, 205] }, cozinha: { '-1': [-152, -175] }, banheiro: { '-1': [-143], 1: [232, 226] }, lavanderia: { '-1': [-139] } };
 
const emX = () => ox + M, naTelaLarga = () => !!lado && medir.h >= 480, doLado = (n, s) => FILA_[FILA_.indexOf(n) + s] || null, comLuz = () => ({ h: horaAgora(), chuva: chove() }), estaEm = n => dele === n && !!v;
const viuPorta = {}; function beira(n, s) { 
  const l = LUGAR[n] && LUGAR[n][s], m = l && naTelaLarga() && window.PassagemDaCasa && A() && !escolha && !monte && !(arco && arco.t === 'abre') ? doLado(n, s) : null; if (!m) return null; const abriu = aberto(m), aberta = abriu && pronto(m); if (!abriu) viuPorta[m] = 1; else if (!aberta && !viuPorta[m]) return null;
  const x = emX() + l[aberta ? 0 : 1], w = aberta ? PassagemDaCasa.larga(...(s < 0 ? [m, n] : [n, m])) : 54; if (n === 'quarto' ? aberta ? s < 0 ? x < 24 : W - x - w < 16 : s < 0 ? x < 6 : x + w > W - 4 : x + w < 1 || x > W - 8) return null; return { m, x, w, aberta };
}
 
const ponta = (n, s) => { const b = beira(n, s), x = b && b.aberta && b.x - emX(); return s < 0 ? b && b.aberta ? Math.max(-emX(), x + b.w) : -emX() : b && b.aberta ? Math.min(W - emX(), x) : W - emX(); };
 
function preparaPorta() { if (vindo || window.PassagemDaCasa || !gato || !naTelaLarga() || relogio - falhouEm < 8000) return; vindo = pega(DE + 'luz.js?v=4').then(() => pega(DE + 'passagem.js' + V_PAS)).then(() => { sujo = true; }).catch(e => { console.warn('passagem: nao chegou', e); falhouEm = relogio; }).then(() => { vindo = null; }); }
 
const guardados = {}; let feito = -1;
function pedacoDoLado(n, s, b) {
  const hc = comLuz(), aceso = estaEm(b.m), tam = [W, H, ox, oy, b.m].join(), k = [PassagemDaCasa.agora(hc.h, hc.chuva).chave, aceso, b.m === 'quarto' ? [!!larga, JSON.stringify(paraALarga())] : meusCantos()].join(), i = hc.chuva && !quieto ? Math.floor(relogio * .012) % 6 : 0; let g = guardados[n + s];
  if (!g || g.tam !== tam) g = guardados[n + s] = { tam, k: '', f: [], c: null }; const novo_ = g.k !== k; if (!novo_ && g.f[i]) { g.c = g.f[i]; return g; } if (g.c && feito === relogio) { sujo = true; return g; } if (novo_) { g.k = k; g.f = []; g.fundo = null; } feito = relogio;
  const e = s < 0 ? b.m : n, d_ = s < 0 ? n : b.m, x0 = s < 0 ? 0 : b.x - 8, x1 = s < 0 ? b.x + b.w + 8 : W, X = s < 0 ? b.x - emX() - ponta(b.m, 1) : b.x + b.w - emX() - ponta(b.m, -1), era = q; qFolha.clearRect(0, 0, W, H); q = qFolha;
  q.save(); q.beginPath(); const vao = s < 0 ? [0, Math.max(0, b.x)] : [b.x + b.w, W]; q.rect(vao[0], 0, vao[1] - vao[0], H); q.clip(); pagina(b.m, X, vao); PassagemDaCasa.escurece(q, 0, 0, W, H, { ...hc, aceso }); q.restore(); batente(e, d_, b.x, aceso && s); q = era;
  if (aceso) g.fundo = { x: b.x, im: qFolha.getImageData(b.x, 0, b.w, H) }; const c = novo(x1 - x0, H); c.getContext('2d').drawImage(folha, -x0, 0); g.x = x0; g.c = g.f[i] = c; return g;
}
 
function batente(esq, dir, x, lado = 0, k = 1) { PassagemDaCasa.desenha(q, x, { esq, dir, ...comLuz(), W, H, oy, m: emX(), qE: ponta(esq, 1), qD: ponta(dir, -1) }); if (lado) PassagemDaCasa.clarao(q, x, { esq, dir, lado, ...comLuz(), oy, k }); }
 
const PONTAS = { quarto: { '-1': { pedaco: 'rabo', pts: [[16, 176], [18, 184], [16, 193], [12, 202], [6, 208], [-4, 211]] }, 1: { pedaco: 'corpo', x: 25, y: 211 } }, cozinha: { '-1': { pedaco: 'rabo', pts: [[20, 176], [22, 184], [20, 193], [14, 202], [7, 208], [-4, 211]] } }, banheiro: { '-1': { pedaco: 'rabo', pts: [[16, 160], [18, 168], [16, 177], [12, 186], [6, 192], [-4, 195]] }, 1: { pedaco: 'corpo', x: 25, y: 219 } }, lavanderia: { '-1': { pedaco: 'rabo', pts: [[16, 176], [18, 184], [16, 193], [12, 202], [6, 208], [-4, 211]] } } };
for (const n in PONTAS) for (const s in PONTAS[n]) Object.assign(PONTAS[n][s], { id: 'p' + n + s, sombra: [-1, 1], recorte: [5, 100, n === 'cozinha' ? 28 : 22, 230] });
let deQuem = null, pedacoDele = null; const pontaDele = (n, s) => { if (desl || !longe() || quietoNoCanto()) return null; const b = beira(n, s); if (!b || !b.aberta || !estaEm(b.m) || !window.PedacoDele) return null; if (deQuem !== gato) { deQuem = gato; pedacoDele = PedacoDele(gato, quemE()); } const c = PONTAS[n][s]; return c.pedaco === 'corpo' && quemE().desenho === 'siames' ? { ...c, id: c.id + 'fino', recorte: [7, ...c.recorte.slice(1)] } : c; }; 
const chaveDaPonta = () => { if (!naTelaLarga() || !longe()) return ''; const s = FILA_.indexOf(dele) - FILA_.indexOf(aqui), c = Math.abs(s) === 1 && pontaDele(aqui, s); return c ? pedacoDele.chave(c, relogio / 1000, quieto) : ''; };
 
function passagens(n, X = 0, escura = false) {
  if (!escura && n === 'quarto' && Escuro.ultima()) return Escuro.porCima(() => passagens(n, X, true)); 
  if (naTelaLarga()) for (const s of [-1, 1]) { const b = beira(n, s); if (!b) continue; const { h, chuva } = comLuz(); if (!b.aberta) { if (X) { q.save(); q.translate(X, 0); } PassagemDaCasa.porta(q, b.x, { de: n, h, chuva, W, oy, m: emX(), pronta: TelaAv.portaPronta() === b.m }); if (X) q.restore(); continue; }
    const g = pedacoDoLado(n, s, b); q.drawImage(g.c, g.x + X, 0); const c = !X && g.fundo && pontaDele(n, s); if (!c) continue;
    const { L, ab } = PassagemDaCasa.agora(h, chuva), f = g.fundo.im, chave = [g.tam, g.k, c.id].join(); pedacoDele.poe(q, b.x, oy, c, { t: relogio / 1000, quieto, luz: { L, forca: ab * L.expo * .8, chave, atras: { id: chave, cor: (x, y) => { const j = ((y + oy) * f.width + x) * 4; return x < 0 || x >= f.width || y + oy < 0 || y + oy >= H ? null : [f.data[j], f.data[j + 1], f.data[j + 2]]; }, coberto: () => false, lado: () => 1 } } }); }
}
 
function desliza(s, n) {
  if (!naTelaLarga() || doLado(aqui, s) !== n) return false; const [e, d_] = s > 0 ? [aqui, n] : [n, aqui], la = beira(aqui, s), ca = beira(n, -s); if (!(la && la.aberta) && !(ca && ca.aberta)) return false;
  const D = passoAte(n), u = Math.abs(desl) / D, X = desl + s * D, xe = s > 0 ? desl : X, xd = s > 0 ? X : desl, x = xe + emX() + ponta(e, 1), w = vaoAte(n); let clara = 0;
  for (const [k, x0, a, b] of [[e, xe, 0, x], [d_, xd, x + w, W]]) { const fim = Math.min(W, b), de = Math.max(0, a); if (fim <= de) continue; q.save(); q.beginPath(); q.rect(de, 0, fim - de, H); q.clip(); pagina(k, x0); const t = k === n ? la ? 1 - u : 0 : ca ? u : 0; if (estaEm(k)) clara = t; if (t > 0) PassagemDaCasa.escurece(q, 0, 0, W, H, { ...comLuz(), aceso: estaEm(k), k: t }); passagens(k, x0); q.restore(); }
  batente(e, d_, x, estaEm(d_) ? 1 : -1, clara); return true;
}
 
function cede(s) { const b = beira(aqui, s); if (!b || b.aberta) return false; pagina(aqui, desl); passagens(aqui, desl); const w = Math.abs(desl), x = desl < 0 ? W - w : 0; q.drawImage(q.canvas, desl < 0 ? x - 1 : w, 0, 1, H, x, 0, w, H); return true; }
 
const toqueDaPassagem = (b, s) => { const x = b.aberta && s < 0 ? 0 : Math.max(0, b.x), y = Math.max(oy + 57, s < 0 ? 97 : 36); return { x, y, w: (b.aberta && s > 0 ? W : b.x + b.w) - x, h: oy + 212 - y }; };

function fundo() {
  if (!desl) { if (fora() && pronto(aqui)) { pagina(aqui, 0); passagens(aqui); const k = escuroDaFesta(); if (k) { q.globalAlpha = k; R('#17111c', 0, 0, W, H); q.globalAlpha = 1; } } else { fundoDoQuarto(); if (!loja) passagens('quarto'); } return; }
  const s = desl < 0 ? 1 : -1, n = indo && indo.para || vizinho(s), abre = podeIr(n); if (abre ? desliza(s, n) : n && cede(s)) return; const X = desl + s * (abre ? passoAte(n) : W); if (Math.abs(desl) < W) { pagina(aqui, desl); passagens(aqui, desl); }
  if (abre) { if (Math.abs(X) < W) { pagina(n, X); passagens(n, X); } const [esq, dir] = emOrdem(n); PassagemDaCasa.desenha(q, s > 0 ? desl + W : desl - vaoAte(n), { esq, dir, h: horaAgora(), chuva: chove(), W, H, oy, m: ox + M }); } else if (n) paginaDaPorta(n, X, s); else R(ESC, s > 0 ? W + desl : 0, 0, Math.abs(desl), H);
}
 
const topo = () => TelaAv.alto() + (lado ? -70 : 3), lugarSeta = s => ({ x: s < 0 ? 2 : W - 11, y: Math.max(TelaAv.alto() + 28, Math.min(H - 80, oyBase + 111)), w: 9, h: 13 });
function ondeEle() { 
  if (!longe() || vem || !v) return null; const come = preso(), cs = 'Chamar', w2 = come ? 0 : mede(cs) + 12; let s = `${ocupado() ? 'Comendo' : 'Está'} ${NO[dele]}`; if (mede(s) + 19 + w2 + 2 > (lado ? lado.w : W - 8)) s = NO[dele][0].toUpperCase() + NO[dele].slice(1); const w1 = mede(s) + 19, w = w1 + (w2 ? w2 + 2 : 0), x = lado ? W - 4 - w : Math.round((W - w) / 2); return { s, cs, x, y: lado ? H - 44 : H - 18, w1, w2, w, h: 14 };
}
function daPorta() {
  const c = CASA_ABRE.COMODOS.find(c => c.id === cartao.id), a = A(), f = a.comodos.falta(cartao.id, { nivel: a.conf.nivel(), peixinhos: a.trilha.total(), ronrom: casa.e.total }), w = 122, h = f && !f.vez ? 82 : 71, x = Math.round((lado ? ox + SW / 2 : W / 2) - w / 2), y = Math.max(topo(), Math.min(H - h - 24, Math.round(H * (lado ? .33 : .4) - h / 2))); return { c, f, x: Math.max(4, Math.min(W - w - 4, x)), y, w, h };
}
function pinta() {
  Z = []; const zona = (k, s, r, o = {}) => { const l = l44(), w = Math.max(l, r.w), h = Math.max(l, r.h), x0 = Math.max(0, Math.min(W - w, Math.round(r.x + r.w / 2 - w / 2))), y0 = Math.max(0, Math.min(H - h, Math.round(r.y + r.h / 2 - h / 2))); Z.push({ k, s, x0, y0, x1: x0 + w, y1: y0 + h, vis: [r.x, r.y, r.w, r.h], ...o }); };
  if (desl || flagra || !v) return; const nomeDoJogo = nomeNaTela(), tapa = TelaAv.papel() || TelaAv.poteAberto(); if (!cartao && !tapa && !nomeDoJogo) for (const s of [-1, 1]) { const n = vizinho(s); if (!podeIr(n) || lado && s > 0 && v.fala) continue; const r = lugarSeta(s); q.globalAlpha = .6; R(ESC, r.x + 1, r.y, r.w - 2, r.h); R(ESC, r.x, r.y + 1, 1, r.h - 2); R(ESC, r.x + r.w - 1, r.y + 1, 1, r.h - 2); q.globalAlpha = 1; for (let i = 0; i < 4; i++) for (const j of [3 - i, 3 + i]) R(OSSO, r.x + (s < 0 ? 2 + i : 6 - i), r.y + 3 + j, 1, 1); const b = beira(aqui, s); zona('anda:' + s, 'Ir para: ' + NOME_C[n], b ? toqueDaPassagem(b, s) : r); }
  if (naTelaLarga() && !cartao && !tapa && !nomeDoJogo) for (const s of [-1, 1]) { const b = beira(aqui, s); if (b && !b.aberta && !(s > 0 && v.fala)) zona('anda:' + s, NOME_C[b.m] + ': porta fechada', toqueDaPassagem(b, s)); }
  if (nome && !cartao && !tapa && !nomeDoJogo) { const u = relogio - nome.desde, { x, y, w } = lugarNome();
    q.globalAlpha = quieto ? 1 : Math.min(1, Math.ceil(Math.min(u / 160, (1700 - u) / 240) * 4) / 4); redondo(ESC, x, y, w, 15); escreveEm(nome.s, x + 7, y + 4, OURO); q.globalAlpha = 1; }
  pintaFesta(); const o = !cartao && ondeEle(); if (o) {
    const s = FILA_.indexOf(dele) > FILA_.indexOf(aqui) ? 1 : -1; placa(o.x, o.y, o.w1, o.h); escreveEm(o.s, o.x + (s > 0 ? 5 : 13), o.y + 4, OSSO); for (let i = 0; i < 3; i++) for (const j of [2 - i, 2 + i]) R(OURO, s > 0 ? o.x + o.w1 - 5 - i : o.x + 5 + i, o.y + 5 + j, 1, 1); if (o.w2) botaoVerde(o.cs, o.x + o.w1 + 2, o.y, o.w2);
    zona('acha', `${NOMES[id]} está ${NO[dele]}. Ir até lá`, { x: o.x, y: o.y, w: o.w1, h: o.h }, { x1: o.x + o.w1 + 1 }); if (o.w2) zona('traz', `Chamar ${NOMES[id]}`, { x: o.x + o.w1 + 2, y: o.y, w: o.w2, h: o.h }, { x0: o.x + o.w1 + 1 });
  }
  if (cartao) {
    const { c, f, x, y, w, h } = daPorta(); if (!f) { cartao = null; return; } const P = TelaAv.pecas(); R('#0d0c18', x + 2, y + 3, w, h); redondo(ESC, x - 1, y - 1, w + 2, h + 2); redondo(OSSO, x, y, w, h); escreveEm(NOME_C[c.id], x + 6, y + 6, VINHO); { const s = c.id === 'banheiro' ? 'fechado' : 'fechada'; escreveEm(s, x + w - 6 - mede(s), y + 6, FRACA); }
    let Y = y + 18; if (!f.vez) { const n = CASA_ABRE.COMODOS[CASA_ABRE.COMODOS.findIndex(k => k.id === c.id) - 1].id; escreveEm(`Depois ${n === 'banheiro' ? 'do' : 'da'} ${NOME_C[n].toLowerCase()}.`, x + 6, Y, FRACA); Y += 11; }
    for (const [s, k] of [['Nível', f.nivel], ['Peixinhos', f.peixinhos], ['Ronrom', f.ronrom]]) { const t = k.ok ? mil(k.pede) : `${mil(k.tem)} de ${mil(k.pede)}`; if (P) P.marca(x + 6, Y - 1, k.ok); if (s === 'Ronrom') ronrom(x + 18, Y - 1); else escreveEm(s, x + 18, Y, k.ok ? FRACA : ESC); escreveEm(t, x + w - 6 - mede(t), Y, k.ok ? FRACA : ESC); Y += 11; }
    botaoVerde('Ver a casa', x + 6, y + h - 18, w - 12); zona('casa', 'Ver a casa', { x: x + 6, y: y + h - 18, w: w - 12, h: 14 }, { x0: x, x1: x + w }); 
  }
}
let feitos = ''; function botoes() { 
  const c = $('bandar'), l = [...Z]; if (!longe() && canto) $('bgato').setAttribute('aria-label', 'Achar ' + (ELA[id] ? 'a gata' : 'o gato')); $('bgato').hidden = longe(); if (canto && !longe()) poeEmCima($('bgato'), zonaDoCanto());
  if (fora() && !desl && cena[aqui]) for (const n in cena[aqui].D.coisas) { const r = cena[aqui].caixaDe(n), [X, Y] = emCena(0, 0); l.push({ k: 'coisa:' + n, s: 'Mexer: ' + cena[aqui].D.nomes[n], x0: r.x0 + X, y0: r.y0 + Y, x1: r.x1 + X, y1: r.y1 + Y }); }
  const k = l.map(a => a.k + a.s).join('|'); if (k !== feitos) { feitos = k; const foco = document.activeElement?.dataset?.k; c.replaceChildren(...l.map(a => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = a.k; b.setAttribute('aria-label', a.s); b.onclick = () => faz(a.k); return b; })); if (foco) [...c.children].find(b => b.dataset.k === foco)?.focus({ preventScroll: true }); } [...c.children].forEach((b, i) => poeEmCima(b, l[i]));
}
const zonaDoCanto = () => { const r = cena[aqui].caixaDoCanto(canto.id), l = l44() / 2, [X, Y] = emCena(0, 0), x = (r.x0 + r.x1) / 2, y = (r.y0 + r.y1) / 2; return { x0: Math.min(r.x0, x - l) + X, x1: Math.max(r.x1, x + l) + X, y0: Math.min(r.y0, y - l) + Y, y1: Math.max(r.y1, y + l) + Y }; };
const chave = () => { const s = relogio / 1000, u = desl || indo ? [desl, relogio] : ''; return [aqui, dele, u, vem && 1, festa && relogio - festa.desde < FESTA.fim + 100 && relogio, cartao && cartao.id, nome && Math.floor((relogio - nome.desde) / 60), longe() && [ocupado(), preso()], saindo && relogio, abertos().length, Object.keys(cena).length, chaveDaPonta(), fora() && v ? [cena[aqui].chaveDe(s, quieto, canto && !longe() ? canto.id : null), chove(), horaAgora().toFixed(1), v.quadro, v.molho, v.noComodo && [v.noComodo.nome, v.noComodo.pose], v.sache && Object.values(v.sache).join(), some(), pires, canto && canto.sai !== null && relogio] : ''].join(); };

 
const PASSA = 16, noAlvo = p => { for (let i = Z.length - 1; i >= 0; i--) if (dentro(Z[i], p.x, p.y)) return Z[i].k; return null; };
function comeca(ev, p) {
  gesto = null; if (cartao) { gesto = { id: ev.pointerId, k: noAlvo(p), cartao: true }; return true; } if (indo) return true; if (!v || !livre() || dentro(toqueSom(), p.x, p.y) || ![null, 'quadro'].includes(alvo(p))) return false; 
  const k = quadroAgora(), perto = !longe() && !canto && p.qy > k.y0 - 6 && p.qy < k.y1 + 6 ? p.qx < k.x0 ? k.x0 - p.qx : p.qx - k.x1 : 1e9; gesto = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, paraEle: perto * z / d < 24 ? p.qx < k.x0 ? 1 : -1 : 0, desliza: false, ult: { x: ev.clientX, t: ev.timeStamp, vx: 0 } }; return false;
}
 
const espera = onde => !!gesto && onde === null && jogo.estado().ato === 'sache' && (gesto.pula = true);
function arrasta(ev) {
  const g = gesto; if (!g || g.id !== ev.pointerId) return false; if (g.cartao) return true; const X = ev.clientX - g.x, Y = ev.clientY - g.y;
  if (!g.desliza) {
    if (dono === g.id && onde === 'gato' || Math.abs(Y) > 40 && Math.abs(Y) > Math.abs(X)) { gesto = null; return false; } if (Math.abs(X) <= PASSA || Math.abs(X) <= 1.6 * Math.abs(Y)) return false; if (g.paraEle === Math.sign(X)) { gesto = null; return false; }
    g.desliza = true; g.x += Math.sign(X) * PASSA; if (dono === g.id) { dono = null; jogo.solta(); } dedoCasa = null; dedoJogos = null; TelaAv.sai(); jogo.baixa();
  }
  const dt = Math.max(1, ev.timeStamp - g.ult.t); g.ult = { x: ev.clientX, t: ev.timeStamp, vx: .6 * (ev.clientX - g.ult.x) / dt + .4 * g.ult.vx }; if (quieto) return true; const k = Math.round((ev.clientX - g.x) * d / z), n = vizinho(k < 0 ? 1 : -1); desl = podeIr(n) ? Math.max(-passoAte(n), Math.min(passoAte(n), k)) : Math.round(Math.sign(k) * (n ? 58 : 10) * (1 - Math.exp(-Math.abs(k) / (n ? 60 : 40)))); sujo = true; return true;
}
function larga(ev) {
  const g = gesto; if (!g || g.id !== ev.pointerId) return false; gesto = null; if (g.cartao) { const id_ = cartao && cartao.id; cartao = null; sujo = true; if (ev.type === 'pointerup' && id_ && g.k === 'casa' && noAlvo(pontos(ev)) === 'casa') TelaAv.abrePainel('casa', false, { porta: id_ }); return true; }
  if (!g.desliza) { if (g.pula && ev.type === 'pointerup' && jogo.estado().ato === 'sache') { jogo.aperta(null, null); jogo.solta(); } return false; } const k = ev.clientX - g.x, s = k < 0 ? 1 : -1, n = vizinho(s), vale = ev.type === 'pointerup' && !!n && (Math.abs(k) > innerWidth * .25 || Math.abs(k) > 16 && g.ult.vx * k > 0 && Math.abs(g.ult.vx) > .35 && ev.timeStamp - g.ult.t < 90);
  if (vale && podeIr(n)) vaiPara(n); else { if (desl) indo = { de: desl, ate: 0, desde: relogio, para: null }; if (vale) aberto(n) ? vaiPara(n) : mostraPorta(n); } sujo = true; return true;
}
function mostraPorta(n) { cartao = { id: n, desde: relogio }; const f = A().comodos.falta(n, { nivel: A().conf.nivel(), peixinhos: A().trilha.total(), ronrom: casa.e.total }); $('lido').textContent = `${NOME_C[n]}: porta fechada.` + (f ? ` Pede nível ${f.nivel.pede}, ${f.peixinhos.pede} peixinhos e ${mil(f.ronrom.pede)} de ronrom.` : ''); sujo = true; }
 
function noToque(p) {
  if (!v || flagra) return null; const a = noAlvo(p); if (a && !a.startsWith('anda:')) return a; const t = canto && !longe(); if (t && cena[aqui].noCanto(canto.id, p.qx, p.qy)) return 'canto'; if (naFala(p)) return null; if (fora() && temPlaca() && (r => dentro({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }, p.x, p.y))(placaVolta())) return 'pegar'; if (noQuarto(p) === 'gato') return null; if (a) return a; if (t && dentro(zonaDoCanto(), p.x, p.y)) return 'canto'; if (!fora()) return null;
  if (temPlaca() && dentro(toquePlaca(), p.x, p.y)) return 'pegar'; const k = TelaAv.noToque(p); if (k) return k; if (dentro(toqueRonrom(), p.x, p.y)) return 'ronrom'; if (temDiario() && dentro(toqueAreia(), p.x, p.y)) return 'areia'; if (noQuarto(p)) return null; const c = cena[aqui] && cena[aqui].em(p.qx, p.qy); return c ? 'coisa:' + c : null;
}
function faz(k) {
  const [a, b] = k.split(':'); if (a === 'anda') vai(+b); else if (k === 'acha') vaiPara(dele); else if (k === 'traz') chama(); else if (k === 'canto') saiDoCanto(); else if (a === 'coisa') tocaCoisa(b); else if (k === 'casa') { const n = cartao && cartao.id; cartao = null; TelaAv.abrePainel('casa', false, { porta: n }); } else return false; sujo = true; return true;
}
 
const noComodo = p => dentro(ALVO_SACHE(), p.qx, p.qy) ? 'sache' : !longe() && !canto && v.noComodo !== undefined && cena[aqui] && cena[aqui].nele(p.qx, p.qy, { quadro: v.quadro, lugar: v.noComodo }) ? 'gato' : null;
addEventListener('keydown', ev => { if (ev.key === 'Escape' && cartao) { cartao = null; sujo = true; return; } const s = { ArrowLeft: -1, ArrowRight: 1 }[ev.key]; if (!s || ev.repeat || ev.altKey || ev.metaKey || ev.ctrlKey || !andando || !v || !livre()) return; ev.preventDefault(); cartao = null; vai(s); });

return { naTelaLarga, passagens, beira, paraOJogo, passo, semEle, fundo, pinta, botoes, chave, alt, comeca, espera, arrasta, larga, noToque, noComodo, faz, antesDe, chama, emCasa, vaiPara, saiDoCanto, fora, longe, ocupado, tapa: () => fora() || !!desl || !!cartao, porta: () => !!cartao, desl: () => desl, aqui: () => aqui, dele: () => dele, lugarNome: () => nome && lugarNome(),
 
 
  parado: () => !desl && !indo && !vem && !festa && !cartao && !saindo && !nome && !canto && !gesto && relogio - chegou > 300 && !chaveDaPonta(),
  noCanto: () => !!canto && !longe(), caixa: () => canto && !longe() && cena[aqui] ? cena[aqui].caixaDoCanto(canto.id) : null,
 
  entrou() { if (A()) entradas(); festa = null; aqui = dele = 'quarto'; desl = 0; indo = canto = vem = saindo = cartao = nome = gesto = null; chegou = -1e9; for (const n in cena) cena[n].troca(gato, quemE()); rotulo(); },
 
  abriu,
  prontoPara(n) { if (podeIr(n)) return true; prepara(); return false; }, daPorta: naPorta, entrei, porEntrar, emFesta, estreia: () => ({ festa: festa && festa.n, placa: placaNaTela(), escuro: escuroDaFesta(), porEntrar: porEntrar() }), arrumou() { arruma(); },
  estado: () => ({ aqui, dele, desl, indo: !!indo, canto: canto && canto.id, vem: !!vem, cartao: cartao && cartao.id, nome: nome && nome.s, prontos: Object.keys(cena), zonas: Z, passagem: [-1, 1].map(s => { const b = beira(aqui, s); return b && { ...b, ele: !!pontaDele(aqui, s) }; }) }) };
})();
