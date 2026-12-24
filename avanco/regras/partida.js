(function (raiz) {
 
 
const RONROM = {
  jogos: { 'a-pata': { horas: .5, alvo: 5 }, 'caixa-em-caixa': { horas: .6, alvo: 18 }, 'na-unha': { horas: .9, alvo: 1500 }, 'quebra-tudo': { horas: 1, alvo: 45 }, cade: { horas: 1.1, alvo: null } },
  cheias: 3, vez: [1.5, 1], 
  capricho: .5, minimo: 10,
};
 
 
function ronromDaPartida(jogo, { taxa, marca = 0, antes = 0 }) {
  const j = RONROM.jogos[jogo]; if (!j || !(taxa > 0)) return 0; const u = j.alvo ? Math.max(0, Math.min(1, marca / j.alvo)) : .5;
  return Math.max(RONROM.minimo, Math.round(taxa * j.horas * RONROM.vez[antes < RONROM.cheias ? 0 : 1] * (1 + RONROM.capricho * u)));
}
const api = { RONROM, ronromDaPartida };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
