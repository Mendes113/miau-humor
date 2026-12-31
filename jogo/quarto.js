const ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', OURO = '#f0c56a', VERDE = '#4d7072', CLARO = '#fbeecb', LUZ_X2 = '#ffe3a0', COR = { ...SALA.base, ...RONROM.base };
SALA.fonte['+'] ||= ['.....', '.....', '..#..', '..#..', '#####', '..#..', '..#..'];
const RON = ['.o.....o.', '.oo...oo.', '.ooooooo.', 'ooooooooo', 'okkoookko', 'ooookoooo', '.ooooooo.', '..ooooo..'], VISTO = ['......#', '.....##', '#...##.', '##.##..', '.###...', '..#....'], XIS = ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'];
const icone = (m, x, y, cor) => m.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') R(cor[c] || cor, x + i, y + j, 1, 1); })), ronrom = (x, y, apagado) => icone(RON, x, y, apagado ? { o: '#8d8f86', k: '#d6d6c8' } : { o: OURO, k: '#5f4326' });
const noMeio = (s, cx, y, c) => escreveEm(s, Math.round(cx - mede(s) / 2), y, c), redondo = (c, x, y, w, h) => { R(c, x + 1, y, w - 2, h); R(c, x, y + 1, 1, h - 2); R(c, x + w - 1, y + 1, 1, h - 2); };
const contorno = (s, x, y, cor) => { for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) escreveEm(s, x + a, y + b, ESC); escreveEm(s, x, y, cor); };
const desenhaMat = (p, x, y, so) => { const ha = (i, j) => !'.-'.includes((p.linhas[j] || [])[i] || '.'); p.linhas.forEach((l, j) => l.forEach((m, i) => { if (ha(i, j)) R(so ? so(m, ha(i - 1, j) && ha(i + 1, j) && ha(i, j - 1) && ha(i, j + 1)) : COR[m], x + i, y + j, 1, 1); })); };
const recorta = (x, y, w, h, faz) => { q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip(); faz(); q.restore(); };
 
const DA_CASA = 'jogo-casa', LISTA = (busca, k, ok) => (busca.get(k) || '').split(',').filter(x => ok.includes(x));
let casa = null, loja = null, chegando = null, ganho = null, filaGanho = [], subiu = null, voo = null, mostrado = 0, guardei = 0, daVolta = null, foraDe = 0, dedoCasa = null, dormiuFora = false; 
const guardaCasa = () => { if (casa) { guardei = relogio; poeEm(DA_CASA, JSON.stringify(casa.e)); } };
const partidasDe = () => Object.fromEntries(JOGOS.map(j => { let g = null; try { g = JSON.parse(le(j.guardado)); } catch { } return [j.id, g ? g.cacadas || g.partidas || 0 : 0]; })); 
function abreCasa(agora) {
 
  let guardado = null; try { guardado = JSON.parse(le(DA_CASA)); } catch { } const partidas = partidasDe(), n = k => busca.has(k) && isFinite(parseFloat(busca.get(k))) ? Math.max(0, parseFloat(busca.get(k))) : null;
  casa = Casa({ guardado, agora, sorte, partidas }); const e = casa.e; if (n('ronrom') !== null) e.total = Math.floor(n('ronrom')); if (busca.has('pecas')) { e.pecas = LISTA(busca, 'pecas', PECAS.map(p => p.id)); e.recado = false; } if (n('fora') !== null) { foraDe = n('fora') * 3600e3; e.visto = agora - foraDe; }
  if (!GRAVAR && ['ronrom', 'pecas', 'fora'].some(k => busca.has(k))) { const u = new URL(location.href); for (const k of ['ronrom', 'pecas', 'fora']) u.searchParams.delete(k); history.replaceState(history.state, '', u); }
 
  voltou(casa.passo(agora, { aberto: false })); mostrado = e.total; pagaPartidas(partidas); guardaCasa(); window.casa = casa;
}
 
 
const DAS_PARTIDAS = 'jogo-partidas';
function pagaPartidas(partidas) {
  let l = []; try { const g = JSON.parse(le(DAS_PARTIDAS)); if (g && g.v === 1 && Array.isArray(g.l)) l = g.l; } catch { } const teto = casa.taxa() * 5 + 100;
  const novas = Object.keys(partidas).reduce((s, k) => s + Math.max(0, partidas[k] - (casa.e.partidas[k] ?? partidas[k])), 0); let antes = (Avanco.A ? Avanco.A.conf.hoje().partidas : 0) - novas; 
  const n = casa.jogou(partidas, (jogo, n) => { const b = l.find(x => x && x.jogo === jogo && x.n === n), r = b && Number.isFinite(b.ronrom) && b.ronrom > 0 ? Math.min(teto, Math.floor(b.ronrom)) : ronromDaPartida(jogo, { taxa: casa.taxa(), marca: 0, antes: Math.max(0, antes) }); antes++; return r; });
  guardaCasa(); const g = le(DA_CASA); if (l.length && g && g === JSON.stringify(casa.e)) tira(DAS_PARTIDAS); return n;
}
 
