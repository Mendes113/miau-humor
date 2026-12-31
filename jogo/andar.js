const linhasDaPlaca = t => mede(t) + 14 <= W - 6 ? [t] : t.replace(/\. /, '.\n').split('\n'); 
const Andar = (() => {
const DE = '../casa/comodos/', V_AND = '?v=6', V_PAS = '?v=6', V_POR = '?v=3', FILA_ = ['varanda', 'cozinha', 'quarto', 'banheiro', 'lavanderia'], NOME_C = { quarto: 'Quarto', cozinha: 'Cozinha', varanda: 'Varanda', banheiro: 'Banheiro', lavanderia: 'Lavanderia' }, NO = { quarto: 'no quarto', cozinha: 'na cozinha', varanda: 'na varanda', banheiro: 'no banheiro', lavanderia: 'na lavanderia', corredor: 'no corredor' };
let aqui = 'quarto', dele = 'quarto', desl = 0, indo = null, canto = null, vem = null, chegou = -1e9, saindo = null, pires = 0, fimDoPires = -1e9, nome = null, gesto = null, ultimoCanto = null, ultimaFala = -1e9, tocadas = 0, altura = 0, Z = []; 
const cena = {}, ditas = {}, falou = {}, A = () => Avanco.A, abertos = () => A() ? A().comodos.abertos() : ['quarto'], aberto = n => abertos().includes(n), pronto = n => n === 'quarto' || !!cena[n], fora = () => aqui !== 'quarto', longe = () => dele !== aqui, junto = () => !!A() && A().conf.tem('jeito:junto'), l44 = () => Math.ceil(44 * d / z);
const comodo = n => ComodosDaCasa.COMODOS[n === 'corredor' ? 'cozinha' : n], quemE = () => ({ desenho: id === 'meu' ? meu.desenho : id, branco: id === 'meu' ? meu.branco || 0 : 0 });

 
const daPassagem = async () => { if (!window.PassagemDaCasa) await pega(DE + 'passagem.js' + V_PAS); if (!window.Porta) await pega('portas-desenho.js' + V_POR); };
let vindo = null, falhouEm = -1e9, querIr = null, quis = null; 
 
const atrasDoVidro = () => aberto('cozinha') && !cena.varanda;
function prepara() {
  if (vindo || !gato || !abertos().some(n => !pronto(n)) && !atrasDoVidro() || relogio - falhouEm < 8000) return;
  vindo = (async () => {
    await TelaAv.dosCantos(); if (!window.CenaComodo) for (const n of ['fichas', 'comodos', 'cena-comodo', 'reforma']) await pega(DE + n + '.js' + (n === 'cena-comodo' ? V_PAS : V_AND)); await daPassagem(); if (!window.Corredor) await pega('portas-corredor.js' + V_POR);
    const folha_ = async n => { const f = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `${DE}folhas/${n}.png${V_AND}`; }); cena[n] = CenaComodo(comodo(n), FICHAS[n], Reforma.FAZ[n] ? Reforma.FAZ[n](f, FICHAS[n]) : f, gato, quemE()); }; 
    for (const n of abertos()) if (!pronto(n)) await folha_(n); arruma(); sujo = true; if (querIr) { const n = querIr; querIr = null; vaiPara(n); } if (atrasDoVidro()) { await folha_('varanda'); arruma(); sujo = true; }
  })().catch(e => { console.warn('comodos: nao chegou', e); falhouEm = relogio; }).then(() => { vindo = null; });
}
 
const meusCantos = () => ['geladeira', 'rede', 'banheira', 'cesto'].filter(k => A().conf.tem('lugar:' + k)).concat(Object.keys(A().comodos.e.cantos)), arruma = () => { for (const n in cena) cena[n].arruma(meusCantos().filter(k => CantosDaCasa.CANTOS[k].comodo === n)); };
const achados = () => { const e = A().comodos.e; if (!e.achou || typeof e.achou !== 'object' || Array.isArray(e.achou)) e.achou = {}; return e.achou; };
function sorteiaCanto(n) { if (n === 'quarto' || TelaAv.papel()) return null; const tem = meusCantos().filter(k => CantosDaCasa.CANTOS[k] && CantosDaCasa.CANTOS[k].comodo === n), novos = tem.filter(k => !achados()[k]); return novos.length ? novos[Math.min(novos.length - 1, sorte() * novos.length | 0)] : CantosDaCasa.sorteia(n, { tem, ultimo: ultimoCanto, sorte }); }

 
const OCUPA = ['comer', 'cheirar', 'olhando', 'terminando', 'sache'], ocupado = () => { const J = jogo.estado(); return !!J.sache || OCUPA.includes(J.ato) || J.quer === 'comer' || J.pose === 'comer' || J.saco !== 'chao'; };
 
const preso = () => ocupado() || dele === 'quarto' && TelaAv.comVisita();
 
const paraOJogo = base => ({ ...base, comVisita: () => emFesta() || TelaAv.falaEspera() || !!(base.comVisita && base.comVisita()), segura: a => longe() ? true : emFesta() ? a.frase !== festa.frase : TelaAv.falaEspera(),
  lar: () => dele === 'quarto' ? base.lar() : jogo && (jogo.estado().sache || relogio < fimDoPires + 260) ? 'prato' : 'sentado',
  cama: () => { if (dele === 'quarto') return base.cama(); const L = comodo(dele).lugares, l = Object.keys(L).filter(k => L[k].poses); return l[Math.min(l.length - 1, sorte() * l.length | 0)]; },
  poses: n => dele === 'quarto' ? base.poses(n) : comodo(dele).lugares[n].poses, tem: n => dele !== 'quarto' || base.tem(n), recado: () => dele === 'quarto' ? base.recado() : null, onde: c => dele === 'quarto' ? c || 'tapete' : dele + ':' + c,
 
  aoPote() { if (dele === 'quarto') return false; if (!longe()) saindo = { v: { ...v }, n: dele, desde: relogio }; dele = 'quarto'; canto = null; rotulo(); return true; },
});
 
 
let festa = null; const jaFoi = {}, FESTA = { luz: 300, placa: 850, fim: 3000, fala: 3100, desiste: 25000 }, emFesta = () => !!festa;
function entradas() { const e = A().comodos.e; if (!e.entrou || typeof e.entrou !== 'object' || Array.isArray(e.entrou)) e.entrou = { ...e.abertos }; return e.entrou; }
let vindoDeAntes = null; 
const estreou = n => n === 'quarto' || !A() || n in entradas(), porEntrar = () => A() && abertos().find(n => !estreou(n) && !jaFoi[n]) || null;
 
function abriu(n) { prepara(); if (flagra && !flagra.foto) acabaFlagra(); if (ocupado()) return false; if (posto || pede) termina(); if (dele === 'corredor') { PORTAS_DE().voltou(); fechaServico(); } vontade = 0; dele = n; canto = vem = null; jogo.muda(); chegou = -1e9; if (v) v = { ...v, quadro: 'sentado-131', noComodo: { nome: 'sentado', pose: 'sentado' }, fala: null, sache: undefined, molho: 0 }; rotulo(); return true; }
 
