const FRACA = '#77705f', PAUTA = '#d6d6c8'; 
const TelaAv = (() => {
const DE = '../avanco/painel/', V_AV = '?v=25', CADE = '../minigames/cade/', DOS_COMODOS = '../casa/comodos/', PRONTO = { painel: 40, quarto: 700 };
let T = null, F = null, quer = null, xpDaTela = null, brilhou = -1e9, uM = null, calmo = 0, vago = 0, segura = 0, fez = [], semFoto = null;
const seg = () => Math.ceil($('topo').offsetHeight * d / z), l44 = () => Math.ceil(44 * d / z), A = () => Avanco.A, conf = () => Avanco.A.conf, desenhoDele = () => id === 'meu' ? meu.desenho : id, brancoDele = () => id === 'meu' ? meu.branco || 0 : 0, chaveDele = () => id === 'meu' ? 'meu' + JSON.stringify(meu) : id;
const hoje = () => { const h = new Date(agoraMesmo()); return Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) / 864e5; };

 
const emFila = l => l.reduce((p, s) => p.then(() => pega(s)), Promise.resolve());
let chegando_ = null; const arquivos = () => chegando_ ||= emFila([...['comodos', 'cena', 'lugares', 'palco'].map(n => CADE + n + '.js?v=4'), ...['painel', 'subida', 'bilhete'].map(n => DE + n + '.js' + V_AV), '../casa/visita/visita.js?v=3', ...['porta', 'pote'].map(n => '../avanco/novo/' + n + '.js?v=5')]).catch(e => { chegando_ = null; throw e; });
let rabos = null; const daCortina = () => rabos ||= emFila([...['cena', 'lugares'].map(n => CADE + n + '.js?v=4'), ...['cantos', 'luz', 'pedaco'].map(n => DOS_COMODOS + n + '.js?v=6')]).catch(e => { rabos = null; throw e; });
const pataDele = () => new Promise(ok => { const p = GatoAtual.pelo(desenhoDele(), gato, id === 'meu' ? meu : null), i = new Image(); i.onload = () => { if (p) return ok(GatoAtual.pata(i, p, null, [0, 0, 156, 304])); const c = novo(156, 304); c.getContext('2d').drawImage(i, 0, 304, 156, 304, 0, 0, 156, 304); ok(c); }; i.onerror = () => ok(null); i.src = `../minigames/a-pata/${p ? 'molde' : 'pata'}.png`; });
let fazendo = '', falhou = -1e9; async function prepara() { 
  const k = chaveDele(); if (F && F.k === k || fazendo === k) return; fazendo = k; const g = gato, desenho = desenhoDele(), branco = brancoDele();
  try {
    await arquivos(); const [P, pata] = await Promise.all([PecasAvanco({ gato: g, desenho, branco, ela: !!ELA[id], nome: NOMES[id], hora: horaAgora }), pataDele()]); if (k !== chaveDele()) return;
    F = { k, P, subida: SubidaAvanco(P), bilhete: BilheteAvanco(P, { pata }), C30: CenaTrinta(P), painel: null }; F.painel = PainelAvanco(P, Object.assign(donoDoPainel(), { porta: PapelDaPorta(P, { baixo: () => A().baixo, guarda: () => A().guarda('baixo') }) })); F.dono = donoDoPote(); F.fora = PoteNaJanela(P, F.dono); sujo = true; if (F.fora) soNoQuarto(F.fora);
  } catch (e) { console.warn('avanco: nao chegou', e); falhou = relogio; } finally { if (fazendo === k) fazendo = ''; }
}
const tem = () => !!F && F.k === chaveDele();
 
let peca = null; const hudA = () => { const k = chaveDele(); if (!peca || peca.k !== k) peca = { k, h: HudAvanco({ LACO, laco: LacoAvanco({ gato, desenho: desenhoDele(), branco: brancoDele() }) }) }; return peca.h; };

 
function veste() { CenaTrinta({ gato, desenho: desenhoDele(), branco: brancoDele(), GENTE }).veste(); }
function entrou() {
  if (T) solta(); if (casa.e.recadoDe === 'pote') casa.e.recadoDe = null; poteCalmo = 0; fasesDe = irFases = null; atras = null; F && F.k !== chaveDele() && (F = null); fez = []; segura = 0; ped = null; calmo = vago = relogio; aplica(); chuvaDoDia(); Avanco.comPedidos(cumpre); if (qualCortina) { atras = qualCortina; qualCortina = null; jogo.cala(); $('bgato').setAttribute('aria-label', 'Um rabo na cortina. Chamar'); }
  setTimeout(() => { if (jogo) prepara(); }, GRAVAR ? 0 : 60); const s = history.state && history.state.avanco; if (s && !T) quer = { aba: s === 'trilha' ? 'trilha' : 'ele', jaEsta: true };
}
 
function aplica() { if (regras) regras.n.paciencia_s = PACIENCIA * (conf().tem('jeito:paciencia') ? 1.5 : 1); } const PACIENCIA = 14;

 
const NOVAS = ['esticado', 'escondida']; let soTapete = null;
const paraOJogoAv = {
 
  cama() { const l = NOVAS.filter(p => conf().tem('pose:' + p) && !(p === 'esticado' && window.ANDA && ANDA.semLugar())); soTapete = null; const c = casa.deita(); if (c && l.length && sorte() < .34) { soTapete = l; return null; } return c; },
  noTapete: () => soTapete || (conf().e.veterano ? POSES : POSES.filter(p => !NOVAS.includes(p) || conf().tem('pose:' + p))),
  pisca: () => conf().tem('jeito:pisca'), leve: () => conf().tem('jeito:dormindo'), ronrona: () => conf().tem('jeito:ronrona'), comVisita: () => comVisita(),
};
 
function chuvaDoDia() { const c = conf().e.chuva; if (chuvaPedida === null && c && c.dia === hoje() && conf().tem('casa:chuva')) chuvaPedida = !!c.sim; }
function trocaChuva() { if (!conf().tem('casa:chuva')) return; chuvaPedida = !chove(); conf().e.chuva = { dia: hoje(), sim: chuvaPedida }; A().guarda('conf'); $('lido').textContent = chuvaPedida ? 'Chuva' : 'Parou de chover'; sujo = true; }
const JANELA = [62, 32, 116, 116], naJanela = p => conf().tem('casa:chuva') && !(atras && atras.rabo.naBarriga(p.qx, p.qy)) && dentro({ x0: JANELA[0], y0: JANELA[1], x1: JANELA[2], y1: JANELA[3] }, p.qx, p.qy);
function chamaPeloNome() { if (!conf().tem('jeito:nome')) return; if (Andar.longe()) return Andar.chama(); if (Andar.naPortaLonge()) Andar.chama(); if (atras) return sai(); if (jogo.chama()) { Avanco.aviso('nome'); $('lido').textContent = 'A orelha virou'; } }

 
let atras = null, qualCortina = null, tentou = false, dizer = 0; 
 
function esperaCortina(n, abreDeNovo) {
  const st = history.state; if (tentou) return false; tentou = true; if (Detalhes.prova || decidido && decidido.k || chegouAgora || st && (st.jogos || st.livro || st.vet || st.ronrom || st.album || st.arco || st.avanco) || !conf().tem('jeito:cortina') || pendente() || !(busca.has('cortina') || sorte() < .25)) return false;
  daCortina().then(() => { const p = PedacoDele(gato, { desenho: desenhoDele(), branco: brancoDele() }), rabo = RaboDaCortina(SALA, RONROM, p, premiosNoQuarto().map(k => k.id)), e = Cena(SALA, null, RONROM).estado({ hora: horaAgora(), quieto: true, pecas: prontas() }); if (rabo.aVista(e) >= .5) qualCortina = { rabo, pedaco: p, sai: null, e: null }; }).catch(() => {}).then(() => { if (id === n) abreDeNovo(); }); return true;
}
function sai() { if (!atras) return false; if (atras.sai === null) { atras.sai = relogio; if (Sons.ligado) som.pano(); sujo = true; } return true; }
const semEle = () => atras ? { quadro: null, frente: true, lugar: null, pano: atras.rabo.pano(relogio / 1000, atras.sai === null ? 0 : Math.min(1, (relogio - atras.sai) / 280), quieto, horaAgora()) } : fora() ? fora().ele(v, dono !== null) : {};
 
const fora = () => tem() && F.fora, naRede = () => !!(v && v.lugar && (v.lugar.frente || []).includes('redefrente')), comVisita = () => !!fora() && fora().segura(); 
function donoDoPote() {
  const pote = PoteDeFora({ guardado: casa.e.pote }), minha = id, guarda = () => { casa.e.pote = pote.e; guardaCasa(); };
  return { pote, dia: hoje, sorte, guarda, paga(n) { casa.e.total -= n; guarda(); }, nome: g => NOMES[g], gatos: () => TODOS.filter(g => g !== minha), gato: g => GatosNovos.pronto(g) ? GATOS[g] : null, busca: g => { GatosNovos.pega(g).catch(() => {}); }, diz: s => { if (!jogo.estado().porDizer) jogo.comenta(s); }, acorda: () => jogo.desperta(), lido: s => { $('lido').textContent = s; },
    tem: () => ({ nivel: conf().nivel(), ronrom: casa.e.total, completo: casa.e.pecas.length >= PECAS.length }),
    costas: { tem: () => temArquivoF(minha), busca: () => { arquivoF(minha).catch(() => {}); }, gato, desenho: desenhoDele(), meu: minha === 'meu' ? meu : null } };
}
 
let poteCalmo = 0; const POTE_CALMO = 1200; function avisaPote(dt, livre) {
  const D = F.dono, daVez = casa.e.recadoDe === 'pote'; if (!D) return; if (v && v.fala && v.fala.frase === FRASES.peca_pote[0]) { if (!D.pote.e.avisou) { D.pote.avisou(); D.guarda(); } return; }
  const sim = livre && D.pote.falta(D.tem()); poteCalmo = sim ? poteCalmo + dt : 0; if (!sim) { if (daVez) casa.e.recadoDe = null; } else if (poteCalmo > POTE_CALMO && !casa.e.recado && !casa.e.recadoDe) casa.e.recadoDe = 'pote';
}
function pintaFora() { if (!fora() || atras) return; const r = lugarRonrom(), n = lugar(); fora().pinta({ W, H, seg: seg(), l: l44(), lado, contador: [r.x + 5, r.y + 2], topo: lado ? seg() + 3 : n.y + n.h + 2, fala: lado ? yLado() - 78 : 0, emCena, quieto }, relogio); }
 
const soNoQuarto = p => { const sim = () => !Andar.fora() && !Andar.desl(), { passo, pinta, em, botoes } = p; return Object.assign(p, { passo(t, o) { if (sim()) passo(t, Andar.longe() ? { ...o, ocupa: true, fala: o.fala || ' ' } : o); }, pinta: (a, t) => sim() ? pinta(a, t) : [], em: (x, y) => sim() ? em(x, y) : null, botoes(...a) { if (sim()) botoes(...a); } }); };
function andaCortina(dt) {
  if (!atras) return; t0 += dt; const u = atras.sai === null ? -1 : relogio - atras.sai; if (u < (quieto ? 0 : 280)) return; atras = null; antes = antesSala = postos = ''; sujo = true; $('bgato').setAttribute('aria-label', ELA[id] ? 'Fazer carinho na gata' : 'Fazer carinho no gato'); dizer = relogio + 450;
}
function pintaCortina() { if (!atras || !atras.e) return; const u = atras.sai === null ? 0 : Math.min(1, (relogio - atras.sai) / 280); atras.rabo.poe(q, ox + M, oy, atras.e, { t: relogio / 1000, sai: u, quieto }); }
 
const noRabo = p => { if (premiosNoQuarto().some(k => { const o = RONROM.chao[k.id]; return p.qx >= o.x && p.qx < o.x + o.linhas[0].length && p.qy >= o.y && p.qy < o.y + o.linhas.length; })) return false; if (atras.rabo.naBarriga(p.qx, p.qy)) return true; const c = atras.pedaco.caixa(atras.rabo.canto), l = l44(), a = Math.max(0, l - (c.x1 - c.x0)) / 2, b = Math.max(0, l - (c.y1 - c.y0)) / 2; return dentro({ x0: c.x0 - a, y0: c.y0 - b, x1: c.x1 + a, y1: c.y1 + b }, p.qx, p.qy); };

 
const pendente = () => { const n = conf().nivel(), v_ = conf().e.visto; return v_ < n || n === 30 && !conf().e.fim; };
 
function pecaAgora() { const n = conf().nivel(), v_ = conf().e.visto; return v_ && v_ < n && !emPainel() ? { n: v_, u: 1 } : { n, u: conf().falta().u }; }
 
let daPorta_ = { em: -1e9, id: null }; function portaPronta() {
  if (pendente()) return null; if (relogio - daPorta_.em < 400 && relogio >= daPorta_.em) return daPorta_.id; const c = A().comodos, p = c.proxima(), f = p && c.falta(p, { nivel: conf().nivel() }); return (daPorta_ = { em: relogio, id: Andar.porEntrar() || (f && f.pode ? p : null) }).id;
}
function lugar() {
  const r = lugarRonrom(), h = hudA(), n = pecaAgora().n; const porta = portaPronta(); if (lado) return { x: r.x, y: r.y + 16, w: h.larg(n, false, porta), h: 13, curta: false, porta }; const x = r.x + r.w + 2, ate = emPainel() ? lugarSom().x - 2 : Math.min(...Object.values(doAlto()).filter(b => b.y < r.y + 13 && b.y + 13 > r.y).map(b => b.ate), bx + BW - 1) - 2, curta = x + h.larg(n) > ate; return { x, y: r.y, w: h.larg(n, curta, porta), h: 13, curta, porta };
}
const menor = () => { if (!casa || !Avanco.A) return 0; const r = lugarRonrom(); return r.x + r.w + 4 + hudA().larg(pecaAgora().n, true, !!portaPronta()); }; 
function toquePeca() { const r = lugar(), l = l44(), w = Math.max(l, r.w + 2), h = Math.max(l, r.h + 4), y0 = lado ? r.y - 1 : Math.round(r.y + 6.5 - h / 2), x0 = lado ? Math.max(0, r.x - 3) : r.x - 1; return { x0, y0, x1: Math.min(x0 + w, lado ? 1e9 : Math.min(...[toqueJogos(), temDiario() ? toqueAreia() : null].map(b => b && b.y0 < y0 + h - 2 && b.y1 > y0 + 2 && b.x0 > r.x ? b.x0 : 1e9))), y1: y0 + h }; }
const toqueNome = () => { const s = toqueSom(), y = seg() + 3; return { x0: 0, y0: 0, x1: lado ? Math.max(l44(), lugarRonrom().x + 47) : s.x0, y1: Math.min(toqueRonrom().y0, Math.max(l44(), y + 13)) }; };
function pintaPeca() { const r = lugar(), { n } = pecaAgora(); hudA().pinta(r.x, r.y, { n, u: uM ?? pecaAgora().u, brilha: relogio - brilhou < 900 && !quieto && Math.floor((relogio - brilhou) / 180) % 2 === 0, curta: r.curta, porta: r.porta, acesa: quieto || Math.floor(relogio / 600) % 2 === 0 }); }
function andaPeca(dt) { const xp = conf().e.xp, u = pecaAgora().u; if (xpDaTela !== null && xp > xpDaTela) brilhou = relogio; xpDaTela = xp; uM = uM === null || quieto || Math.abs(u - uM) < .01 ? u : uM + (u - uM) * Math.min(1, dt / 160); }

 
let maoViu = 0; const MAO = 8000, maoVe = () => Avanco.faltaPeca() && !T && !!v && !Andar.fora() && !Andar.desl() && !papel() && !temPlaca() && !papelDoArco() && !flagra && dono === null && !(v.fala && v.fala.alt > 0) && relogio > vago;
 
let fasesDe = null, irFases = null; const maoFasesVe = () => !!fasesDe && !T && !!v && !Andar.desl() && !Andar.emFesta() && !Andar.porta() && !papel() && !temPlaca() && !flagra && dono === null && !(v.fala && v.fala.alt > 0);
const mostraFases = n => { if (conf().tem('trilha') && FASES.some(f => f.comodo === n)) { fasesDe = n; sujo = true; } };
function tocouFases(p) { irFases = null; if (!maoFasesVe()) return; if (!p || dentro(toquePeca(), p.x, p.y)) irFases = fasesDe; fasesDe = null; sujo = true; }
function andaMao(dt) { if (!maoVe()) return; if ((maoViu += dt) > MAO) Avanco.usa('peca'); }
 
const lugarMao = () => { const r = lugar(), y = r.y + 9, perto = Object.values(doAlto()).filter(b => b.y < y + 17 && b.y + b.h > y && b.ate > r.x); return { x: Math.min(r.x + 9, ...perto.map(b => b.ate - 6)), y }; }; 
function pintaMao() { const { x, y } = lugarMao(), c = relogio % 1500 / 1500; maozinha(x, y, quieto || c > .45 && c < .7); }

 
let ped = null, olhou = -1e9, voltaDoPapel = 0; const comecou = () => { const l = listaDe(), f = l.e.fim; return comecaPedidos({ contrato: !!(f && f.viu), nivel: conf().nivel() }); };
 
const nuncaVista = () => !ped.e.mostrou;
const anotouHoje = () => { let g = null; try { g = JSON.parse(le('jogo-gato-diario:' + id)); } catch { } const k = g && g.dias && g.dias[hoje()]; return !!(k && k.guardou); };
const pode = () => { const p = partidasDe(), a = A(); return { sache: temSache(), fome: regras.comFome(agoraMesmo()), diario: temDiario() && !anotouHoje(), flagra: !!flagra, trilha: a.conf.tem('trilha') && FASES.some(f => a.trilha.aberta(f.n, a.comodos.abertos()) && a.trilha.peixinhos(f.n) < 3), jogos: JOGOS.map(j => j.id), pecas: casa.e.pecas.length, presentes: casa.e.colecao.length, fotos: quantasFotos(), abertos: a.comodos.abertos(), soCade: !Object.keys(p).some(k => k !== 'cade' && p[k]), tem: k => a.conf.tem(k), lista: pedeDaLista() }; };
const temPedidos = () => { if (!ped && regras && comecou()) ped = A().pedidos(pode, sorte); return ped; };
 
function cumpre(sinal, dados) { if (!temPedidos() || nuncaVista()) return; const era = JSON.stringify(ped.e), feitos = ped.cumpre(sinal, dados, agoraMesmo(), pode); for (const x of feitos) { casa.e.total += x.paga; segura += x.paga; fez.push(x.id); A().soma('pedido'); } if (feitos.length) guardaCasa(); if (JSON.stringify(ped.e) !== era) A().guarda('pedidos'); }
const papel = () => tem() && F.bilhete.modo() === 'aberto';
 
const prende = () => Andar.porta() || Andar.emFesta() || papelEspera() || !!Andar.desl(); let papelParou = 0; const horaDoPapel = () => relogio - papelParou;
 
let indoDia = false, dizDia = null; const regraDia = () => A().dia && conf().e.fim ? A().dia : null;
const linhaDia = () => { const D = regraDia(), h = D && D.hoje(); return h ? { id: 'dia', nome: h.nome, texto: h.meta, pronta: h.feita, paga: h.paga, diz: h.diz, n: h.n, jogo: h.jogo, dura: h.dura } : null; };
const falta = () => !ped.acabou() || !!(d => d && !d.pronta)(linhaDia()); 
 
function andaDia() {
  const D = regraDia(); if (!D) return; if (D.e.deve) { const n = D.recebe(); casa.e.total += n; segura += n; A().guarda('dia'); guardaCasa(); fez.push('dia'); }
  if (ped.e.dia > conf().e.fim && D.escolhe({ dia: ped.e.dia, nivel: conf().nivel(), comodos: A().comodos.abertos(), peixinhos: A().trilha.peixinhos }, sorte)) A().guarda('dia');
}
function vaiDia() {
  const h = linhaDia(), j = h && JOGOS.find(j => j.id === h.jogo); if (!j || h.pronta || indoDia) return; indoDia = true; lembra(id); regras.e.visto = agoraMesmo(); salva(regras.e); guardaCasa(); try { if (window.navigation) sessionStorage.setItem('jogo-quarto', navigation.currentEntry.key); } catch { }
  Passagem.vai(`${j.onde}?fase=${h.n}${h.dura ? '&dia=1' : ''}${testeMeu && id === 'meu' ? '&meu=' + testeMeu : ''}`); setTimeout(() => { indoDia = false; }, 5000);
}
 
 
let doGato = { k: '', c: null }; function cabecaDele() {
  if (!v || !gato || Andar.longe()) return null; const no = Andar.caixa(), k = [id, Andar.aqui(), no ? 'canto' + Object.values(no).map(Math.round) : String(v.quadro).replace(/[-\d]+$/, ''), !no && v.lugar && [v.lugar.dx, v.lugar.dy]].join(); if (doGato.k !== k) { const r = no || quadroAgora(); doGato = { k, c: { x0: Math.round(r.x0) - 2, x1: Math.round(r.x1) + 2, y0: Math.round(r.y0) - 2, y1: Math.round(no ? r.y1 : Math.min(r.y1, r.y0 + 31)) + 1 } }; } return doGato.c;
}
 
function largPapel() { if (!(lado && medir.perto)) return Math.min(W - 8, 126); const w = Math.min(122, ox - 6), l = F.bilhete.largura(), c = cabecaDele(); return w >= l || c && 5 + l + 3 > ox + M + c.x0 ? w : l; }
function lugarPapel(h) {
  const w = largPapel(), c = cabecaDele(), rosto_ = gato.rosto.alt; if (lado && medir.perto) { const r = lugar(), y = Math.min(altoHud() + 6, H - 3 - h); return { x: 5, y, w, junto: true, ok: y >= r.y + r.h + 3 }; }
  if (lado) { const y = seg() + 8, a = c && ox + M + c.x0, b = c && ox + M + c.x1, meio = Math.round(ox + SW / 2 - w / 2), bate = x => !!c && x < b + 3 && x + w > a - 3 && y + h > c.y0 + oyBase - 2, x = [meio, ...(c ? [a - w - 4, b + 4] : [])].find(x => !bate(x) && x >= (x === meio ? 0 : 80) && x + w <= W - (x === meio ? 0 : 76)) ; if (x === undefined) { const Y = c.y1 + oyBase + 3, yl = altoHud() + 6; if (Y + h > H - 4 && a - w - 4 >= 4 && yl + h <= H - 4) return { x: a - w - 4, y: yl, w, ok: true, junto: a - 4 < lado.x - 3 }; return { x: meio, y: Math.min(Y, H - 4 - h), w, junto: meio + w < lado.x - 3, sobe: true, ok: Y + h <= H - 4 }; } return { x, y, w, ok: y + h <= H - 4, junto: !(x + w > lado.x - 3 && y + h > oyBase + 204 - rosto_ - 2) }; }
  const x = Math.round(W / 2 - w / 2), topo = altoHud(), subido = Math.min(oyBase, H - 320), acima = o => Math.max(topo, o + (c ? Math.min(126, c.y0 - h - 2) : 126)), abaixo = o => o + c.y1 + 3, cabe = (f, o, fim) => { const y = f(o); return y >= topo && y + h <= fim && (!c || y + h + 1 <= c.y0 + o || y >= c.y1 + o + 1); };
  const l = c ? [acima, abaixo] : [acima], para = H - 3, fala = H - 5 - rosto_ - 2, f = l.find(f => cabe(f, oyBase, para) && cabe(f, subido, fala)); if (f) return { x, y: f(oy), w, junto: true, ok: true, sobe: f === abaixo };
  const G = l.find(f => cabe(f, oyBase, para)), g = G || acima; return { ok: !!G, x, y: g(oy), w, junto: false, sobe: g === abaixo };
}
 
function arrumaPapel(l) { const w = largPapel(), d = linhaDia(); F.bilhete.comDia(d); const inteiro = lugarPapel(F.bilhete.alto(w, l)); if (!d || inteiro.ok) return { ...inteiro, h: F.bilhete.alto(w, l), curta: false }; const h = F.bilhete.alto(w, l, true); return { ...lugarPapel(h), h, curta: true }; }
const falando = () => !!(v && v.fala && v.fala.alt > 0), juntos = l => arrumaPapel(l).junto, falaEspera = () => papel() && !T && !juntos(), papelEspera = () => papel() && falando() && !juntos();
function andaPedidos(livre) {
  if (!temPedidos() || !tem()) return; const b = F.bilhete; if (relogio - olhou > 1000) { olhou = relogio; const era = ped.e.dia; ped.hoje(agoraMesmo(), pode); if (ped.e.dia !== era) A().guarda('pedidos'); andaDia(); } b.comDia(linhaDia());
 
  if (dizDia && !papel() && !Andar.caixa() && !Andar.longe() && !falando() && !jogo.estado().porDizer) { const s = dizDia; dizDia = null; jogo.comenta(s); } 
  if (livre && !prende() && b.modo() !== 'aberto' && !(window.ANDA && ANDA.chegando()) && !(falando() && !juntos(ped.hoje()))) { const placa = temPlaca(); 
    if (placa) { if (ped.e.mostrou === ped.e.dia && falta()) b.mostra(ped.hoje()); }
    else if (fez[0] === 'dia' && !(d => d && d.pronta)(linhaDia())) { fez.shift(); const r = lugarRonrom(); segura = Math.max(0, segura - 120); voo = { s: '+120', x: r.x + 17, y: r.y + 24, desde: relogio }; } 
    else if (fez.length) { const pago = fez.shift(); b.fez(ped.hoje(), pago, horaDoPapel()); vibra(12); $('lido').textContent = pago === 'dia' ? 'Fase do dia. Mais 120 de ronrom' : 'Pedido cumprido'; }
    else if (ped.e.mostrou !== ped.e.dia) { if (nuncaVista()) { ped.e.dia = 0; ped.e.hoje = []; ped.hoje(agoraMesmo(), pode); } 
      ped.e.mostrou = ped.e.dia; A().guarda('pedidos'); b.chega(ped.hoje(), horaDoPapel()); const d = linhaDia(); if (d && !d.pronta) dizDia = d.diz; $('lido').textContent = 'Hoje eu quero: ' + ped.hoje().map(p => p.texto).join(' ') + (d ? ` Fase do dia: ${d.nome}. ${d.texto}` : ''); }
    else if (b.modo() === 'nada' && falta()) b.mostra(ped.hoje()); else if (b.modo() === 'orelha') b.mostra(ped.hoje());
  }
}
const altoHud = () => lado ? seg() + 73 : seg() + 3 + (nomeLongo() ? 43 : 32);
 
function lugarOrelha(r) { const x = lado ? 3 : bx + 3, y = lado ? r.y + r.h + 9 : Math.max(r.y + r.h + 4, toqueRonrom().y1 + 2), c = cabecaDele(), X = ox + M; return { x, y: c && x < c.x1 + X && x + 50 > c.x0 + X && y < c.y1 + oy && y + 15 > c.y0 + oy ? c.y1 + oy + 3 : y }; }
let zonaPapel = null, zonaDia = null; function pintaPedidos() {
  zonaPapel = zonaDia = null; if (!ped || !tem() || F.bilhete.modo() === 'nada' || flagra && F.bilhete.modo() === 'orelha' || atras || papel() && prende()) return; const { x, y, w, sobe, curta } = arrumaPapel(), r = lugar();
  [zonaPapel = null, zonaDia = null] = F.bilhete.desenha({ x, y, w, sobe, curta, l: l44(), quieto, orelha: lugarOrelha(r) }, horaDoPapel());
  for (const v_ of F.bilhete.avisos()) { if (v_.paga) { segura = Math.max(0, segura - v_.paga); voo = { s: '+' + v_.paga, x: Math.round(v_.x), y: Math.round(v_.y), desde: relogio }; } if (v_.diz) { if (Andar.caixa()) dizDia = v_.diz; else jogo.comenta(v_.diz); } }
}

 
const NOMES_T = { painel: 'Vocês dois', subiu: 'Ele confia mais em você', cena: 'O retrato de vocês dois' };
function toma(t, o = {}) {
  if (dono !== null) { dono = null; jogo.solta(); } dedoCasa = null; som.pausa(relogio - t0); T = { t, desde: relogio, abriu: relogio, lar: v && !(jogo.estado().pose) ? v.lugar : null, zonas: [], dedo: null, ...o }; someBotoesCasa(); for (const b of DO_QUARTO) $(b).hidden = true; $('bavtela').hidden = false; if (t !== 'painel') $('bsom').hidden = true; $('tela').setAttribute('aria-label', NOMES_T[t]); antes = ''; sujo = true;
}
function solta() {
  if (!T) return; t0 += relogio - T.abriu; T = null; previa = null; nomes = ''; $('bavtela').hidden = true; $('bavtela').replaceChildren(); $('bsom').hidden = false; for (const b of DO_QUARTO) $(b).hidden = false; $('tela').setAttribute('aria-label', `${NOMES[id]} no tapete do quarto, com o pote, o saco de ração e o sachê`); antes = antesSala = postos = ''; calmo = relogio; sujo = true;
}
let nomes = ''; function botoes_() { const c = $('bavtela'), k = T.zonas.map(a => a.k + a.s).join('|'); if (k !== nomes) { nomes = k; const foco = document.activeElement?.dataset?.k; c.replaceChildren(...T.zonas.map(a => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = a.k; b.setAttribute('aria-label', a.s); b.onclick = () => faz(a.k); return b; })); if (foco) [...c.children].find(b => b.dataset.k === foco)?.focus({ preventScroll: true }); } [...c.children].forEach((b, i) => poeEmCima(b, T.zonas[i])); }
const amb = () => ({ W, H, z, d, seg: seg(), largo: W >= 270, lado: !!lado, perto: !!medir.perto, quieto, t: relogio, ox, oy, l: l44() });

 
const donoDoPainel = () => ({
  get conf() { return A().conf; }, get comodos() { return A().comodos; }, get trilha() { return A().trilha; }, onde: () => Andar.dele(), aqui: () => Andar.aqui(), entra: (n, vao) => entraPelaPorta(n, vao), arrumou: () => Andar.arrumou(), ronrom: () => casa.e.total, agora: agoraMesmo, diz: s => { $('lido').textContent = s; },
  gasta(n) { casa.e.total = Math.max(0, casa.e.total - n); guardaCasa(); }, guarda() { A().guarda('comodos'); }, fecha: volta, vai: (n, canto) => volta(() => Andar.vaiPara(n, canto)), joga: n => n ? vaiFase(n) : volta(() => abreBiblio()),
});
function abrePainel(aba = 'ele', jaEsta = false, o = {}) {
  if (T || !jogo || arco || biblio || escolha || loja || visita || livro || monte || modalF()) return; if (!tem()) { quer = { aba, jaEsta, o }; prepara(); return; } quer = null; try { if (!jaEsta) history.pushState({ avanco: aba === 'trilha' ? 'trilha' : 1 }, ''); } catch { }
  A().atualiza(); if (jaEsta && aba === 'ele' && portaPronta()) { aba = 'casa'; o = { porta: portaPronta() }; } toma('painel'); F.painel.abre(aba, o);
}
function volta(depois) { if (!T || T.t !== 'painel' || T.indo) return; const era = T; T.indo = true; T.depois = typeof depois === 'function' ? depois : null; history.back(); setTimeout(() => { if (T === era) fechaPainel(); }, 600); }
function fechaPainel() { quer = null; if (!T || T.t !== 'painel') return; const f = T.depois; if (T.entra && !T.entra.la) Andar.entrei(T.entra.n); daPorta_.em = -1e9; solta(); if (f) setTimeout(f, 30); }
 
