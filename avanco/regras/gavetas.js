(function (raiz) {
const node = typeof require === 'function', { Confianca, veteranoDe } = node ? require('./confianca.js') : raiz.CONFIANCA, { Comodos } = node ? require('./comodos.js') : raiz, { Pedidos } = node ? require('./pedidos.js') : raiz, { Trilha } = node ? require('../../minigames/fases.js') : raiz.Fases, { PorBaixo } = node ? require('./por-baixo.js') : raiz, { FaseDoDia } = node ? require('./fase-do-dia.js') : raiz;
const CHAVES = { conf: 'jogo-confianca', comodos: 'jogo-comodos', pedidos: 'jogo-pedidos', trilha: 'jogo-trilha', baixo: 'jogo-por-baixo', dia: 'jogo-fase-do-dia' }, CONTA = ['encaixes', 'novelos'];
const diaDe = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; }; 
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, inteiro = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
 
function leGaveta(texto) { if (texto === null || texto === undefined || texto === '') return { g: null, como: 'novo' }; let g = null; try { g = JSON.parse(texto); } catch { } if (g && typeof g === 'object' && Number.isFinite(g.v) && g.v > 1) return { g: null, como: 'futuro' }; return g && typeof g === 'object' && g.v === 1 ? { g, como: 'ok' } : { g: null, como: 'estragado' }; }
const fichaDe = f => { f = obj(f); const r = { partidas: inteiro(f.cacadas || f.partidas) }; for (const k of CONTA) if (f[k]) r[k] = inteiro(f[k]); if (f.colecao) r.colecao = Object.fromEntries(Object.entries(obj(f.colecao)).filter(([, n]) => n > 0)); return r; };
function AvancoGuardado({ le, poe, agora, jogos = [], zerou = false }) {
  const json = k => { try { return JSON.parse(le(k)); } catch { return null; } }, texto = {}, onde = { ...CHAVES };
 
  function abre(q) { let r = leGaveta(texto[q] = le(onde[q])); if (r.como === 'futuro') { onde[q] = CHAVES[q] + '-v1'; r = leGaveta(texto[q] = le(onde[q])); } if (r.como === 'estragado') { poe(onde[q] + '-estragado', texto[q]); texto[q] = null; } return r; }
  const G = abre('conf'), fichas = () => Object.fromEntries(jogos.map(j => [j.id, fichaDe(json(j.guardado))]));
  function comeca() { 
    if (zerou) return Confianca({ agora: agora() }); const d = ['rajado', 'meu'].map(g => obj(obj(json('jogo-gato-diario:' + g)).dias)), lista = json('jogo-lista'), flagras = json('jogo-flagras'), v = veteranoDe({ lista, diario: { dias: { ...d[0], ...d[1] } }, flagras, jogos: Object.fromEntries(jogos.map(j => [j.id, json(j.guardado)])) });
    const c = Confianca({ agora: agora(), veterano: v }); for (const k in obj(obj(lista).feitas)) if (lista.feitas[k]) c.e.exigencias[k] = 1; for (const k in obj(obj(flagras).fotos)) c.e.flagras[k] = 1; return c;
  }
  const limpa = e => { e.visto = Number.isFinite(e.visto) && e.visto >= 0 ? Math.floor(e.visto) : null; e.peixes = inteiro(e.peixes); e.fichas = obj(e.fichas); return e; };
  const conf = G.g ? Confianca({ guardado: G.g, agora: agora() }) : comeca(), comodos = Comodos({ guardado: abre('comodos').g }), baixo = PorBaixo ? PorBaixo({ guardado: abre('baixo').g }) : null, trilha = Trilha({ guardado: abre('trilha').g, passou: n => !!baixo && baixo.passou(n) }), dia = FaseDoDia ? FaseDoDia({ guardado: abre('dia').g }) : null; limpa(conf.e); if (!G.g) { conf.e.fichas = fichas(); conf.e.visto = conf.e.veterano > 1 ? 0 : 1; } conf.e.visto ??= conf.nivel();
  let ped = null; const E = { conf: () => conf.e, comodos: () => comodos.e, trilha: () => trilha.e, pedidos: () => ped && ped.e, baixo: () => baixo && baixo.e, dia: () => dia && dia.e };
  function guarda(q) { const e = E[q](); if (!e) return; texto[q] = JSON.stringify(e); poe(onde[q], texto[q]); }
 
  const troca = (e, novo) => { for (const k in e) delete e[k]; Object.assign(e, novo); };
  function atualiza() { for (const [q, faz] of [['conf', g => limpa(Confianca({ guardado: g, agora: agora() }).e)], ['comodos', g => Comodos({ guardado: g }).e], ['trilha', g => Trilha({ guardado: g }).e], ...(baixo ? [['baixo', g => PorBaixo({ guardado: g }).e]] : []), ...(dia ? [['dia', g => FaseDoDia({ guardado: g }).e]] : [])]) { const s = le(onde[q]); if (!s || s === texto[q]) continue; const { g, como } = leGaveta(s); if (como !== 'ok') continue; texto[q] = s; troca(E[q](), faz(g)); } }
  if (!G.g) guarda('conf');
  function soma(tipo, dados) { atualiza(); const r = conf.soma(tipo, dados, agora()); guarda('conf'); return r; }
 
  function contaJogos() {
    atualiza(); const r = [], f = fichas(); let mudou = false; for (const jogo in f) { const antes = conf.e.fichas[jogo] || { partidas: 0 }, depois = f[jogo], vezes = Math.min(50, depois.partidas - antes.partidas); if (vezes > 0) { mudou = true; conf.e.fichas[jogo] = depois; for (let i = 0; i < vezes; i++) conf.soma('partida', { jogo }, agora()); r.push({ jogo, antes, depois, vezes }); } else if (vezes < 0) { mudou = true; conf.e.fichas[jogo] = depois; } }
    const total = trilha.total(), novos = total - conf.e.peixes; if (novos) { mudou = true; conf.e.peixes = total; if (novos > 0) { conf.soma('peixinho', { novos }, agora()); r.push({ peixinhos: novos }); } } if (mudou) guarda('conf'); passa(); return r;
  }
 
  function passa() { if (!baixo) return null; const n = baixo.passa({ dia: diaDe(agora()), comodos: comodos.abertos().length, peixinhos: trilha.peixinhos }); if (n) guarda('baixo'); return n; }
 
  function exigencias(feitas) { let n = 0; for (const id in feitas) if (feitas[id] && !conf.e.exigencias[id]) { conf.soma('exigencia', { id }, agora()); n++; } if (n) guarda('conf'); return n; }
  function pedidos(pode, sorte) { if (!ped) { ped = Pedidos({ guardado: abre('pedidos').g, agora: agora(), pode, sorte }); const faz = ped.cumpre; ped.cumpre = (...a) => { const r = faz(...a); if (r.some(x => x.peixinho)) { atualiza(); if (comodos.ganha(ped.e.dia)) guarda('comodos'); } return r; }; guarda('pedidos'); } return ped; }
  return { conf, comodos, trilha, baixo, dia, passa, soma, guarda, atualiza, contaJogos, exigencias, pedidos, peixinhos: () => comodos.peixinhos(trilha.total()), como: G.como, onde };
}
const api = { AvancoGuardado, CHAVES_AVANCO: CHAVES }; if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