function estreiaEm(n) { jaFoi[n] = 1; festa = { n, desde: null, frase: null }; nome = null; quis = null; TelaAv.sai(); jogo.largaOPote(); jogo.baixa(); if (longe()) abriu(n); Avanco.aviso('comodo', { id: n }); }
function andaFesta(t) {
  if (!festa) return; const n = festa.n; if (n !== aqui || desl || indo) { festa = null; return; } if (festa.desde === null) { festa.desde = t; if (!longe()) chegou = t - 240; } const u = t - festa.desde, J = jogo.estado(); if (u < FESTA.fim + 100) sujo = true;
  if (longe() && !vem && !ocupado()) vem = { em: t + 350 }; if (u > FESTA.luz && !festa.luz) { festa.luz = true; somDaCoisa('toc'); }
  if (!festa.frase) { if (u > FESTA.fala && !longe() && !J.ato && J.fala === 'nada') { const f = festa.frase = comodo(n).falas[0]; falou[n] = ultimaFala = t; ditas[n] = [f]; jogo.comenta(f); entradas()[n] = 1; A().comodos.e.portas = 1; A().guarda('comodos'); } }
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
function entrei(n) { if (flagra && !flagra.foto) acabaFlagra(); aqui = n; desl = 0; indo = null; espia = null; aviso = null; gesto = null; vem = null; saindo = null; antesSala = ''; $('lido').textContent = `${n === 'banheiro' ? 'O' : 'A'} ${NOME_C[n].toLowerCase()} abriu`; estreiaEm(n); rotulo(); }

function rotulo() { postos = ''; sujo = true; const l = ELA[id] ? 'na gata' : 'no gato'; $('bgato').setAttribute('aria-label', canto && !longe() ? 'Achar ' + (ELA[id] ? 'a gata' : 'o gato') : 'Fazer carinho ' + l); $('tela').setAttribute('aria-label', fora() ? `${NOME_C[aqui]}. ${NOMES[id]} está ${longe() ? NO[dele] : 'aqui'}` : `O quarto. ${NOMES[id]} está ${longe() ? NO[dele] : 'aqui'}, com o pote, o saco de ração e o sachê`); document.body.classList.toggle('fora', fora()); }
 
function traz(escondido = false, qual = null) {
  vem = null; if (!longe() && !canto && !escondido) return; trazDaPorta(); vontade = 0; dele = aqui; canto = null; saindo = null; fimDoPires = -1e9; pires = 0; jogo.muda(); chegou = relogio; const J = jogo.estado(), c = qual || escondido && J.fala === 'nada' && !J.porDizer && sorteiaCanto(aqui); 
  if (c) { canto = { id: c, sai: null }; ultimoCanto = c; } else recebe(); if (fora()) Avanco.aviso('comodo', { id: aqui }); rotulo();
}
 
function recebe() { if (festa || !fora() || longe() || canto || jogo.estado().porDizer || jogo.estado().fala !== 'nada' || relogio - (falou[aqui] ?? -1e9) < 90000) return; falou[aqui] = relogio; const l = comodo(aqui).falas, a = ditas[aqui] ||= [], p = l.filter(x => !a.includes(x)), f = p[Math.min(p.length - 1, sorte() * p.length | 0)]; ditas[aqui] = [...a, f].slice(-2); ultimaFala = relogio; jogo.comenta(f); }
function chama() { if (naPortaLonge()) { miau = null; return termina(); } if (!longe() || vem) return; if (dele === 'corredor') return voltaDaRua('chamou'); vontade = 0; if (!perto(dele, aqui)) abreCaminho(dele, aqui, true); if (preso()) return vaiPara(dele); vem = { em: relogio + (quieto ? 0 : 350) }; $('lido').textContent = `${NOMES[id]} vem vindo`; sujo = true; }
 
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

 
const FIM_EM_PE = { cozinha: PORTAS.COZINHA.fim }, PARA_NA_SERVICO = PORTAS.COZINHA.para, vaoAte = n => PassagemDaCasa.larga(...emOrdem(n)), emOrdem = n => FILA_.indexOf(n) > FILA_.indexOf(aqui) ? [aqui, n] : [n, aqui], passoAte = n => { const s = FILA_.indexOf(n) - FILA_.indexOf(aqui); return vaoAte(n) + (s === 1 ? ponta(aqui, 1) - ponta(n, -1) : s === -1 ? ponta(n, 1) - ponta(aqui, -1) : W); }; 
const vizinho = s => FILA_[FILA_.indexOf(aqui) + s] || null, podeIr = n => !!n && aberto(n) && pronto(n), emPose = () => !!flagra && flagra.fase === 'vendo' && !nomeNaTela(), livre = (naPose = false) => noQuartoAgora() && !arco && (!flagra || naPose && emPose()) && !chegando && !desl && !indo && !gira && !corr;
function vai(s) { const n = vizinho(s); if (!n || indo || gira) return; if (!aberto(n) || trancou(aqui, n)) return paradas(s).length ? vaiEspia(s, paradas(s).length - 1) : tocaPorta(s); vaiPara(n); }
function vaiPara(n, qual = null) {
  if (!FILA_.includes(n) || indo || flagra && flagra.foto) return; quis = qual && meusCantos().includes(qual) ? { n, qual } : null; if (n === aqui) return void (quis && mostraCanto()); if (!podeIr(n)) { if (aberto(n)) { querIr = n; prepara(); } return; } espia = null; if (posto) termina(); abreCaminho(aqui, n); TelaAv.sai(); if (flagra) acabaFlagra(); jogo.baixa(); 
  if (quieto) { desl = 0; return chega(n); } const s = FILA_.indexOf(n) > FILA_.indexOf(aqui) ? 1 : -1; indo = { de: desl, ate: -s * passoAte(n), desde: relogio, para: n }; sujo = true;
}
function chega(n) {
  aqui = n; desl = 0; indo = null; espia = null; vem = null; saindo = null; antesSala = ''; if (dele === n) vontade = 0; ondeMiou = null; nome = { s: NOME_C[n], desde: relogio }; som.pausa(relogio - t0); $('lido').textContent = NOME_C[n]; rotulo();
  if (!estreou(n)) return estreiaEm(n); if (quis && quis.n === n && mostraCanto()) return; quis = null; if (longe()) return; if (fora()) Avanco.aviso('comodo', { id: n }); const J = jogo.estado(); if (fora() && !canto && !J.ato && !J.quer && !J.pose && J.fala === 'nada') { const c = sorteiaCanto(n); if (c) return traz(true, c); } recebe();
}
 
function mostraCanto() { const c = quis; quis = null; if (!c || !pronto(c.n) || preso()) return false; traz(true, c.qual); return true; }
 
function emCasa() { trazDaPorta(); if (!fora() && !desl) return; corr = espia = null; aqui = 'quarto'; desl = 0; indo = null; vem = null; if (junto() && longe() && !preso() && perto(dele, aqui)) traz(); saindo = null; rotulo(); repinta(); }
function andaTela() { if (!indo) return; const u = Math.min(1, (relogio - indo.desde) / (120 + 200 * Math.abs(indo.ate - indo.de) / W)), s = 1 - (1 - u) ** 3; desl = Math.round(indo.de + (indo.ate - indo.de) * s); sujo = true; if (u === 1) { const { para: p, ate, espia: e } = indo; indo = null; desl = p ? 0 : ate; if (e) espia = { ...e, desde: relogio }; if (p) chega(p); } }

 
const busca = () => { if (abertos().length > 1) prepara(); else preparaPorta(); }; 
function passo(t, real, dt) {
  andaTela(); busca(); andaPortas(t, dt); andaFesta(t); andaVazio(dt); andaFome(dt); if (nome && t - nome.desde > 1700) nome = null; if (saindo && t - saindo.desde > 260) saindo = null; andaCanto();
  if (longe() && !vem && !desl && !indo && !fora() && !gira && !preso() && !perto(dele, 'quarto') && (TelaAv.comVisita() || TelaAv.pendente() && dele !== 'corredor')) { trazDaPorta(); chegou = t; }
  if (vem && t >= vem.em) { if (festa ? ocupado() : preso()) vem.em = t + 400; else traz(!festa); } else if (!vem && longe() && !desl && !indo && !preso() && perto(dele, aqui) && (junto() && vontade <= 0 || !fora() && (TelaAv.pendente() || TelaAv.comVisita()))) vem = { em: t + 600 };
  if (dele !== 'quarto' && !cena[dele]) { if (!acabando()) t0 += dt; return { ...jogo.passo(t - t0, real, sacheNoChao()), lugar: null, fala: null, sache: undefined }; }
  if ((longe() && !ocupado() || canto) && !acabando()) t0 += dt; const c = dele !== 'quarto' ? cena[dele].come : { dx: 0, dy: 0 }, chao = sacheNoChao(), r = jogo.passo(t - t0, real, { x: chao.x - c.dx, y: chao.y - c.dy }), la = dele !== 'quarto'; 
  if (la) {
    if (r.sache) { const s = r.sache = { ...r.sache, x: r.sache.x + c.dx, y: r.sache.y + c.dy }; if (s.tira) s.tira = [s.tira[0] + c.dx, s.tira[1] + c.dy]; if (s.cai) s.cai = s.cai.map(([x, y, l]) => [x + c.dx, y + c.dy, l]); }
    const { dx, dy } = cena[dele].posicao(r.lugar); r.noComodo = r.lugar; r.lugar = { dx, dy, frente: [] }; r.peso = 0; const e = jogo.estado(), quer = e.sache || e.pose === 'comer' || t < fimDoPires ? 1 : 0; if (e.sache) fimDoPires = t + 700; pires = quieto ? quer : pires + Math.max(-dt / 220, Math.min(dt / 220, quer - pires));
  } else { r.peso = r.lugar ? r.lugar.peso : 0; r.lugar = r.lugar && posicao(gato, r.lugar); }
 
  if (!longe() && t - chegou < 420 && !quieto && r.quadro.startsWith('sentado-')) r.quadro = t - chegou < 330 ? 'sentado-131' : 'sentado-121'; if (longe() || canto || TelaAv.atras()) r.fala = null; if (posto) { sentaNaPorta(r); if (!aVista() && !indo && !gira) r.fala = null; } return r;
}
 
let vazio = 0; const VAZIO = 6000, quietoNoCanto = () => { const J = jogo.estado(); return preso() || !!J.pose || J.dormindo || J.ato === 'sono' || !!flagra; };
function andaVazio(dt) { if (!longe() || desl || indo || festa || vem || vontade > 0 || gira || !perto(dele, aqui)) { vazio = 0; return; } if ((vazio += dt) >= VAZIO && (!quietoNoCanto() || deixaOPote() && !preso() && !flagra)) { vazio = 0; chama(); } }
 
let deixa = 0; const FOME_ESPERA = 35e3, deixaOPote = () => { const J = jogo.estado(); return J.comFome && J.pote > 0 && (J.dormindo || !!canto); };
function andaFome(dt) { if (longe() || !deixaOPote() || canto && canto.sai !== null || desl || indo || gira || corr || festa || flagra || dono !== null || jogo.estado().mao || TelaAv.papel() || TelaAv.comVisita()) { deixa = 0; return; } if ((deixa += dt) < FOME_ESPERA) return; deixa = 0; if (canto) traz(); else jogo.desperta(); }
const some = () => quieto ? 1 : Math.min(1, Math.ceil((relogio - chegou) / 60) / 4);
 
const alt = (f, dt) => altura = f && !f.fica ? f.alt : quieto ? 0 : Math.max(0, altura - dt / 260);
 
const acabando = () => { const J = jogo.estado(); return J.fala === 'desce' || !!J.quer && !J.dormindo; };
const semEle = () => dele === 'quarto' && !posto ? {} : { quadro: null, frente: true, lugar: null, sache: sacheParado(), molho: 0, graos: [], peso: 0 };

 
function pagina(n, X, vazio = null) { 
  const LG = larguraDe(n); q.save(); q.beginPath(); q.rect(X, 0, LG, H); q.clip();
  if (n === 'quarto') { q.translate(X, 0); fundoDoQuarto(); if (desl && !vazio) pintaSache(); q.restore(); return; }
  const c = cena[n]; c.hora(horaAgora(), { chuva: chove(), ...(vazio && { faixa: vazio.map((x, i) => x - X - ox - M + (i ? 24 : -24)) }) }); const t = relogio / 1000, mora = dele === n && !!v && !biblio && !vazio && !posto, esc = mora && canto, sai = saindo && saindo.n === n && !vazio, w = mora && !esc ? { ...v, lugar: v.noComodo } : sai ? { ...saindo.v, quadro: 'sentado-131', lugar: saindo.v.noComodo, sache: null, molho: 0 } : null;
  c.desenha(q, X + ox + M, oy, { t, v: w, some: sai && !mora ? Math.max(0, 1 - Math.ceil((relogio - saindo.desde) / 60) / 4) : mora ? some() : 1, pires: mora ? pires : 0, quieto: quieto || vazio && !chove(), larga: naTelaLarga(), canto: esc ? canto.id : null, sai: esc && canto.sai !== null ? Math.min(1, (relogio - canto.sai) / SAIDA_DO_CANTO) : 0 });
  if (n === 'cozinha') pintaServico(X + ox + M); const A_ = Math.max(0, X), L_ = Math.min(W, X + LG) - A_; if (L_ > 0) { for (let y = oy; y > 0; y -= 2) q.drawImage(q.canvas, A_, oy, L_, 2, A_, y - 2, L_, 2); if (oy + SH < H) q.drawImage(q.canvas, A_, oy + SH - 1, L_, 1, A_, oy + SH, L_, H - oy - SH); } if (!vazio) c.sache(q, X + ox + M, oy, mora && v.sache || sacheParado()); if (desl && !vazio) { q.translate(X, 0); pintaSache(); } q.restore();
}
 
function paginaDaPorta(n, X, s) {
  const y0 = oy + (aqui === 'quarto' ? 200 : 216), P = TelaAv.pecas(), w = 42, h = 92, x = s > 0 ? X + 9 : X + W - 9 - w; q.save(); q.beginPath(); q.rect(X, 0, W, H); q.clip(); R('#4c3d49', X, 0, W, H); R('#5a4a56', X, y0 - 6, W, 6); R('#3a2a2c', X, y0, W, H - y0); R('#2c1f22', s > 0 ? X : X + W - 2, 0, 2, H);
  if (P) P.porta(x, y0 - h, w, h, 0, n); else { R('#4a2a22', x - 2, y0 - h - 2, w + 4, h + 2); R('#8a5636', x, y0 - h, w, h); R(OURO, x + w - 3, y0 - (h >> 1), 1, 2); } q.restore();
}
 
 
const LUGAR = { quarto: { '-1': [-80, -101, -101], 1: [221, 205, 205] }, cozinha: { '-1': [-152, -175, -172] }, banheiro: { '-1': [-143, -169, -168], 1: [232, 226, 226] }, lavanderia: { '-1': [-139, -165, -155] } };
 
function fechadaEm(n, s) { const l = LUGAR[n] && LUGAR[n][s]; if (!l || !naTelaLarga()) return null; const x = s < 0 ? Math.max(emX() + l[1], Math.min(0, emX() + l[2])) : emX() + l[1]; return n === 'quarto' ? s < 0 ? x < 6 ? null : x : x + 54 > W - 4 ? null : x : x < 0 || x + 54 > W + 2 ? null : x; }
 
const emX = () => ox + M, naTelaLarga = () => !!lado && medir.h >= 480, doLado = (n, s) => FILA_[FILA_.indexOf(n) + s] || null, comLuz = () => ({ h: horaAgora(), chuva: chove() }), estaEm = n => dele === n && !!v;
const viuPorta = {}; function beira(n, s) { 
  const l = LUGAR[n] && LUGAR[n][s], m = l && naTelaLarga() && window.PassagemDaCasa && window.Porta && A() && !escolha && !monte && !(arco && arco.t === 'abre') ? doLado(n, s) : null; if (!m) return null; const abriu = aberto(m), tranca = trancou(n, m), aberta = abriu && pronto(m) && !tranca; if (!abriu || tranca) viuPorta[m] = 1; else if (!aberta && !viuPorta[m]) return null;
  if (!aberta) { const x = fechadaEm(n, s); return x === null ? null : { m, x, w: 54, aberta }; } const x = emX() + l[0], w = PassagemDaCasa.larga(...(s < 0 ? [m, n] : [n, m])); if (n === 'quarto' ? s < 0 ? x < 24 : W - x - w < 16 : x + w < 1 || x > W - 8) return null; return { m, x, w, aberta };
}
 
const ponta = (n, s) => { const b = beira(n, s), x = b && b.aberta && b.x - emX(); return s < 0 ? b && b.aberta ? Math.max(-emX(), x + b.w) : -emX() : b && b.aberta ? Math.min(W - emX(), x) : Math.max(W - emX(), FIM_EM_PE[n] || 0); }, larguraDe = n => Math.max(W, emX() + (FIM_EM_PE[n] || 0));
 
function preparaPorta() { const pata = !window.PedacoDele && FILA_.some(podeAbrir); if (vindo || window.PassagemDaCasa && window.Porta && !pata || !gato || relogio - falhouEm < 8000) return; vindo = (async () => { if (pata) await TelaAv.dosCantos(); if (!window.LuzDoQuarto) await pega(DE + 'luz.js?v=4'); await daPassagem(); sujo = true; })().catch(e => { console.warn('passagem: nao chegou', e); falhouEm = relogio; }).then(() => { vindo = null; }); }
 
const guardados = {}; let feito = -1;
function pedacoDoLado(n, s, b) {
  const hc = comLuz(), aceso = estaEm(b.m), tam = [W, H, ox, oy, b.m].join(), k = [PassagemDaCasa.agora(hc.h, hc.chuva).chave, aceso, b.m === 'quarto' ? [!!larga, JSON.stringify(paraALarga())] : meusCantos()].join(), i = hc.chuva && !quieto ? Math.floor(relogio * .012) % 6 : 0; let g = guardados[n + s];
  if (!g || g.tam !== tam) g = guardados[n + s] = { tam, k: '', f: [], c: null }; const novo_ = g.k !== k; if (!novo_ && g.f[i]) { g.c = g.f[i]; return g; } if (g.c && feito === relogio) { sujo = true; return g; } if (novo_) { g.k = k; g.f = []; g.fundo = null; } feito = relogio;
  const e = s < 0 ? b.m : n, d_ = s < 0 ? n : b.m, x0 = s < 0 ? 0 : b.x - 8, x1 = s < 0 ? b.x + b.w + 8 : W, X = s < 0 ? b.x - emX() - ponta(b.m, 1) : b.x + b.w - emX() - ponta(b.m, -1), era = q; qFolha.clearRect(0, 0, W, H); q = qFolha;
  q.save(); q.beginPath(); const vao = s < 0 ? [0, Math.max(0, b.x)] : [b.x + b.w, W]; q.rect(vao[0], 0, vao[1] - vao[0], H); q.clip(); pagina(b.m, X, vao); PassagemDaCasa.escurece(q, 0, 0, W, H, { ...hc, aceso }); q.restore(); batente(e, d_, b.x, aceso && s); q = era;
  if (aceso) g.fundo = { x: b.x, im: qFolha.getImageData(b.x, 0, b.w, H) }; const c = novo(x1 - x0, H); c.getContext('2d').drawImage(folha, -x0, 0); g.x = x0; g.c = g.f[i] = c; return g;
}
 
function batente(esq, dir, x, lado = 0, k = 1) { PassagemDaCasa.desenha(q, x, { esq, dir, ...comLuz(), W, H, oy, m: emX(), qE: ponta(esq, 1), qD: ponta(dir, -1) }); if (lado) PassagemDaCasa.clarao(q, x, { esq, dir, lado, ...comLuz(), oy, k }); folhaNoVao(esq, dir, x); }
 
const PONTAS = { quarto: { '-1': { pedaco: 'rabo', pts: [[16, 176], [18, 184], [16, 193], [12, 202], [6, 208], [-4, 211]] }, 1: { pedaco: 'corpo', x: 25, y: 211 } }, cozinha: { '-1': { pedaco: 'rabo', pts: [[20, 176], [22, 184], [20, 193], [14, 202], [7, 208], [-4, 211]] } }, banheiro: { '-1': { pedaco: 'rabo', pts: [[16, 160], [18, 168], [16, 177], [12, 186], [6, 192], [-4, 195]] }, 1: { pedaco: 'corpo', x: 25, y: 219 } }, lavanderia: { '-1': { pedaco: 'rabo', pts: [[16, 176], [18, 184], [16, 193], [12, 202], [6, 208], [-4, 211]] } } };
for (const n in PONTAS) for (const s in PONTAS[n]) Object.assign(PONTAS[n][s], { id: 'p' + n + s, sombra: [-1, 1], recorte: [5, 100, n === 'cozinha' ? 28 : 22, 230] });
let deQuem = null, pedacoDele = null; const pontaDele = (n, s) => { if (desl || !longe() || quietoNoCanto()) return null; const b = beira(n, s); if (!b || !b.aberta || !estaEm(b.m) || !window.PedacoDele) return null; if (deQuem !== gato) { deQuem = gato; pedacoDele = PedacoDele(gato, quemE()); } const c = PONTAS[n][s]; return c.pedaco === 'corpo' && quemE().desenho === 'siames' ? { ...c, id: c.id + 'fino', recorte: [7, ...c.recorte.slice(1)] } : c; }; 
const chaveDaPonta = () => { if (!naTelaLarga() || !longe()) return ''; const s = FILA_.indexOf(dele) - FILA_.indexOf(aqui), c = Math.abs(s) === 1 && pontaDele(aqui, s); return c ? pedacoDele.chave(c, relogio / 1000, quieto) : ''; };
 
function passagens(n, X = 0, escura = false) {
  if (!escura && n === 'quarto' && Escuro.ultima()) return Escuro.porCima(() => passagens(n, X, true)); 
  if (naTelaLarga()) for (const s of [-1, 1]) { const b = beira(n, s); if (!b) continue; const { h, chuva } = comLuz(); if (!b.aberta) { if (X) { q.save(); q.translate(X, 0); } Porta.fechada(q, b.x, n, luzP(), comoEsta(n, b.m)); if (n === aqui) pataNela(b.x, s, b.m); if (X) q.restore(); continue; }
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

 
 
const escuroDoLado = (s, n) => { if (!apagado()) return 0; const l = paradas(s), a = (l.length ? l.at(-1) : 0) + 12, b = passoAte(n); return Math.max(0, Math.min(1, (b - Math.abs(desl)) / Math.max(1, b - a))); };
const apagado = () => aqui === 'quarto' && !!Escuro.ultima(), noEscuro = faz => apagado() ? Escuro.porCima(faz) : faz();
function fundo() { fundoTodo(); if (noQuartoAgora()) pintaEle(); } 
function fundoTodo() {
  if (corr) return Corredor.desenha(q, emX(), luzP()); if (gira) return pintaGira(); quadroDoFundo();
}
function quadroDoFundo() {
  if (!desl) { if (fora() && pronto(aqui)) { pagina(aqui, 0); passagens(aqui); const k = escuroDaFesta(); if (k) { q.globalAlpha = k; R('#17111c', 0, 0, W, H); q.globalAlpha = 1; } } else { fundoDoQuarto(); if (!loja) passagens('quarto'); } return; }
  const s = desl < 0 ? 1 : -1, n = indo && indo.para || vizinho(s), junto_ = n === vizinho(s), abre = podeIr(n) && !(junto_ && trancou(aqui, n)); if (abre ? desliza(s, n) : n && cede(s)) return; pagina(aqui, desl); passagens(aqui, desl);
  if (!n) { R(ESC, s > 0 ? W + desl : 0, 0, Math.abs(desl), H); return; } const fim = desl + emX() + (junto_ ? ponta(aqui, s) : s > 0 ? W - emX() : -emX());
  if (abre) { const la = () => { const X = desl + s * passoAte(n); if (Math.abs(X) < W * 2) { pagina(n, X); passagens(n, X); } const [esq, dir] = emOrdem(n), x = s > 0 ? fim : fim - vaoAte(n); PassagemDaCasa.desenha(q, x, { esq, dir, h: horaAgora(), chuva: chove(), W, H, oy, m: emX() }); folhaNoVao(esq, dir, x); }, k = junto_ ? escuroDoLado(s, n) : 0; if (k) Escuro.porCima(la, k); else la(); }
  else if (window.Porta && window.PassagemDaCasa) noEscuro(() => pintaParede(s, n, fim)); else paginaDaPorta(n, desl + s * W, s);
}
 
const topo = () => TelaAv.alto() + (lado ? -70 : 3), lugarSeta = s => ({ x: s < 0 ? 2 : W - 11, y: Math.max(TelaAv.alto() + 28, Math.min(H - 80, oyBase + 111)), w: 9, h: 13 });
const naPortaLonge = () => !!posto && !posto.passa && !longe() && !indo && !aVista(), foraDeVista = () => !desl && naPortaLonge(); 
function ondeEle() { 
  const naP = foraDeVista(); if (!longe() && !naP || vem || !v || corr) return null; const come = !naP && preso(), cs = dele !== 'corredor' && !perto(dele, aqui) ? 'Abrir' : 'Chamar', w2 = come ? 0 : mede(cs) + 12; let s = naP ? 'Na porta' : `${ocupado() ? 'Comendo' : 'Está'} ${NO[dele]}`; if (!naP && mede(s) + 19 + w2 + 2 > (lado ? lado.w : W - 8)) s = NO[dele][0].toUpperCase() + NO[dele].slice(1); const w1 = mede(s) + 19, w = w1 + (w2 ? w2 + 2 : 0), x = lado ? W - 4 - w : Math.round((W - w) / 2); return { s, cs, naP, x, y: lado ? H - 44 : H - 18, w1, w2, w, h: 14 };
}
function pinta() {
  Z = []; const zona = (k, s, r, o = {}) => { const l = l44(), w = Math.max(l, r.w), h = Math.max(l, r.h), x0 = Math.max(0, Math.min(W - w, Math.round(r.x + r.w / 2 - w / 2))), y0 = Math.max(0, Math.min(H - h, Math.round(r.y + r.h / 2 - h / 2))); Z.push({ k, s, x0, y0, x1: x0 + w, y1: y0 + h, vis: [r.x, r.y, r.w, r.h], ...o }); };
  if (corr) return pintaCorr(zona); if (gira || flagra && !(naTelaLarga() && emPose()) || !v) return; if (desl) return espia ? pintaEspia(zona) : undefined; const nomeDoJogo = nomeNaTela(), tapa = TelaAv.papel() || TelaAv.poteAberto(); if (!tapa && !nomeDoJogo) for (const s of [-1, 1]) { const n = vizinho(s), bs = n && beira(aqui, s); if (!n || !(podeIr(n) || !aberto(n) && podeAbrir(n)) || bs && !bs.aberta || lado && v.fala && (falaAEsq ? s < 0 && falaAEsq < 14 : s > 0)) continue; const r = { ...lugarSeta(s) }, acesa = chamaDoLado(s); if (acesa && !quieto && Math.floor(relogio / 420) % 2) r.x += s; q.globalAlpha = acesa ? .85 : .6; R(ESC, r.x + 1, r.y, r.w - 2, r.h); R(ESC, r.x, r.y + 1, 1, r.h - 2); R(ESC, r.x + r.w - 1, r.y + 1, 1, r.h - 2); q.globalAlpha = 1; for (let i = 0; i < 4; i++) for (const j of [3 - i, 3 + i]) R(acesa ? OURO : OSSO, r.x + (s < 0 ? 2 + i : 6 - i), r.y + 3 + j, 1, 1); pintaMiau(s, r); if (!miando(s) && podeAbrir(n)) { const p = plaquinha(NOME_C[n], s, r), x0 = Math.min(r.x, p.x); r.w = Math.max(r.x + r.w, p.x + p.w) - x0; r.x = x0; }  const b = bs; if (b && Math.min(W, b.x + b.w) - Math.max(0, b.x) < 20) zona('anda:' + s, 'Ir para: ' + NOME_C[n], toqueDaPassagem(b, s));  else if (b) { const t_ = toqueDaPassagem(b, s); zona('anda:' + s, 'Ir para: ' + NOME_C[n], s < 0 ? { ...t_, w: b.x } : { ...t_, x: b.x + b.w, w: W - b.x - b.w }, s < 0 ? { x1: b.x } : { x0: b.x + b.w }); zona('porta:' + s, 'Fechar a porta: ' + NOME_C[n], { ...t_, x: b.x, w: b.w }); } else zona('anda:' + s, 'Ir para: ' + NOME_C[n], r); }
  if (naTelaLarga() && !tapa && !nomeDoJogo) for (const s of [-1, 1]) { const b = beira(aqui, s); if (b && !b.aberta) zona('porta:' + s, lePorta(b.m), toqueDaPassagem(b, s)); }
  if (!tapa && !nomeDoJogo) zonaServico(zona); pintaAviso();
  if (nome && !tapa && !nomeDoJogo) { const u = relogio - nome.desde, { x, y, w } = lugarNome();
    q.globalAlpha = quieto ? 1 : Math.min(1, Math.ceil(Math.min(u / 160, (1700 - u) / 240) * 4) / 4); redondo(ESC, x, y, w, 15); escreveEm(nome.s, x + 7, y + 4, OURO); q.globalAlpha = 1; }
  pintaFesta(); const o = ondeEle(); if (o) {
    const s = o.naP ? posto.s : idx(dele) > idx(aqui) || dele === 'corredor' && aqui === 'cozinha' ? 1 : -1; placa(o.x, o.y, o.w1, o.h); escreveEm(o.s, o.x + (s > 0 ? 5 : 13), o.y + 4, OSSO); for (let i = 0; i < 3; i++) for (const j of [2 - i, 2 + i]) R(OURO, s > 0 ? o.x + o.w1 - 5 - i : o.x + 5 + i, o.y + 5 + j, 1, 1); if (o.w2) botaoVerde(o.cs, o.x + o.w1 + 2, o.y, o.w2);
    zona('acha', `${NOMES[id]} está ${o.naP ? 'na porta' : NO[dele]}. Ir até lá`, { x: o.x, y: o.y, w: o.w1, h: o.h }, { x1: o.x + o.w1 + 1 }); if (o.w2) zona('traz', `Chamar ${NOMES[id]}`, { x: o.x + o.w1 + 2, y: o.y, w: o.w2, h: o.h }, { x0: o.x + o.w1 + 1 });
  }
}
let feitos = ''; function botoes() { 
  const c = $('bandar'), l = [...Z]; if (!longe() && canto) $('bgato').setAttribute('aria-label', 'Achar ' + (ELA[id] ? 'a gata' : 'o gato')); $('bgato').hidden = longe(); if (canto && !longe()) poeEmCima($('bgato'), zonaDoCanto());
  if (fora() && !desl && cena[aqui]) for (const n in cena[aqui].D.coisas) { const r = cena[aqui].caixaDe(n), [X, Y] = emCena(0, 0); l.push({ k: 'coisa:' + n, s: 'Mexer: ' + cena[aqui].D.nomes[n], x0: r.x0 + X, y0: r.y0 + Y, x1: r.x1 + X, y1: r.y1 + Y }); }
  const k = l.map(a => a.k + a.s).join('|'); if (k !== feitos) { feitos = k; const foco = document.activeElement?.dataset?.k; c.replaceChildren(...l.map(a => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = a.k; b.setAttribute('aria-label', a.s); b.onclick = () => faz(a.k); return b; })); if (foco) [...c.children].find(b => b.dataset.k === foco)?.focus({ preventScroll: true }); } [...c.children].forEach((b, i) => poeEmCima(b, l[i]));
}
const zonaDoCanto = () => { const r = cena[aqui].caixaDoCanto(canto.id), l = l44() / 2, [X, Y] = emCena(0, 0), x = (r.x0 + r.x1) / 2, y = (r.y0 + r.y1) / 2; return { x0: Math.min(r.x0, x - l) + X, x1: Math.max(r.x1, x + l) + X, y0: Math.min(r.y0, y - l) + Y, y1: Math.max(r.y1, y + l) + Y }; };
const chave = () => { const s = relogio / 1000, u = indo || desl && !espia ? [desl, relogio] : desl; if (corr || gira) return 'porta' + relogio; return [aqui, dele, u, chavePortas(), vem && 1, festa && relogio - festa.desde < FESTA.fim + 100 && relogio, nome && Math.floor((relogio - nome.desde) / 60), longe() && [ocupado(), preso()], saindo && relogio, abertos().length, Object.keys(cena).length, chaveDaPonta(), fora() && v ? [cena[aqui].chaveDe(s, quieto, canto && !longe() ? canto.id : null), chove(), horaAgora().toFixed(1), v.quadro, v.molho, v.noComodo && [v.noComodo.nome, v.noComodo.pose], v.sache && Object.values(v.sache).join(), some(), pires, canto && canto.sai !== null && relogio] : ''].join(); };

 
 
function saiDaPose() { acabaFlagra(); repinta(); }
const PASSA = 16, noAlvo = p => { for (let i = Z.length - 1; i >= 0; i--) if (dentro(Z[i], p.x, p.y)) return Z[i].k; return null; };
 
const puxando = ev => !!gesto && gesto.desliza && gesto.id !== ev.pointerId && !ev.isPrimary;
function comeca(ev, p) {
  gesto = null; if (corr || espia || gira) return comecaNaPorta(ev, p); if (indo) return true; if (!v || !livre(true) || flagra && naFotoF(p) || dentro(toqueSom(), p.x, p.y) || ![null, 'quadro'].includes(alvo(p))) return false; 
  const k = quadroAgora(), perto = !flagra && !longe() && !canto && p.qy > k.y0 - 6 && p.qy < k.y1 + 6 ? p.qx < k.x0 ? k.x0 - p.qx : p.qx - k.x1 : 1e9; gesto = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, paraEle: perto * z / d < 24 ? p.qx < k.x0 ? 1 : -1 : 0, desliza: false, ult: { x: ev.clientX, t: ev.timeStamp, vx: 0 } }; return false;
}
 
const espera = onde => !!gesto && onde === null && jogo.estado().ato === 'sache' && (gesto.pula = true);
function arrasta(ev) {
  const g = gesto; if (!g || g.id !== ev.pointerId) return false; const X = ev.clientX - g.x, Y = ev.clientY - g.y;
  if (g.trava) { if (Math.abs(X) > PASSA) { gesto = null; if (corr && X > Math.abs(Y)) faz('corr:sai'); } return true; } 
  if (!g.desliza) {
    if (dono === g.id && onde === 'gato' || Math.abs(Y) > 40 && Math.abs(Y) > Math.abs(X)) { gesto = null; return false; } if (Math.abs(X) <= PASSA || Math.abs(X) <= 1.6 * Math.abs(Y)) return false; if (g.paraEle === Math.sign(X)) { gesto = null; return false; }
    if (flagra) { if (!emPose()) { gesto = null; return false; } saiDaPose(); } 
    g.desliza = true; g.x += Math.sign(X) * PASSA; if (dono === g.id) { dono = null; jogo.solta(); } dedoCasa = null; dedoJogos = null; TelaAv.sai(); jogo.baixa();
  }
  const dt = Math.max(1, ev.timeStamp - g.ult.t); g.ult = { x: ev.clientX, t: ev.timeStamp, vx: .6 * (ev.clientX - g.ult.x) / dt + .4 * g.ult.vx }; if (quieto) return true; puxa(g, Math.round((ev.clientX - g.x) * d / z)); sujo = true; return true;
}
function larga(ev) {
  const g = gesto; if (!g || g.id !== ev.pointerId) return false; gesto = null;
  if (!g.desliza) { if (g.naPorta) { if (ev.type === 'pointerup') tocaEspia(pontos(ev)); return true; } if (g.pula && ev.type === 'pointerup' && jogo.estado().ato === 'sache') { jogo.aperta(null, null); jogo.solta(); } return false; }
  soltaPuxao(g, ev); sujo = true; return true;
}
 
const naCaixa = p => { const f = v.fala; if (!f || f.alt <= 0) return false; if (!lado) return naFala(p); const y1 = yLado(), x = p.x - xFala(); return p.y >= y1 - 54 && p.y < y1 + 2 && x >= -1 && x <= lado.w || p.y >= y1 - gato.rosto.alt && p.y < y1 && x >= 0 && x < gato.rosto.larg; };
 
 
const noAltoDaTela = p => temPlaca() && dentro(fora() ? (r => ({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }))(placaVolta()) : toquePlaca(), p.x, p.y) ? 'pegar' : TelaAv.noToque(p) || (dentro(toqueRonrom(), p.x, p.y) ? 'ronrom' : temDiario() && dentro(toqueAreia(), p.x, p.y) ? 'areia' : null);
function noToque(p) {
  if (v && desl && !corr && !gira && !flagra) return noAltoDaTela(p);
  if (v && flagra && !corr && !desl && !gira) { const k = naTelaLarga() && emPose() && !naFotoF(p) ? noAlvo(p) : null; return k && /^(anda|porta):/.test(k) ? k : null; } 
  if (!v || corr || desl || gira) return null; const a = noAlvo(p); if (a && !/^(anda|porta|servico)/.test(a)) return a; const t = canto && !longe(); if (t && cena[aqui].noCanto(canto.id, p.qx, p.qy)) return 'canto'; if (a && /^(porta|servico)/.test(a) && !naCaixa(p)) return a; if (naFala(p)) return null; if (fora() && temPlaca() && (r => dentro({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }, p.x, p.y))(placaVolta())) return 'pegar'; if (noQuarto(p) === 'gato') return null; if (a) return a; if (t && dentro(zonaDoCanto(), p.x, p.y)) return 'canto'; if (!fora()) return null;
  if (temPlaca() && dentro(toquePlaca(), p.x, p.y)) return 'pegar'; const k = TelaAv.noToque(p); if (k) return k; if (dentro(toqueRonrom(), p.x, p.y)) return 'ronrom'; if (temDiario() && dentro(toqueAreia(), p.x, p.y)) return 'areia'; if (noQuarto(p)) return null; const c = cena[aqui] && cena[aqui].em(p.qx, p.qy); return c ? 'coisa:' + c : null;
}
function faz(k) {
  if (espia && (k === 'pedidos' || k === 'dia')) saiEspia(); 
  const [a, b] = k.split(':'); if (flagra && /^(anda|porta)$/.test(a)) { if (!emPose()) return true; saiDaPose(); } if (a === 'anda') vai(+b); else if (a === 'porta') tocaPorta(+b); else if (a === 'servico') tocaServico(); else if (a === 'corr') return fazCorr(b); else if (k === 'espia:volta') saiEspia(); else if (k === 'espia:passa') { const n = vizinho(espia.s); vaiPara(n); } else if (k === 'acha') foraDeVista() ? vaiEspia(posto.s, posto.tipo === 'servico' ? 0 : paradas(posto.s).length - 1) : vaiAteEle(); else if (k === 'traz') chama(); else if (k === 'canto') saiDoCanto(); else if (a === 'coisa') tocaCoisa(b); else return false; sujo = true; return true;
}
 
const noComodo = p => dentro(ALVO_SACHE(), p.qx, p.qy) ? 'sache' : posto ? nelePosto(p) ? 'gato' : null : !longe() && !canto && v.noComodo !== undefined && cena[aqui] && cena[aqui].nele(p.qx, p.qy, { quadro: v.quadro, lugar: v.noComodo }) ? 'gato' : null;
addEventListener('keydown', ev => { if (ev.key === 'Escape' && (espia || corr)) { if (corr) fazCorr('sai'); else saiEspia(); return; } const s = { ArrowLeft: -1, ArrowRight: 1 }[ev.key]; if (!s || ev.repeat || ev.altKey || ev.metaKey || ev.ctrlKey || !andando || !v || !livre()) return; ev.preventDefault(); vai(s); });

 
 
 
 
let G_ = null, espia = null, gira = null, corr = null, posto = null, pede = null, aviso = null, rabo = null, vontade = 0, seguraFechada = null, pedidos = 0, esperou = 0, recente = null, fugiu = false, servico = { aberta: false, desde: -1e9 }, abertaHa = 0, ondeMiou = null, miau = null, depois_ = null, dizer_ = null, ultimoPasso = null, sorri = 0, vaiSair = null, provaLa = null; 
const PORTAS_DE = () => G_ ||= GavetaDasPortas({ le, poe: poeEm }), idx = n => FILA_.indexOf(n === 'corredor' ? 'cozinha' : n), pares = (a, b) => { let i = idx(a), j = idx(b); if (i > j) [i, j] = [j, i]; return FILA_.slice(i, j).map((n, k) => [n, FILA_[i + k + 1]]); };
const emPar = (a, b) => idx(a) < idx(b) ? [a, b] : [b, a], trancou = (a, b) => seguraFechada !== null && (a === seguraFechada || b === seguraFechada) || aberto(a) && aberto(b) && PORTAS_DE().fechada(...emPar(a, b)), fechadasEntre = (a, b) => pares(a, b).filter(p => PORTAS_DE().fechada(...p)), perto = (a, b) => a !== 'corredor' && b !== 'corredor' && !fechadasEntre(a, b).length;
 
const temPara = () => ({ nivel: A().conf.nivel() }), pedeDela = n => A() ? A().comodos.falta(n, temPara()) : null, podeAbrir = n => !!A() && !aberto(n) && !!(pedeDela(n) || {}).pode, dizFalta = n => { const l = CASA_ABRE.COMODOS, i = l.findIndex(c => c.id === n), a = l[i - 1]; return A().conf.nivel() < l[i].nivel || !a || aberto(a.id) ? `Abre no nível ${l[i].nivel}` : `Depois ${a.id === 'banheiro' ? 'do' : 'da'} ${a.nome.toLowerCase()}`; };
const luzP = () => ({ h: horaAgora(), chuva: chove(), W, H, oy, m: emX(), onde: corr ? 'corredor' : aqui }), luzNele = () => { const o = luzP(); if (!apagado()) return o; const { L, chave } = PassagemDaCasa.agora(o.h, o.chuva); return { ...o, luz: { L: Escuro.luz({ L, luz: '' }).L, ab: 0, chave: 'escuro' + chave } }; }, voz = () => vozDe(id), tomSom = (n, v = .8) => { if (Sons.ligado) somDaCoisa(n); };
function abreCaminho(a, b, som_ = false) { const l = fechadasEntre(a, b); for (const p of l) PORTAS_DE().muda(...p, false); if (l.length) { if (Sons.ligado) som.trinco(); if (pede) termina(); } return l.length; }
 
function trazDaPorta() { if (posto) termina(); if (dele === 'corredor') { PORTAS_DE().voltou(); fechaServico(); corr = null; dele = 'quarto'; jogo.muda(); vontade = 0; rotulo(); } else if (longe() && !perto(dele, 'quarto')) { abreCaminho(dele, 'quarto'); if (!preso()) { dele = 'quarto'; canto = null; jogo.muda(); vontade = 0; rotulo(); } } }

 
 
const emPe = s => s > 0 && FIM_EM_PE[aqui] > W - emX(), folga = s => emPe(s) ? 12 : Porta.FOLGA, paredeDe = s => emPe(s) ? 12 + Porta.LARGA + 3 : Porta.PAREDE;
function paradas(s) { const n = vizinho(s); if (!n || !window.PassagemDaCasa || !window.Porta || beira(aqui, s) && fechadaEm(aqui, s) !== null) return []; const mais = s > 0 ? Math.max(0, (FIM_EM_PE[aqui] || 0) - (W - emX())) : 0; return mais ? [PARA_NA_SERVICO, mais + paredeDe(s)] : [Porta.PAREDE + (lado ? noAlto(s) : 0)]; }
 
function noAlto(s) { if (s > 0) return W - Math.min(lugarJogos().x, temDiario() ? lugarAreia().x : W); const r = lugarRonrom(), p = Avanco.A ? TelaAv.lugar() : r; return Math.max(3 + Math.max(47, mede(NOMES[id] || id) + 10), r.x + r.w, p.x + p.w, 54); } 
const naServico = () => espia && espia.s > 0 && paradas(1).length === 2 && espia.i === 0;
 
function xDaPorta(s) { const b = beira(aqui, s); if (b && !b.aberta) return b.x + desl; const f = desl + emX() + ponta(aqui, s); return s > 0 ? f + folga(s) : f - folga(s) - Porta.LARGA; }
const comoEsta = (a, b) => { const p = emPar(a, b).join('|'), eh = pede && pede.par === p; return { riscos: PORTAS_DE().riscos(p + '@' + a), treme: eh ? treme() : 0, pronta: !aberto(a) && podeAbrir(a) || !aberto(b) && podeAbrir(b), espelho: idx(a) > idx(b), vidro: deVidro(a, b) && window.LuzDoQuarto ? { vista: vistaDoVidro(b), atras: eh && pede.tipo === 'lado' && a === aqui ? eleNoVidro(idx(a) > idx(b)) : null } : null }; };
 
const VISTA = { varanda: 128, cozinha: 46 }, SOBE = 20, vistas = {}, deVidro = (a, b) => a === 'varanda' || b === 'varanda';
function vistaDoVidro(n) {
  const c = cena[n]; if (!c) return null; const hc = comLuz(), aceso = estaEm(n), i = hc.chuva && !quieto ? Math.floor(relogio * .012) % 6 : 0, k = [PassagemDaCasa.agora(hc.h, hc.chuva).chave, aceso, naTelaLarga(), meusCantos()].join(); let g = vistas[n]; if (!g || g.k !== k) g = vistas[n] = { k, f: [] }; if (g.f[i]) return g.f[i];
  const [, y, w, h] = Porta.VAO_VIDRO, x = VISTA[n], f = g.f[i] = novo(w, h), p = f.getContext('2d'); c.hora(hc.h, { chuva: hc.chuva, faixa: [x - 24, x + w + 24] }); c.desenha(p, -x, -y - SOBE, { t: i / 12, v: null, some: 1, pires: 0, quieto: quieto || !hc.chuva, larga: naTelaLarga(), canto: null, sai: 0 }); PassagemDaCasa.escurece(p, 0, 0, w, h, { ...hc, aceso, k: n === 'varanda' ? .4 : 1 }); return f; 
}
 
const eleNoVidro = espelho => (q_, x, y) => { const L = gato.quadros['sentado-111'].linhas, cabeca = L.slice(0, L.length * .35 | 0), a = Math.min(...cabeca.map(l => l.search(/[^.]/)).filter(k => k >= 0)), b = Math.max(...cabeca.map(l => l.replace(/\.+$/, '').length)), pisca = !quieto && (relogio - pede.comeco) % 4200 > 4050; Porta.ele(q_, gato, pisca ? 'sentado-131' : 'sentado-111', x + (espelho ? Porta.LARGA - 17 : 17) + Math.round(L[0].length / 2 - (a + b) / 2), y + 204, { ...luzP(), onde: 'vidro' + aqui }, { some: pataSai(), perto: .4 }); };
function pintaParede(s, n, fim) { const P = paredeDe(s), x = s > 0 ? fim : fim - P, o = luzP(); Porta.poeAlto(q, Porta.parede(aqui, x - desl - emX(), o), x, o); if (!(s > 0 && FIM_EM_PE[aqui] > W - emX())) Porta.coluna(q, s > 0 ? x - 4 : x + P - 5, aqui, o); const p = xDaPorta(s); Porta.fechada(q, p, aqui, o, comoEsta(aqui, n)); pataNela(p, s, n); if (lado) for (let X = s > 0 ? x + P : x - Porta.PAREDE; s > 0 ? X < W : X > -Porta.PAREDE; X += s * Porta.PAREDE) Porta.poeAlto(q, Porta.parede(aqui, X - desl - emX(), o), X, o); else if (s > 0 ? x + P < W : x > 0) { q.fillStyle = Porta.naLuz('#4c3d49', Porta.agora(o)); q.fillRect(s > 0 ? x + P : 0, 0, s > 0 ? W : x, H); } }
const pataNela = (x, s, n) => { if (!deVidro(aqui, n) && pede && pede.tipo === 'lado' && pede.s === s) Porta.pata(q, x, aqui, luzP(), gato, quemE(), { sai: pataSai(), t: relogio / 1000 }); };
 
function folhaNoVao(esq, dir, x) { if (esq === 'varanda' || dir === 'varanda' || !window.LuzDoQuarto) return; const s = idx(aqui) <= idx(esq) ? 1 : -1; Porta.quina(q, x, vaoLargo(esq, dir), Porta.base(esq) < Porta.base(dir) ? esq : dir, luzP(), s > 0 ? -1 : 1); }
const vaoLargo = (e, d_) => PassagemDaCasa.larga(e, d_);

 
 
const alcance = () => lado ? medir.perto && H < SH ? [Math.min(oy, H - SH), Math.max(oy, 0)] : [oy, oy] : [Math.min(oy, oyBase, H - 320, H - 271 - gato.rosto.alt), Math.max(oy, oyBase)];
function porInteiro([ate, daqui], faz) { const era = [oy, H]; H += daqui - ate; oy = daqui; try { return faz(); } finally { [oy, H] = era; } }
function foto() { const c = novo(W, H), era = q; q = c.getContext('2d'); q.imageSmoothingEnabled = false; quadroDoFundo(); q = era; return c; }
function comecaGira(s, muda, depois = null) {
  const n = vizinho(s), abrindo = trancou(aqui, n) || !aberto(n); if (quieto) { muda(); sujo = true; if (depois) depois(); return; } const alc = alcance(), A_ = porInteiro(alc, foto), x = abrindo ? xDaPorta(s) : null; muda(); const B_ = porInteiro(alc, foto), X = x ?? xDaPorta(s), [a, b, w, h] = Porta.VAO, la = novo(w, h), era = q; q = la.getContext('2d');
  porInteiro(alc, () => { const X0 = X + a, y0 = oy + Porta.base(aqui) - 200 + b; q.translate(-X0, -y0); const p = s > 0 ? X0 - emX() - ponta(n, -1) : X0 + w - emX() - ponta(n, 1); pagina(n, p, [X0, X0 + w]); q.fillStyle = 'rgba(23,17,28,.3)'; q.fillRect(X0, y0, w, h); }); q = era;
  gira = { alto: alc[1], s, n: aqui, desde: relogio, abrindo, fechada: abrindo ? A_ : B_, aberta: abrindo ? B_ : A_, x: X, la, depois, extra: comoEsta(aqui, n) }; if (Sons.ligado) { som.trinco(); if (!abrindo) setTimeout(() => tomSom('toc'), PORTAS.GIRA * .7); } sujo = true;
}
function pintaGira() { const u = Math.min(1, (relogio - gira.desde) / PORTAS.GIRA), k = gira.abrindo ? u : 1 - u; q.drawImage(gira.fechada, 0, oy - gira.alto); noEscuro(() => Porta.gira(q, gira.x, gira.n, luzP(), Math.min(1, k / .62), (x, y) => q.drawImage(gira.la, x, y), gira.s, gira.extra)); if (k > .62) { q.globalAlpha = Math.ceil((k - .62) / .38 * 4) / 4; q.drawImage(gira.aberta, 0, oy - gira.alto); q.globalAlpha = 1; } }
function tocaPorta(s) {
  const n = vizinho(s); if (!n || gira || indo) return; if (!espia && beira(aqui, s) && paradas(s).length) return vaiEspia(s, 0); 
  if (!window.Porta || !window.PassagemDaCasa) { aberto(n) ? prepara() : preparaPorta(); return; } if (!aberto(n)) return podeAbrir(n) ? estreiaPorta(n, s) : diz(s, dizFalta(n), n); if (!pronto(n)) { prepara(); return; }
  const p = emPar(aqui, n), fecha = !PORTAS_DE().fechada(...p), eraPedido = pede && pede.par === p.join('|') ? pede : null; if (espia) espia.desde = relogio;
  comecaGira(s, () => { PORTAS_DE().muda(...p, fecha); }, () => { if (fecha) { recente = p.join('|'); esperou = 0; } else if (eraPedido) atendido(eraPedido); else if (longe() && dele !== 'corredor' && perto(dele, aqui)) vontade = Math.min(vontade, 4000); }); $('lido').textContent = `${NOME_C[n]}: porta ${fecha ? 'fechada' : 'aberta'}`;
}
 
function estreiaPorta(n, s) { if (seguraFechada) return; if (posto || pede) termina(); seguraFechada = n; const c = A().comodos; entradas(); if (!c.abre(n, temPara(), agoraMesmo())) { seguraFechada = null; return; } delete entradas()[n]; A().guarda('comodos'); if (Sons.ligado) som.chega(); vibra(12); prepara(); depois_ = { n, s, em: relogio }; diz(s, 'Abrindo'); }
const lePorta = n => `${NOME_C[n]}: porta fechada. ${podeAbrir(n) || aberto(n) ? 'Abrir' : dizFalta(n)}`;
const placaQueFalta = n => `${NOME_C[n]}. ${dizFalta(n)}`;
function diz(s, texto, n = null) { aviso = { s, texto: n ? placaQueFalta(n) : texto, desde: relogio, bate: true }; tomSom('toc'); $('lido').textContent = n ? `${NOME_C[n]}: porta fechada. ${texto}` : texto; sujo = true; }

 
const uServico = () => { const u = quieto ? 1 : Math.min(1, (relogio - servico.desde) / PORTAS.GIRA); return servico.aberta ? u : 1 - u; };
function pintaServico(X) { 
  if (!window.PassagemDaCasa) return; const o = luzP(), x = X + PORTAS.COZINHA.servico, u = uServico(), extra = { rua: true, riscos: PORTAS_DE().riscos('servico'), treme: pede && pede.tipo === 'servico' ? treme() : 0 }; if (x > W || x < -60) return; if (!u) return Porta.fechada(q, x, 'cozinha', o, extra);
  Porta.gira(q, x, 'cozinha', o, u, (hx_, hy, w, h) => { Corredor.desenha(q, hx_ - 88, o); q.fillStyle = 'rgba(23,17,28,.12)'; q.fillRect(hx_, hy, w, h); if (rabo) pintaRabo(x, o); }, 1, extra);
}
function pintaRabo(x, o) { if (!window.PedacoDele || relogio < rabo.desde) return; if (deQuem !== gato) { deQuem = gato; pedacoDele = PedacoDele(gato, quemE()); } const u = Math.min(1, (relogio - rabo.desde) / PORTAS.FUGA.some), { L, ab, chave } = Porta.agora(o); pedacoDele.poe(q, x, oy, { id: 'fuga', pedaco: 'rabo', pts: [[24, 176], [26, 184], [24, 193], [18, 202], [11, 208], [0, 211]], sombra: [-1, 1], recorte: [4, 100, 49, 216] }, { t: relogio / 1000, sai: Math.max(0, (u - .45) / .55), quieto, luz: { L, forca: ab * L.expo * .8, chave: 'fuga' + chave } }); }
function abreServico() { servico = { aberta: true, desde: relogio }; abertaHa = 0; if (Sons.ligado) som.trinco(); if (pede && pede.tipo === 'servico') { pede = null; esperou = 0; abertaHa = PORTAS.FUGA.sai * .5; } sujo = true; }
function fechaServico() { if (!servico.aberta) return; servico = { aberta: false, desde: relogio }; if (Sons.ligado) { som.trinco(); setTimeout(() => tomSom('toc'), PORTAS.GIRA * .7); } sujo = true; }
function tocaServico() { if (dele === 'corredor') return entraNoCorredor(); servico.aberta ? fechaServico() : abreServico(); if (espia) espia.desde = relogio; $('lido').textContent = `Porta de serviço ${servico.aberta ? 'aberta' : 'fechada'}`; }
function zonaServico(zona) { if (aqui !== 'cozinha') return; const x = emX() + desl + PORTAS.COZINHA.servico; if (x < -20 || x + Porta.LARGA > W + 12) return; zona('servico', dele === 'corredor' ? 'Porta de serviço aberta. Ir ao corredor' : servico.aberta ? 'Fechar a porta de serviço' : 'Abrir a porta de serviço', { x: x + 2, y: Math.max(40, oy + 74), w: Porta.LARGA - 4, h: oy + 218 - Math.max(40, oy + 74) }); }

 
function vaiEspia(s, i) { const l = paradas(s), k = l[Math.min(i, l.length - 1)]; if (k === undefined) return; TelaAv.sai(); if (quieto) { desl = -s * k; espia = { s, i, desde: relogio }; } else indo = { de: desl, ate: -s * k, desde: relogio, para: null, espia: { s, i } }; espia = quieto ? espia : null; jogo.baixa(); sujo = true; }
function saiEspia() { espia = null; aviso = null; if (quieto) desl = 0; else indo = { de: desl, ate: 0, desde: relogio, para: null }; sujo = true; }
function puxa(g, k) { const T = (g.base || 0) + k, s = T < 0 ? 1 : -1, n = vizinho(s), l = paradas(s), passa_ = podeIr(n) && !trancou(aqui, n), max = passa_ ? passoAte(n) : l.length ? l.at(-1) : n ? 58 : 10; if (g.base && Math.sign(T) !== Math.sign(g.base)) { desl = 0; return; } const a = Math.abs(T); desl = Math.round(Math.sign(T) * (passa_ ? Math.min(max, a) : l.length ? Math.min(a, max) + 12 * (1 - Math.exp(-Math.max(0, a - max) / 40)) : max * (1 - Math.exp(-a / (n ? 60 : 40))))); }
function soltaPuxao(g, ev) {
  const px = ev.clientX - g.x, k = quieto ? Math.round(px * d / z) : desl - (g.base || 0), base = g.base || 0, alvo_ = base + k, s = (base || k) < 0 ? 1 : -1, fora_ = Math.sign(k) === -s, n = vizinho(s), l = paradas(s), i = base ? l.findIndex(k_ => Math.abs(k_ - Math.abs(base)) < 12) : -1, forte = Math.abs(px) > innerWidth * .25 || Math.abs(px) > 16 && g.ult.vx * px > 0 && Math.abs(g.ult.vx) > .35 && ev.timeStamp - g.ult.t < 90, volta = () => { if (base && i >= 0) vaiEspia(s, i); else saiEspia(); };
  if (ev.type !== 'pointerup' || Math.abs(px) < 12 || !alvo_ && !forte) return volta(); if (!fora_) return forte || i <= 0 ? saiEspia() : vaiEspia(s, i - 1); if (!n) return volta();
  const passa_ = podeIr(n) && !trancou(aqui, n), noServico = pede && pede.tipo === 'servico' && s > 0 && i < 0 && l.length === 2; if (noServico) return vaiEspia(s, 0); if (passa_ && forte) return vaiPara(n); if (!l.length) { if (!aberto(n) && forte) tocaAviso(s, n); return volta(); } vaiEspia(s, forte ? l.length - 1 : Math.min(l.length - 1, i + 1));
}
const tocaAviso = (s, n) => { if (!podeAbrir(n)) diz(s, dizFalta(n), n); };
function comecaNaPorta(ev, p) { if (dentro(toqueSom(), p.x, p.y) || dentro(toqueJogos(), p.x, p.y)) return false; const alto = !corr && !gira && !indo && !!noAltoDaTela(p); gesto = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, naPorta: !alto, trava: !!gira || !!corr, base: desl, paraEle: 0, desliza: false, ult: { x: ev.clientX, t: ev.timeStamp, vx: 0 } }; return !alto; } 
function tocaEspia(p) { if (corr) return tocaCorr(p); if (gira || !espia) return; const k = noAlvo(p); if (k) return void faz(k); saiEspia(); }
function pintaEspia(zona) {
  const { s } = espia, n = vizinho(s), y = Math.max(40, oy + Porta.base(aqui) - 138), h = oy + Porta.base(aqui) + 4 - y; zonaServico(zona); if (!naServico()) {
    const passa_ = podeIr(n) && !trancou(aqui, n), f = desl + emX() + ponta(aqui, s); if (passa_) { const w = vaoAte(n), x = s > 0 ? f : f - w, a_ = W < 200 ? Math.min(x, W / 2 - 24) : x, b_ = W < 200 ? Math.max(x + w, W / 2 + 24) : x + w; 
      zona('espia:passa', 'Ir para: ' + NOME_C[n], s > 0 ? { x: b_, y, w: W - b_, h } : { x: 0, y, w: a_, h }, s > 0 ? { x0: b_ } : { x1: a_ }); zona('porta:' + s, 'Fechar a porta: ' + NOME_C[n], { x: a_, y, w: b_ - a_, h }); if (!posto) placaDaPorta(NOME_C[n], x + w / 2, null, true); }
    else { const x = xDaPorta(s); zona('porta:' + s, lePorta(n), { x, y, w: Porta.LARGA, h }); if (!aberto(n) && !podeAbrir(n)) placaDaPorta(placaQueFalta(n), x + 27); else if (!aviso && !posto) placaDaPorta(NOME_C[n], x + 27, null, true); }
  } pintaAviso();
}
let ultimaPlaca = null; 
function placaDaPorta(t, cx, tira = null, cede = false) { const l = linhasDaPlaca(t), h = 3 + 12 * l.length, w = Math.max(...l.map(mede)) + 14, x = Math.max(3, Math.min(W - w - 3, Math.round(cx - w / 2))), y_ = Math.min(H - h - 2, oy + Porta.base(aqui) + 14), y = tira && x < tira.x + tira.w + 2 && x + w > tira.x - 2 && y_ < tira.y + tira.h + 2 && y_ + h > tira.y - 2 ? tira.y - h - 3 : y_; if (cede && window.ANDA && ANDA.sobre(x, y, w, h)) { ultimaPlaca = null; return; }  ultimaPlaca = [x, y, w, h]; redondo(ESC, x, y, w, h); l.forEach((s, i) => escreveEm(s, x + Math.round((w - mede(s)) / 2), y + 4 + 12 * i, OURO)); }
function pintaAviso() { if (!aviso || corr) return; const b = beira(aqui, aviso.s); if (!espia && !(b && !b.aberta)) return; placaDaPorta(aviso.texto, xDaPorta(aviso.s) + 27, desl ? null : ondeEle()); } 

 
const base_ = () => Porta.base(aqui), treme = () => { if (!pede || pede.nome !== 'arranha' || quieto) return 0; const u = (relogio - pede.desde) % 1100; return u < 480 ? Math.floor(u / 60) % 2 ? 1 : -1 : 0; }, pataSai = () => { if (!pede) return 0; const u = (relogio - pede.comeco) / 260, f = pede.nome === 'fim' ? 1 - (relogio - pede.desde) / 260 : 1; return quieto ? 1 : Math.max(0, Math.min(1, u, f)); };
 
 
function lugarNaPorta() {
  const { s, tipo } = posto; if (posto.la && (gira || posto.passa)) return posto.la; const L = gato.quadros['sentado-111'].linhas, w = L[0].length, alto = L.slice(0, L.length * .35 | 0), esq = Math.min(...alto.map(l => l.search(/[^.]/)).filter(x => x >= 0)), dir = Math.max(...L.map(l => l.replace(/\.+$/, '').length));
  const x = tipo === 'servico' ? PORTAS.COZINHA.servico : xDaPorta(s) - desl - emX(), cx = s < 0 ? x + Porta.LARGA - 2 + w / 2 - esq : x + 2 + w / 2 - dir; return { cx: Math.round(cx), pe: base_() + 12, s };
}
function sentaNaPorta(r) { const { cx, pe } = lugarNaPorta(), k = gato.quadros['sentado-111']; r.lugar = { dx: Math.round(cx - k.x - k.linhas[0].length / 2), dy: pe - k.y - k.linhas.length, frente: [] }; r.noComodo = { nome: 'sentado', pose: 'sentado' }; r.peso = 0; posto.caixa = { x0: cx - 20, y0: pe - 50, x1: cx + 20, y1: pe + 2 }; }
 