function vaiFase(n) {
  const f = FASES[n - 1], j = f && JOGOS.find(j => j.id === f.jogo); if (!j || T.indo) return; T.indo = 'fase'; sujo = true; lembra(id); regras.e.visto = agoraMesmo(); salva(regras.e); guardaCasa(); try { history.replaceState({ avanco: 'trilha' }, ''); if (window.navigation) sessionStorage.setItem('jogo-quarto', navigation.currentEntry.key); } catch { }
  const era = T; Passagem.vai(`${j.onde}?fase=${n}${testeMeu && id === 'meu' ? '&meu=' + testeMeu : ''}`); setTimeout(() => { if (T === era) { T.indo = false; sujo = true; } }, 5000);
}
addEventListener('passagem-parada', () => { if (T && T.indo === 'fase') { T.indo = false; sujo = true; } });
function telaPainel() {
  const mexe = F.painel.mexe(), nova = ['painel', JSON.stringify(F.painel.e), casa.e.total, mostrado, caladoAgora(), mexe ? Math.floor(relogio / 33) : 0, dedo].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false;
  fundo(); F.P.veu(.5, 0, 0, W, H); hud(medidas()); iconeSom(); pintaRonrom(); pintaPeca(); T.zonas = F.painel.desenha(amb()); if (T.entra) { pintaEntrada(); T.zonas = []; } if (dedo) pintaDedo(); mostra(); poeBotaoSom(); botoes_();
}
 
