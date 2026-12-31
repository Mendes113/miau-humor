(raiz => {
const NA_PAREDE = 'avanco_retrato', ONDE = { x: 47, y: 163 }, FW = 104, FH = 76, IW = 98, IH = 70, DEITA = 170, VOA = [240, 1000];
const SACHE = ['.ooooooooo.', 'oceccecceco', 'oceccecceco', 'olaaaaaaado', 'olaaaaaaado', 'olaawwwaado', 'olawwwwwado', 'olwwrrwrwdo', 'olwrwrrrwdo', 'olwwrrwrwdo', 'olawwwwwado', 'olaawwwaado', 'olaaaaaaado', 'oceccecceco', '.ooooooooo.'], COR_SACHE = { o: '#5b2412', a: '#ef7f34', l: '#ffab5c', d: '#bf5520', c: '#ffd69a', e: '#d9823c', w: '#fff1cf', r: '#c4442c' };
const DORME = { tapete: 'no tapete', caixa: 'na caixa', caminha: 'na caminha', manta: 'na manta', casinha: 'na casinha', arranhador: 'no arranhador', prateleira: 'na prateleira', rede: 'na rede da janela' };
raiz.CenaTrinta = P => {
  const { suave, entre, dele } = P, conta = (n, um, varios) => `${P.mil(n)} ${n === 1 ? um : varios}`;
 
  const TIGRADO = ['O.....O', 'OO...OO', 'GGRGRGG', 'GYKGYKG', 'GGWKWGG', '.GWWWG.'], LISO = TIGRADO.map(l => l.replaceAll('R', 'G')), CARINHA = { rajado: TIGRADO, laranja: TIGRADO, preto: LISO, cinza: LISO, siames: ['O.....O', 'OO...OO', 'GGGGGGG', 'GYKRYKG', 'GRRKRRG', '.GRRRG.'], tricolor: ['R.....G', 'RR...GG', 'RRRBGGG', 'RYKBYKG', 'BBBKBBB', '.BBBBB.'], escama: ['R.....G', 'RR...GG', 'RRRRGRR', 'GYKRYKR', 'GGGKGGG', '.GGGGG.'] };
  const QUEIXO_BRANCO = [[5, '..BBB..']], SOMA = { 1: QUEIXO_BRANCO, 2: QUEIXO_BRANCO, 3: [[2, '...B...'], [3, '...B...'], [4, 'BBB.BBB'], [5, '.BBBBB.']] }; 
  function veste() {
    const c = P.gato.cor, D = P.desenho; Object.assign(RONROM.base, { avMad: '#7a4a34', avMadE: '#54301f', avCeu: '#86a08a', avGente: P.GENTE, avCab: '#4d4364', avBlu: '#3a5262', avBluL: '#5b7a88', avEsc: '#2e2320', avPelo: c.m, avOre: D === 'siames' ? c.u : c.s || c.m, avOlho: c.y, avFoc: c.w || c.l, avRis: { rajado: c.k, laranja: c.f, siames: c.f, tricolor: c.p }[D] || c.m, avBra: c.W || c.w || c.l });
    const g = CARINHA[D === 'tricolor' && c.W && P.branco < 3 ? 'escama' : D].map(s => [...s]); for (const [y, s] of SOMA[P.branco] || []) [...s].forEach((v, x) => { if (v !== '.') g[y][x] = v; });
    const T = { M: 'avMad', m: 'avMadE', C: 'avCeu', H: 'avGente', T: 'avCab', A: 'avBlu', a: 'avBluL', K: 'avEsc', G: 'avPelo', O: 'avOre', Y: 'avOlho', W: 'avFoc', B: 'avBra', R: 'avRis', '-': '-', '.': '.' }, l = ['........K........', '.......K.K.......', 'mMMMMMMMMMMMMMMMm', 'MCCCCCCCCCCTTTCCM', 'MCCCCCCCCCTTTTTCM', 'MCCCCCCCCCTHHHTCM', 'MCCCCCCCCCTHHHTCM', 'MCCCCCCCCCCHHHCCM', 'MCCCCCCCCCAAHAACM', 'MCCCCCCCCaAAAAACM', 'MC.....aaaAAAAAAM', 'mMMMMMMMMMMMMMMMm', '.---------------.'].map(s => [...s]);
    g.forEach((s, y) => s.forEach((v, x) => { if (v !== '.') l[y + 4][x + 2] = v; })); [D === 'tricolor' ? 'R' : 'G', P.branco || D === 'tricolor' && !c.W ? 'B' : 'G', 'H', 'H', 'H'].forEach((v, x) => { l[10][x + 2] = v; }); 
    RONROM.chao[NA_PAREDE] = { ...ONDE, linhas: l.map(r => r.map(v => T[v])) };
  }
  function monta({ vida, peixinhos = 0, foto = null, pecas = [] }) {
    const v = vida || {}, canto = v.dorme && CANTOS.concat([{ id: 'geladeira', nome: 'Em cima da geladeira' }, { id: 'banheira', nome: 'Dentro da banheira' }, { id: 'cesto', nome: 'No cesto de roupa' }]).find(c => c.id === v.dorme.replace(/^canto:/, '')), onde = v.dorme && (DORME[v.dorme] || canto && canto.nome[0].toLowerCase() + canto.nome.slice(1));
    const l = [{ k: 'retrato', s: `Você e ${P.ela ? 'a' : 'o'} ${P.nome}.` }]; if (v.dias) l.push({ k: 'dias', n: v.dias, s: `${conta(v.dias, 'dia', 'dias')} desde a primeira visita.` });
    if (v.saches) l.push({ k: 'saches', n: v.saches, s: `${conta(v.saches, 'sachê', 'sachês')}. ${v.veterano ? dele('Os de antes, ele lembra.') : dele('Ele ouviu todos.')}` }); if (peixinhos) l.push({ k: 'peixes', n: peixinhos, s: `${conta(peixinhos, 'peixinho', 'peixinhos')} pelo caminho.` });
    if (foto) l.push({ k: 'foto', foto, s: 'A primeira foto que você tirou.' }); if (onde) l.push({ k: 'dorme', onde: v.dorme, canto: DORME[v.dorme] ? null : canto.id, pecas, s: `Onde ${P.ela ? 'ela' : 'ele'} mais dorme: ${onde}.` });
    return { passos: l, i: 0, desde: 0, comeco: null, fase: 'passos', frase: NIVEIS.at(-1).fala }; 
  }
 
  const DESENHO = {
    retrato(x, y) { const n = P.horaCade(), Y = y + (P.gato.novo ? 2 : 0); R({ dia: '#86a08a', tarde: '#d9a58c', noite: '#4a5a86' }[n], x, y, IW, IH); R({ dia: '#97b09a', tarde: '#e6bb9c', noite: '#56679a' }[n], x, y, IW, 26); P.gente(x + 50, Y + 9, 1); P.rosto(x + 3, Y + IH - 72); P.braco(x + 3, Y + IH - 72); },
    dias(x, y, p) { R('#fbf5e6', x, y, IW, IH); const n = p.n; let lado = 8; while (Math.floor((IW - 8) / lado) * Math.floor((IH - 8) / lado) < n && lado > 2) lado--; const cols = Math.floor((IW - 8) / lado), ls = Math.ceil(Math.min(n, cols * Math.floor((IH - 8) / lado)) / cols), y0 = y + Math.round((IH - ls * lado) / 2), x0 = x + Math.round((IW - Math.min(n, cols) * lado) / 2) + 1, t = Math.max(1, lado - 2); for (let i = 0; i < n && i < cols * ls; i++) R(i === 0 ? VINHO : i === n - 1 ? '#ee8f45' : '#8fb0b4', x0 + (i % cols) * lado, y0 + Math.floor(i / cols) * lado, t, t); },
    saches(x, y, p) { R('#8a6f5c', x, y, IW, IH); for (const [j, Y] of [[0, 32], [1, 63]]) { R('#6d5446', x, y + Y - 24, IW, 24); R('#b98a68', x, y + Y, IW, 3); R('#5a3a2c', x, y + Y + 3, IW, 1); const n = Math.min(7, p.n - j * 7); for (let i = 0; i < n; i++) icone(SACHE, x + 5 + i * 13, y + Y - 15, COR_SACHE); } },
    peixes(x, y, p) { R('#3f6f84', x, y, IW, IH); R('#4d8198', x, y, IW, 18); const n = Math.min(p.n, 40), cols = n > 24 ? 7 : n > 8 ? 5 : 3, ls = Math.ceil(n / cols), pw = Math.floor(IW / (cols + .5)), ph = Math.min(13, Math.floor((IH - 6) / ls)), y0 = y + Math.round((IH - ls * ph) / 2) + 3; recorta(x, y, IW, IH, () => { for (let i = 0; i < n; i++) { const r = Math.floor(i / cols); P.peixe(x + 4 + (i % cols) * pw + (r % 2 ? pw >> 1 : 0), y0 + r * ph, true); } }); },
    foto(x, y, p) { const f = p.foto; R('#f3ead3', x, y, IW, IH); const w = Math.min(IW, f.width), h = Math.min(IH, f.height); q.drawImage(f, (f.width - w) >> 1, (f.height - h) >> 1, w, h, x + ((IW - w) >> 1), y + ((IH - h) >> 1), w, h); },
    dorme(x, y, p) { if (p.canto) return P.noCanto(p.canto, x, y, IW, IH); const l = LUGARES[p.onde], pose = l ? l.poses[0] : 'enrolado', g = l ? posicao(P.gato, { nome: p.onde, pose }) : { dx: 1, dy: 6, frente: [] }, cx = l ? l.cx : P.gato.novo ? 76 : 62, pe = l ? l.pe : 244, tem = l ? [...new Set([...p.pecas, p.onde])] : p.pecas.filter(k => k !== 'caixa' && k !== 'caminha'); P.noQuarto({ quadro: pose + '-1', lugar: g, pecas: tem }, x, y, IW, IH, Math.max(0, Math.min(130 - IW, cx - 49)), Math.max(0, Math.min(282 - IH, pe - 48))); },
  };
  function moldura(x, y, p) { R('#0d0c18', x + 2, y + 3, FW, FH); R('#54301f', x, y, FW, FH); R('#8a5a3c', x + 1, y + 1, FW - 2, FH - 2); R('#a8734c', x + 1, y + 1, FW - 2, 1); R('#54301f', x + 2, y + 2, IW + 2, IH + 2); recorta(x + 3, y + 3, IW, IH, () => DESENHO[p.k](x + 3, y + 3, p)); }
  const lugar = a => a.perto ? { x: Math.max(4, Math.round((a.ox + 8 - FW) / 2)), y: 18 } : { x: Math.round((a.lado ? a.ox + SALA.W / 2 : a.W / 2) - FW / 2), y: Math.max(14, Math.round(a.oy + 30)) };
  const MAO_EM = 4000; 
  const LE = 4000; 
  const duraFala = c => 300 + 260 + temposDaFala(c.frase).at(-1) + 1400;
  function em(c, t, quieto) {
    c.comeco ??= (c.desde = t); const u = t - c.desde, pisca = !quieto && t % 4100 > 3950 ? 3 : !quieto && t % 4100 > 3870 ? 2 : 1, resp = quieto ? 1 : [1, 2, 3, 2][Math.floor(t / 1000) % 4], r = { quarto: { quadro: `sentado-1${pisca}1` }, fala: null, acabou: false }, deitado = k => { const d = Math.min(4, k) * 2; return { quadro: k < 5 ? `desce-paozinho-${k}` : `paozinho-${resp}`, lugar: { dx: d >> 2, dy: d, frente: [] } }; };
    if (c.fase === 'deita') { r.quarto = deitado(quieto ? 9 : Math.floor(u / DEITA) + 1); if (u > (quieto ? 300 : DEITA * 5 + 700)) { c.fase = 'fala'; c.desde = t; } }
    else if (c.fase !== 'passos') { r.quarto = deitado(9); if (c.fase === 'fala') { const n = (c.letras ||= temposDaFala(c.frase)).filter(s => s <= u - 560).length; r.fala = { frase: c.frase, cara: 'contente', alt: quieto ? 1 : suave(entre(u, 300, 560)), letras: quieto ? 999 : u < 560 ? 0 : n, boca: !quieto && u > 560 && n < c.frase.length && !'.?!,;:'.includes(c.frase[n - 1]) ? [1, 2, 1, 0][Math.floor(t / 90) % 4] : 0 }; } if (c.fase === 'fala' && u > (quieto ? 300 : 560 + c.letras.at(-1)) + LE) { c.fase = 'voa'; c.desde = t; return r; } if (c.fase === 'voa' && !quieto && u < VOA[0]) r.fala = { frase: c.frase, cara: 'contente', alt: 1 - suave(u / VOA[0]), letras: 999, boca: 0 }; if (c.fase === 'voa' && u > (quieto ? 0 : VOA[1])) { c.fase = 'fim'; c.desde = t; } if (c.fase === 'fim') { r.quarto.comQuadro = true; r.acabou = u > 1500; } }
    return r;
  }
  function desenha(c, a, t) {
    const u = t - c.desde, geral = t - (c.comeco ?? t), L = lugar(a), zonas = [], fim = c.fase === 'voa' ? 1 - entre(u, ...VOA) : c.fase === 'fim' ? 0 : 1, chega = a.quieto ? 1 : suave(entre(geral, 200, 900)); q.globalAlpha = .34 * fim * Math.min(1, geral / 500 + (a.quieto ? 1 : 0)); if (fim) R('#17111c', 0, 0, a.W, a.H); q.globalAlpha = 1;
 
    if (c.fase === 'voa') { const k = a.quieto ? 1 : suave(entre(u, ...VOA)), s = 1 + (17 / FW - 1) * k, x = L.x + (a.ox + SALA.M + ONDE.x - L.x) * k, y = L.y + (a.oy + ONDE.y + 2 - L.y) * k; const f = P.novo(FW + 2, FH + 3), era = q; q = f.getContext('2d'); moldura(0, 0, c.passos[0]); q = era; q.imageSmoothingEnabled = false; q.drawImage(f, Math.round(x), Math.round(y), Math.round((FW + 2) * s), Math.round((FH + 3) * s)); return zonas; }
    if (c.fase === 'fim') { if (!a.quieto && u < 700) { const X = a.ox + SALA.M + ONDE.x + 8, Y = a.oy + ONDE.y + 6, r = 9 + Math.round(u / 100); for (let i = 0; i < 6; i++) { const g = i / 6 * 2 * Math.PI + .3; R(CLARO, Math.round(X + Math.cos(g) * r * 1.3), Math.round(Y + Math.sin(g) * r), 1, 1); } } return zonas; }
    const p = c.fase === 'passos' ? c.passos[c.i] : c.passos[0], entra = c.fase === 'passos' && !a.quieto ? c.i ? entre(u, 0, 260) : chega : 1, y = L.y - Math.round((1 - chega) * 8); q.globalAlpha = Math.max(.01, Math.ceil(chega * 5) / 5); moldura(L.x, y, p); q.globalAlpha = 1; if (c.i && entra < 1) { q.globalAlpha = Math.ceil((1 - entra) * 4) / 4 * .8; R('#17111c', L.x + 3, y + 3, IW, IH); q.globalAlpha = 1; }
    if (c.fase === 'passos' && (geral > 700 || a.quieto)) {
      const w = FW + 12, ls = quebra(p.s, w - 14), h = 9 + ls.length * 11, x = L.x - 6, Y = y + FH + 7; q.globalAlpha = Math.max(.01, Math.ceil((a.quieto ? 1 : entre(u, c.i ? 120 : 700, c.i ? 380 : 1000)) * 4) / 4); redondo(ESC, x - 1, Y - 1, w + 2, h + 2); redondo(OSSO, x, Y, w, h); ls.forEach((s, i) => noMeio(s, x + w / 2, Y + 6 + i * 11, ESC)); q.globalAlpha = 1;
      const n = c.passos.length, bx = Math.round(x + w / 2 - n * 3.5); for (let i = 0; i < n; i++) R(i === c.i ? OURO : i < c.i ? '#c9bfb6' : '#6d5f5c', bx + i * 7, Y + h + 5, 4, 2); const mao = !c.i && u > MAO_EM && typeof maozinha === 'function'; if (mao) { const k = (u - MAO_EM) % 1500 / 1500; maozinha(x + w - 14, Y + h + 2, a.quieto || k > .45 && k < .7); } else if (u > 2600 && (a.quieto || Math.floor(t / 700) % 2)) icone(PATA, x + w - 10, Y + h + 3, '#e0b05a');
    }
    if (c.fase !== 'voa') { zonas.push({ k: 'segue', s: c.fase === 'passos' ? p.s + ' Continuar' : 'Continuar', x0: 0, y0: 0, x1: a.W, y1: a.H, vis: [0, 0, a.W, a.H] }); if (c.fase === 'passos') { const x = a.W - 16; placa(x, a.seg + 3, 13, 13); icone(XIS, x + 4, a.seg + 7, OSSO); zonas.push((z => ({ ...z, x0: a.W - a.l, x1: a.W, y0: 0, y1: a.l }))(P.zona(a.l, 'fecha', 'Ir para o fim', x, a.seg + 3, 13, 13))); } }
    return zonas;
  }
 
  function toca(c, k, t) { const u = t - c.desde; if (c.fase === 'passos') { if (k === 'fecha' || c.i === c.passos.length - 1) { c.fase = 'deita'; c.desde = t; } else if (u > 250) { c.i++; c.desde = t; } } else if (c.fase === 'fala') { if (u < duraFala(c) - 1400) c.desde = t - duraFala(c) + 1400; else { c.fase = 'voa'; c.desde = t; } } return true; }
  return { NA_PAREDE, veste, monta, em, desenha, toca, moldura, DESENHO };
};
})(window);