function aVista() { if (!posto || indo) return false; const { cx } = lugarNaPorta(), x = emX() + desl + cx, p = posto.tipo === 'servico' ? emX() + desl + PORTAS.COZINHA.servico : xDaPorta(posto.s); return x >= 14 && x <= W - 14 && (!!posto.passa || p >= -4 && p + Porta.LARGA <= W + 4); }
 
function calaForaDaTela() { if (posto && !gira && !aVista() && !['nada', 'desce'].includes(jogo.estado().fala)) jogo.baixa(); }
const nelePosto = p => !!posto.caixa && dentro(posto.caixa, p.qx, p.qy);
function pintaEle() {
  if (corr) return pintaEleNoCorredor(); if (vaiSair && !gira) { const u = (relogio - vaiSair.desde) / 240, volta = vaiSair.servico && Reforma.sacola(q, emX() + desl, oy); if (u < 1) { Porta.ele(q, gato, 'sentado-131', vaiSair.x + desl, vaiSair.pe + oy, luzNele(), { some: Math.max(0, 1 - Math.ceil(u * 4) / 4) }); if (volta) volta(); } else vaiSair = null; }
  if (!posto || !v || !window.LuzDoQuarto || !window.FioDeLuz || flagra) return; const { cx, pe, s } = posto.la = lugarNaPorta(), arr = pede && pede.nome === 'arranha', olha = pede && (pede.nome === 'porta' || arr || pede.nome === 'espera' && Math.floor((relogio - pede.desde) / 1500) % 2 === 0) ? s : 0, som_ = relogio - chegou;
  let quadro = v.quadro.startsWith('sentado') || v.quadro.startsWith('orelha') ? v.quadro : 'sentado-111'; if (arr && PORTAS.ARRANHA_QUADRO && gato.quadros[PORTAS.ARRANHA_QUADRO]) quadro = PORTAS.ARRANHA_QUADRO; const encosta = arr && treme() ? s * 2 : 0; 
  const volta = posto.tipo === 'servico' ? Reforma.sacola(q, emX() + desl, oy) : null;
  Porta.ele(q, gato, Porta.olhando(gato, quadro, olha), Math.round(emX() + desl + cx) + encosta, oy + pe, { ...luzNele(), solta: desl }, { some: quieto ? 1 : Math.min(1, Math.ceil(som_ / 60) / 4) }); if (volta) volta();
}

 
const PARTES = { aqui: [['chega', 420], ['porta', 'olhaPorta'], ['voce', 'olhaVoce'], ['espera', 'espera'], ['arranha', 'arranha'], ['depois', 'depois']], lado: [['mia', 2600], ['espera', 3600], ['arranha', 'arranha'], ['mia', 2600], ['fim', 260]] };
function calmo(noCanto = false) { const J = jogo.estado(); return !!v && noQuartoAgora() && !gira && !corr && !indo && !vem && !festa && (!canto || noCanto && canto.sai === null) && !flagra && !arco && !chegando && !ganho && !voo && !seguraFechada && dono === null && !dedoCasa && !(gesto && gesto.desliza) && !ocupado() && !Brincar.vivo() && (!J.ato || J.ato === 'abrindo' && longe()) && !J.quer && !J.pose && !J.dormindo && J.fala === 'nada' && (!J.porDizer || longe()) && !TelaAv.atras() && !TelaAv.papel() && !TelaAv.comVisita() && !TelaAv.daMao() && !TelaAv.poteAberto() && !temPlaca() && !nomeNaTela() && !papelDoArco() && !!le(ENSINOU); }
function alvoDoPedido() {
  if (dele === 'corredor') return null; if (longe()) { const l = fechadasEntre(dele, aqui), s = idx(dele) > idx(aqui) ? 1 : -1, p = emPar(aqui, vizinho(s)); return l.length === 1 && l[0].join() === p.join() ? { tipo: 'lado', s, par: p.join('|'), m: vizinho(s) } : null; }
  const l = [-1, 1].map(s => ({ s, m: vizinho(s) })).filter(a => a.m).map(a => ({ ...a, par: emPar(aqui, a.m).join('|') })), f = l.filter(a => aberto(a.m) && trancou(aqui, a.m)).map(a => ({ ...a, tipo: 'fechada' })), p = l.filter(a => podeAbrir(a.m)).map(a => ({ ...a, tipo: 'pronta' })), sv = aqui === 'cozinha' && !servico.aberta && !fugiu ? [{ tipo: 'servico', s: 1, par: 'servico' }] : [];
  return f.find(a => a.par === recente) || (sv.length && (!f.length && !p.length || pedidos % 2) ? sv[0] : f[0] || p[0] || sv[0]) || null;
}
function andaPede(t, dt) {
  const P = PORTAS.PEDE; if (!pede) { if (!calmo() || desl && !espia) return; const a = alvoDoPedido(); if (!a || pedidos >= P.teto) return; esperou += dt; const falta = a.tipo === 'lado' ? P.doOutroLado : a.par === recente ? P.fechou : pedidos ? P.espaco : P.primeiro; if (esperou < falta) return; return comecaPedido(a); }
  const J = jogo.estado(); if (flagra || canto || ocupado() || Brincar.vivo() || J.pose || J.quer || J.dormindo || pede.onde !== aqui || (pede.tipo === 'lado' ? !longe() : longe())) return termina(); if (pede.nome !== 'arranha' && !noQuartoAgora() || dono !== null || gira || TelaAv.papel() || indo) { pede.desde += dt; return; }
  if (pede.tipo !== 'lado') {
    const ve = aVista(); if (!ve && (pede.nome === 'porta' || pede.nome === 'voce')) { parte(3); pede.dura = P.foraDaTela; pede.miou = t; pede.longe = true; }
    if (!ve && pede.longe && pede.nome === 'espera' && t - pede.miou > P.mia) { pede.miou = t; mia_(pede.s, false); }
    if (ve && pede.longe && !pede.falou && pede.nome !== 'arranha') { pede.longe = false; parte(1); } 
  }
  if (pede.nome === 'voce' && !pede.falou) { pede.falou = true; const l = FALAS_DAS_PORTAS[pede.tipo]; jogo.comenta(l[(sorri++ + Math.floor(sorte() * l.length)) % l.length]); } if (pede.nome === 'espera' && !pede.longe && (J.fala !== 'nada' || J.porDizer)) pede.desde += dt;
  if (pede.nome === 'arranha') { const n = Math.floor((t - pede.desde) / 1100); if (n > pede.riscou && n < 3) { pede.riscou = n; PORTAS_DE().risca(pede.tipo === 'servico' ? 'servico' : pede.par + '@' + dele); Porta.arranha({ lado: pede.s, abafado: pede.tipo === 'lado' }); if (espia) espia.desde = t; } sujo = true; }
  if (t - pede.desde >= pede.dura) parte(pede.i + 1);
}
function parte(i) { const l = PARTES[pede.tipo === 'lado' ? 'lado' : 'aqui'], p = l[i]; if (!p) return termina(); Object.assign(pede, { i, nome: p[0], dura: typeof p[1] === 'string' ? PORTAS.PEDE[p[1]] : p[1], desde: relogio, riscou: -1 }); if (p[0] === 'mia') mia_(pede.s, true); if (espia) espia.desde = relogio; sujo = true; }
function comecaPedido(a) { pede = { ...a, onde: aqui, comeco: relogio }; pedidos++; esperou = 0; recente = null; if (a.tipo !== 'lado') { posto = { tipo: a.tipo, s: a.s }; chegou = relogio; if (!aVista()) mia_(a.s, false); rotulo(); } parte(window.SITUACAO === 'arranha' && pedidos === 1 ? 4 : 0); pede.longe = !!posto && !aVista(); }
function termina() { const era = posto; pede = null; esperou = 0; if (posto) { vaiSair = { ...(({ cx, pe }) => ({ x: emX() + cx, pe }))(lugarNaPorta()), servico: posto.tipo === 'servico', desde: relogio }; posto = null; if (!longe()) chegou = relogio; } rotulo(); }
 
