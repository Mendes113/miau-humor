(function (raiz) {
function Som(S) {
  const curto = {}, miou = {}; let gato = null, a = null, voz = null, falou = '', ronca = false, roncou = -1e9, desdeRonco = 0, dorme = false, hora = -1, prato = {}, chove = false, luz = null, vento = -1e9, fome = false;
  const para = n => { if (curto[n]) { curto[n].para(); curto[n] = null; } }, toca = (n, o) => { para(n); curto[n] = S.toca(n, { gato, ...o }); }, calaVoz = () => { if (voz) voz.para(); voz = null; };
  const ronrona = (sim, t) => { if (sim === ronca) return; ronca = sim; if (sim) desdeRonco = t; else roncou = t; S.ronrona(sim, { gato }); }, respira = sim => { if (sim !== dorme) { dorme = sim; S.respira(sim, sim ? { entra: .6 } : {}); } };
  return {
 
    troca(novo, t = 0) { calaVoz(); for (const n of ['miado', 'resmungo', 'bocejo', 'mastigar', 'saco', 'racao', 'rasgar', 'polpa', 'lambe']) para(n); ronrona(false, t); respira(false); gato = novo; a = null; falou = ''; roncou = -1e9; fome = false; },
 
    pausa(t) { calaVoz(); for (const n of ['miado', 'resmungo', 'bocejo', 'mastigar', 'saco', 'racao', 'rasgar', 'polpa', 'lambe']) para(n); ronrona(false, t); respira(false); },
 
    quarto(h, e, t) {
      if (hora < 0 && prato) S.musica(true, prato); if (Math.abs(h - hora) > .01 || !!e.chuva !== chove) { hora = h; if (!!e.chuva !== chove) { chove = !!e.chuva; S.volta('chuva', chove, { arq: '../../jogo/chuva-b', dura: 18, entra: 4, sai: 4 }); } S.quarto(chove ? null : h); } 
      const acesa = e.ab > .5; if (luz !== null && acesa !== luz) toca('lampada'); luz = acesa; if (e.ce && t - vento > 7000) { vento = t; toca('brisa'); }
    },
 
    passo(t, e, refeicao, pode) {
      const b = a || { fala: 'nada', fora: e.fora, saco: 'chao', bocado: e.bocado, sache: e.sache, frase: '' };
 
      const comeca = e.fala === 'entra' && b.fala !== 'entra' || e.fala === 'fala' && b.fala !== 'fala' && b.fala !== 'entra';
      if (comeca) { calaVoz(); const entra = e.fala === 'entra' ? 1.15 : 0; if (entra) toca('bocejo'); voz = S.fala(e.frase, { gato, cara: e.cara, entra }); }
      else if (voz && (e.fala === 'troca' || e.fala === 'sobe' || e.fala === 'desce' || e.pulou)) { if (e.fala !== 'desce' || e.pulou) para('bocejo'); calaVoz(); }
 
      const gosta = e.gosta && !e.pose; if (gosta && !ronca && t - roncou > 600) ronrona(true, t); else if (!gosta && ronca && (t - desdeRonco > 500 || e.fora || e.orelha)) ronrona(false, t);
      if (e.fora && !b.fora) { calaVoz(); toca('resmungo'); }
 
      if (b.saco !== e.saco) { if (e.saco === 'mao' && b.saco === 'chao' || e.saco === 'vai' && b.saco !== 'mao') toca('saco'); if (e.saco === 'cai') { para('saco'); toca('racao'); } if (b.saco === 'cai') para('racao'); if (e.saco === 'chao') para('saco'); }
      if (e.bocado !== b.bocado) { if (e.bocado) toca(e.sache ? 'lambe' : 'mastigar'); else para(b.sache ? 'lambe' : 'mastigar'); }
      if (e.sache !== b.sache) { if (e.sache === 'sobe') toca('saco', { volume: .5 }); if (e.sache === 'rasga') { para('saco'); toca('rasgar'); } if (e.sache === 'cai') toca('polpa'); if (e.sache === 'lambe') toca('lambe', { volume: .7 }); if (!e.sache) for (const n of ['saco', 'rasgar', 'polpa', 'lambe']) para(n); }
 
      if (!e.comFome) fome = false; else if (pode && !fome && !e.pose && !e.quer && e.fala === 'nada' && e.saco === 'chao' && !e.pote && t > 20) { fome = true; if (miou[gato] !== refeicao) { miou[gato] = refeicao; toca('miado'); } }
      if (e.mia && !b.mia && pode) toca('miado'); 
      if (e.dormindo ? e.inspira || dorme : false) respira(true); else if (!e.dormindo) respira(false);
      a = { fala: e.fala, fora: e.fora, saco: e.saco, bocado: e.bocado, sache: e.sache, mia: e.mia };
    },
 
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