const ENTRA = 950; function entraPelaPorta(n, vao) {
  if (!T || T.t !== 'painel' || T.indo || !Andar.prontoPara(n)) return false; Andar.abriu(n); T.entra = { n, vao: vao || [W >> 1, H >> 1, 4, 8], desde: relogio, la: false }; if (Sons.ligado) som.chega(); vibra(12); sujo = true; return true;
}
function pintaEntrada() {
  const o = T.entra, u = quieto ? 1 : Math.min(1, (relogio - o.desde) / ENTRA), s = u * u * (3 - 2 * u), [a, b, w, h] = o.vao, x0 = Math.round(a * (1 - s)), y0 = Math.round(b * (1 - s)), x1 = Math.round(a + w + (W - a - w) * s), y1 = Math.round(b + h + (H - b - h) * s);
  if (u < 1) { const g = 2 + Math.round(5 * s), [fio, cor, luz] = o.n === 'varanda' ? ['#6f8791', '#eceade', '#f8f6ec'] : ['#4a2a22', '#8a5636', '#b98048']; R(fio, x0 - g - 1, y0 - g - 1, x1 - x0 + 2 * g + 2, y1 - y0 + 2 * g + 2); R(cor, x0 - g, y0 - g, x1 - x0 + 2 * g, y1 - y0 + 2 * g); R(luz, x0 - g, y0 - g, x1 - x0 + 2 * g, 1); R(fio, x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2); }
  q.save(); q.beginPath(); q.rect(x0, y0, x1 - x0, y1 - y0); q.clip(); Andar.daPorta(o.n); const luz = 1 - Math.min(1, u * 2.2); if (luz > 0) F.P.veu(Math.ceil(luz * 6) / 6, x0, y0, x1 - x0, y1 - y0, '#ffe3a0'); q.restore(); sujo = true;
  if (u === 1 && !o.la) { o.la = true; Andar.entrei(o.n); volta(); }
}
const pintaDedo = () => { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; };

 
 
