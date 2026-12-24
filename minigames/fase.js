(() => {
const { FASES, FALTA, Trilha, CHAVE, medidas, abertosDe, passo, texto, fez, maiuscula } = window.Fases, aqui = location.pathname.split('/').filter(p => p && !p.endsWith('.html')).pop(), busca = new URLSearchParams(location.search), n = Number(busca.get('fase')), GAVETA = 'jogo-fase-do-dia';
const leDia = () => { if (!window.FaseDoDia) return null; let g = null; try { g = JSON.parse(localStorage.getItem(GAVETA)); } catch { } return FaseDoDia({ guardado: g }); }; 
let D = leDia(); const DO_DIA = busca.get('dia') === '1' && !!FASES[n - 1] && D?.e.n === n, f = DO_DIA ? D.fase() : FASES[n - 1] || null, QUANTOS = f ? f.peixes.length : 3, NADA = Object.fromEntries((f ? f.peixes : []).flatMap(p => p.quer.map(q => [q[0], 0]))), TITULO = DO_DIA ? 'Fase do dia' : 'Fase ' + n, ETIQUETA = !DO_DIA && f && D?.e.n === n ? 'Fase do dia' : f?.especial ? 'Especial' : ''; 
if (f && f.jogo !== aqui) { location.replace(`../${f.jogo}/?fase=${n}${busca.get('dia') === '1' ? '&dia=1' : ''}`); } 
const VINHO = '#7b3f38', le = k => { try { return localStorage.getItem(k); } catch { return null; } }, ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', CLARO = '#fbeecb', LUZ = '#f7d08a', OURO = '#f0c56a', ACESO = '#ee8f45', APAGA = '#6d5f5c', FUNDO = '#4b3d3a';
const PEIXE = ['..ooo...o', '.okooo.oo', 'ooooooooo', '.ooooo.oo', '..ooo...o'], GANHOU = 1100; 
 
const PEIXAO = `
.......kkkkkkk.............
.......kllllk............k.
....kkkllllllkkk.......kkk.
...kllllllllllllkk....kook.
..kooooodoooooooookk.kdddk.
.koobkooodoodoodoookkoook..
.kookkooodoooooooooooook...
koooooooodooodoodooddddk...
.kooooooodoooooooooooook...
.koooooodooodoodoookkoook..
..kcccccccccccccckk.kdddk..
...kcccccccccccckk....kook.
....kkkcccccckkk.......kkk.
.......kkkkkk............k.`.trim().split('\n'), CORP = { k: '#6b3420', o: ACESO, l: '#f9b56c', c: '#f6c98a', d: '#cf6a30', b: '#fbeecb' }, CORA = { k: '#c2c0ae' }, SOMBRA = '#d6d4c4', QUANDO = 500, PASSO = 320;
const peixao = (x, y, aceso) => PEIXAO.forEach((l, j) => { for (let i = 0; i < l.length;) { const c = l[i]; let n = 1; while (l[i + n] === c) n++; if (c !== '.') t.R(aceso ? CORP[c] : CORA[c] || SOMBRA, x + i, y + j, n, 1); i += n; } });
const ULTIMA = 'Acabou o caminho. Eu fico.', daTrilha = () => Trilha({ guardado: le(CHAVE), passou: window.Fases.passouDe(le('jogo-por-baixo')) }); let t = null, trilha = daTrilha(), ganhou = null;
 
let tem = DO_DIA || !f ? 0 : trilha.peixinhos(n), acesos = tem % 3;
const peixe = (x, y, cor, olho) => PEIXE.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') t.R(c === 'k' ? olho : cor, x + i, y + j, 1, 1); }));
const pedido = p => maiuscula(p.quer.map(([k, , v]) => (k === 'alto' ? 'até ' : '') + FALTA[k](v)).join(', '));
window.Fase = {
  atual: f && f.jogo === aqui ? f : null, titulo: TITULO, fim: null, pincel(o) { t = o; }, 
  passo(estado, vivo) {
    const p = passo(f, estado ? medidas(aqui, estado) : NADA, tem); if (vivo && p.qual in vivo) p.n = vivo[p.qual]; if (p.acesos < acesos) ganhou = null; 
    if (p.acesos > acesos && tem < 3) { ganhou = { quando: performance.now(), diz: maiuscula(DO_DIA ? 'Conseguiu!' : p.acesos > 2 ? 'Três peixinhos!' : p.acesos > 1 ? 'Mais um!' : 'Primeiro!') }; t.som?.(); } acesos = p.acesos; return p;
  },
 
  contador(x, y, w, estado, vivo, outro) {
    const p = this.passo(estado, vivo), agora = ganhou && performance.now() - ganhou.quando < GANHOU, cabe = w - 13, s = agora ? ganhou.diz : outro || (DO_DIA && !p.qual ? 'Conseguiu!' : '') || texto(p, f, t.mede, cabe), sim = agora || p.acesos >= QUANTOS, l = t.mede(s), a = Math.round(x + (w - l - 12) / 2);
    peixe(a, y + (DO_DIA ? 3 : 2), sim ? ACESO : p.perdeu ? FUNDO : '#a9988f', ESC); if (!DO_DIA) for (let k = 0; k < 3; k++) t.R(k < p.acesos ? ACESO : APAGA, a + 1 + k * 3, y + 8, 2, 2); t.escreve(s, a + 12, y + 2, sim ? LUZ : p.perdeu ? '#b9b0a4' : OSSO); if (p.qual === 'alto' && !agora) { t.R(AZUL, x + 3, y + 11, w - 6, 2); t.R(LUZ, x + 3, y + 11, Math.round((w - 6) * Math.max(0, Math.min(1, p.n / p.de))), 2); } return p; 
  },
  termina(estado) {
    const m = medidas(aqui, estado), [medida, texto] = fez(f, estado), dia = this.doDia(m); trilha = daTrilha(); if (DO_DIA && D.e.k > 2) return this.fim = { ...dia, medida, fez: texto }; 
    const r = trilha.termina(n, m); if (!DO_DIA) { tem = r.peixinhos; acesos = passo(f, m, tem).acesos; ganhou = null; } if (r.novos) try { localStorage.setItem(CHAVE, trilha.texto()); } catch { }
    const acabou = n === FASES.length && r.novos > 0 && r.novos === r.peixinhos; 
    if (DO_DIA) return this.fim = { ...dia, medida, fez: texto, terceiro: !!r.novos && r.peixinhos > 2, acabou }; const segue = trilha.aberta(n + 1, abertosDe(le('jogo-comodos'))) && r.peixinhos ? n + 1 : null; return this.fim = { ...r, segue, medida, fez: texto, ronrom: dia?.ronrom || 0, acabou };
  },
 
  doDia(m) {
    const nova = leDia(), ja = !!nova?.e.feita, r = nova?.termina(n, m); if (!r && !DO_DIA) return null; let { ganhou = 0, feita = false, faltou = null } = r || {}; if (r) D = nova; else faltou = D.termina(n, m).faltou;
    if (ganhou) try { localStorage.setItem(GAVETA, JSON.stringify(D.e)); } catch { ganhou = 0; } return { agora: faltou ? 0 : 1, peixinhos: feita ? 1 : 0, novos: feita && !ja ? 1 : 0, falta: null, faltou: feita ? null : faltou, segue: null, ronrom: ganhou, ja: feita && ja };
  },
  lido() { const r = this.fim, mais = r.ronrom ? ` Mais ${r.ronrom} de ronrom.` : ''; if (DO_DIA) return ` ${TITULO}: ${r.ja ? 'já valeu hoje' : r.peixinhos ? 'feita' : 'ainda não'}.${mais}${r.terceiro ? ' E o terceiro peixinho!' : ''}${r.faltou ? ` ${r.faltou}.` : ''}`; return ` Fase ${n}: ${r.peixinhos} de 3 peixinhos.${mais}${r.faltou ? ` ${r.faltou}.` : ''}`; },
 
 
 
 
  abertura(cx, y, dica, G, ate, teto = 0) {
    const deitado = !!G; let cT = cx; if (G) { cT = G.E + 24 + Math.round(Letra.mede(TITULO) / 2); y = G.alto + 4; cx = G.esq[2]; dica = ''; }
    const larga = !deitado && cx * 2 > 230, linhas = [f.meta, ...f.peixes.slice(1).map(pedido)], L = deitado ? G.esq[1] : larga ? Math.max(128, ...linhas.map(s => t.mede(s) + 21)) : Math.min(130, cx * 2 - 2), x = Math.round(cx - L / 2), titulo = TITULO, w = Letra.mede(titulo) + 8;
    const junta = (s, cabe) => { let l = t.quebra(s, cabe); const frases = s.split(/(?<=\.) /); if (l.length === 2 && frases.length === 2 && frases.every(x => t.mede(x) <= cabe)) return frases; for (let w = cabe - 4; w > 50; w -= 4) { const m = t.quebra(s, w); if (m.length > l.length || m.some(x => t.mede(x) > w)) break; l = m; } return l; }; 
    const ld = dica ? junta(dica, L - 10) : [], alturaDe = b => 22 + (ETIQUETA ? 13 : 0) + b.reduce((a, l) => a + l.length * 10 + 2, 0) + ld.length * 10 + (dica ? 7 : -1); let blocos = linhas.map(s => t.mede(s) <= L - 19 ? [s] : junta(s, L - 19));
    if (ate) { if (dica && teto + alturaDe(blocos) > ate + 12) blocos = blocos.slice(0, 1); y = Math.min(y, Math.max(teto, ate - alturaDe(blocos))); }
    t.transparente(.8); t.RR(ESC, Math.round(cT - w / 2), y - 4, w, 22); t.transparente(1); Letra.centro({ fillRect: (...r) => t.R(LUZ, ...r) }, titulo, cT, y, LUZ); y += deitado ? 24 : 22;
    if (ETIQUETA) { const s = ETIQUETA, l = t.mede(s) + 8; t.RR(OURO, Math.round(cx - l / 2), y - 2, l, 11); t.escreve(s, Math.round(cx - t.mede(s) / 2), y, ESC); y += 13; }
    const A = blocos.reduce((a, l) => a + l.length * 10, 0) + 2 * blocos.length + 3; t.transparente(.86); t.RR(ESC, x, y - 4, L, A); t.transparente(1); const tem = DO_DIA ? +D.e.feita : trilha.peixinhos(n);
    blocos.forEach((l, i) => { peixe(x + 4, y + 1 + (l.length - 1) * 5, i < tem ? ACESO : i ? '#8d7d78' : '#cdbfb4', i < tem ? ESC : FUNDO); l.forEach((s, j) => t.escreve(s, x + 17, y + j * 10, i ? '#d3c7bb' : CLARO)); y += l.length * 10 + 2; }); y += 5;
    if (dica) { const l = ld; t.transparente(.84); t.RR(ESC, x, y - 4, L, l.length * 10 + 6); t.transparente(1); l.forEach((s, i) => t.escreve(s, Math.round(cx - t.mede(s) / 2), y + i * 10, CLARO)); y += l.length * 10 + 5; } return y;
  },
 
 
 
  painel({ W, H, alto, baixo, G, orelha, toque, ms, quieto, recorde, nivel, vao = 0 }) {
    const r = this.fim, junto = recorde && recorde[0] === r.medida, linhas = [[r.fez, ESC, junto]]; if (r.ronrom) linhas.push([`Mais ${r.ronrom} de ronrom`, AZUL]); if (r.ja) linhas.push(['Já valeu hoje', AZUL]); if (r.terceiro) linhas.push(['E o terceiro peixinho!', VINHO]); if (r.faltou) linhas.push([r.faltou, VINHO]); if (recorde && !junto) linhas.push(['Recorde: ' + recorde[1], ESC]); const fa = window.Fim?.alto() || 0, A = 42 + linhas.length * 12 + (nivel ? 13 : 0) + fa, L = G && Deitado.fim(G, A);
    const h = G ? 24 : Math.max(24, toque - 2), sobra = Math.max(0, H - alto - baixo - 20 - A - orelha - 7 - h - 3), x = L ? L.x : Math.round((W - 124) / 2), larga = W > 170, meio = x + 62; let y = L ? L.y : alto + 20 + Math.round(sobra * .1), yB = L ? L.yB : H - baixo - h - 3 - Math.round(sobra * .1);
    if (!L && !larga && yB - 59 - y - A - 1 < vao) { y = alto + 19; yB = Math.min(y + A + 1 + vao + 59, H - Math.min(baixo, Math.ceil(toque * 20 / 44)) - h); } const yF = L ? L.yF : yB - 5; 
    t.transparente(.3 * Math.min(1, ms / 300)); t.R(ESC, 0, 0, W, H); t.transparente(1); t.RR(OSSO, x, y, 124, A); t.R(VINHO, x + 1, y + A, 122, 1);
    { const s = ETIQUETA && ETIQUETA !== 'Especial' ? ETIQUETA : '', w = s ? t.mede(s) + 8 : 0, a = Math.round(meio - (t.mede(TITULO) + (w && w + 5)) / 2); t.escreve(TITULO, a, y + 6, ESC); if (s) { const b = a + t.mede(TITULO) + 5; t.RR(OURO, b, y + 4, w, 11); t.escreve(s, b + 4, y + 6, ESC); } } const antes = r.peixinhos - r.novos; for (let k = 0; k < QUANTOS; k++) { const q = ms - QUANDO - (k - antes) * PASSO, aceso = k < antes || k < r.peixinhos && q > 0; peixao(x + 14 + (k + (3 - QUANTOS) / 2) * 34, y + 19 - (aceso && k >= antes && !quieto && q < 200 ? Math.round(4 * Math.sin(q / 200 * Math.PI)) : 0), aceso); }
    let Y = y + 39; for (const [s, cor, marca] of linhas) { const w = t.mede(s), m = marca ? t.mede('recorde') + 6 : 0, a = Math.round(meio - (w + (m && m + 5)) / 2); t.escreve(s, a, Y, cor); if (m) { t.RR(VINHO, a + w + 5, Y - 2, m, 11); t.escreve('recorde', a + w + 8, Y, OSSO); } Y += 12; }
    if (nivel) { const s = `${nivel.nome} ${nivel.n}`, w = t.mede(nivel.nome + ' 10') + 5; t.escreve(s, x + 8, Y + 1, nivel.sobe ? VINHO : ESC); t.R(AZUL, x + 8 + w, Y + 1, 108 - w, 7); t.R('#c9cfc2', x + 9 + w, Y + 2, 106 - w, 5); t.R('#d79a3f', x + 9 + w, Y + 2, Math.round((106 - w) * nivel.u), 5); }
    window.Fim?.faixa(x, y + A - fa, 124, ms - QUANDO - r.novos * PASSO);
    const areas = {}; this.botoes('quarto').forEach(([k, l, forte], i) => { const X = (L ? L.xB : x) + i * 63; t.RR(AZUL, X, yB, 61, h); t.RR(forte ? VINHO : OSSO, X + 1, yB + 1, 59, h - 2); l.forEach((s, j) => t.escreve(s, Math.round(X + 30 - t.mede(s) / 2), yB + (h >> 1) - (l.length > 1 ? 9 : 4) + j * 10, forte ? OSSO : ESC)); areas[k] = [X, yB, 61, h]; });
    return { ...L, x, painel: [x, y, 124, A + 1], xF: L ? L.xF : larga ? x - 3 : 0, yF, larg: G || larga ? 130 : W, areas };
  },
 
  fala() { return this.fim?.acabou ? ULTIMA : null; },
 
  contou() { const n = this.fim ? this.fim.novos : 0; return n ? QUANDO + n * PASSO : 0; },
 
  botoes(sair) { const s = !!this.fim?.segue; return [['novo', ['De novo'], !s], [sair, this.segundo(), s]]; },
  segundo: () => window.Fase.fim?.segue ? ['Próxima'] : ['Voltar ao', 'quarto'],
 
  vai() { const r = this.fim; if (!r?.segue) return false; const onde = `../${FASES[r.segue - 1].jogo}/?fase=${r.segue}`; window.Passagem ? Passagem.vai(onde) : location.href = onde; return true; },
};
})();
