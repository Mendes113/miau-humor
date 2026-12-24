(function (raiz) {
const node = typeof require === 'function', { FASES, FALTA, FALTOU, MENOS, BLOCOS, cumpre, maiuscula } = node ? require('../../minigames/fases.js') : raiz.Fases;
 
const DIA = { nivel: 30, paga: 120, descanso: 40 };
 
 
const DURAS = {
  1: [{ maiorQ: 65 }, 'Quebre 65 seguidos.'], 2: [{ pegou: 11 }, 'Poeira esperta. Pegue 11 de 12.', { chances: 12 }], 3: [{ n: 31 }, 'Empilhe 31 caixas.'], 4: [{ erros: 0, ajudas: 0 }, 'Ache os 5. Sem erro nem ajuda.', { graus: ['facil', 'medio'] }], 5: [{ rasgou: 50 }, 'Rasgue 50 brinquedos.'],
  6: [{ maiorQ: 60, sustos: 0 }, 'Quebre 60 seguidos, sem susto.'], 7: [{ erros: 0 }, 'Só o rabo aparece. Sem erro.', { jeito: '' }], 8: [{ pegou: 11 }, 'Poeira no vento. Pegue 11 de 12.', { chances: 12 }],
  9: [{ trinca: 10 }, '3 iguais juntos, 10 vezes.'], 10: [{ n: 32 }, 'Empilhe 32 caixas.'], 11: [{ maiorQ: 60, sustos: 0 }, 'Quebre 60 seguidos, sem susto.'], 12: [{ pegou: 11 }, 'Cadarço esperto. Pegue 11 de 12.', { chances: 12 }], 13: [{ erros: 0 }, 'Com luz, e ele some. Sem erro.', { jeito: 'espia' }],
  14: [{ seguidos: 4 }, 'Acerte o meio 4 vezes seguidas.'], 15: [{ rasgou: 67, molhou: 0 }, 'Rasgue 67, sem água.'], 16: [{ maiorQ: 60, sustos: 0 }, 'Só peixinhos. 60 seguidos, sem susto.'],
  17: [{ pegou: 11 }, 'Mariposa esperta. Pegue 11 de 12.', { chances: 12 }], 18: [{ ninhada: 5, rasgou: 72 }, '4 diferentes juntos, 5 vezes. E rasgue 72.'], 19: [{ erros: 0 }, 'Cada erro, um lugar novo. Sem erro.', { graus: ['medio', 'dificil'] }], 20: [{ novelos: 49, outros: 1 }, '49 novelos, e só 1 outro brinquedo.'],
  21: [{ alto: 400, encaixes: 17 }, 'Até os prédios, com 17 caixas no meio.'], 22: [{ pegou: 11 }, 'Cadarço esperto. Pegue 11 de 12.', { chances: 12 }], 23: [{ rasgou: 87, molhou: 0 }, 'Rasgue 87, sem água.'], 24: [{ n: 25 }, 'Caixas pequenas. Empilhe 25.'],
  25: [{ maiorQ: 60, sustos: 0 }, 'Quebre 60 seguidos, sem susto.'], 26: [{ pegou: 11 }, 'Poeira esperta. Pegue 11 de 12.', { chances: 12 }], 27: [{ encaixes: 17 }, 'Acerte o meio da caixa 17 vezes.'], 28: [{ placar: 1250, rasgou: 90 }, 'Faça 1.250 pontos e rasgue 90.'], 29: [{ erros: 0 }, 'Tudo parece gato. Sem erro.', { graus: ['facil', 'medio'] }],
  30: [{ total: 100, sustos: 0 }, 'Com cactos. Quebre 100, sem susto.'], 31: [{ pegou: 11 }, 'Mariposa esperta. Pegue 11 de 12.', { chances: 12 }], 32: [{ erros: 0 }, 'Os 5 no banheiro. Sem erro.'],
  33: [{ alto: 400, seguidos: 4 }, 'Até os prédios, com 4 seguidas no meio.'], 34: [{ maiorQ: 60, sustos: 0 }, 'No quintal, 60 seguidos, sem susto.'], 35: [{ erros: 0 }, 'Espia e some. Sem erro.', { graus: ['medio'] }], 36: [{ pegou: 11 }, 'Cadarço mentiroso. 11 de 12.', { chances: 12 }], 37: [{ rasgou: 103, molhou: 0 }, 'Rasgue 103, sem água.'],
  38: [{ alto: 400, encaixes: 15 }, 'Até os prédios, com 15 caixas no meio.'], 39: [{ maiorQ: 65 }, 'No telhado, 65 seguidos.'], 40: [{ rasgou: 105, molhou: 0 }, 'Dia de roupa. Rasgue 105 meias, sem água.'],
};
 
 
const MEIO = {
  1: [{ maiorQ: 40 }, 'Quebre 40 seguidos.'], 2: [{ pegou: 9 }, 'Pegue a poeira 9 vezes.'], 3: [{ n: 22 }, 'Empilhe 22 caixas.'], 4: [{ erros: 1 }, 'Ache os 5, com só 1 erro.'], 5: [{ rasgou: 44 }, 'Rasgue 44 brinquedos.'],
  6: [{ maiorQ: 40 }, 'Quebre 40 seguidos.'], 7: [{ erros: 2 }, 'Só o rabo aparece. Só 2 erros.'], 8: [{ pegou: 9 }, 'Poeira no vento. Pegue 9.'],
  9: [{ trinca: 8 }, '3 iguais juntos, 8 vezes.'], 10: [{ alto: 318 }, 'Chegue à altura do telhado.'], 11: [{ maiorQ: 40 }, 'Quebre 40 seguidos.'], 12: [{ pegou: 9 }, 'Pegue o cadarço 9 vezes.'], 13: [{ erros: 1 }, 'Luz apagada. Só 1 erro.'],
  14: [{ encaixes: 9 }, 'Acerte o meio da caixa 9 vezes.'], 15: [{ rasgou: 58 }, 'Rasgue 58 brinquedos.'], 16: [{ maiorQ: 40 }, 'Só peixinhos. Quebre 40 seguidos.'],
  17: [{ pegou: 9 }, 'Pegue a mariposa 9 vezes.'], 18: [{ rasgou: 60 }, 'Rasgue 60 brinquedos.'], 19: [{ erros: 2 }, 'Cada erro, um lugar novo. Só 2 erros.'], 20: [{ novelos: 40, outros: 3 }, '40 novelos, e só 3 outros brinquedos.'],
  21: [{ alto: 318 }, 'De noite, até a altura do telhado.'], 22: [{ pegou: 9 }, 'Pegue o cadarço 9 vezes.'], 23: [{ rasgou: 75 }, 'Rasgue 75 brinquedos.'], 24: [{ n: 16 }, 'Caixas pequenas. Empilhe 16.'],
  25: [{ maiorQ: 40 }, 'Quebre 40 seguidos.'], 26: [{ pegou: 9 }, 'Pegue a poeira 9 vezes.'], 27: [{ encaixes: 9 }, 'Acerte o meio da caixa 9 vezes.'], 28: [{ rasgou: 76 }, 'Rasgue 76 brinquedos.'], 29: [{ erros: 2 }, 'Tudo parece gato. Só 2 erros.'],
  30: [{ maiorQ: 32 }, 'Com cactos. Quebre 32 seguidos.'], 31: [{ pegou: 9 }, 'Pegue a mariposa 9 vezes.'], 32: [{ erros: 1 }, 'Os 5 no banheiro. Só 1 erro.'],
  33: [{ alto: 318 }, 'Chegue à altura do telhado.'], 34: [{ maiorQ: 35 }, 'No quintal, 35 seguidos.'], 35: [{ erros: 2 }, 'Espia e some. Só 2 erros.'], 36: [{ pegou: 8 }, 'Cadarço mentiroso. Pegue 8.'], 37: [{ rasgou: 88 }, 'Rasgue 88 brinquedos.'],
  38: [{ alto: 318 }, 'De noite, até a altura do telhado.'], 39: [{ maiorQ: 35 }, 'No telhado, 35 seguidos.'], 40: [{ rasgou: 90 }, 'Dia de roupa. Rasgue 90 meias.'],
};
 
const FALAS = { escolheu: ['Escolhi uma para você. De nada.', 'Hoje é esta. Pensei muito nisso.', 'Esta eu faço dormindo. E você?', 'Apontei com a pata. É esta.', 'Tinha outra melhor. Fica esta.'], feita: ['Fez. Vou escolher uma pior.', 'Essa eu achei que não ia.', 'Passou. Eu vi com um olho só.', 'Certo. Não conte aos outros.'] };
const inteiro = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0, pede = o => Object.entries(o).map(([k, v]) => [k, MENOS.has(k) ? '<=' : '>=', v]);
 
function querDe(n, k) { if (k > 1) return pede((k > 2 ? DURAS : MEIO)[n][0]); const m = new Map(); for (const p of FASES[n - 1].peixes.slice(0, k + 1)) for (const q of p.quer) m.set(q[0], q); return [...m.values()]; }
const nome = ([k, , v]) => FALTA[k] ? (k === 'alto' ? 'até ' : '') + FALTA[k](v) : '', metaDe = (n, k) => k > 1 ? (k > 2 ? DURAS : MEIO)[n][1] : k ? maiuscula(querDe(n, k).map(nome).filter(Boolean).join(', ')) + '.' : FASES[n - 1].meta;
 
const faltouDe = (q, r) => { const [k, , v] = q, d = Math.abs(v - (Number(r && r[k]) || 0)); return FALTOU[k] && !(MENOS.has(k) && !v) ? FALTOU[k](d) : 'Meta: ' + (FALTA[k] ? FALTA[k](v) : 'achar os 5'); };

function FaseDoDia({ guardado = null } = {}) {
  const g = guardado && typeof guardado === 'object' && guardado.v === 1 ? guardado : {}, vis = g.vistas && typeof g.vistas === 'object' && !Array.isArray(g.vistas) ? g.vistas : {}, vale = n => Number.isInteger(n) && n >= 1 && n <= FASES.length;
 
  const e = { ...g, v: 1, dia: inteiro(g.dia), n: vale(g.n) ? g.n : null, k: Math.min(3, inteiro(g.k)), feita: g.feita === true && vale(g.n), deve: Math.min(DIA.paga * 2, inteiro(g.deve)), vistas: Object.fromEntries(Object.entries(vis).filter(([n, d]) => vale(+n) && inteiro(d)).map(([n, d]) => [n, inteiro(d)])) };
  const quer = () => querDe(e.n, e.k);
  return { e,
 
 
    escolhe({ dia, nivel, comodos = ['quarto'], peixinhos }, sorte = Math.random) {
      dia = inteiro(dia); if (!dia || !(nivel >= DIA.nivel) || !FASES.some(f => peixinhos(f.n) > 0)) return false;
      if (e.n && dia <= e.dia) { if (dia >= e.dia - 1) return false; e.dia = dia; for (const n in e.vistas) e.vistas[n] = Math.min(e.vistas[n], dia); return true; } 
      const livres = FASES.filter(f => [...comodos].includes(f.comodo) && !(dia - e.vistas[f.n] < DIA.descanso)), era = e.n && FASES[e.n - 1].jogo, outras = livres.filter(f => f.jogo !== era), l = outras.length ? outras : livres; 
      const f = l[Math.min(l.length - 1, Math.floor(sorte() * l.length))]; if (!f) { if (!e.n) return false; e.n = null; e.feita = false; return true; } 
      Object.assign(e, { dia, n: f.n, k: Math.min(3, inteiro(peixinhos(f.n))), feita: false }); e.vistas[f.n] = dia; return true;
    },
 
    hoje: () => e.n ? { n: e.n, jogo: FASES[e.n - 1].jogo, nome: FASES[e.n - 1].nome, comodo: FASES[e.n - 1].comodo, meta: metaDe(e.n, e.k), dura: e.k > 1, feita: e.feita, paga: DIA.paga, diz: (l => l[e.dia % l.length])(FALAS[e.feita ? 'feita' : 'escolheu']) } : null,
 
    fase: () => e.n ? { ...FASES[e.n - 1], meta: metaDe(e.n, e.k), ajuste: { ...FASES[e.n - 1].ajuste, ...(e.k > 2 && DURAS[e.n][2]) }, peixes: [{ quer: quer() }], doDia: true } : null,
 
    termina(n, resultado) { if (!e.n || n !== e.n) return null; const l = quer().filter(q => !cumpre(resultado, q)), nao = l.find(q => MENOS.has(q[0])) || l[0], agora = !nao && !e.feita; if (agora) { e.feita = true; e.deve += DIA.paga; } return { feita: e.feita, ganhou: agora ? DIA.paga : 0, faltou: nao ? faltouDe(nao, resultado) : null }; },
    recebe() { const n = e.deve; e.deve = 0; return n; }, 
  };
}
const api = { FaseDoDia, DIA, DURAS, MEIO, FALAS_DIA: FALAS, querDe, metaDe };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