function quartoDaCena(o, f, dt) {
  const sentado = /^(sentado|orelha)/.test(o.quadro); v = { quadro: o.quadro, lugar: o.lugar && !sentado && gato.novo && !quieto ? null : o.lugar || (sentado ? T.lar : null), pote: regras.e.pote, saco: { qual: 'saco', x: 0, y: 0 }, graos: [], fala: null, peso: 0 }; previa = o.cores || o.chuva ? { cores: o.cores, chuva: o.chuva } : null;
  const e = sala.estado({ hora: horaAgora(), t: relogio / 1000, quieto, ...moveis(), ...v }); som.quarto(horaAgora(), e, relogio); if (medir.perto && H < SH) oyBase = -vistaPerto(dt); escuro = Math.max(0, Math.min(1, (e.L.expo - .42) / .58)); const alto = lado ? oyBase : Math.min(oyBase, H - 320); oy = Math.round(oyBase + (alto - oyBase) * (f ? f.alt : 0));
  if (e.chave !== antesSala) { antesSala = e.chave; img.data.set(poeQuadroF(sala.pinta(e), e)); pq.putImageData(img, 0, 0); luzDoRosto(e); } fundo();
}
 
const larAteOChao = (o, u) => { if (!T.lar) return o; if (u >= 280) { T.lar = null; return o; } if (u < 0) return o; return { ...o, quadro: u < 70 || u >= 210 ? 'sentado-121' : 'sentado-131', lugar: u < 140 ? T.lar : { dx: 0, dy: 0, frente: [] } }; };
 