function voltou(r) { if (r.fora > 1) dormiuFora = true; if (r.placa) daVolta = casa.fala(r.fora, horaAgora()); return r; }
function passoCasa(t) {
  Detalhes.passo(t); if (!casa) return; if (visita && agoraMesmo() - casa.e.visto <= CASA.fora_ms) casa.e.visto = agoraMesmo(); 
  const s = !biblio && !escolha && !visita && jogo && jogo.estado(), r = voltou(casa.passo(agoraMesmo(), { aberto: !biblio && !escolha && !visita, dormindo: !!s && s.dormindo }));
  if (r.fora !== undefined || r.ganhou || t - guardei > 10000) guardaCasa();
  if (r.placa && s && !loja && !livro && !modalF() && !TelaAv.toma()) { salva(regras.e); return abre(id); } 
  if (r.ganhou && s && s.dormindo && !Andar.longe() && !loja && !livro && !TelaAv.toma() && r.fora === undefined) subiu = { n: r.ganhou, desde: t };
  if (voo && t - voo.desde > 620) voo = null; const falta = casa.e.total - TelaAv.segura() - mostrado; if (falta && !voo) mostrado += quieto || Math.abs(falta) < 3 ? falta : Math.sign(falta) * Math.ceil(Math.abs(falta) / 9);
  if (subiu && t - subiu.desde > 1500) subiu = null; if (ganho && t - ganho.desde > 2100) { ganho = null; mostraGanho(t); }
  if (chegando && !loja && !livro && !biblio && !escolha && !album && !flagra && !TelaAv.toma()) { const d = t - chegando.desde; if (!chegando.som && d >= (quieto ? 0 : CAI)) { chegando.som = true; som.chega(); } if (d >= (quieto ? 0 : CAI + QUICA)) { const p = chegando.peca; chegando = null; jogo.chegou(p); } }
}
addEventListener('pagehide', guardaCasa); addEventListener('visibilitychange', () => { if (document.hidden) guardaCasa(); });
 
const paraOJogo = () => Andar.paraOJogo({ espera: () => Detalhes.segura(), lar: () => { const tem = prontas(); return Sempre.tapete() || window.ANDA && ANDA.noChao() ? null : tem.includes('caixa') ? 'caixa' : tem.includes('caminha') ? 'caminha' : null; }, poses: n => LUGARES[n].poses, gostou: s => { const sim = casa.carinho(s); if (sim) guardaCasa(); return sim; }, recado: () => chegando ? null : casa.e.recado ? 'caixa' : casa.e.recadoDe && FRASES['peca_' + casa.e.recadoDe] ? 'peca_' + casa.e.recadoDe : null, disse: () => { if (casa.e.recado) { casa.e.recado = false; casa.e.gostou = true; } else casa.e.recadoDe = null; guardaCasa(); }, tem: p => casa.postas().includes(p), chove: contaDaChuva, ...TelaAv.paraOJogo }); 
 
const CAI = 300, QUICA = 170, prontas = () => casa ? casa.postas().filter(p => (!chegando || chegando.peca !== p) && !semNoQuarto.includes(p)) : [];
 
const VAGA_D = { cx: 140, pe: 232 }, noCanto2 = () => !!lado && !!medir.perto; 
const vaga = i => i && noCanto2() ? VAGA_D : !i && prontas().includes('caminha') ? { cx: 93, pe: 235 } : VAGAS[i], VAGAS = [{ cx: 62, pe: 246 }, { cx: 102, pe: 261 }], noChao = () => casa ? casa.e.chao.slice(0, 2).flatMap((id, i) => { if (!id) return []; const p = RONROM.chao[id]; return { id, x: vaga(i).cx - Math.round(p.x + p.linhas[0].length / 2), y: vaga(i).pe - p.y - p.linhas.length }; }) : [];
function moveis() {
  const o = { ...daCasa(), sache: sacheParado(), pecas: prontas(), presentes: [...premiosNoQuarto(), ...(TelaAv.temQuadro() ? [{ id: 'avanco_retrato', x: 0, y: 0 }] : []), ...daMaleta(), ...doDiario(), ...noChao()], cai: null }; if (!chegando) return o; const d = relogio - chegando.desde, u = Math.min(1, Math.max(0, d) / CAI), v = (d - CAI) / QUICA;
  if (d >= 0 && !loja) o.cai = { peca: chegando.peca, dy: quieto ? 0 : v < 0 ? -Math.round(64 * (1 - u * u)) : -Math.round(12 * v * (1 - v)) }; return o;
}
 
const mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const lugarRonrom = () => { const j = lado && lugarJogos(); return { x: lado ? 3 : bx + 3, y: lado ? j.y + 38 : linhaHud() + (nomeLongo() && !emPainel() ? 11 : 0), w: 23 + mede(mil(mostrado)) + (casa.dobrado() ? 4 + mede('x2') : 0), h: 13 }; };
function toqueRonrom() { const r = lugarRonrom(), l = Math.ceil(44 * d / z), w = Math.max(l, r.w + 6), h = Math.max(l, r.h + 4), x0 = Math.max(0, r.x - 3), y0 = lado ? r.y + 15 - h : Math.round(r.y + 6.5 - h / 2); return { x0, y0, x1: Math.max(l, r.x + r.w + 1), y1: y0 + h }; } 
const emCena = (x, y) => [x + ox + M, y + oy];
const placaVolta = () => { const s = '+' + mil(casa.e.placa), w = 17 + mede(s) + 6 + 36 + 5, c = TelaAv.cabecaDele(), [x, y] = emCena(16, c && c.y0 < 170 && c.y1 > 148 && c.x0 < 17 + w && c.x1 > 15 ? c.y1 + 2 : 149); return { x, y, w, h: 20, s }; };
const temPlaca = () => casa.e.placa > 0 && !loja && !ganho && !Andar.emFesta(), toquePlaca = () => { const p = placaVolta(), l = Math.max(p.h + 2, Math.ceil(44 * d / z)), y0 = Math.round(p.y + p.h / 2 - l / 2); return { x0: p.x - 2, y0, x1: p.x + p.w + 2, y1: y0 + l }; };
function toquePresente(i) { const l = Math.max(19, Math.ceil(44 * d / z)), [x, y] = i ? noCanto2() ? emCena(129, 211) : emCena(82, 249) : emCena(vaga(0).cx, vaga(0).pe + (vaga(0) === VAGAS[0] ? -15 : 1 - l)), w = i ? noCanto2() ? l : 28 : Math.max(20, l); return i ? { x0: x, y0: y, x1: x + w, y1: y + l } : { x0: x - (w >> 1), y0: y, x1: x + (w >> 1), y1: y + l }; }
const chaveCasa = () => [mostrado, casa.dobrado(), casa.e.placa, subiu && Math.floor((relogio - subiu.desde) / 40), ganho && Math.floor((relogio - ganho.desde) / 40), voo && relogio].join();
function pintaRonrom() {
  const { x, y, w, h } = lugarRonrom(); placa(x, y, w, h); ronrom(x + 5, y + 2); escreveEm(mil(mostrado), x + 18, y + 3, OSSO); if (casa.dobrado()) escreveEm('x2', x + w - 5 - mede('x2'), y + 3, OURO);
}
const botaoVerde = (s, x, y, w) => { R(ESC, x, y, w, 14); R(VERDE, x + 1, y + 1, w - 2, 12); noMeio(s, x + w / 2, y + 3, CLARO); };
function pintaCasa() {
  pintaRonrom(); pintaDiario();
  if (temPlaca()) { const { x, y, w, h, s } = placaVolta(); redondo(AZUL, x, y, w, h); redondo(OSSO, x + 1, y + 1, w - 2, h - 2); R(VINHO, x + 1, y + h, w - 2, 1); ronrom(x + 5, y + 6); escreveEm(s, x + 17, y + 6, ESC); botaoVerde('Pegar', x + w - 41, y + 3, 36); }
  if (voo) { const r = lugarRonrom(), u = quieto ? 1 : Math.min(1, (relogio - voo.desde) / 620), k = u * u * (3 - 2 * u); contorno(voo.s, Math.round(voo.x + (r.x + 18 - voo.x) * k), Math.round(voo.y + (r.y + 3 - voo.y) * k), LUZ_X2); }
  if (subiu && !Andar.longe()) { const k = quadroAgora(), u = (relogio - subiu.desde) / 1500, [x, y0] = emCena(Math.round((k.x0 + k.x1) / 2) - 11, k.y0 - 6 - (quieto ? 8 : Math.round(16 * (1 - (1 - u) ** 2)))), y = Math.max(lado ? 4 : lugarRonrom().y + 17, y0); q.globalAlpha = u > .8 ? .5 : 1; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) icone(RON, x + a, y + b, { o: ESC, k: ESC }); ronrom(x, y); contorno('+' + subiu.n, x + 12, y, LUZ_X2); q.globalAlpha = 1; }
  if (ganho) { 
    const p = RONROM.presentes.find(k => k.id === ganho.id), u = relogio - ganho.desde, [x, y] = emCena(44, 116 - (quieto ? 0 : Math.round(6 * Math.min(1, u / 200)))); if (u > 1950) q.globalAlpha = .5; cartaoPresente(p, x, y, 58, 53, true); if (!ganho.novo) { const s = '+' + CASA[ganho.semana ? 'repetido_semana' : 'repetido'], l = 21 + mede(s), X = x + (58 - l >> 1); placa(X, y + 56, l, 13); ronrom(X + 4, y + 58); escreveEm(s, X + 16, y + 59, OSSO); } q.globalAlpha = 1;
  }
}
 
