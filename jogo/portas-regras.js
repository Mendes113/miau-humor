const PORTAS = {
  COZINHA: { servico: 138, fim: 266, para: 71 }, 
  FORA: 1 / 3, 
  MUDA: 1 / 3, 
  AUSENTE: 15e3, 
  FICA: 45e3, 
  PEDE: { primeiro: 40e3, fechou: 12e3, doOutroLado: 5e3, espaco: 120e3, teto: 3, 
    olhaPorta: 1800, olhaVoce: 1500, espera: 9e3, arranha: 3400, depois: 5e3, foraDaTela: 20e3, mia: 7e3 }, 
  RISCOS: 5, 
  ESPIA: 9e3, 
  GIRA: 380, 
  FUGA: { sai: 6e3, volta: 3 * 60e3, some: 900 }, 
  ARRANHA_QUADRO: null, 
};
 
const FALAS_DAS_PORTAS = {
  fechada: ['Essa porta. Abre.', 'Fechada por quê? Eu moro aqui.', 'Não é urgente. É só agora.'],
  pronta: ['Essa já pode abrir. Eu conferi.', 'Tem um cômodo aí. Eu ouvi.'],
  servico: ['Tem cheiro de vizinha ali fora.', 'O corredor é logo ali. Só olho.'],
  abriu: ['Demorou. Mas abriu.', 'Era só isso.'],
  tocou: ['Eu já ia voltar. Quase.'], chamou: ['Ouvi meu nome. Vim conferir.'], sache: ['Sachê? O corredor pode esperar.'],
  sozinho: ['Fui ver o tapete da vizinha. É bom.'],
};
 
function GavetaDasPortas({ le, poe }) {
  let e = { v: 1, fechadas: {}, riscos: {}, fuga: null }; try { const g = JSON.parse(le('jogo-portas')); if (g && g.v === 1) e = { ...e, ...g, fechadas: { ...g.fechadas }, riscos: { ...g.riscos } }; } catch { }
  const guarda = () => poe('jogo-portas', JSON.stringify(e)), par = (a, b) => [a, b].join('|');
  return { e, par, fechada: (a, b) => !!e.fechadas[par(a, b)], riscos: p => e.riscos[p] || 0,
    muda(a, b, fecha) { if (fecha) e.fechadas[par(a, b)] = 1; else delete e.fechadas[par(a, b)]; guarda(); },
 
    risca(p) { e.riscos[p] = Math.min(PORTAS.RISCOS, (e.riscos[p] || 0) + 1); if (le('jogo-portas')) guarda(); },
    foge(agora, quem) { e.fuga = agora; e.quem = quem; guarda(); }, voltou() { if (e.fuga) { e.fuga = null; guarda(); } } };
}