function voz(f, frase, extra = {}) { const todas = f && f.letras >= frase.length, fase = !f ? 'nada' : !f.letras ? 'sobe' : todas ? 'espera' : 'fala'; som.passo(relogio - T.abriu, { ...jogo.estado(), fala: fase, frase, cara: f ? f.cara : 'normal', pulou: !!T.pulou, pose: null, gosta: false, orelha: false, dormindo: false, mia: false, comFome: false, bocado: 0, sache: null, saco: 'chao', ...extra }, regras.e.refeicao, GRAVAR || Sons.ligado); T.pulou = false; }
const caixaDaCena = f => { if (f) caixa({ alt: f.alt, frase: f.frase, letras: f.letras, rosto: { cara: f.cara, olhos: 1, esq: 1, dir: 1, boca: f.boca } }); };

 
const inteiros = {}; function comodoInteiro({ id: c, canto, jeito }) {
  const P = F.P, k = [F.k, c, canto, W, P.horaCade()].join(), C = inteiros[k] ||= Palco({ comodo: c, hora: P.horaCade(), gato: { G: gato, d: desenhoDele(), branco: brancoDele() }, folha: P.F['folha:' + c], xMin: -Math.ceil(W / 2) - 4, xMax: 134 + Math.ceil(W / 2), id: canto }), l = LugaresCade.LUGARES[canto], cy = l ? l.y || l.olho || 140 : 140, x = Math.round((W - 130) / 2), y = Math.max(Math.min(0, H - 282), Math.min(0, Math.round(H * .55 - cy))), r = (C.v ||= C.visto()).q;
  C.desenha(q, x, y, { jeito }); if (y + 282 < H) q.drawImage(cena, 0, y + 281, W, 1, 0, y + 282, W, H - y - 282); return [r[0] + x, r[1] + y, r[2] + x, r[3] + y];
}
const lugarCartao = () => lado && medir.perto ? { x: 5, y: altoHud(), w: Math.min(120, ox - 6) } : { x: Math.round((lado ? ox + SW / 2 : W / 2) - 58), y: lado ? seg() + 8 : altoHud(), w: 116 };
function abreSubida() {
  const n = conf().nivel(), era = conf().e.visto, ate = conf().falta().u, niveis = Array.from({ length: n - era }, (_, i) => era + 1 + i); jogo.cala(); toma('subiu', { ate: n }); T.m = !era ? F.subida.monta({ veterano: n, ate }) : F.subida.monta({ niveis, de: 1, ate, aberto: c => A().comodos.aberto(c), ja: k => !!conf().e.ja[k] });
}
 