function noToqueCasa(p) { { const k = Andar.noToque(p); if (k) return k; } if (Andar.fora()) return null; if (temPlaca() && dentro(toquePlaca(), p.x, p.y)) return 'pegar'; { const k = TelaAv.noToque(p); if (k) return k; } if (dentro(toqueRonrom(), p.x, p.y)) return 'ronrom'; if (naBola(p)) return 'bolinha'; for (const i of [0, 1]) if (casa.e.chao[i] && dentro(toquePresente(i), p.x, p.y)) return 'presente' + i; if (noToqueMaleta(p)) return 'maleta'; return noToqueDiario(p) || noToqueDaCasa(p); }
function apertaCasa(ev, p) { if (!casa || dedoCasa) return !!dedoCasa; const onde = noToqueCasa(p); if (!onde) return false; dedoCasa = { id: ev.pointerId, onde, oy }; return true; }
function soltaCasa(ev) { if (!dedoCasa || ev.pointerId !== dedoCasa.id) return false; const { onde, oy: era } = dedoCasa, p = pontos(ev); dedoCasa = null; if (ev.type === 'pointerup' && (onde === 'maleta' || onde === 'folhinha' ? dentro(onde === 'maleta' ? toqueMaleta() : toqueFolhinha(), p.x, p.y - era + oy) : onde === 'disco' || onde === 'passaro' || onde === 'janela' || COISAS[onde] || noToqueCasa(p) === onde)) fazCasa(onde); return true; } 
 
function mostraGanho(t) { const r = filaGanho.shift(); if (!r) return; ganho = { ...r, desde: t }; $('lido').textContent = RONROM.presentes.find(k => k.id === r.id).nome + (r.novo ? '' : `. Repetido: mais ${CASA[r.semana ? 'repetido_semana' : 'repetido']}`); sujo = true; }
function fazCasa(onde) {
  if (Andar.faz(onde)) return; tocouEm(onde);
  if (TelaAv.faz(onde)) return; if (COISAS[onde]) return fazCoisa(onde);
  if (onde === 'disco') return trocaDisco(); if (onde === 'passaro') return espanta(); if (onde === 'maleta') return abreVisita(); if (onde === 'folhinha' || onde === 'areia') return abreLivro(onde); if (onde === 'ronrom') return abreLoja(); if (onde === 'pegar') { if (!casa.e.placa) return; const p = placaVolta(); voo = { s: p.s, x: p.x + 17, y: p.y + 6, desde: relogio }; $('lido').textContent = `Mais ${casa.pega()} de ronrom`; }
  else { const i = +onde.at(-1), l = [casa.pegaPresente(i), casa.pegaPresente(1 - i)].filter(Boolean); if (!l.length) return; filaGanho.push(...l); if (!ganho) mostraGanho(relogio); } guardaCasa(); sujo = true;
}
function botoesCasa() { 
  poeEmCima($('bronrom'), toqueRonrom()); $('bronrom').setAttribute('aria-label', `Ronrom: ${casa.e.total}${casa.dobrado() ? ', em dobro' : ''}. Abrir o quarto e os presentes`);
  botoesDiario(); botaoDisco(); TelaAv.botoes(); botoesDasCoisas(); poeEmCima($('bmaleta'), toqueMaleta()); $('bpegar').hidden = !temPlaca(); if (temPlaca()) { poeEmCima($('bpegar'), toquePlaca()); $('bpegar').setAttribute('aria-label', `Pegar ${casa.e.placa} de ronrom`); } for (const i of [0, 1]) { const b = $('bpresente' + i), id = casa.e.chao[i]; b.hidden = !id; if (id) { poeEmCima(b, toquePresente(i)); b.setAttribute('aria-label', 'Pegar o presente do chão'); } }
}
const someBotoesCasa = () => { for (const b of ['bpegar', 'bpresente0', 'bpresente1']) $(b).hidden = true; };
 
