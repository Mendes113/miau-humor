(raiz => {
const base = raiz.GATOS_NOVOS.preto.cor, some = new Set(['creme', 'branco']);
for (const { id, cor } of raiz.CORES.preto) { const s = some.has(id); cor.i = s ? cor.O : cor.h || base.h; cor.I = s ? cor.D : cor.q || base.q; }
 
 
const FORMAS = [['#......', '##...##', '..###..'], ['......#', '##...##', '..###..'], ['.####.........####.', '##..##.......##..##']], PONTA = 18;
const cabe = (l, y, x, f) => f.every((r, j) => [...r].every((c, i) => (l[y + j]?.[x + i] === 'h') === (c === '#')));
const troca = linhas => {
  let r = null;
  for (let y = 0; y < linhas.length - 1; y++) for (let x = linhas[y + 1].indexOf('hh'); x >= 0; x = linhas[y + 1].indexOf('hh', x + 1)) {
    const f = FORMAS.findIndex(f => cabe(linhas, y, x, f)); if (f < 0) continue;
    r ||= linhas.map(l => [...l]); FORMAS[f].forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') r[y + j][x + i] = 'i'; }));
    if (!f && linhas[y][x + PONTA] === 'h') r[y][x + PONTA] = 'i';
  }
  return r ? r.map(l => l.join('')) : linhas;
};
const claro = g => g.id === 'preto' && raiz.CORES.preto.some(c => some.has(c.id) && c.cor.m === g.cor.m);
raiz.olhoFechado = (gato, linhas) => claro(gato) ? troca(linhas) : linhas;
if (!raiz.monta.olhoFechado) {
  const antes = raiz.monta; raiz.monta = (E, ...resto) => {
    const g = antes(E, ...resto); if (E.desenho !== 'preto' || !some.has(E.cor)) return g;
    const quadros = {}; for (const n in g.quadros) { const q = g.quadros[n]; quadros[n] = { ...q, linhas: troca(q.linhas) }; } return { ...g, quadros };
  }; raiz.monta.olhoFechado = true;
}
})(typeof window === 'undefined' ? globalThis : window);