const visitou = () => { if (fora() && !longe()) Avanco.aviso('comodo', { id: aqui }); };
function atendido(a) { esperou = 0; if (a.tipo === 'lado') { termina(); dele = aqui; canto = null; jogo.muda(); chegou = relogio; vontade = 0; dizer_ = 'abriu'; rotulo(); visitou(); if (espia) saiEspia(); return; } pede = null; if (posto) posto.passa = { m: a.m, em: relogio + 500, falou: false }; }
function andaPassa(t) { const p = posto && posto.passa; if (!p) { if (posto && !pede && !gira) { const J = jogo.estado(); if (!servico.aberta || fugiu || J.quer || J.pose || J.dormindo || ocupado() || flagra || canto || longe()) termina(); } return; } const J = jogo.estado(); if (!p.falou && t > p.em && J.fala === 'nada') { p.falou = true; p.ate = t + 700; if (aVista()) jogo.comenta(FALAS_DAS_PORTAS.abriu[pedidos % 2]); return; } if (p.falou && t > p.ate && J.fala === 'nada' && !J.porDizer) { termina(); vaiPraLa(p.m); } }
function vaiPraLa(n) { if (!pronto(n) || ocupado()) return; dele = n; canto = vem = null; jogo.muda(); chegou = relogio; vontade = PORTAS.FICA; ondeMiou = null; rotulo(); }

 
const alcanca = de => abertos().filter(n => n !== de && perto(de, n)), umDe = l => l[Math.min(l.length - 1, sorte() * l.length | 0)];
function mudaSozinho() { if (dele === 'corredor' || ocupado() || quietoNoCanto() || posto || festa || flagra || TelaAv.pendente() || TelaAv.atras() || TelaAv.comVisita() || sorte() >= PORTAS.MUDA) return; const n = umDe(alcanca(dele)); if (!n) return; if (n !== aqui) jogo.baixa(); dele = n; canto = vem = null; jogo.muda(); vontade = n === aqui ? 0 : PORTAS.FICA; chegou = -1e9; ondeMiou = null; rotulo(); }
const mia_ = (s, abafado) => { miau = { s, desde: relogio }; const qual = Sons.ligado && Sons.canal('voz') ? som.daPorta(voz(), abafado) : {}; if (qual) Porta.mia({ lado: s, abafado, volume: abafado ? .9 : .7, voz: voz(), ...qual }); sujo = true; };
const chamaDoLado = s => longe() ? (dele === 'corredor' ? (aqui === 'cozinha' ? +(paradas(1).length === 2) : Math.sign(idx('cozinha') - idx(aqui))) : Math.sign(idx(dele) - idx(aqui))) === s : !!posto && posto.s === s && (paradas(s).length > 0);
const plaquinha = (t, s, r) => { const w = mede(t) + 8, x = s < 0 ? r.x + 13 : r.x - w - 4, y = r.y; redondo(ESC, x, y, w, 13); escreveEm(t, x + 4, y + 3, OURO); return { x, y, w, h: 13 }; }, miando = s => !!miau && miau.s === s && relogio - miau.desde <= 1700, pintaMiau = (s, r) => { if (miando(s)) plaquinha('Miau', s, r); };
function avisaOnde(t) { if (!longe() || desl && !espia || corr || festa || !noQuartoAgora() || pede) return; const k = aqui + dele; if (!ondeMiou || ondeMiou.k !== k) ondeMiou = { k, desde: t, n: 0 }; const em = dele === 'corredor' ? [2500, 14000, 40000] : [1200, 10000, 24000]; if (ondeMiou.n < em.length && t - ondeMiou.desde > em[ondeMiou.n]) { ondeMiou.n++; const s = dele === 'corredor' && aqui === 'cozinha' ? 1 : Math.sign(idx(dele) - idx(aqui)) || 1; mia_(s, dele === 'corredor' || !perto(dele, aqui)); } }
 