function abreLoja(jaEsta) {
  if (loja || biblio || escolha || visita || !jogo) return; Andar.emCasa(); if (dono !== null) { dono = null; jogo.solta(); } som.pausa(relogio - t0); try { if (!jaEsta) history.pushState({ ronrom: 1 }, ''); } catch { }
  loja = { aba: 'lista', desde: relogio, dedo: null, indo: false, comprou: null, rolas: {}, get rola() { return this.rolas[this.aba] || 0; }, set rola(n) { this.rolas[this.aba] = n; }, ordem: ordemDaLoja() }; for (const b of DO_QUARTO) $(b).hidden = true; someBotoesCasa();
  const c = $('bloja'); c.hidden = false; c.replaceChildren(...['fecha', 'lista', 'quarto', 'presentes', ...CORES_DA_CASA.map(c => c.k), ...loja.ordem.map(p => p.id)].map(k => { const b = document.createElement('button'); b.dataset.k = k; b.onclick = () => fazLoja(k); if (PECAS.some(p => p.id === k)) b.onfocus = () => mostraPeca(k); return b; })); $('tela').setAttribute('aria-label', 'As peças do quarto e os presentes'); sujo = true;
}
function fechaLoja() {
  if (!loja) return; const { desde, comprou } = loja; t0 += relogio - desde; loja = null; $('bloja').hidden = true; $('bloja').replaceChildren(); for (const b of DO_QUARTO) $(b).hidden = false; if (comprou) chegando = { peca: comprou, desde: relogio + 220 };
  $('tela').setAttribute('aria-label', `${NOMES[id]} no tapete do quarto, com o pote e o saco de ração`); antes = antesSala = postos = ''; sujo = true;
}
function voltaDaLoja() { if (!loja || loja.indo) return; const l = loja; l.indo = true; history.back(); setTimeout(() => { if (loja === l) fechaLoja(); }, 600); }
function fazLoja(k) {
  if (!loja || loja.indo) return; if (k === 'fecha') return voltaDaLoja(); if (k === 'papel' || k.startsWith('item:')) return tocaLista(k); if (k === 'lista' || k === 'quarto' || k === 'presentes') { loja.aba = k; if (k === 'presentes') Avanco.aviso('tela', { qual: k }); if (k === 'quarto') { loja.vista = null; repinta(); } sujo = true; return; }
  if (loja.aba !== 'quarto') return; if (k.includes(':')) return pintaCasaDe(k); if (casa.e.pecas.includes(k)) { const foi = casa.guarda(k); guardaCasa(); repinta(); olhaPara(k); $('lido').textContent = PECAS.find(p => p.id === k).nome + (foi ? ' guardada' : ' no quarto'); return; }
  const jaTinha = casa.e.pecas.includes('caixa'); if (!casa.compra(k)) return; if (jaTinha && !casa.e.gostou) casa.e.recado = true; else if (FRASES['peca_' + k]) casa.e.recadoDe = k; loja.comprou = k; guardaCasa(); $('lido').textContent = PECAS.find(p => p.id === k).nome + ' no quarto'; voltaDaLoja();
}
const PORHORA = 12; 
 
