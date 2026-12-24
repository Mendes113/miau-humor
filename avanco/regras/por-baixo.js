(function (raiz) {
const POR_BLOCO = 8, BLOCOS = 5, inteiro = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
function PorBaixo({ guardado = null } = {}) {
  const g = guardado && typeof guardado === 'object' && guardado.v === 1 ? guardado : {}, e = { ...g, v: 1, ate: Math.min(BLOCOS * POR_BLOCO, inteiro(g.ate)), dia: inteiro(g.dia), viu: inteiro(g.viu) }; 
  return { e, passou: n => n <= e.ate, viu(n) { e.viu = Math.max(e.viu, inteiro(n)); },
 
    passa({ dia, comodos = 1, peixinhos }) {
      const fim = Math.max(1, inteiro(comodos)) * POR_BLOCO, n = Math.max(fim, e.ate) + 1; if (!dia || e.dia === dia || n > Math.min(fim + POR_BLOCO, BLOCOS * POR_BLOCO)) return null;
      for (let i = 1; i < n; i++) if (!peixinhos(i)) return null; e.ate = n; e.dia = dia; return n; } };
}
const api = { PorBaixo };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