function vaiAteEle() { if (dele === 'corredor') { if (aqui !== 'cozinha') { aqui = 'cozinha'; desl = 0; espia = null; antesSala = ''; } return entraNoCorredor(); } if (!perto(dele, aqui)) abreCaminho(dele, aqui, true); vaiPara(dele); }

 
function andaFuga(t, dt) {
  const g = PORTAS_DE(); if (dele === 'corredor') { if (agoraMesmo() - g.e.fuga >= PORTAS.FUGA.volta && !corr) { g.voltou(); fechaServico(); dele = 'cozinha'; jogo.muda(); chegou = relogio; vontade = 0; dizer_ = 'sozinho'; rotulo(); visitou(); } return; }
  if (!servico.aberta || fugiu) return; if (dele !== 'cozinha') { abertaHa += dt; if (abertaHa > 15e3 && dele !== aqui && perto(dele, 'cozinha') && !quietoNoCanto() && !ocupado()) { dele = 'cozinha'; canto = null; jogo.muda(); vontade = PORTAS.FICA; abertaHa = 0; rotulo(); } return; }
  if (aqui === 'cozinha' && canto && canto.sai === null && calmo(true) && (!desl || naServico())) { if ((abertaHa += dt) >= PORTAS.FUGA.sai) saiDoCanto(() => { abertaHa = PORTAS.FUGA.sai * .5; }); return; } 
  if (aqui === 'cozinha' ? !calmo() || desl && !naServico() : quietoNoCanto() || ocupado()) return; if ((abertaHa += dt) < PORTAS.FUGA.sai) return; fugiu = true; if (posto) termina(); else if (aqui === 'cozinha' && v) saindo = { v: { ...v }, n: 'cozinha', desde: relogio };
  g.foge(agoraMesmo(), id); dele = 'corredor'; canto = null; vem = null; jogo.muda(); if (aqui === 'cozinha') rabo = { desde: relogio + 300 }; ondeMiou = null; rotulo(); $('lido').textContent = `${NOMES[id]} foi para o corredor do prédio`;
}
function entraNoCorredor() { if (corr || dele !== 'corredor') return; espia = indo = gesto = null; desl = 0; corr = { desde: relogio, sai: null }; jogo.baixa(); if (Sons.ligado) tomSom('toc'); sujo = true; $('lido').textContent = `O corredor do prédio. ${NOMES[id]} está no tapete da vizinha`; }
 
