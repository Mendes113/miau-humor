(() => {
const V = '?v=10', AV = '../../avanco/', IDS = ['a-pata', 'quebra-tudo', 'na-unha', 'caixa-em-caixa', 'cade'], JOGOS = IDS.map(id => ({ id, guardado: id + ':rajado' })), BILHETE = 'jogo-partidas', TIGRINHO = { m: '#937a58', d: '#53422f' };
const REGRAS = ['regras/niveis.js', 'regras/confianca.js', 'regras/comodos.js', 'regras/pedidos.js', 'regras/gavetas.js', 'regras/partida.js', 'painel/pecas.js'].map(a => AV + a);
const RON = ['.o.....o.', '.oo...oo.', '.ooooooo.', 'ooooooooo', 'okkoookko', 'ooookoooo', '.ooooooo.', '..ooooo..']; 
const le = k => { try { return localStorage.getItem(k); } catch { return null; } }, json = k => { try { return JSON.parse(le(k)); } catch { return null; } };
let t = null, Faixa = null, F = null, antes = null, dados = null;
const tira = () => Object.fromEntries(['jogo-confianca', 'jogo-comodos', 'jogo-trilha', ...JOGOS.map(j => j.guardado)].map(k => [k, le(k)])); 
const conta = (g, agora) => { const A = AvancoGuardado({ le: k => k in g ? g[k] : le(k), poe() { }, agora: () => agora, jogos: JOGOS }); A.contaJogos(); return A.conf; };
const pega = async (src, n = 0) => { try { return await new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + V; s.onload = ok; s.onerror = no; document.head.append(s); }); } catch (e) { if (n > 3) throw e; await new Promise(r => setTimeout(r, 400 * 2 ** n)); return pega(src, n + 1); } };
async function busca() {
  if (!le('jogo-confianca')) return; if (!window.Fases) await pega('../fases.js'); for (const a of REGRAS) await pega(a); if (!window.Casa) await pega('../../jogo/ronrom.js');
 
  const r = await fetch(AV + 'painel/hud.js' + V); if (!r.ok) throw Error('hud.js'); const p = pincelDele(); Function('window', ...Object.keys(p), await r.text())(janela, ...Object.values(p)); Faixa = janela.FaixaAvanco;
}
const janela = {};
function pincelDele() {
  const escreveEm = (s, x, y, cor) => t.escreve(s, x, y, cor), icone = (m, x, y, cor) => m.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') t.R(cor[c] || cor, x + i, y + j, 1, 1); }));
  return { R: (...a) => t.R(...a), escreveEm, mede: s => t.mede(s), icone, ronrom: (x, y) => icone(RON, x, y, { o: '#f0c56a', k: '#5f4326' }), redondo() { }, placa() { }, AZUL: '#3a5262', ESC: '#2e2320', OURO: '#f0c56a', CLARO: '#fbeecb' };
}
function monta() { 
  const a = GatoAtual.qual(), pincel = pincelDele(), laco = LacoAvanco({ gato: ATUAL.gato || { cor: TIGRINHO }, desenho: a.r ? a.r.desenho : a.id, branco: a.r ? a.r.branco : 0 });
  const dir = (s, x, y, c) => pincel.escreveEm(s, x - t.mede(s), y, c);
  return { pincel, laco, LACO, dir, suave: u => 1 - (1 - Math.max(0, Math.min(1, u))) ** 3, entre: (v, x, y) => Math.max(0, Math.min(1, (v - x) / (y - x))), mil: n => String(Math.floor(n)).replace(/\B(?=(\d{3})+$)/g, '.') };
}
const semFase = d => ({ ...d, fase: null }); 
window.Fim = {
  pincel(o) { t = o; antes = tira(); busca().catch(e => console.warn('fim: sem a faixa do avanco', e)); },
  fecha(jogo, marca = 0) {
    const era = antes, agora = Date.now(); antes = tira(); dados = null; if (!Faixa || !era?.['jogo-confianca']) return;
    try {
      const a = conta(era, agora), b = conta(antes, agora), ganhou = b.e.xp - a.e.xp; if (ganhou <= 0) return; F ||= Faixa(monta()); let ronrom = 0;
      if (window.CASA.partidas_pagam) { ronrom = ronromDaPartida(jogo, { taxa: window.Casa({ guardado: json('jogo-casa'), agora }).taxa(), marca, antes: a.hoje().partidas }); const g = json(BILHETE), f = JSON.parse(antes[jogo + ':rajado']), l = g && g.v === 1 && Array.isArray(g.l) ? g.l : []; l.push({ jogo, n: f.cacadas || f.partidas, ronrom, em: agora }); try { localStorage.setItem(BILHETE, JSON.stringify({ v: 1, l: l.slice(-60) })); } catch { ronrom = 0; } }
      const r = window.Fase?.atual ? Fase.fim : null; dados = { ganhou, de: { n: a.nivel(), u: a.falta().u }, ate: { n: b.nivel(), u: b.falta().u }, ronrom, fase: r && { peixinhos: r.peixinhos, novos: r.novos, falta: r.falta, diz: r.faltou || '' } };
    } catch (e) { console.warn('fim:', e); dados = null; }
  },
  get dados() { return dados; },
  lido() { return dados ? ` Confiança: mais ${dados.ganhou}, nível ${dados.ate.n}.${dados.ronrom ? ` Ronrom: mais ${dados.ronrom}.` : ''}` : ''; },
  alto() { return dados ? F.ALTURA(semFase(dados)) : 0; },
  faixa(x, y, w, ms) { if (dados) F.pinta(x, y, w, semFase(dados), ms, matchMedia('(prefers-reduced-motion: reduce)').matches); },
};
})();
