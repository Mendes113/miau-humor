(function (raiz) {
const TIPO = 'copia-do-gato', MAX = 6e6, NOSSAS = /^(jogo-|pet-(mudo|som|vibra)$|(a-pata|quebra-tudo|na-unha|caixa-em-caixa|cade):)/, FORA = /^jogo-(quarto|passagem|horas)$|-teste$|-exemplo$/;
const nossa = k => NOSSAS.test(k) && !FORA.test(k), soma = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); }, conteudo = d => JSON.stringify(Object.keys(d).sort().map(k => [k, d[k]]));
 
const tudo = G => Object.fromEntries(G.chaves().filter(nossa).map(k => [k, G.le(k)]).filter(([, v]) => typeof v === 'string'));
function guarda(G, { gato, quando, jogo }) { const dados = tudo(G); return JSON.stringify({ tipo: TIPO, v: 1, jogo, gato, quando, soma: soma(conteudo(dados)), dados }, null, 1); }
 
function le(texto, agora = Date.now()) {
  const nao = erro => ({ erro }); if (typeof texto !== 'string' || !texto.trim() || texto.length > MAX) return nao('Esse arquivo não é uma cópia do jogo.');
  let o = null; try { o = JSON.parse(texto); } catch { return nao(texto.includes(TIPO) ? 'Essa cópia veio pela metade.' : 'Esse arquivo não é uma cópia do jogo.'); }
  if (!o || typeof o !== 'object' || o.tipo !== TIPO) return nao('Esse arquivo não é uma cópia do jogo.'); if (o.v !== 1) return nao('Essa cópia é de uma versão mais nova do jogo.');
  const d = o.dados; if (!d || typeof d !== 'object' || Array.isArray(d) || !Number.isFinite(o.quando) || typeof o.gato !== 'string' || !o.gato.trim()) return nao('Essa cópia veio pela metade.');
  if (Object.entries(d).some(([k, v]) => !nossa(k) || typeof v !== 'string') || soma(conteudo(d)) !== o.soma) return nao('Essa cópia foi mexida ou veio pela metade.');
  if (!Object.keys(d).length) return nao('Essa cópia está vazia.'); for (const k in d) if (/^[{[]/.test(d[k]) && !k.endsWith('-estragado')) try { JSON.parse(d[k]); } catch { return nao('Essa cópia foi mexida ou veio pela metade.'); }
  return { gato: o.gato.trim().slice(0, 12), quando: Math.min(o.quando, agora), dados: d };
}
 
function troca(G, dados) { const era = tudo(G), limpa = () => { for (const k of G.chaves().filter(nossa)) G.tira(k); }, poe = d => { for (const k in d) { G.poe(k, d[k]); if (G.le(k) !== d[k]) throw Error('nao guardou ' + k); } }; try { limpa(); poe(dados); return true; } catch { try { limpa(); poe(era); } catch { } return false; } }
const apaga = G => { for (const k of G.chaves().filter(k => (nossa(k) || k === 'jogo-horas') && !k.startsWith('pet-'))) G.tira(k); }; 
const api = { Copia: { guarda, le, troca, apaga, nossa } }; if (typeof module !== 'undefined') module.exports = api.Copia; else Object.assign(raiz, api);
})(this);