function voltaDaRua(jeito) { PORTAS_DE().voltou(); const la = !!corr; const faz_ = () => { fechaServico(); dele = aqui; canto = vem = null; saindo = null; fimDoPires = -1e9; jogo.muda(); chegou = relogio; vontade = 0; dizer_ = jeito; corr = null; antesSala = ''; rotulo(); visitou(); }; if (!la || quieto) return faz_(); corr.sai = relogio; corr.faz = faz_; corr.veio = true; }
const VEU = 200, SAIR = 'sai'; function fazCorr(k) { if (!corr || corr.sai !== null || relogio - corr.desde < VEU) return true; if (k === SAIR) { corr.sai = relogio; corr.faz = () => { corr = null; antesSala = ''; rotulo(); }; if (quieto) corr.faz(); } else { voltaDaRua({ ele: 'tocou', chama: 'chamou', sache: 'sache' }[k]); } sujo = true; return true; }
function tocaCorr(p) { const k = noAlvo(p); if (k) return void fazCorr(k.split(':')[1]); }
function andaCorr() { if (corr && corr.sai !== null && relogio - corr.sai >= VEU) corr.faz(); }
const sacheLa = () => { const s = sacheParado(); return { ...s, x: sacheAoLado() ? 122 : s.x, y: Math.min(262, H - oy - 20) }; };
function pintaEleNoCorredor() {
  const o = { ...luzP(), luz: Corredor.luz(luzP()) }, { cx, pe } = Corredor.ELE; if (!(corr.veio && corr.sai !== null)) corr.caixa = eleDeitado(emX() + cx, oy + pe, o); if (cena.cozinha && window.RONROM) { cena.cozinha.hora(horaAgora(), { chuva: chove() }); cena.cozinha.sache(q, emX(), oy, sacheLa()); }
  const u = corr.sai !== null ? (relogio - corr.sai) / VEU : 1 - (relogio - corr.desde) / VEU; if (u > 0 && !quieto) { q.globalAlpha = Math.min(1, Math.ceil(u * 5) / 5); R('#17111c', 0, 0, W, H); q.globalAlpha = 1; }
}
 
