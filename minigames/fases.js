(raiz => {
const BLOCOS = ['quarto', 'cozinha', 'varanda', 'banheiro', 'lavanderia'], POR_BLOCO = 8, CHAVE = 'jogo-trilha';
const NOMES = { 'a-pata': 'A Pata', 'quebra-tudo': 'Quebra-tudo', 'na-unha': 'Na Unha', 'caixa-em-caixa': 'Caixa em caixa', cade: 'Cadê?' };
const mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.'); 
 
const FALTA = {
  pegou: v => `pegar ${v}`, vazios: () => 'sem erro', total: v => `${v} ao todo`, maiorQ: v => `${v} seguidos`, sustos: v => v ? `só ${v} susto` : 'sem susto', novelos: v => `${v} novelos`, outros: v => v > 1 ? `só ${v} outros brinquedos` : 'só 1 outro brinquedo',
  placar: v => `fazer ${mil(v)}`, trinca: v => `${v} vezes`, ninhada: v => `${v} vezes`, metros: v => `${v} metros`, inteiro: () => '30 metros', rasgou: v => `rasgar ${v}`, molhou: () => 'sem água',
  n: v => `${v} caixas`, encaixes: v => `${v} caixas no meio`, seguidos: v => `${v} seguidas`, erros: v => v ? `só ${v} ${v > 1 ? 'erros' : 'erro'}` : 'sem erro', ajudas: () => 'sem ajuda',
  alto: v => ({ 60: 'a estante', 140: 'a cortina', 226: 'o forro', 246: 'o sótão', 318: 'o telhado', 400: 'os prédios', 620: 'as nuvens' })[v],
};
 
const varios = (um, dois = um) => d => d > 1 ? `Faltam ${mil(d)} ${dois}` : `Faltou 1 ${um}`, amais = (um, dois) => d => `${d} ${d > 1 ? dois : um} a mais`;
const FALTOU = {
  pegou: d => `Faltou pegar ${d}`, total: d => `Faltou quebrar ${d}`, rasgou: d => `Faltou rasgar ${d}`, maiorQ: varios('seguido', 'seguidos'), novelos: varios('novelo', 'novelos'), placar: varios('ponto', 'pontos'), trinca: varios('vez', 'vezes'), ninhada: varios('vez', 'vezes'), metros: varios('metro', 'metros'),
  n: varios('caixa', 'caixas'), encaixes: varios('no meio'), seguidos: varios('seguida', 'seguidas'), erros: amais('erro', 'erros'), sustos: amais('susto', 'sustos'), outros: amais('outro', 'outros'), ajudas: amais('ajuda', 'ajudas'), vazios: amais('erro', 'erros'),
};
 
const CONTADOR = { total: ['Total', ''], achou: ['Achou', ''], pegou: ['Pegou', ''], maiorQ: ['Seguidos', ''], novelos: ['', 'novelos'], placar: ['', 'pontos'], trinca: ['', 'vezes'], ninhada: ['', 'vezes'], metros: ['', 'metros'], rasgou: ['', 'rasgos'], n: ['', 'caixas'], encaixes: ['', 'no meio'], erros: ['', 'erros'], sustos: ['', 'sustos'], outros: ['', 'outros'], ajudas: ['', 'ajudas'], vazios: ['', 'erros'] };
const MENOS = new Set(['vazios', 'sustos', 'outros', 'molhou', 'erros', 'ajudas']); 
 
const pede = o => Object.entries(o).map(([k, v]) => [k, MENOS.has(k) ? '<=' : '>=', v]);
const CALMA = { comeca: 90, mais: 1.6 }; 
const MENTE = { finge: 1, chega: [2100, 5000] }; 
const P = 'a-pata', Q = 'quebra-tudo', U = 'na-unha', C = 'caixa-em-caixa', K = 'cade';
 
const LISTA = [
 
  [Q, 'Quebre 50 brinquedos.', { nivel: 1, fundo: 'janela' }, [{ total: 50 }, { maiorQ: 25 }, { maiorQ: 70 }]],
  [P, 'Pegue a poeira 4 vezes.', { presa: 'poeira', nivel: 8, chances: 10 }, [{ pegou: 4 }, { pegou: 7 }, { pegou: 10 }]],
  [C, 'Empilhe 4 caixas.', { hora: 'dia', muda: CALMA }, [{ n: 4 }, { n: 12 }, { n: 34 }]],
  [K, 'Ache os 5 esconderijos.', { graus: ['medio'], hora: 'dia' }, [{ achou: 5 }, { erros: 3 }, { erros: 0 }]],
  [U, 'Rasgue 20 brinquedos.', { nivel: 1 }, [{ rasgou: 20 }, { rasgou: 35 }, { rasgou: 53 }]],
  [Q, 'Quebre 20 seguidos.', { nivel: 2, fundo: 'noite' }, [{ maiorQ: 20 }, { maiorQ: 30 }, { maiorQ: 72 }]],
  [K, 'Só o rabo aparece. Ache os 5.', { so: 'rabo', jeito: 'sosias', hora: 'tarde' }, [{ achou: 5 }, { erros: 3 }, { erros: 0 }]],
  [P, 'Poeira no vento. Pegue 7.', { presa: 'poeira', nivel: 6, chances: 10, muda: { vel: 50 } }, [{ pegou: 7 }, { pegou: 8 }, { pegou: 10 }], 1],
 
  [U, 'Rasgue 3 iguais juntos. Faça 2 vezes.', { nivel: 3, tem: { trinca: 10 } }, [{ trinca: 2 }, { trinca: 5 }, { trinca: 10, rasgou: 60 }]],
  [C, 'Chegue à altura da estante.', { hora: 'tarde', muda: CALMA }, [{ alto: 60 }, { alto: 226 }, { alto: 400, encaixes: 18 }]],
  [Q, 'Quebre 60 brinquedos.', { nivel: 3, fundo: 'cozinha' }, [{ total: 60 }, { maiorQ: 30 }, { maiorQ: 65, sustos: 0 }]],
  [P, 'Pegue o cadarço 4 vezes.', { presa: 'cadarco', nivel: 8, chances: 10 }, [{ pegou: 4 }, { pegou: 7 }, { pegou: 10 }]],
  [K, 'Luz apagada. Ache os olhos 5 vezes.', { so: 'olhos', jeito: 'escuro', hora: 'noite' }, [{ achou: 5 }, { erros: 2 }, { erros: 0, ajudas: 0 }]],
  [C, 'Acerte o meio da caixa 3 vezes.', { hora: 'dia', muda: CALMA }, [{ encaixes: 3 }, { encaixes: 6 }, { encaixes: 18 }]],
  [U, 'Faça 300 pontos.', { nivel: 4, tem: { caixa: 1, sache: 1 } }, [{ placar: 300 }, { placar: 600 }, { rasgou: 70, molhou: 0 }]],
  [Q, 'Só peixinhos. Quebre 86.', { nivel: 4, fundo: 'cozinha', so: 'peixe' }, [{ total: 86 }, { maiorQ: 25 }, { maiorQ: 65, sustos: 0 }], 1],
 
  [P, 'Pegue a mariposa 4 vezes.', { presa: 'mariposa', nivel: 7, chances: 10 }, [{ pegou: 4 }, { pegou: 7 }, { pegou: 10 }]],
  [U, 'Rasgue 4 diferentes juntos. Faça 2 vezes.', { nivel: 5, tem: { ninhada: 6 } }, [{ ninhada: 2 }, { ninhada: 4 }, { ninhada: 6, rasgou: 74 }]],
  [K, 'Cada erro, um lugar novo. Ache os 5.', { graus: ['dificil'], jeito: 'muda', hora: 'dia' }, [{ achou: 5 }, { erros: 3 }, { erros: 0 }]],
  [Q, 'Quebre 25 novelos e deixe o resto.', { nivel: 5, fundo: 'telhado', alvo: 'novelo' }, [{ novelos: 25 }, { outros: 5 }, { novelos: 45, outros: 1, sustos: 0 }]],
  [C, 'Empilhe 5 caixas de noite.', { hora: 'noite', muda: CALMA }, [{ n: 5 }, { alto: 246 }, { alto: 400, encaixes: 18 }]],
  [P, 'Pegue o cadarço 6 vezes.', { presa: 'cadarco', nivel: 9, chances: 10 }, [{ pegou: 6 }, { pegou: 8 }, { pegou: 10 }]],
  [U, 'Desenrole 15 metros de papel.', { nivel: 6, tem: { caixa: 1 } }, [{ metros: 15 }, { metros: 21 }, { metros: 27, rasgou: 91, molhou: 0 }]],
  [C, 'Caixas pequenas e com pressa. Empilhe 9.', { hora: 'noite', so: 'pequena', muda: { comeca: 108, mais: 2 } }, [{ n: 9 }, { n: 12 }, { n: 28 }], 1],
 
  [Q, 'Quebre 70 brinquedos.', { nivel: 6, fundo: 'janela' }, [{ total: 70 }, { maiorQ: 25 }, { maiorQ: 70, sustos: 0 }]],
  [P, 'Pegue a poeira 5 vezes.', { presa: 'poeira', nivel: 9, chances: 10 }, [{ pegou: 5 }, { pegou: 8 }, { pegou: 10 }]],
  [C, 'Acerte o meio da caixa 2 vezes.', { hora: 'tarde', muda: CALMA }, [{ encaixes: 2 }, { encaixes: 5 }, { encaixes: 19 }]],
  [U, 'Faça 700 pontos.', { nivel: 7, tem: { caixa: 1, sache: 1 } }, [{ placar: 700 }, { placar: 1100 }, { rasgou: 94, molhou: 0 }]],
  [K, 'Tudo parece gato. Ache os 5.', { graus: ['medio'], jeito: 'sosias', hora: 'dia' }, [{ achou: 5 }, { erros: 4 }, { erros: 0 }]],
  [Q, 'Cheio de cactos. Quebre 45.', { nivel: 7, fundo: 'noite', cactos: 26 }, [{ total: 45 }, { sustos: 1 }, { maiorQ: 60, sustos: 0 }]],
  [P, 'Pegue a mariposa 6 vezes.', { presa: 'mariposa', nivel: 9, chances: 10 }, [{ pegou: 6 }, { pegou: 8 }, { pegou: 10 }]],
  [K, 'Ache os 5 no banheiro.', { comodo: 'banheiro', hora: 'noite' }, [{ achou: 5 }, { erros: 3 }, { erros: 0, ajudas: 0 }], 1],
 
  [C, 'Empilhe 6 caixas.', { hora: 'dia', muda: CALMA }, [{ n: 6 }, { alto: 226 }, { alto: 400, encaixes: 18 }]],
  [Q, 'Quebre 75 brinquedos no quintal.', { nivel: 8, fundo: 'quintal' }, [{ total: 75 }, { maiorQ: 25 }, { maiorQ: 75, sustos: 0 }]],
  [K, 'Espia e some. Ache os 5.', { graus: ['dificil'], jeito: 'espia', hora: 'noite' }, [{ achou: 5 }, { erros: 3 }, { erros: 0 }]],
  [P, 'Cadarço mentiroso. Pegue 6.', { presa: 'cadarco', nivel: 9, chances: 10, muda: MENTE }, [{ pegou: 6 }, { pegou: 8 }, { pegou: 10 }]],
  [U, 'Rasgue 70 brinquedos.', { nivel: 8 }, [{ rasgou: 70 }, { rasgou: 75 }, { rasgou: 107, molhou: 0 }]],
  [C, 'Chegue à altura da estante de noite.', { hora: 'noite', muda: { comeca: 95, mais: 1.6 } }, [{ alto: 60 }, { alto: 246 }, { alto: 400, encaixes: 18 }]],
  [Q, 'Quebre 96 brinquedos no telhado.', { nivel: 9, fundo: 'telhado' }, [{ total: 96 }, { maiorQ: 25 }, { maiorQ: 80 }]],
  [U, 'Dia de roupa. Rasgue 70 meias.', { nivel: 8, so: 'meia' }, [{ rasgou: 70 }, { rasgou: 80 }, { rasgou: 108, molhou: 0 }], 1],
];
const FASES = LISTA.map(([jogo, meta, ajuste, peixes, especial], i) => ({ n: i + 1, comodo: BLOCOS[Math.floor(i / POR_BLOCO)], jogo, nome: NOMES[jogo], meta, especial: !!especial, ajuste, peixes: peixes.map(quer => ({ quer: pede(quer) })) }));

 
const medidas = (jogo, e) => ({
  'a-pata': () => ({ pegou: e.pegou, vazios: e.vazios }), 'quebra-tudo': () => ({ total: e.total, maiorQ: e.maior, sustos: e.sustos, novelos: e.conta?.novelo, outros: e.outros }),
  'na-unha': () => ({ placar: e.placar, trinca: e.nomes.trinca, ninhada: e.nomes.ninhada, metros: e.metros, inteiro: e.inteiro ? 1 : 0, rasgou: e.rasgou, molhou: e.molhou }),
  'caixa-em-caixa': () => ({ n: e.n, alto: e.alto, encaixes: e.encaixes, seguidos: e.maior }), cade: () => ({ achou: e.achou, erros: e.erros, ajudas: e.ajudas }),
})[jogo]();
const cumpre = (r, [k, op, v]) => { const x = Number(r && r[k]); return Number.isFinite(x) && (op === '<=' ? x <= v : x >= v); };
 
const pendente = (peixe, r) => peixe.quer.find(q => MENOS.has(q[0]) && !cumpre(r, q)) || peixe.quer.find(q => !cumpre(r, q));
const falhou = (peixe, r) => { const c = pendente(peixe, r); return c ? FALTA[c[0]] ? FALTA[c[0]](c[2]) : 'a meta' : null; };

const faltou = (peixe, r) => { const c = pendente(peixe, r); if (!c) return null; const [k, , v] = c, d = Math.abs(v - (Number(r && r[k]) || 0)), zero = MENOS.has(k) && !v; return FALTOU[k] && !zero ? FALTOU[k](d) : 'Meta: ' + falhou(peixe, r); };

 
 
function passo(f, r, tem = 0) {
  const menos = q => MENOS.has(q[0]), diz = (q, acesos, mira, perdeu = false) => ({ acesos, mira, qual: q[0], n: Number(r[q[0]]) || 0, de: q[2], perdeu }); let acesos = 0; for (const p of f.peixes) { if (p.quer.some(menos) || falhou(p, r)) break; acesos++; }
  if (tem > 0 && tem < 3) { acesos = Math.max(tem, acesos); if (acesos < 3 && !falhou(f.peixes[acesos], r)) { const i = f.peixes.findIndex(p => falhou(p, r)); if (i >= 0 && i < acesos) { const q = pendente(f.peixes[i], r); return diz(q, acesos, i, menos(q)); } } }
  let vale = null, dono = 0; for (let i = acesos; i < 3 && f.peixes[i]; i++) { const p = f.peixes[i]; 
    const estourou = p.quer.find(q => menos(q) && !cumpre(r, q)); if (estourou) return vale ? diz(vale, acesos, dono) : diz(estourou, acesos, i, true); const c = p.quer.find(q => !cumpre(r, q)); if (c) return diz(c, acesos, i); const v = p.quer.find(menos); if (v) { vale = v; dono = i; }
  } return vale ? diz(vale, acesos, dono) : { acesos, mira: null, qual: null, n: 0, de: 0, perdeu: false };
}
 
const conta = (um, dois) => n => `${mil(n)} ${n === 1 ? um : dois}`, FEZ = {
  pegou: (n, e) => `Pegou ${n} de ${e.chances}`, total: (n, e) => `Quebrou ${n} de ${e.de}`, achou: n => `Achou os ${n}`, alto: (n, e) => `Altura: ${e.lugar}`, maiorQ: conta('seguido', 'seguidos'), novelos: conta('novelo', 'novelos'), placar: conta('ponto', 'pontos'), trinca: conta('vez', 'vezes'), ninhada: conta('vez', 'vezes'),
  metros: conta('metro', 'metros'), rasgou: (n, e, f) => conta(...(f.ajuste.so === 'meia' ? ['meia', 'meias'] : ['brinquedo', 'brinquedos']))(n), n: conta('caixa', 'caixas'), encaixes: n => `${n} no meio`, seguidos: n => n > 1 ? `${n} seguidas no meio` : `${n} no meio`,
}, fez = (f, e) => { const [k] = f.peixes[0].quer.find(([q]) => FEZ[q]) || ['achou']; return [k, FEZ[k](Number(medidas(f.jogo, e)[k]) || 0, e, f)]; };
const maiuscula = s => s[0].toUpperCase() + s.slice(1);
function texto(p, f, mede, cabe) { 
  if (!p.qual) return 'Três peixinhos!'; if (p.qual === 'alto') return 'Até ' + FALTA.alto(p.de); const [a, b0] = CONTADOR[p.qual] || ['', ''], b = p.qual === 'rasgou' && f.ajuste.so === 'meia' ? 'meias' : b0, um = p.n === 1 ? b.replace(/s$/, '') : b; if (p.perdeu && p.qual === 'molhou') return 'Molhou'; if (p.perdeu) return `${p.n} ${um}`; if (p.qual === 'maiorQ') return `Seguidos: ${p.n}`; if (MENOS.has(p.qual) && !p.de) return maiuscula(FALTA[p.qual](0));
  const conta = n => `${mil(n)} de ${mil(p.de)}`, cheio = n => [a, conta(n), p.de === 1 && MENOS.has(p.qual) ? b.replace(/s$/, '') : b].filter(Boolean).join(' '); return mede(cheio(p.de)) <= cabe ? cheio(p.n) : conta(p.n);
}

function Trilha({ guardado, passou = () => false } = {}) { 
  let g = guardado; if (typeof g === 'string') try { g = JSON.parse(g); } catch { g = null; }
 
  const e = { v: 1, peixes: {} }; if (g && g.v === 1 && g.peixes && typeof g.peixes === 'object') for (const f of FASES) { const k = g.peixes[f.n]; if (Number.isFinite(k) && k > 0) e.peixes[f.n] = Math.min(3, Math.floor(k)); }
  const fase = n => FASES[n - 1], peixinhos = n => e.peixes[n] || 0;
  const aberta = (n, abertos = ['quarto']) => { const f = fase(n); return !!f && (f.comodo === 'quarto' || [...abertos].includes(f.comodo) || passou(n)) && (n === 1 || peixinhos(n) > 0 || peixinhos(n - 1) > 0); };
  return {
    e, peixinhos, aberta, total: () => Object.values(e.peixes).reduce((a, b) => a + b, 0), texto: () => JSON.stringify(e),
    proxima: abertos => { const f = FASES.find(f => !peixinhos(f.n) && aberta(f.n, abertos)); return f ? f.n : null; }, 
 
    oferece(abertos) { const f = FASES.find(f => peixinhos(f.n) < 3 && aberta(f.n, abertos)); return this.proxima(abertos) || (f ? f.n : FASES.every(f => peixinhos(f.n) > 2) ? FASES.length : null); },
    termina(n, resultado) { 
      const f = fase(n); if (!f) return { agora: 0, peixinhos: 0, novos: 0, falta: null, faltou: null }; const antes = peixinhos(n), nao = f.peixes.map(p => falhou(p, resultado)); let agora = nao.findIndex(Boolean); if (agora < 0) agora = 3;
      const fica = Math.max(antes, agora); if (fica) e.peixes[n] = fica; return { agora, peixinhos: fica, novos: fica - antes, falta: fica > 2 ? null : nao[fica] || nao.find(Boolean), faltou: fica > 2 ? null : faltou(f.peixes[nao[fica] ? fica : nao.findIndex(Boolean)], resultado) };
    },
  };
}
 
function abertosDe(texto) { let g = null; try { g = JSON.parse(texto); } catch { } const a = g && (g.abertos || g.comodos || g), l = Array.isArray(a) ? a : a && typeof a === 'object' ? Object.keys(a).filter(k => a[k]) : []; return BLOCOS.filter(c => c === 'quarto' || l.includes(c)); }
 
function passouDe(texto) { let g = null; try { g = JSON.parse(texto); } catch { } const ate = g && g.v === 1 && Number.isFinite(g.ate) ? g.ate : 0; return n => n <= ate; }
const api = { passouDe, FASES, Trilha, BLOCOS, POR_BLOCO, CHAVE, NOMES, FALTA, FALTOU, MENOS, medidas, passo, texto, fez, maiuscula, cumpre, pendente, abertosDe, mil };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, { Fases: api, FASES, Trilha });
})(typeof window === 'undefined' ? globalThis : window);