function cartaoQueCabe(s, m, e, L) {
  if (!lado || !medir.perto || !m.arte || m.linhas.length < 2 || L.y + s.medidas(m, L.w).cheio + 4 <= H) return { e, m };
  const so = T.so ||= { ...m, linhas: m.linhas.slice(-1) }, M = s.medidas(m, L.w), N = s.medidas(so, L.w); return (quieto ? e.ms < m.t.cala : e.abre <= (M.base - N.base) / (N.cheio - N.base)) ? { e: { ...e, abre: 0 }, m: { ...m, arte: null } } : { e: { ...e, m: so }, m: so };
}
function telaSubiu(dt) {
  const s = F.subida, m = T.m, ms = relogio - T.desde, e = s.em(m, ms, quieto), f = e.fala, o = e.quarto; T.chama = e.chama; andaPalavra(dt, !!f); if (e.fim && (!quieto || ms >= m.t.fim) || T.acaba) return acabaSubida(); 
  let naTela = null; if (e.comodo) { naTela = comodoInteiro(e.comodo); antesSala = ''; } else quartoDaCena(/^pose:|^jeito:dormindo/.test(m.da) ? larAteOChao(o, ms - m.t.novo + 280) : o, f, dt); if (e.escuro) F.P.veu(e.escuro, 0, 0, W, H, '#17111c');
  if (o.coracoes > 0 || o.ronrona > 0) { const k = o.coracoes || o.ronrona, r = quadroAgora(), cx = ox + M + Math.round((r.x0 + r.x1) / 2) + 8, cy = oy + r.y0 + 14; for (let i = 0; i < 3; i++) { const u = (k / 1500 + i / 3) % 1; if (quieto ? i < 1 : k > i * 500) { const X = Math.round(cx + Math.sin((u + i) * 5) * 5 + i * 7 - 6), Y = Math.round(cy - (quieto ? 8 : u * 26)); q.globalAlpha = u > .8 ? .5 : 1; o.ronrona ? ronrom(X, Y) : icone(ICONES.paciencia, X, Y, TINTA); q.globalAlpha = 1; } } }
  hud(medidas()); pintaRonrom(); if (lado || !doAlto().jogos.tapa) { const r = lugar(); hudA().pinta(r.x, r.y, { ...e.hud, curta: r.curta, brilha: e.hud.brilha || e.jogos && e.trilha }); } { const j = lugarJogos(); if (e.jogos) redondo(OURO, j.x - 1, j.y - 1, j.w + 2, j.h + 2); botaoJogos(); }
  const L0 = lugarCartao(); if (m.trilha && !lado) L0.y += 12; const L_ = naTela ? s.foge(m, L0, naTela, { W, H, topo: altoHud() }) || L0 : L0; const no = cartaoQueCabe(s, m, e, L_); s.cartao(no.e, L_); if (e.trilha) pintaMao(); medidasAv = { cartao: [L_.x - 1, L_.y - 1, L_.x + L_.w + 1, L_.y + s.medidas(no.m, L_.w).cheio + 1], gato: naTela }; caixaDaCena(f); voz(f, m.frase, { gosta: o.ronrona > 0 }); if (e.subiu && !T.disse) { T.disse = true; $('lido').textContent = [m.titulo, ...m.linhas, m.frase].filter(Boolean).join('. '); }
  if (dedo) pintaDedo(); T.zonas = [{ k: 'toca', s: 'Continuar', x0: 0, y0: 0, x1: W, y1: H }]; mostra(); botoes_();
}
let medidasAv = {};
 