function eleDeitado(X, pe, o) { const t = relogio / 1000, u = t % 6.2, k = gato.quadros['paozinho-2'] && !quieto && t % 3.6 > 1.8 ? 'paozinho-2' : 'paozinho-1', g = gato.quadros[k], b = gato.quadros['paozinho-1'], x = X, r = Porta.ele(q, gato, k, x, pe, o, { perto: 1 }); return r; }
function pintaCorr(zona) {
  if (corr.sai !== null || relogio - corr.desde < VEU) return; const c = corr.caixa, r = { x: 2, y: Math.max(TelaAv.alto() + 28, Math.min(H - 80, oyBase + 111)), w: 9, h: 13 }; q.globalAlpha = .7; redondo(ESC, r.x, r.y, r.w, r.h); q.globalAlpha = 1; for (let i = 0; i < 4; i++) for (const j of [3 - i, 3 + i]) R(OSSO, r.x + 2 + i, r.y + 3 + j, 1, 1); zona('corr:sai', 'Voltar para a cozinha', r);
  const w = mede('Chamar') + 12, x = Math.round(lado ? emX() + 8 - w : (W - w) / 2), y = H - 20; botaoVerde('Chamar', x, y, w); zona('corr:chama', `Chamar ${NOMES[id]}`, { x, y, w, h: 14 }); const s = sacheLa(); zona('corr:sache', 'Mostrar o sachê', { x: emX() + s.x - 2, y: oy + s.y - 2, w: 14, h: 18 }); if (c) zona('corr:ele', `Buscar ${NOMES[id]}`, { x: c.x0, y: c.y0, w: c.x1 - c.x0, h: c.y1 - c.y0 });
}

 
 