function arrumaLoja() {
  const seg = Math.ceil($('topo').offsetHeight * d / z), rolo = !!medir.perto, w = Math.min(W - 6, lado ? Math.max(149, 6 * Math.ceil(44 * d / z) + 6) : 149), x = lado ? W - w - 20 : Math.round((W - w) / 2), cabe = y => Math.min(54, Math.floor((H - 4 - y - 16 - 3) / 4)), y = lado ? seg + Math.max(4, Math.round((H - seg - 16 - 3 - 4 * 54) / 2)) : linhaHud() + 18, fila = rolo ? 54 : cabe(y), meio = x + (w >> 1), l = Math.ceil(44 * d / z);
  const X = lado ? { x: x + w + 4, y: Math.max(y, toqueSom().y1 + (l - 13 >> 1)) } : { x: lugarSom().x, y: linhaHud() }, tx0 = lado ? Math.min(W - l, X.x - 3) : Math.min(W - l, X.x + 7 - (l >> 1)), ty0 = lado ? Math.max(toqueSom().y1, Math.round(X.y + 6 - l / 2)) : toqueSom().y1, fecha = { x0: tx0, y0: Math.max(0, ty0), x1: tx0 + l, y1: Math.max(0, ty0) + l };
  const aba0 = lado ? y - 3 : Math.max(y - 5, fecha.y1), corpo = y + 16, h = rolo ? Math.min(4 * fila + 3, H - 4 - corpo) : 4 * fila + 3, cab = Math.max(27, l + 1), FILA = 54, aba = loja && loja.aba, vista = aba === 'quarto' && !lado ? Math.max(0, Math.min(61, h - cab - 112)) : 0, lista = { y0: corpo + cab + vista, y1: corpo + h - 1 }, L = rolo && aba === 'lista' ? sobraDaLista({ x, w, corpo, h, rolo }) : null, janela = aba === 'quarto' ? lista : { y0: corpo, y1: L ? L.y1 : corpo + h - 1 };
  const sobra = aba === 'quarto' ? Math.max(0, PECAS.length * FILA + 1 + PORHORA - (lista.y1 - lista.y0)) : L ? L.sobra : 4 * fila + 3 - h; if (L && loja.rolas.lista === undefined) loja.rola = L.comeca; if (loja) loja.rola = Math.max(0, Math.min(sobra, loja.rola)); const rola = loja ? loja.rola : 0, filas = [0, 1, 2, 3].map(i => corpo + 2 + i * fila - (aba === 'presentes' ? rola : 0)), linhas = PECAS.map((_, i) => lista.y0 + 2 + PORHORA + i * FILA - (loja ? loja.rola : 0)), cw = (w - 2) / 6; return { x, y, w, fila, meio, corpo, h, rolo, rola, janela, X, fecha, filas, cab, vista, lista, FILA, sobra, linhas, cores: CORES_DA_CASA.map((c, i) => ({ x0: Math.round(x + 1 + i * cw), y0: Math.max(corpo + 1, aba0 + l), x1: Math.round(x + 1 + (i + 1) * cw), y1: Math.max(corpo + cab, Math.max(corpo + 1, aba0 + l) + l) })), abas: Object.fromEntries(abasDaLoja(x, w).map(([k, , x0, x1]) => [k, { x0, y0: aba0, x1, y1: Math.max(corpo + 1, aba0 + l) }])), pecas: linhas.map(Y => ({ x0: x + 53, y0: Y, x1: x + w, y1: Y + FILA })) };
}
function naLoja({ x, y }) {
  const a = arrumaLoja(); if (dentro(a.fecha, x, y)) return 'fecha'; for (const k in a.abas) if (dentro(a.abas[k], x, y)) return k; if (loja.aba === 'lista') { const k = ondeLista(a, x, y); if (k) return k; } if (loja.aba === 'quarto') { const c = a.cores.findIndex(r => dentro(r, x, y)); if (c >= 0) return CORES_DA_CASA[c].k; const i = y >= a.lista.y0 && y < a.lista.y1 ? a.pecas.findIndex(r => dentro(r, x, y)) : -1; if (i >= 0) return loja.ordem[i].id; }
  return x < a.x || x >= a.x + a.w || y < a.y || y > a.corpo + a.h ? 'fecha' : null; 
}
function apertaLoja(ev, p) { if (loja.dedo || loja.indo) return; loja.dedo = { id: ev.pointerId, onde: naLoja(p), x: p.x, y: p.y, rola: loja.rola, lista: (a => a.sobra > 0 && p.y >= a.janela.y0)(arrumaLoja()) }; sujo = true; }
function arrastaLoja(ev) { const o = loja.dedo; if (!o || ev.pointerId !== o.id) return; const p = pontos(ev); if (Math.hypot(p.x - o.x, p.y - o.y) * z / d > 10) { o.andou = true; o.onde = null; } if (o.andou && o.lista) { loja.rola = o.rola + Math.round(o.y - p.y); sujo = true; } }
const mostraPeca = k => { const a = arrumaLoja(), i = loja.ordem.findIndex(p => p.id === k), y = a.linhas[i]; if (y < a.lista.y0) loja.rola -= a.lista.y0 + 2 - y; else if (y + a.FILA > a.lista.y1) loja.rola += y + a.FILA - a.lista.y1; sujo = true; };
function soltaLoja(ev) { const o = loja.dedo; if (!o || ev.pointerId !== o.id) return; loja.dedo = null; sujo = true; if (ev.type === 'pointerup' && o.onde && naLoja(pontos(ev)) === o.onde) fazLoja(o.onde); }
function cartaoPresente(p, x, y, w, h, sim) {
  const w0 = p.linhas[0].length, h0 = p.linhas.length; R(sim ? AZUL : '#8b9a9c', x, y, w, h); R(sim ? '#a9bcc0' : '#c3cbc3', x + 1, y + 1, w - 2, h - 12); if (sim) R('#ccd8d2', x + 1, y + 1, w - 2, 3); R(sim ? OSSO : '#d9dccd', x + 1, y + h - 11, w - 2, 10);
  recorta(x + 1, y + 1, w - 2, h - 12, () => desenhaMat(p, x + Math.round((w - w0) / 2), y + 1 + Math.round((h - 12 - h0) / 2), sim ? null : (m, dentroDele) => /E$|^gra$|^ver/.test(m) && dentroDele ? '#a5b1b0' : '#84949a')); noMeio(sim ? p.nome : '?', x + w / 2, y + h - 10, sim ? ESC : '#7d8886');
}
function cartaoPeca(P, i, a) {
  const y = a.linhas[i], x = a.x, seu = casa.e.pecas.includes(P.id), tem = casa.e.total, da = seu || tem >= P.preco, p = RONROM.cartoes[P.id], w = p.linhas[0].length, h = p.linhas.length, bh = a.FILA - 3, guardada = casa.e.guardadas.includes(P.id), tx = x + 55, tw = a.w - 59, preso = loja.dedo && loja.dedo.onde === P.id; R(AZUL, x + 2, y, 50, bh); R(da ? '#a9bcc0' : '#9aa7a7', x + 3, y + 1, 48, bh - 2); R(da ? '#ccd8d2' : '#b4beba', x + 3, y + 1, 48, 3);
  recorta(x + 3, y + 1, 48, bh - 2, () => {
    const X = x + 3, b = y + bh; if (fundoDoCartao(P.id, X, y + 1, bh - 2)) { } else if (P.id === 'rede') { const y1 = b - 51; R('#e3d3b8', X, y, 48, bh); R('#93b7c6', X + 5, y1 + 1, 38, 21); R('#c4dcde', X + 5, y1 + 1, 38, 5); R('#b8937a', X + 4, y1 + 1, 1, 22); R('#b8937a', X + 43, y1 + 1, 1, 22); R('#efe1c6', X + 23, y1 + 1, 3, 21); R('#b8937a', X + 23, y1 + 1, 1, 21); R('#f4ead4', X + 2, y1 + 22, 44, 5); R('#b8937a', X + 2, y1 + 27, 44, 1); } else { R(da ? '#b98a68' : '#a5917d', X, b - 12, 48, 11); R('#8f6a52', X, b - 12, 48, 1); }
    desenhaMat(p, X + Math.round((48 - w) / 2), P.id === 'rede' ? b - 27 : P.id === 'comedouro' ? y + 1 : P.id === 'prateleira' ? b - 20 - h : b - (P.id === 'manta' ? 1 : 4) - h);
  }); if (guardada) { q.globalAlpha = .6; R('#d6d9cb', x + 3, y + 1, 48, bh - 2); q.globalAlpha = 1; }
  const nome = P.nome.split(' ').reduce((ls, p) => { const l = ls.length ? ls.at(-1) + ' ' + p : p; return ls.length && mede(l) <= tw ? [...ls.slice(0, -1), l] : [...ls, p]; }, []), passo = a.FILA < 52 ? 10 : 11; let Y = y + (nome.length > 1 ? 1 : 5); for (const l of nome) { escreveEm(l, tx, Y, ESC); Y += passo; } escreveEm(`+${P.rende}`, tx, Y + (nome.length > 1 ? 0 : 2), VINHO);
  const by = y + bh - 14; if (seu) { const s = guardada ? 'Guardada' : 'No quarto', c = guardada ? '#5b5a52' : VERDE; R(c, tx, by, tw, 14); R(preso ? '#c9cfc2' : guardada ? '#d6d9cb' : OSSO, tx + 1, by + 1, tw - 2, 12); if (guardada) noMeio(s, tx + tw / 2, by + 3, c); else { const x0 = tx + Math.round((tw - 10 - mede(s)) / 2); icone(VISTO, x0, by + 4, c); escreveEm(s, x0 + 10, by + 3, c); } }
  else { const s = mil(P.preco), b0 = tx + Math.round((tw - 12 - mede(s)) / 2); R(da ? ESC : '#7c817a', tx, by, tw, 14); R(da ? preso ? AZUL : VERDE : '#c3c6b8', tx + 1, by + 1, tw - 2, 12); if (!da) R('#d8c48e', tx + 1, by + 1, Math.round((tw - 2) * tem / P.preco), 12); ronrom(b0, by + 3, !da); escreveEm(s, b0 + 12, by + 3, da ? CLARO : '#5b5a52'); }
  if (i < PECAS.length - 1) R('#c9cfc2', x + 3, y + a.FILA - 2, a.w - 6, 1);
}
function passoLoja() {
  const anda = lado ? quieto ? 1 : Math.min(1, (relogio - loja.desde) / 200) : 0, claro = lado && loja.aba === 'quarto', nova = ['loja', loja.aviso && relogio - loja.aviso.desde < 1800, loja.aba, loja.rola, mostrado, casa.dobrado(), loja.indo, dedo, caladoAgora(), anda, !lado && loja.aba === 'quarto' && ondeVista()].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false;
  { const ox0 = ox; ox -= Math.round(Math.max(0, ox - Math.max(8, W - Math.min(W - 6, arrumaLoja().w) - 24 - SW - 36)) * (1 - (1 - anda) ** 2)); (loja.aba === 'quarto' ? fundoDoQuarto : fundo)(); const dx = ox - ox0; ox = ox0; Andar.passagens('quarto', dx); } if (!claro) { q.globalAlpha = .5; R(ESC, 0, 0, W, H); q.globalAlpha = 1; } hud(medidas()); iconeSom(); pintaRonrom();
  const a = arrumaLoja(), { x, y, w, meio, corpo } = a; placa(a.X.x, a.X.y, 13, 13); icone(XIS, a.X.x + 4, a.X.y + 4, OSSO);
  const abas = abasDaLoja(x, w); for (const [k, s, x0, x1] of abas) { const sim = loja.aba === k; redondo(AZUL, x0, y, x1 - x0, 17); redondo(sim ? OSSO : '#8fa3a6', x0 + 1, y + 1, x1 - x0 - 2, 16); noMeio(s, (x0 + x1) / 2, y + 4, sim ? ESC : '#33454d'); }
  R(AZUL, x, corpo, w, a.h); R(OSSO, x + 1, corpo, w - 2, a.h - 1); R(VINHO, x, corpo + a.h, w, 1); R(AZUL, x, corpo - 1, w, 1); { const [, , x0, x1] = abas.find(k => k[0] === loja.aba); R(OSSO, x0 + 1, corpo - 1, x1 - x0 - 2, 1); }
  if (loja.aba === 'lista') pintaLista(a); else if (loja.aba === 'quarto') pintaListaDaLoja(a); else { const lw = (w - (a.sobra ? 10 : 8)) >> 1; recorta(x + 1, corpo, w - 2, a.h - 1, () => RONROM.presentes.forEach((p, i) => cartaoPresente(p, x + 3 + i % 2 * (lw + 2), a.filas[i >> 1], lw, a.fila - 1, casa.e.colecao.includes(p.id)))); pintaRolo(a, OSSO); }
  if (dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; } mostra(); poeBotaoSom();
  for (const b of $('bloja').children) { const k = b.dataset.k, c = CORES_DA_CASA.findIndex(x => x.k === k), i = loja.ordem.findIndex(p => p.id === k), P = loja.ordem[i]; b.hidden = (i >= 0 || c >= 0) && loja.aba !== 'quarto'; if (c >= 0) { poeEmCima(b, a.cores[c]); b.setAttribute('aria-pressed', String(corAtual(k))); b.setAttribute('aria-label', CORES_DA_CASA[c].diz); continue; } poeEmCima(b, k === 'fecha' ? a.fecha : i < 0 ? a.abas[k] : a.pecas[i]); b.setAttribute('aria-label', k === 'fecha' ? 'Fechar' : k === 'lista' ? 'Lista de exigências' : k === 'quarto' ? 'Quarto' : k === 'presentes' ? `Presentes: ${casa.e.colecao.length} de 8` : `${P.nome}, mais ${P.rende} por hora. ${casa.e.guardadas.includes(k) ? 'Guardada. Pôr de volta' : casa.e.pecas.includes(k) ? 'No quarto. Guardar' : 'Comprar por ' + P.preco}`); }
}