const ficaDeitado = p => { jogo.dorme(p); if (window.ANDA) ANDA.deitado(p); }; 
function acabaSubida() { const { m, ate } = T, pose = m.da && (m.da.startsWith('pose:') ? m.qual : m.da === 'jeito:dormindo' ? 'paozinho' : null); conf().e.visto = ate; A().guarda('conf'); aplica(); som.cala(); solta(); uM = null; vago = relogio + 900; if (m.veterano) Avanco.mostraPeca(); if (m.cena) return abreCena(); if (pose) ficaDeitado(pose); }

 
async function fotoDela() { const k = conf().e.foto; if (!k || !leF().fotos[k]) return null; try { await arquivoF(id); return recorteF(revela(k, estadoF.fotos[k].h), ONDE_F[k].foto); } catch { return null; } }
function pedeFoto() { const k = chaveDele(); if (!semFoto || semFoto.k !== k) { const s = semFoto = { k, pronta: false, foto: null, desde: relogio }; fotoDela().then(f => { s.foto = f; s.pronta = true; }); } return semFoto.pronta || relogio - semFoto.desde > 4000; }
function abreCena() { jogo.cala(); toma('cena'); T.c = F.C30.monta({ vida: conf().vida(agoraMesmo()), peixinhos: A().peixinhos(), foto: semFoto && semFoto.foto, pecas: prontas() }); if (!disco && !GRAVAR) { T.musica = true; Sons.musica(true, { volume: .45, entra: 3 }); } }
function telaCena(dt) {
  const c = T.c, t = relogio - T.desde, e = F.C30.em(c, t, quieto), f = e.fala; if (c.fase === 'fim' && !conf().e.fim) { conf().e.fim = hoje(); A().guarda('conf'); antesSala = ''; }
  if (e.acabou) { const musica = T.musica; som.cala(); solta(); if (musica) Sons.musica(false, { sai: 3 }); vago = relogio + 900; return ficaDeitado('paozinho'); }
  quartoDaCena(larAteOChao(e.quarto, t), f, dt); if (c.fase === 'fim') { hud(medidas()); pintaRonrom(); pintaPeca(); botaoJogos(); } T.zonas = F.C30.desenha(c, amb(), t); if (!T.zonas.length) T.zonas = [{ k: 'segue', s: 'Continuar', x0: 0, y0: 0, x1: W, y1: H }]; caixaDaCena(f); voz(f, c.frase); if (c.fase === 'passos' && T.passo !== c.i) { T.passo = c.i; $('lido').textContent = c.passos[c.i].s; } if (dedo) pintaDedo(); mostra(); botoes_();
}

 
function faz(k) {
  if (!T || T.indo) return; sujo = true; if (T.t === 'painel') { F.painel.toca(k); return; }
  if (T.t === 'subiu') { const ms = relogio - T.desde, n = quieto && !T.m.cena ? ms < T.m.t.cala ? T.m.t.cala : null : F.subida.toque(T.m, ms); T.pulou = true; if (n !== null) T.desde = relogio - n; else T.acaba = true; 
  } else { T.pulou = true; F.C30.toca(T.c, k, relogio - T.desde); }
}
const naZona = p => T.zonas.filter(a => dentro(a, p.x, p.y)).at(-1) || null;
function aperta(ev, p) {
  tocouFases(p);
  if (!T) return false; if (T.t === 'painel' && dentro(toqueSom(), p.x, p.y)) return false; if (T.dedo) return true; const k = naZona(p); T.dedo = { id: ev.pointerId, k: k && k.k, x: p.x, y: p.y }; return true;
}
function larga(ev) {
  if (!T) return false; const o = T.dedo; if (!o || o.id !== ev.pointerId) return true; T.dedo = null; if (ev.type !== 'pointerup') return true; const p = pontos(ev); if (T.t === 'painel') { if (F.painel.arrasta(p.x - o.x)) { sujo = true; return true; } if (Math.hypot(p.x - o.x, p.y - o.y) * z / d > 14) return true; }
  const k = naZona(p); if (k && k.k === o.k) faz(o.k); else if (!k && !o.k && T.t === 'painel') { const a = F.painel.arruma(amb()); if (p.x < a.x || p.x > a.x + a.w || p.y > a.corpo + a.h) volta(); } return true; 
}
const vis = p => { const k = naZona(p); return k && k.vis && k.vis[2] < W ? k.vis : null; };
function tecla() { if (!T) return false; if (T.t === 'painel') volta(); else faz(T.t === 'subiu' ? 'toca' : T.c.fase === 'passos' ? 'fecha' : 'segue'); return true; }
 