let tamanho = ''; function virou() { const k = [W, H, !!lado].join(); if (k === tamanho) return; const era = tamanho; tamanho = k; if (!era) return; if (gira) gira.desde = -1e9; if (espia || indo && indo.espia) { espia = indo = null; desl = 0; } if (gesto && gesto.naPorta) gesto = null; if (posto) delete posto.la; if (corr) corr.caixa = null; antesSala = ''; sujo = true; }
function andaPortas(t, dt) {
  virou(); if (gira && t - gira.desde >= PORTAS.GIRA) { const f = gira.depois; gira = null; antesSala = ''; if (f) f(); sujo = true; } andaCorr(); if (rabo && t - rabo.desde > PORTAS.FUGA.some) rabo = null; if (aviso && t - aviso.desde > 2600) aviso = null; if (!v || !A()) return;
  if (provaLa && podeIr('cozinha') && noQuartoAgora()) { const S = provaLa; provaLa = null; aqui = 'cozinha'; antesSala = ''; if (S === 'corredor') corr = { desde: t, sai: null }; else { dele = 'cozinha'; jogo.muda(); if (S === 'servico') esperou = 1e9; else { servico = { aberta: true, desde: -1e9 }; abertaHa = 2e3; } } rotulo(); }
  { const ja = Date.now(); if (ultimoPasso !== null && ja - ultimoPasso > PORTAS.AUSENTE) mudaSozinho(); ultimoPasso = ja; } 
  if (vontade > 0 && longe()) vontade -= dt;
  if (depois_ && vizinho(depois_.s) !== depois_.n) { depois_ = null; seguraFechada = null; aviso = null; }
  if (depois_ && !gira && !indo && !(gesto && gesto.desliza) && (podeIr(depois_.n) || t - depois_.em > 12e3)) { const { n, s } = depois_; depois_ = null; if (podeIr(n)) { aviso = null; comecaGira(s, () => { seguraFechada = null; }, () => vaiPara(n)); } else seguraFechada = null; }
  if (espia && !pede && t - espia.desde > PORTAS.ESPIA && !gesto && !gira && !depois_) saiEspia(); if (desl && !espia && !indo && !gira && !corr && !gesto) saiEspia();  andaPassa(t); andaPede(t, dt); calaForaDaTela(); andaFuga(t, dt); avisaOnde(t);
  if (dizer_ && !longe() && !corr && !gira && calmo()) { const l = FALAS_DAS_PORTAS[dizer_]; dizer_ = null; ultimaFala = falou[aqui] = t; jogo.comenta(l[Math.min(l.length - 1, sorte() * l.length | 0)]); }
}
const chavePortas = () => [espia && espia.s + ',' + espia.i, posto && [relogio - chegou < 300 && relogio, v && v.quadro, pede && pede.nome, pede && pede.nome === 'espera' && Math.floor((relogio - pede.desde) / 1500), treme()], pede && pede.tipo === 'lado' && Math.floor(relogio / 50), vaiSair && relogio, aviso && aviso.texto, rabo && relogio, relogio - servico.desde < PORTAS.GIRA + 60 && relogio, servico.aberta, longe() && Math.floor(relogio / 420), miau && relogio - miau.desde < 1750, seguraFechada].join('/');
function zeraPortas() {
  G_ = null; espia = gira = corr = posto = pede = aviso = rabo = vaiSair = dizer_ = depois_ = seguraFechada = ondeMiou = miau = recente = null; vontade = 0; pedidos = 0; esperou = 0; fugiu = false; servico = { aberta: false, desde: -1e9 }; ultimoPasso = null; if (!A()) return; const g = PORTAS_DE(), S = window.SITUACAO; if (vindoDeAntes === null && !S && abertos().length > 1) { const e = A().comodos.e; vindoDeAntes = !e.portas; if (vindoDeAntes) { e.portas = 1; A().guarda('comodos'); } }
  if (g.e.fuga && (g.e.quem && g.e.quem !== id || !aberto('cozinha'))) g.voltou(); if (g.e.fuga) { fugiu = true; if (decidido && decidido.k || TelaAv.cortina()) g.voltou(); else if (agoraMesmo() - g.e.fuga >= PORTAS.FUGA.volta || S === 'voltou') { g.voltou(); dizer_ = 'sozinho'; } else { dele = 'corredor'; servico = { aberta: true, desde: -1e9 }; } }
 
  else if (!S && !vindoDeAntes && le(CHAVE + id) && abertos().length > 1 && !(decidido && decidido.k) && !TelaAv.pendente() && !TelaAv.cortina() && !porEntrar() && sorte() < PORTAS.FORA) { const n = umDe(alcanca('quarto')); if (n) { dele = n; vontade = PORTAS.FICA; } }
  if (S === 'fora' || S === 'lado') { dele = 'cozinha'; vontade = 6e5; } if (S === 'pede' || S === 'pronta') esperou = 1e9; if (S === 'arranha') { esperou = 1e9; } if (S === 'lado') esperou = 1e9; provaLa = ['servico', 'foge', 'corredor'].includes(S) ? S : null;
}
const estadoPortas = () => ({ espia, vista: !!posto && aVista(), gira: !!gira, corr: !!corr, posto: posto && posto.tipo, pede: pede && [pede.tipo, pede.nome].join(':'), pedidos, vontade, servico: servico.aberta, fugiu, portas: JSON.parse(JSON.stringify(PORTAS_DE().e)), aviso: aviso && aviso.texto, placa: ultimaPlaca });

return { naTelaLarga, passagens, beira, paraOJogo, passo, semEle, fundo, pinta, botoes, chave, alt, naPortaLonge, comeca, puxando, busca, falaAEsq: () => lado && posto && posto.s > 0 ? Math.max(4, Math.min(Math.max(noAlto(-1), 68) + 3, emX() + desl + lugarNaPorta().cx - 30 - lado.w)) : 0, espera, arrasta, larga, noToque, noComodo, faz, antesDe, chama, emCasa, vaiPara, saiDoCanto, fora, longe, ocupado, tapa: () => fora() || !!desl || !!corr, porta: () => !!(aviso || gira), desl: () => desl || (corr || gira ? 1 : 0), aqui: () => aqui, dele: () => dele, lugarNome: () => nome && lugarNome(),
 
 
  parado: () => !desl && !corr && !gira && !posto && !pede && !longe() && !aviso && !rabo && !indo && !vem && !festa && !saindo && !nome && !canto && !gesto && relogio - chegou > 300 && !chaveDaPonta(),
  noCanto: () => !!canto && !longe(), caixa: () => canto && !longe() && cena[aqui] ? cena[aqui].caixaDoCanto(canto.id) : null,
 
  entrou() { if (A()) entradas(); festa = null; aqui = dele = 'quarto'; desl = 0; indo = canto = vem = saindo = nome = gesto = null; chegou = -1e9; for (const n in cena) cena[n].troca(gato, quemE()); zeraPortas(); rotulo(); },
 
  abriu,
  prontoPara(n) { if (podeIr(n)) return true; prepara(); return false; }, daPorta: naPorta, entrei, porEntrar, emFesta, estreia: () => ({ festa: festa && festa.n, placa: placaNaTela(), escuro: escuroDaFesta(), porEntrar: porEntrar() }), arrumou() { arruma(); },
  estado: () => ({ aqui, dele, desl, indo: !!indo, canto: canto && canto.id, vem: !!vem, nome: nome && nome.s, prontos: Object.keys(cena), zonas: Z, ...estadoPortas(), passagem: [-1, 1].map(s => { const b = beira(aqui, s); return b && { ...b, ele: !!pontaDele(aqui, s) }; }) }) };
})();
