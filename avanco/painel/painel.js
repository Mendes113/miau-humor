(raiz => {
const TETO = 13, PATINHA = ['..#.#..', '#.#.#.#', '#.....#', '..###..', '.#####.', '.#####.', '..#.#..'];
function PainelAvanco(P, D) {
  const ABAS = [['ele', P.ela ? 'Ela' : 'Ele'], ['casa', 'Casa'], ['trilha', 'Trilha']], { conf, comodos, trilha } = D, { mil, dir, veu, marca, peixe, barra, laco, arte, botao, zona, dele } = P, { BLOCOS, POR_BLOCO, FALTA } = Fases, NOMES = Object.fromEntries(CASA_ABRE.COMODOS.map(c => [c.id, c.nome])), DO_NIVEL = Object.fromEntries(['geladeira', 'rede', 'banheira', 'cesto'].map(id => { const x = NIVEIS.find(n => n.da.includes('lugar:' + id)); return [x.pede, { id, nome: P.LUGAR && { geladeira: 'Em cima da geladeira', rede: 'Na rede', banheira: 'Dentro da banheira', cesto: 'No cesto de roupa' }[id], nivel: x.n }]; }));
  const e = { aba: 'ele', porta: null, comodo: null, canto: null, bloco: 0, fase: null, abrindo: null }; let zonas = [], fecho = 0, t = 0;
  const tem = () => ({ nivel: conf.nivel(), peixinhos: trilha.total(), ronrom: D.ronrom(), voltas: conf.voltas() }), abertos = () => comodos.abertos(), faseDaVez = () => trilha.oferece(abertos()), poe = z => { zonas.push(z); return z; };
  function abre(aba, o = {}) {
    Object.assign(e, { aba, porta: null, comodo: null, canto: null, abrindo: null }, o); if (aba === 'trilha' && o.bloco === undefined) { const f = o.fase || faseDaVez(), B = f && Math.floor((f - 1) / POR_BLOCO), b = f && (o.fase || abertos().includes(BLOCOS[B]) || !D.porta || D.porta.fase(BLOCOS[B]) !== f) ? Math.floor((f - 1) / POR_BLOCO) : Math.max(0, abertos().length - 1); e.bloco = b; } if (o.bloco !== undefined || o.fase === undefined) e.fase = o.fase || null;
  }
  const L = a => Math.ceil(44 * a.d / a.z);
 
  function arruma(a) {
    const l = L(a), largo = a.largo, w = largo ? Math.min(264, a.W - 146) : Math.min(a.W - 6, 149), x = Math.round((a.W - w) / 2), y = largo ? a.seg + Math.max(4, Math.round((a.H - a.seg - 17 - 180) / 2)) : a.seg + 37, corpo = y + 16, h = Math.min(a.H - 4 - corpo, largo ? 180 : 262);
    return { l, w, x, y, corpo, h, largo, X: largo ? { x: x + w + 4, y } : { x: a.W - Math.max(0, Math.round((a.W - 130) / 2)) - 16, y: a.seg + 19 } };
  }
  function desenha(a) {
    zonas = []; t = a.t || 0; const A = arruma(a), { x, y, w, corpo, h, l, largo } = A; placa(A.X.x, A.X.y, 13, 13); icone(XIS, A.X.x + 4, A.X.y + 4, OSSO);
    if (!e.abrindo) poe(largo ? { ...zona(l, 'fecha', 'Fechar', A.X.x, A.X.y, 13, 13) } : (z => ({ ...z, x0: Math.min(a.W - l, z.x0), x1: Math.min(a.W, z.x1), y0: y - 5 - l, y1: y - 5 }))(zona(l, 'fecha', 'Fechar', A.X.x, A.X.y, 13, 13)));
    ABAS.forEach(([k, s], i) => { const x0 = x + Math.round(i * w / 3), x1 = x + Math.round((i + 1) * w / 3), sim = e.aba === k; redondo(AZUL, x0, y, x1 - x0, 17); redondo(sim ? OSSO : '#8fa3a6', x0 + 1, y + 1, x1 - x0 - 2, 16); noMeio(s, (x0 + x1) / 2, y + 4, sim ? ESC : '#33454d'); if (!e.abrindo) poe({ k: 'aba:' + k, s: sim ? `${s}, aberta` : s, x0, y0: Math.min(y - 5, corpo + 1 - l), x1, y1: corpo + 1, vis: [x0, y, x1 - x0, 17] }); });
    R(AZUL, x, corpo - 1, w, h + 1); R(OSSO, x + 1, corpo, w - 2, h - 1); R(VINHO, x, corpo + h, w, 1); { const i = ABAS.findIndex(b => b[0] === e.aba), x0 = x + Math.round(i * w / 3), x1 = x + Math.round((i + 1) * w / 3); R(OSSO, x0 + 1, corpo - 1, x1 - x0 - 2, 1); }
    ({ ele: abaEle, casa: e.comodo ? abaComodo : abaCasa, trilha: abaTrilha })[e.aba](A, a); return zonas;
  }

 
  function contaDeHoje(ate, cw, largo) {
    const max = largo ? 6 : 4, o = ate.slice().sort((a, b) => b[1] - a[1]), l = o.length > max ? [...o.slice(0, max - 1), ['Resto', o.slice(max - 1).reduce((s, v) => s + v[1], 0)]] : o, maior = c => Math.max(0, ...c.map(v => mede(v[0]) + mede('+' + v[1])));
    let cols = [l.filter((_, i) => !(i % 2)), l.filter((_, i) => i % 2)], sobra = cw - 2 - maior(cols[0]) - maior(cols[1]); if (l.length === 2 && sobra < 15) { cols = [l, []]; sobra = cw; }
    const vao = Math.max(4, Math.min(8, Math.floor((sobra - 7) / 2))), larg = c => maior(c) + vao;
    return { linhas: cols[0].length, itens: cols.flatMap((c, k) => c.map(([s, v], i) => { const x = k ? cw - 1 - larg(c) : 1; return { s, v, i, k, x, fim: x + larg(c) }; })) };
  }

 
  function abaEle({ x, w, corpo, h, l, largo }) {
    const n = conf.nivel(), f = conf.falta(), cw = largo ? 118 : w - 10, X = x + 5, fim = corpo + h, H = conf.hoje(), V = H.veio, ate = [['Cuidado', V.cuidado], ['Jogos', (V.partida || 0) + (V.peixinho || 0)], ['Diário', V.diario], ['Fotos', V.flagra], ['Pedidos', V.pedido], ['Lista', V.exigencia]].filter(v => v[1]), vazio = quebra('Nada ainda. Sem pressa.', cw - 3), conta = contaDeHoje(ate, cw, largo), linhas = ate.length ? conta.linhas : vazio.length, prox = conf.proximos(3), nw = 32;
    const usa_ = 5 + 22 + 10 + 11 + 3 * nw + 15 + linhas * 10 + 24, folga = largo ? 8 : Math.max(0, Math.min(8, Math.floor((h - usa_) / 5))); let Y = corpo + 5;
    redondo(AZUL, X, Y, cw, 18); { const s = conf.cargo(P.ela), a = Math.round(X + cw / 2 - (mede(s) + P.LACO + 6) / 2); laco(a, Y + 5); escreveEm(s, a + P.LACO + 6, Y + 6, CLARO); } Y += 22 + folga;
    escreveEm('Nível ' + n, X + 1, Y, ESC); dir(n === 30 ? conf.voltas() === CONFIANCA.VOLTAS ? 'completo' : `volta ${conf.voltas() + 1} de ${CONFIANCA.VOLTAS}` : f.falta === 1 ? 'falta 1' : `faltam ${f.falta}`, X + cw - 1, Y, FRACA); Y += 10; barra(X + 1, Y, cw - 2, f.u); Y += 11 + folga;
    const lista = (x, y, w, h) => { 
      const l = prox.map(p => ({ s: 'Nível ' + p.n, d: P.ela && p.cartaoEla || p.cartao, id: p.da[0], marco: p.tipo === 'marco' })); if (l.length < 3) { const v = conf.voltas(), c = CANTOS.filter(c => c.volta > v).slice(0, 3 - l.length); if (n === 30) c.forEach(c => l.push({ s: `Volta ${c.volta}`, d: c.nome, canto: c.id })); }
      if (!l.length) { arte('fim', x + 1, y + 1, 44, 28); quebra('Não falta mais nada. Só ficar.', w - 54).forEach((s, i) => escreveEm(s, x + 50, y + 6 + i * 10, ESC)); return; }
      const passo = largo ? Math.min(44, Math.floor(h / 3)) : nw + folga; l.forEach((p, i) => { const yy = y + i * passo; redondo(p.marco ? OURO : AZUL, x, yy, 46, 30); if (p.canto) P.noCanto(p.canto, x + 1, yy + 1, 44, 28); else arte(p.id, x + 1, yy + 1, 44, 28); escreveEm(p.s, x + 50, yy + 1, p.marco ? VINHO : FRACA); quebra(p.d, w - 51).slice(0, 2).forEach((s, j) => escreveEm(s, x + 50, yy + 11 + j * 10, ESC)); });
    };
    const hoje = Y => { R(PAUTA, X, Y, cw, 1); escreveEm('De hoje', X + 1, Y + 4, VINHO); const s = ate.reduce((a, v) => a + v[1], 0); if (s) dir('+' + s, X + cw - 1, Y + 4, VINHO); if (!s) vazio.forEach((s, i) => escreveEm(s, X + 1, Y + 15 + i * 10, FRACA)); conta.itens.forEach(({ s, v, i, x, fim }) => { escreveEm(s, X + x, Y + 15 + i * 10, ESC); dir('+' + v, X + fim, Y + 15 + i * 10, ESC); }); };
    if (largo) { hoje(Y); lista(x + 5 + cw + 9, corpo + 5, w - cw - 18, h - 8); R(PAUTA, x + 9 + cw, corpo + 5, 1, h - 10); } else { lista(X, Y, cw, 3 * (nw + folga)); Y += 3 * (nw + folga) - 1; hoje(Y); }
    const by = fim - 23, jx = largo ? x + 5 + cw + 9 : X, jw = largo ? w - cw - 18 : cw; botao('Jogar', jx, by, jw, 18); poe({ ...zona(l, 'joga', 'Jogar', jx, by, jw, 18), y1: Math.min(fim, by + 18 + 4), y0: Math.min(by - 1, fim - l) });
  }

 
  const PLANTA = [['varanda', 0, 0], ['banheiro', 1, 0], ['quarto', 0, 1], ['cozinha', 1, 1], ['lavanderia', 0, 2]];
  const alvo = () => e.porta || comodos.proxima() || 'quarto';
 
 
  const ABRE = { porta: [250, 1000], luz: 1150, ele: 1900, fim: 2700 }, ESPERA = 6000, entrando = () => !!(e.abrindo && e.abrindo.entra);
  function planta(x, y, w, ch, l) {
    const c2 = Math.floor((w - 6) / 2), u = e.abrindo ? t - e.abrindo.desde : 0, onde = !e.abrindo ? D.onde ? D.onde() : 'quarto' : u > ABRE.ele && e.abrindo.foi ? e.abrindo.id : e.abrindo.de; R('#5a2f28', x, y - 2, w, 3 * (ch + 2) + 2); for (let i = 0; i < TETO; i++) R(i % 4 === 3 ? '#7b3f38' : '#a8564a', x + TETO - i, y - 2 - TETO + i, w - 2 * (TETO - i), 1);
    for (const [n, col, lin] of PLANTA) {
      const X = x + 2 + col * (c2 + 2), Y = y + lin * (ch + 2), cw = n === 'lavanderia' ? w - 4 : c2, abrindo = e.abrindo && e.abrindo.id === n, aberto = comodos.aberto(n) && !abrindo, luz = abrindo ? u < ABRE.luz || entrando() ? 0 : [.3, .12, .6, .8, 1][Math.min(4, Math.floor((u - ABRE.luz) / 110))] : aberto ? 1 : 0;
      P.daPlanta(n, X, Y, cw, ch, null); if (aberto && n === onde || abrindo && n === onde) recorta(X, Y, cw, ch, () => P.sentadoNaLuz(X + Math.round(cw / 2) + (n === 'lavanderia' ? 10 : n === 'quarto' ? 0 : -11), Y + ch + 15));
      if (luz < 1) { veu(.86 * (1 - luz), X, Y, cw, ch, '#17111c'); if (!luz) { const ph = Math.min(38, ch - 13), pw = Math.round(ph * .52), px = X + Math.round((cw - pw) / 2); if (abrindo) e.abrindo.vao = [px, Y + ch - ph, pw, ph]; recorta(X, Y, cw, ch, () => P.porta(px, Y + ch - ph, pw, ph, abrindo ? Math.floor(P.entre(u, ...ABRE.porta) * 8) / 8 : 0)); if (n === comodos.proxima() && !abrindo && comodos.falta(n, tem()).pode && (a_quieto || Math.floor(t / 500) % 2)) R(OURO, px - 3, Y + ch - ph - 3, pw + 6, 1), R(OURO, px - 3, Y + ch - ph - 3, 1, ph + 3), R(OURO, px + pw + 2, Y + ch - ph - 3, 1, ph + 3); } }
      const s = NOMES[n]; veu(.8, X, Y, mede(s) + 6, 11); escreveEm(s, X + 3, Y + 2, luz === 1 ? OSSO : '#c9bfb6');
      if (!e.abrindo && n === alvo()) for (const r of [[X, Y, cw, 1], [X, Y + ch - 1, cw, 1], [X, Y, 1, ch], [X + cw - 1, Y, 1, ch]]) R(OURO, ...r);
      if (!e.abrindo) poe({ k: 'comodo:' + n, s: aberto ? `Ir para: ${s}` : `${s}, fechada`.replace('Banheiro, fechada', 'Banheiro, fechado'), x0: X, y0: Y - 1, x1: X + cw, y1: Y + ch + 1, vis: [X, Y, cw, ch] });
 
      if (!e.abrindo && aberto && n !== 'quarto') { const L_ = cantosDe(n), c = `${L_.filter(k => k.tem).length}/${L_.length}`, bw = mede(c) + 17, bx = X + cw - bw - 1, by = Y + ch - 12, zw = Math.max(l, bw + 2); veu(.8, bx, by, bw, 11); icone(PATINHA, bx + 3, by + 2, OURO); escreveEm(c, bx + 13, by + 2, OSSO); poe({ k: 'cantos:' + n, sobre: 'comodo:' + n, s: `${s}: os cantos ${P.ela ? 'dela' : 'dele'}, ${c.replace('/', ' de ')}`, x0: X + cw - zw, y0: Y + ch + 1 - l, x1: X + cw, y1: Y + ch + 1, vis: [bx, by, bw, 11] }); }
    }
  }
  let a_quieto = false;
  function abaCasa({ x, w, corpo, h, l, largo }, a) {
    a_quieto = !!a.quieto; const cartao = 76, pw = largo ? 126 : w - 2, ph = largo ? h - 1 : h - cartao, ch = Math.min(largo ? 56 : 52, Math.floor((ph - TETO - 4) / 3) - 2), y0 = corpo + TETO + 2 + Math.max(0, Math.floor((ph - TETO - 4 - 3 * (ch + 2)) / 2)), px = x + 1;
    recorta(px, corpo, pw, ph, () => { const ceu = P.F[P.horaCade()]; q.drawImage(ceu, 60, 640, pw, ph, px, corpo, pw, ph); R('#5a3a34', px, y0 + 3 * (ch + 2) - 1, pw, h); }); planta(px + (largo ? 3 : 2), y0, pw - (largo ? 6 : 4), ch, l); if (entrando() && t - e.abrindo.desde > (a_quieto ? 0 : ABRE.porta[1] + 60) && !e.abrindo.foi) { if (D.entra(e.abrindo.id, e.abrindo.vao)) e.abrindo.foi = true; else if (t - e.abrindo.desde > ESPERA) { e.porta = e.abrindo.id; e.abrindo = null; } } else if (e.abrindo && !entrando() && t - e.abrindo.desde > ABRE.fim) { e.porta = e.abrindo.id; e.abrindo = null; }
    const cx = largo ? x + pw + 6 : x + 6, cw = largo ? w - pw - 11 : w - 12, cy = largo ? corpo + 6 : corpo + ph + 4, n = e.abrindo ? e.abrindo.id : alvo(), f = comodos.falta(n, tem()), art = n === 'quarto' || n === 'banheiro' ? 'o' : 'a'; if (!largo) R(AZUL, x + 1, corpo + ph, w - 2, 1); else R(AZUL, x + pw + 1, corpo, 1, h - 1);
    escreveEm(NOMES[n], cx, cy, VINHO); const by = corpo + h - 21, bt = (k, s, jeito) => { botao(s, cx, by, cw, 16, jeito); poe({ ...zona(l, k, s, cx, by, cw, 16), y0: Math.min(by - 1, corpo + h - l), y1: corpo + h }); };
    if (e.abrindo) { quebra(`Abriu${!entrando() && e.abrindo.foi && t - e.abrindo.desde > ABRE.ele ? `. ${P.ela ? 'Ela' : 'Ele'} já está lá.` : '.'}`, cw).forEach((s, i) => escreveEm(s, cx, cy + 14 + i * 11, ESC)); return; }
    if (!f) { 
      const L_ = n === 'quarto' ? null : cantosDe(n), s = n === 'quarto' ? dele('Aqui tudo já é dele.') : `${L_.filter(c => c.tem).length} de ${L_.length} cantos ${P.ela ? 'dela' : 'dele'}.`; quebra(s, cw).forEach((s, i) => escreveEm(s, cx, cy + 14 + i * 11, ESC)); if (n === 'quarto') bt('vai:quarto', D.aqui && D.aqui() !== 'quarto' ? 'Ir para o quarto' : 'Voltar ao quarto', 'calmo'); else bt('vai:' + n, `Ir para ${art} ${NOMES[n].toLowerCase()}`); return;
    }
    const linha = (i, s, v, u) => { const Y = cy + (largo ? 28 : 13) + i * (largo ? 18 : 12); marca(cx, Y, v.ok); if (s === 'Ronrom') ronrom(cx + 13, Y); else escreveEm(s, cx + 13, Y + 1, v.ok ? FRACA : ESC); dir(v.ok ? mil(v.pede) : `${mil(v.tem)} de ${mil(v.pede)}`, cx + cw, Y + 1, v.ok ? FRACA : ESC); };
    if (!f.vez) { const antes = CASA_ABRE.COMODOS[CASA_ABRE.COMODOS.findIndex(c => c.id === n) - 1].id; dir(`depois ${antes === 'banheiro' ? 'do' : 'da'} ${NOMES[antes].toLowerCase()}`, cx + cw, cy + (largo ? 11 : 0), FRACA); }
    linha(0, 'Nível', f.nivel); linha(1, 'Peixinhos', f.peixinhos); linha(2, 'Ronrom', f.ronrom);
    if (f.pode) bt('abre:' + n, `Abrir ${art} ${NOMES[n].toLowerCase()}`); else if (!f.vez) bt('comodo:' + comodos.proxima(), `Ver ${comodos.proxima() === 'banheiro' ? 'o' : 'a'} ${NOMES[comodos.proxima()].toLowerCase()}`, 'calmo'); else if (!f.peixinhos.ok) bt('aba:trilha', 'Ir para a Trilha', 'calmo'); else bt('joga', 'Jogar', 'calmo');
  }
 
  const cantosDe = c => { const d = DO_NIVEL[c]; return [{ id: d.id, nome: d.nome, nivel: d.nivel, tem: conf.tem('lugar:' + d.id) }, ...comodos.cantos(c).map(k => ({ ...k, nome: k.nome.replace(/ da cozinha| das plantas/, '').replace('reflexo do espelho', 'espelho').replace('Na pilha de', 'Nas') }))]; };
  const estado = c => c.tem ? 'tem' : c.nivel ? 'nivel' : (c.volta || 0) > conf.voltas() ? 'volta' : D.ronrom() >= c.ronrom ? 'pode' : 'falta';
  function abaComodo({ x, w, corpo, h, l, largo }) {
    const c = e.comodo, lista = cantosDe(c), sel = lista.find(k => k.id === e.canto) || lista.find(k => estado(k) === 'pode') || lista.find(k => k.tem) || lista[0], alto = Math.max(l, largo ? 18 : 16), lw = largo ? w - 125 : w - 2, fh = largo ? h - 1 : h - lista.length * alto - 2, fw = largo ? 122 : w - 2, fx = x + 1, es = estado(sel), n = lista.length;
    P.noCanto(sel.id, fx, corpo, fw, fh); if (es !== 'tem' && es !== 'pode') veu(.28, fx, corpo, fw, fh, '#17111c'); if (!largo) R(AZUL, fx, corpo + fh, fw, 1); else R(AZUL, fx + fw, corpo, 1, h - 1);
    const s = NOMES[c]; placa(fx + 3, corpo + 3, mede(s) + 22, 13); icone(P.SETINHA, fx + 7, corpo + 7, OSSO); escreveEm(s, fx + 17, corpo + 6, OSSO); poe({ ...zona(l, 'planta', `${s}. Voltar para a casa`, fx + 3, corpo + 3, mede(s) + 22, 13), x0: fx, y0: corpo, y1: corpo + l });
    { const by = corpo + fh - 20; if (es === 'pode') { const s = mil(sel.ronrom), bw = mede(s) + 26, bx = fx + fw - bw - 4; botao('', bx, by, bw, 15); ronrom(bx + 5, by + 3); escreveEm(s, bx + 18, by + 4, CLARO); poe((z => ({ ...z, x0: z.x0 - 2, x1: fx + fw, y0: corpo + fh - l, y1: corpo + fh }))(zona(l, 'arruma:' + sel.id, `Arrumar por ${s} de ronrom`, bx, by, bw, 15))); }
      if (es !== 'tem' && es !== 'pode') { const s = es === 'nivel' ? `No nível ${sel.nivel}` : es === 'volta' ? conf.nivel() < 30 ? 'Depois do nível 30' : `Na volta ${sel.volta}` : `Faltam ${mil(sel.ronrom - D.ronrom())}`, r = es === 'falta' ? 12 : 0, bw = mede(s) + 12 + r, bx = fx + fw - bw - 4; placa(bx, by + 1, bw, 13); if (r) ronrom(bx + 5, by + 3); escreveEm(s, bx + 6 + r, by + 4, OSSO); }
      if (es === 'tem') { const s = 'Ir lá', bw = mede(s) + 14, bx = fx + fw - bw - 4; botao(s, bx, by, bw, 15, 'calmo'); poe((z => ({ ...z, x0: Math.min(z.x0, fx + fw - l), x1: fx + fw, y0: corpo + fh - l, y1: corpo + fh }))(zona(l, `vai:${c}:${sel.id}`, s, bx, by, bw, 15))); } }
    e.folga = Math.min(...lista.map(k => lw - 19 - mede(k.nome))); 
    lista.forEach((k, i) => {
      const lx = largo ? fx + fw + 1 : fx, Y = (largo ? corpo : corpo + fh + 1) + i * alto, st = estado(k), sim = k === sel; if (sim) R('#fbeecb', lx, Y, lw, alto); if (i) R(PAUTA, lx + 3, Y, lw - 6, 1); const ty = Y + Math.ceil((alto - 8) / 2) + 0; escreveEm(k.nome, lx + 5, ty, st === 'tem' || st === 'pode' ? ESC : FRACA);
      const xd = lx + lw - 5; if (st === 'tem') icone(VISTO, xd - 7, ty + 1, VERDE); else if (st === 'nivel' || st === 'volta') icone(P.CADEADO, xd - 6, ty + 1, '#8d8f86'); else ronrom(xd - 9, ty - 1, st !== 'pode');
      poe({ k: 'canto:' + k.id, s: `${k.nome}: ${{ tem: 'já é ' + (P.ela ? 'dela' : 'dele'), pode: `${mil(k.ronrom || 0)} de ronrom`, falta: `pede ${mil(k.ronrom || 0)} de ronrom`, nivel: `no nível ${k.nivel}`, volta: `na volta ${k.volta}, depois do nível 30` }[st]}`, x0: lx, y0: Y, x1: lx + lw, y1: Y + alto, vis: [lx, Y, lw, alto] });
    });
  }

 
  const falta = (n, k) => FASES[n - 1].peixes[k].quer.map(([m, , v]) => FALTA[m] ? FALTA[m](v) : 'a meta').join(' e ');
  const CORTE = { 'a-pata': [38, 10], 'quebra-tudo': [24, 19], 'na-unha': [99, 6], 'caixa-em-caixa': [83, 33], cade: [82, 16] };
  function capinha(f, x, y, w, h) { const fundo = f.especial && f.ajuste.fundo; if (fundo) return recorta(x, y, w, h, () => P.mesa(fundo)(x, y, w, h)); const [a, b] = CORTE[f.jogo], c = P.F.capas[f.jogo]; q.drawImage(c, Math.min(c.width - w, a), Math.min(c.height - h, b), w, h, x, y, w, h); }
  function abaTrilha({ x, w, corpo, h, l, largo }, a_) {
    if (!conf.tem('trilha')) { 
      const n = NIVEIS.find(k => k.da.includes('trilha')).n, fw = w - 10, fh = Math.min(h - 62, largo ? 104 : 120), cx = x + w / 2; let Y = corpo + 5 + Math.max(0, Math.round((h - fh - 62) / 3)); R(AZUL, x + 5, Y, fw, fh); arte('trilha', x + 6, Y + 1, fw - 2, fh - 2); veu(.35, x + 6, Y + 1, fw - 2, fh - 2); icone(P.CADEADO, Math.round(cx) - 2, Y + (fh >> 1) - 2, OSSO); Y += fh + 7;
      quebra(`Um caminho pelos cinco jogos. Começa no nível ${n}.`, w - 14).forEach((s, i) => noMeio(s, cx, Y + i * 11, ESC)); botao('Jogar', x + 5, corpo + h - 23, w - 10, 18); poe({ ...zona(l, 'joga', 'Jogar', x + 5, corpo + h - 23, w - 10, 18), y0: Math.min(corpo + h - 24, corpo + h - l), y1: corpo + h }); return;
    }
    const c = BLOCOS[e.bloco], ab = abertos(), livre = ab.includes(c), da = e.bloco * POR_BLOCO, vez = faseDaVez(), naPorta = D.porta && BLOCOS[e.bloco + 1] && !ab.includes(BLOCOS[e.bloco + 1]) ? D.porta.fase(BLOCOS[e.bloco + 1]) : null, n = e.fase && Math.floor((e.fase - 1) / POR_BLOCO) === e.bloco ? e.fase : vez && Math.floor((vez - 1) / POR_BLOCO) === e.bloco ? vez : naPorta || da + 1; const cab = Math.max(15, l), cartao = 68, mw = largo ? 128 : w - 2, mh = (largo ? h - 1 : h - cartao) - cab, mx = x + 1, my = corpo + cab;
 
    noMeio(NOMES[c], mx + mw / 2, corpo + Math.round((cab - 12) / 2), VINHO); const paraO = i => `${['quarto', 'banheiro'].includes(BLOCOS[i]) ? 'o' : 'a'} ${NOMES[BLOCOS[i]].toLowerCase()}`; BLOCOS.forEach((_, i) => R(i === e.bloco ? VINHO : ab.includes(BLOCOS[i]) ? '#8fa3a6' : '#c9cfc2', Math.round(mx + mw / 2) - 14 + i * 6, corpo + Math.round((cab - 12) / 2) + 10, 4, 2));
    const seta = (k, s, X, vira) => { const y = corpo + Math.round((cab - 5) / 2); P.SETINHA.forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') R(ESC, X + (vira ? 4 - i : i), y + j, 1, 1); })); poe({ k, s, x0: vira ? mx + mw - l : mx, y0: corpo, x1: vira ? mx + mw : mx + l, y1: corpo + cab, vis: [X, y, 5, 5] }); }; if (e.bloco) seta('bloco:-1', 'Voltar para ' + paraO(e.bloco - 1), mx + 6, false); if (e.bloco < 4) seta('bloco:1', 'Ir para ' + paraO(e.bloco + 1), mx + mw - 11, true);
 
    P.comodo(c, mx, my, mw, mh, Math.round((130 - mw) / 2), Math.max(0, Math.round(141 - mh / 2))); veu(livre ? .42 : .74, mx, my, mw, mh, '#17111c'); const col = mw / 3, lin = mh / 3, em = i => { const r = Math.floor(i / 3), k = i % 3; return [Math.round(mx + col * ((r % 2 ? 2 - k : k) + .5)), Math.round(my + mh - lin * (r + .5))]; }, cwz = Math.min(34, Math.floor(col) - 6), chz = Math.min(26, Math.floor(lin) - 17);
    for (let i = 0; i < 8; i++) { const [a, b] = em(i), [A, B] = em(i + 1), feita = i < 7 ? livre && trilha.peixinhos(da + i + 2) > 0 || trilha.peixinhos(da + i + 1) > 0 && livre : ab.includes(BLOCOS[e.bloco + 1]); for (let k = 1; k < 10; k++) { const X = Math.round(a + (A - a) * k / 10), Y = Math.round(b + (B - b) * k / 10); R(ESC, X - 2, Y - 1, 5, 4); R(feita ? OURO : '#8f7f94', X - 1, Y, 3, 2); } }
    for (let i = 0; i < 8; i++) {
      const f = FASES[da + i], [cx, cy] = em(i), X = cx - (cwz >> 1), Y = cy - Math.round((chz + 8) / 2), pode = trilha.aberta(f.n, ab), p = trilha.peixinhos(f.n), sel = f.n === n, borda = sel ? CLARO : f.especial ? OURO : null; if (borda) redondo(borda, X - 2, Y - 2, cwz + 4, chz + 12); redondo(ESC, X - 1, Y - 1, cwz + 2, chz + 10); capinha(f, X, Y, cwz, chz); if (!pode) veu(.6, X, Y, cwz, chz);
      const s = String(f.n), nw = mede(s) + 5; R(f.n === vez ? VINHO : ESC, X, Y, nw, 10); escreveEm(s, X + 3, Y + 2, f.especial || f.n === vez ? OURO : pode ? OSSO : '#b9ada4'); if (f.especial) { icone(['..#..', '..#..', '#####', '.###.', '##.##'], X + cwz - 7, Y + 2, OURO); } for (let k = 0; k < 3; k++) peixe(cx - 15 + k * 11, Y + chz + 2, k < p, true);
      poe({ k: 'fase:' + f.n, s: `Fase ${f.n}, ${f.nome}: ${p} de 3 peixinhos${pode ? '' : ', fechada'}`, x0: Math.round(cx - col / 2), y0: Math.round(cy - lin / 2), x1: Math.round(cx + col / 2), y1: Math.round(cy + lin / 2), vis: [X, Y, cwz, chz + 9] });
    }
    if (naPorta) { const [cx, cy] = em(8), px = BLOCOS[e.bloco + 1]; D.porta.desenha({ comodo: px, n: naPorta, nome: NOMES[px], falta: comodos.falta(px, tem()), peixes: trilha.peixinhos(naPorta), cx, cy, col, lin, alto: chz, mapa: [mx, my, mw, mh], l, quieto: a_.quieto }, t).forEach(poe); } else { const [cx, cy] = em(8), px = BLOCOS[e.bloco + 1], v = px && comodos.falta(px, tem()); if (px) { const ph = chz + 1, pw = Math.round(ph * .66), Y = cy - Math.round((chz + 8) / 2); P.porta(cx - (pw >> 1), Y, pw, ph, v ? 0 : 1); const s = !v ? px === 'banheiro' ? 'Aberto' : 'Aberta' : v.peixinhos.ok ? String(v.peixinhos.pede) : `${v.peixinhos.tem}/${v.peixinhos.pede}`, sw = v ? mede(s) + 17 : mede(s) + 6; redondo(ESC, cx - (sw >> 1), Y + chz + 1, sw, 11); if (v) peixe(cx - (sw >> 1) + 3, Y + chz + 4, v.peixinhos.ok, true); dir(s, cx + (sw >> 1) - 2 + (sw & 1), Y + chz + 3, !v || v.peixinhos.ok ? OURO : OSSO); poe({ k: 'porta:' + px, s: v ? `${NOMES[px]}: ${v.peixinhos.tem} de ${v.peixinhos.pede} peixinhos` : `${NOMES[px]}, aberta`, x0: Math.round(cx - col / 2), y0: Math.round(cy - lin / 2), x1: Math.round(cx + col / 2), y1: Math.round(cy + lin / 2), vis: [cx - (pw >> 1), Y, pw, ph + 11] }); }
      else { const s = String(trilha.total()), T = 'de 120'; redondo(ESC, cx - 17, cy - 13, 34, 27); const a = Math.round(cx - (mede(s) + 12) / 2); peixe(a, cy - 7, true, true); escreveEm(s, a + 12, cy - 8, OURO); noMeio(T, cx, cy + 3, '#c9bfb6'); } }
 
    const f = FASES[n - 1], tx = largo ? x + mw + 8 : x + 6, tw = largo ? w - mw - 14 : w - 12, ty = largo ? corpo + 7 : corpo + h - cartao + 6, by = corpo + h - 20, p = trilha.peixinhos(n), pode = trilha.aberta(n, ab); if (largo) R(AZUL, x + mw + 1, corpo, 1, h - 1); else R(AZUL, x + 1, corpo + h - cartao, w - 2, 1);
    const bt = (k, s, bw, jeito) => { botao(s, tx + tw - bw, by, bw, 15, jeito); poe((z => ({ ...z, y0: Math.min(z.y0, corpo + h - l), y1: corpo + h }))(zona(l, k, s, tx + tw - bw, by, bw, 15))); };
    if (!livre && !pode) { const a = ab.length, v = c === 'banheiro' ? 'O banheiro está fechado.' : `A ${NOMES[c].toLowerCase()} está fechada.`, d_ = comodos.falta(c, tem()), q_ = d_.peixinhos.ok ? 'Os peixinhos você já tem.' : `Faltam ${d_.peixinhos.pede - d_.peixinhos.tem} peixinhos.`; let Y = ty; for (const s of quebra(v, tw)) { escreveEm(s, tx, Y, VINHO); Y += 11; } Y += 3; for (const s of quebra(q_, tw)) { escreveEm(s, tx, Y, ESC); Y += 11; } bt('porta:' + c, 'Ver a porta', largo ? tw : 62, 'calmo'); return; }
    escreveEm('Fase ' + n, tx, ty, VINHO); let Y = ty + 11; if (largo) { escreveEm(f.nome, tx, Y, FRACA); Y += 14; } else dir(f.nome, tx + tw, ty, FRACA); for (const s of quebra(f.meta, tw)) { escreveEm(s, tx, Y, ESC); Y += 10; }
    if (largo) Y += 5; const quer = p < 3 ? falta(n, p) : null, s = !pode ? `Depois da ${n - 1}.` : p === 3 ? 'Três peixinhos.' : p ? `Falta: ${quer}.` : D.porta && !livre && D.porta.passou(n) || n === naPorta ? D.porta.diz(n) : ''; if (s) for (const r of quebra(s, largo ? tw : tw).slice(0, 2)) { if (!largo && Y > by - 7) break; escreveEm(r, tx, Y, FRACA); Y += 10; }
    for (let k = 0; k < 3; k++) peixe(tx + k * 12, largo ? Y + 4 : by + 5, k < p); if (pode) bt('fase-joga:' + n, 'Jogar', largo ? tw : 50); else bt('fase:' + (vez || 1), 'Ver a da vez', largo ? tw : 68, 'calmo');
  }

  function toca(k) {
    if (e.abrindo) return false; const [a, b, b2] = k.split(':'); if (k === 'fecha') D.fecha(); else if (a === 'aba') { if (e.aba !== b) abre(b); else if (b === 'casa') e.comodo = null; } else if (k === 'joga') D.joga(null); else if (a === 'fase-joga') D.joga(+b); else if (a === 'vai') D.vai(b, b2);
    else if (a === 'porta') abre('casa', { porta: b }); else if (k === 'planta') { e.porta = e.comodo; e.comodo = null; } else if (a === 'comodo') { if (comodos.aberto(b)) D.vai(b); else e.porta = b; } else if (a === 'cantos') { e.comodo = b; e.canto = null; }
    else if (a === 'abre') { const r = comodos.abre(b, tem(), D.agora ? D.agora() : Date.now()); if (!r) return false; D.gasta(r.custa); D.guarda(); { const de = D.onde ? D.onde() : 'quarto'; e.abrindo = { id: b, desde: t, de, entra: !!D.entra, foi: D.entra ? false : D.abriu ? D.abriu(b) : true }; } e.porta = b; D.diz(`${b === 'banheiro' ? 'O' : 'A'} ${NOMES[b].toLowerCase()} abriu`); }
    else if (a === 'canto') e.canto = b; else if (a === 'arruma') { const r = comodos.arruma(b, tem(), D.agora ? D.agora() : Date.now()); if (!r) return false; D.gasta(r.custa); D.guarda(); if (D.arrumou) D.arrumou(); e.canto = b; D.diz(`${CANTOS.find(c => c.id === b).nome}: já é ${P.ela ? 'dela' : 'dele'}`); }
    else if (a === 'bloco') { e.bloco = Math.max(0, Math.min(4, e.bloco + +b)); e.fase = null; } else if (a === 'fase') { e.fase = +b; e.bloco = Math.floor((e.fase - 1) / POR_BLOCO); } else return false; return true;
  }
  return { e, abre, desenha, toca, arruma, contaDeHoje, arrasta(dx) { if (e.aba !== 'trilha' || Math.abs(dx) < 18) return false; return toca('bloco:' + (dx < 0 ? 1 : -1)); }, mexe: () => !!e.abrindo || e.aba === 'trilha' && !!D.porta && D.porta.mexe(BLOCOS[e.bloco + 1]) && !abertos().includes(BLOCOS[e.bloco + 1]) };
}
raiz.PainelAvanco = PainelAvanco;
})(window);