const noToque = p => fora() && !atras && fora().em(p.x, p.y) || doQuarto(p), doQuarto = p => zonaDia && dentro(zonaDia, p.x, p.y) ? 'dia' : zonaPapel && dentro(zonaPapel, p.x, p.y) || zonaDaLista() && dentro(zonaDaLista(), p.x, p.y) ? 'pedidos' : dentro(toquePeca(), p.x, p.y) ? 'avanco' : conf().tem('jeito:nome') && dentro(toqueNome(), p.x, p.y) ? 'chama' : null;
const fazQuarto = k => { if (fora() && fora().faz(k, relogio)) { sujo = true; return true; } if (k === 'avanco') { if (Avanco.faltaPeca()) Avanco.usa('peca'); if (fasesDe) tocouFases(null); if (irFases) { const c = irFases; irFases = null; abrePainel('trilha', false, { bloco: Fases.BLOCOS.indexOf(c) }); return true; } const p = portaPronta(); p ? abrePainel('casa', false, { porta: p }) : abrePainel('ele'); } else if (k === 'pedidos') { if (!zonaPapel && zonaDaLista()) { tocaPapelDaLista(); return true; } if (falando() && !papel() && !juntos()) jogo.baixa(); F.bilhete.toca('pedidos', horaDoPapel()); sujo = true; } else if (k === 'dia') vaiDia(); else if (k === 'chama') chamaPeloNome(); else return false; return true; };
function botoesQuarto() {
  if (fora()) fora().botoes($('bfora'), poeEmCima, fazCasa);
  const p = $('bavanco'), b = $('bpedidos'), c = $('bchama'), j = $('bjanela'), n = pecaAgora().n; poeEmCima(p, toquePeca()); const pp = portaPronta(), s = `Confiança, nível ${n}. ${pp ? `${pp === 'banheiro' ? 'O' : 'A'} ${CASA_ABRE.COMODOS.find(c => c.id === pp).nome.toLowerCase()} pode abrir. Ver a casa` : 'Abrir'}`; if (p.getAttribute('aria-label') !== s) p.setAttribute('aria-label', s); { const z_ = zonaPapel || zonaDaLista(); b.hidden = !z_; if (z_) { poeEmCima(b, z_); b.setAttribute('aria-label', z_.s); } } const bd = $('bdia'); bd.hidden = !zonaDia; if (zonaDia) { poeEmCima(bd, zonaDia); bd.setAttribute('aria-label', zonaDia.s); }
  c.hidden = !conf().tem('jeito:nome'); if (!c.hidden) { poeEmCima(c, toqueNome()); c.setAttribute('aria-label', `Chamar ${NOMES[id]}`); } { const [x0, y0] = emCena(JANELA[0], JANELA[1]), [x1, y1] = emCena(JANELA[2], JANELA[3]); poeEmCima(j, { x0, y0, x1, y1 }); j.setAttribute('aria-label', !conf().tem('casa:chuva') ? 'Janela' : chove() ? 'Parar a chuva' : 'Ligar a chuva'); }
}

 
function passo(t, dt) {
  if (T) { if (T.t !== 'painel') sujo = true; ({ painel: telaPainel, subiu: telaSubiu, cena: telaCena })[T.t](dt); return true; }
  if (!noQuartoAgora()) { calmo = t; return false; } if (papel() && prende()) papelParou += dt; andaPeca(dt); andaMao(dt); if (!tem()) { if (t - falhou > 15000 || quer && t - falhou > 800) prepara(); return false; } if (quer) { if (nomeNaTela()) return false; const { aba, jaEsta, o } = quer; if (!v) return false; abrePainel(aba, jaEsta, o); return !!T && passo(t, dt); }
  andaCortina(dt); if (atras) return false; if (fora()) { const J = jogo.estado(); fora().passo(t, { livre: !flagra && !chegando && !nomeNaTela(), narede: naRede(), ocupa: !!(J.ato || J.quer || J.pose), fala: v && v.fala ? v.fala.frase : '', quieto }); } if (dizer && t > dizer) { dizer = 0; if (!Andar.fora() && !Andar.desl()) jogo.comenta('Cortina boa. Só é curta.'); } const doArco = papelDoArco() || nomeNaTela(), J = v && jogo.estado(), ocupa = doArco || Detalhes.segura() || !!flagra || !!chegando || !!ganho || !!voo || comVisita();
 
  if (pendente() && !Andar.fora() && !Andar.longe() && !Andar.desl() && !papel() && !ocupa && J && dono === null && !dedoCasa && t > vago && (!J.ato || J.ato === 'abrindo') && J.fala === 'nada' && !J.pose && !J.quer && J.saco === 'chao') { if (t - calmo > PRONTO.quarto) { const n = conf().nivel(), v_ = conf().e.visto; if (n < 30 || pedeFoto()) { v_ < n ? abreSubida() : abreCena(); return passo(t, dt); } } }
  else if (Avanco.convida() && !pendente() && !Andar.fora() && !Andar.longe() && !Andar.desl() && !papel() && !ocupa && J && dono === null && !dedoCasa && t > vago && !J.ato && J.fala === 'nada' && !J.pose && !J.quer && J.saco === 'chao') { if (t - calmo > PRONTO.quarto) { abreConvite(); return true; } } else { calmo = t; }
  andaPedidos(!ocupa && !fasesDe && !pendente() && !(Avanco.faltaPeca() && !temPlaca()) && t > vago && !!J && J.ato !== 'abrindo');
  const aula = maoDaAula(), porVir = !!dizDia || !!ped && (fez.length > 0 || ped.e.mostrou !== ped.e.dia);
  avisaPote(dt, !ocupa && !porVir && !(aula && !aula.dobrado) && !fasesDe && !pendente() && !Avanco.faltaPeca() && !temPlaca() && !papel() && !Andar.fora() && !Andar.longe() && !Andar.desl() && !prende() && !fora().aberto() && dono === null && !dedoCasa && t > vago && !!J && !J.ato && !J.quer && !J.pose && J.fala === 'nada' && !J.porDizer && J.saco === 'chao'); return false;
}
 
const chave = () => [Math.round((uM ?? 0) * 40), pecaAgora().n, portaPronta() && Math.floor(relogio / 600), (maoVe() || maoFasesVe()) && Math.floor(relogio / 60), relogio - brilhou < 950 && Math.floor(relogio / 180), tem() && F.bilhete.modo(), papel() && Math.floor(relogio / 16), ped && ped.e.hoje.filter(x => x.feito).length, atras && (atras.sai !== null ? relogio : atras.pedaco.chave(atras.rabo.canto, relogio / 1000, quieto)), quer && 1, fora() && fora().chave()].join();
return {
 
  capaTrilha() { if (!tem()) return null; const era = q, c = novo(CENA.w, CENA.h); q = c.getContext('2d'); try { F.P.arte('trilha', 0, 0, CENA.w, CENA.h, A().trilha.total() / (FASES.length * 3)); } finally { q = era; } return c; },
 
  parado: () => !Detalhes.segura() && !T && !quer && !atras && !papel() && !maoVe() && !maoFasesVe() && relogio - brilhou > 950 && (!Avanco.A || uM === pecaAgora().u) && !(fora() && (fora().aberto() || fora().segura() || fora().estado().encheu !== null)),
  lugarOrelha: () => lugarOrelha(lugar()), dosCantos: daCortina, cortina: () => !!qualCortina, pendente, temPedidos: () => !!Avanco.A && comecou(), comVisita: () => comVisita(), oPote: () => fora(), poteAberto: () => !!fora() && fora().aberto(), alto: altoHud, pecas: () => tem() ? F.P : null, veste, menor, entrou, trocaChuva, anotouHoje, passo, chave, paraOJogo: paraOJogoAv, esperaCortina, semEle, viuQuarto: e => { if (atras) atras.e = e; }, pintaCortina, portaPronta, daMao: () => Avanco.faltaPeca() || !!fasesDe, chama: k => T ? !!T.chama && (k === 'jogos' || !!T.m.veterano) : Avanco.faltaPeca(), cede: () => !!T && !!T.chama && T.m.da !== 'trilha', mao: () => maoVe() || maoFasesVe() ? lugarMao() : null, mostraFases, pinta() { pintaPeca(); pintaPedidos(); pintaFora(); if (maoVe() || maoFasesVe()) pintaMao(); }, fora: () => fora() ? fora().noVidro() : {}, noToque, faz: fazQuarto, botoes: botoesQuarto, naJanela, noRabo: p => !!atras && (noRabo(p) || ['gato', 'sache', 'pote', 'saco'].includes(noQuarto(p))), sai,
  aperta, larga, vis, tecla, abrePainel, fechaPainel, segura: () => segura, papel, falaEspera, lugarPapel: () => papel() ? arrumaPapel() : null, linhaDia: () => A() ? linhaDia() : null, cabecaDele, toma: () => !!T, pecaAgora, contaDeHoje: (...a) => F.painel.contaDeHoje(...a), painel: () => !!T && T.t === 'painel', qual: () => T && T.t, zonas: () => T ? T.zonas : zonaPapel ? [zonaPapel, ...(zonaDia ? [zonaDia] : [])] : [], lugar: () => lugar(), toquePeca, toqueNome, temQuadro: () => !!conf().e.fim, atras: () => !!atras, estado: () => ({ t: T && T.t, da: T && T.m && T.m.da, titulo: T && T.m && T.m.titulo, fase: T && T.c && T.c.fase, i: T && T.c && T.c.i, n: T && T.c && T.c.passos.length, aba: T && T.t === 'painel' && F.painel.e.aba, bilhete: tem() && F.bilhete.modo(), papel: tem() && F.bilhete.dito(), pronto: tem(), medidas: medidasAv }), em: ms => { if (T) T.desde -= ms; },
};
})();
 
const emPainel = () => !!loja || TelaAv.painel();
