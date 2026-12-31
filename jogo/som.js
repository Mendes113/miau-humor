(function (raiz) {
 
const DELE = 'rajado', MIADOS = { chama: { nome: 'miado-curto-2', volume: 1, abafado: 3 }, comida: { nome: 'miado-forte-2', volume: 1 } }, MIMO = { nome: 'ronronar-mimo-2', volume: 1, ate: 1.9, entra: 1.3 }, MIMO_DE_NOVO = 20000, DURA_MIADO = 1400;
 
const CHUVA = [['chuva', 'chuva-d', 820736], ['chuva2', 'chuva-e', 566272]];
 
const OUVE = new URLSearchParams(location.search).get('ouve');
function Som(S) {
  const curto = {}, miou = {}; let gato = null, a = null, voz = null, falou = '', ronca = false, roncou = -1e9, desdeRonco = 0, dorme = false, hora = -1, prato = {}, chove = false, luz = null, vento = -1e9, fome = false, miouAte = 0, mimou = -1e9, ouviu = null;
  const para = n => { if (curto[n]) { curto[n].para(); curto[n] = null; } }, toca = (n, o) => { para(n); curto[n] = S.toca(n, { gato, ...o }); }, calaVoz = () => { if (voz) voz.para(); voz = null; };
  const ronrona = (sim, t, mao) => { if (sim === ronca) return; ronca = sim; if (sim) desdeRonco = t; else roncou = t; const mimo = sim && mao && gato === DELE && t - mimou > MIMO_DE_NOVO; if (mimo) mimou = t; S.ronrona(sim, mimo ? { gato, antes: MIMO } : { gato }); }, respira = sim => { if (sim !== dorme) { dorme = sim; S.respira(sim, sim ? { entra: .6 } : {}); } };
 
  const ULTIMO = 'som-miado', leU = () => { try { return sessionStorage.getItem(ULTIMO); } catch { return ultimo; } }; let ultimo = null;
  const escolhe = para_ => { const m = MIADOS[para_], u = leU(), n = (u ? u === 'miado' : Math.random() < .5) ? m.nome : 'miado'; ultimo = n; try { sessionStorage.setItem(ULTIMO, n); } catch { } return n === 'miado' ? null : m; };
  const agora = () => performance.now(), mia = (para_, m) => {
    if (gato !== DELE) return toca('miado'); if (agora() < miouAte) return; miouAte = agora() + DURA_MIADO; 
    if (m === undefined) m = escolhe(para_); if (!m) return toca('miado'); para('miado'); curto.miado = S.toca(m.nome, { gato, volume: m.volume });
  };
  const ouve = t => { if (ouviu === null) ouviu = t; const u = (t - ouviu) % 8000; if (OUVE === 'ronronar') { if (u < 6000 !== ronca) { mimou = -1e9; ronrona(u < 6000, t, true); } } else if (t - ouviu > 1000 && agora() > miouAte + 3000) mia(null, OUVE === 'curto' ? MIADOS.chama : MIADOS.comida); };
  return {
 
    troca(novo, t = 0, todas = false) { calaVoz(); for (const n of ['miado', 'resmungo', 'bocejo', 'mastigar', 'saco', 'racao', 'rasgar', 'polpa', 'lambe']) para(n); ronrona(false, t); respira(false); gato = novo; mimou = -1e9; if (S.adianta && (novo || todas)) S.adianta(todas ? VozDoGato.arquivos : [VozDoGato.de(novo).arq]); if (gato === DELE && S.adianta) S.adianta(['miado-curto-2', 'miado-forte-2', 'ronronar-mimo-2']); a = null; falou = ''; roncou = -1e9; fome = false; },
 
    pausa(t) { calaVoz(); for (const n of ['miado', 'resmungo', 'bocejo', 'mastigar', 'saco', 'racao', 'rasgar', 'polpa', 'lambe']) para(n); ronrona(false, t); respira(false); },
 
    quarto(h, e, t) {
      if (hora < 0 && prato) S.musica(true, prato); if (Math.abs(h - hora) > .01 || !!e.chuva !== chove) { hora = h; if (!!e.chuva !== chove) { chove = !!e.chuva; for (const [n, arq, d] of CHUVA) S.volta(n, chove, { arq: '../../jogo/' + arq, dura: d / 48000, entra: 4, sai: 4 }); } S.quarto(chove ? null : h); } 
      const acesa = e.ab > .5; if (luz !== null && acesa !== luz) toca('lampada'); luz = acesa; if (e.ce && t - vento > 7000) { vento = t; toca('brisa'); }
    },
 
    passo(t, e, refeicao, pode) {
      const b = a || { fala: 'nada', fora: e.fora, saco: 'chao', bocado: e.bocado, sache: e.sache, frase: '' };
 
      const comeca = e.fala === 'entra' && b.fala !== 'entra' || e.fala === 'fala' && b.fala !== 'fala' && b.fala !== 'entra';
      if (comeca) { calaVoz(); const entra = e.fala === 'entra' ? 1.15 : 0; if (entra) toca('bocejo'); voz = S.fala(e.frase, { gato, cara: e.cara, entra }); }
      else if (voz && (e.fala === 'troca' || e.fala === 'sobe' || e.fala === 'desce' || e.pulou)) { if (e.fala !== 'desce' || e.pulou) para('bocejo'); calaVoz(); }
      if (OUVE && gato === DELE && pode && !e.pose && ['curto', 'forte', 'ronronar'].includes(OUVE)) ouve(t);
 
      const gosta = e.gosta && !e.pose; if (OUVE === 'ronronar' && gato === DELE); else if (gosta && !ronca && t - roncou > 600) ronrona(true, t, e.mao); else if (!gosta && ronca && (t - desdeRonco > 500 || e.fora || e.orelha)) ronrona(false, t);
      if (e.fora && !b.fora) { calaVoz(); toca('resmungo'); }
 
      if (b.saco !== e.saco) { if (e.saco === 'mao' && b.saco === 'chao' || e.saco === 'vai' && b.saco !== 'mao') toca('saco'); if (e.saco === 'cai') { para('saco'); toca('racao'); } if (b.saco === 'cai') para('racao'); if (e.saco === 'chao') para('saco'); }
      if (e.bocado !== b.bocado) { if (e.bocado) toca(e.sache ? 'lambe' : 'mastigar'); else para(b.sache ? 'lambe' : 'mastigar'); }
      if (e.sache !== b.sache) { if (e.sache === 'sobe') toca('saco', { volume: .5 }); if (e.sache === 'rasga') { para('saco'); toca('rasgar'); } if (e.sache === 'cai') toca('polpa'); if (e.sache === 'lambe') toca('lambe', { volume: .7 }); if (!e.sache) for (const n of ['saco', 'rasgar', 'polpa', 'lambe']) para(n); }
 
      if (!e.comFome) fome = false; else if (pode && !fome && !e.pose && !e.quer && e.fala === 'nada' && e.saco === 'chao' && !e.pote && t > 20) { fome = true; if (miou[gato] !== refeicao) { miou[gato] = refeicao; mia('comida'); } }
      if (e.mia && !b.mia && pode) mia('comida'); 
      if (e.dormindo ? e.inspira || dorme : false) respira(true); else if (!e.dormindo) respira(false);
      a = { fala: e.fala, fora: e.fora, saco: e.saco, bocado: e.bocado, sache: e.sache, mia: e.mia };
    },
 
    daPorta(g, abafado) { if (g !== DELE) return {}; if (agora() < miouAte) return null; miouAte = agora() + DURA_MIADO; const m = OUVE === 'curto' ? MIADOS.chama : escolhe('chama'); return m ? { arq: m.nome, ganho: abafado ? m.abafado : m.volume } : {}; },
 
    asa() { toca('mariposa', { volume: .7 }); },
    disco(d, novo) { prato = d; if (hora < 0) return; S.musica(false, { sai: .4 }); if (novo && d) toca('agulha'); if (d) S.musica(true, d); },
    pano() { toca('brisa'); }, 
    trinco() { toca('trinco'); }, 
    chega() { toca('chega'); }, 
 
    chama(n, frase, cara = 'normal') { calaVoz(); voz = S.fala(frase, { gato: n, cara }); },
    cala: calaVoz,
  };
}
raiz.Som = Som;
})(window);
