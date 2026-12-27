if (typeof FRASES === 'object') FRASES.sempre = ['Na hora de sempre. Eu nem contei.'];
const Sempre = (() => {
  const GAVETA = 'jogo-horas', PERTO = 30, LONGE = 3 * 36e5, DIAS = 10, PRECISA = 5; let g = null, vale = false, tapete = false, hoje = 0, prova = false;
  const diaDe = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; }, minuto = ms => { const d = new Date(ms); return d.getHours() * 60 + d.getMinutes(); };
 
  function costuma(l, dia, min) { const perto = m => Math.abs((m - min + 2160) % 1440 - 720) <= PERTO, dias = [...new Set(l.map(p => p[0]))].filter(d => d < dia).sort((a, b) => b - a).slice(0, DIAS); return dias.filter(d => l.some(p => p[0] === d && perto(p[1]))).length >= PRECISA; }
  if (typeof module !== 'undefined') return module.exports = { costuma };
  Detalhes.liga({
    endereco: 'sempre',
    prepara() {
      prova = busca.get('sempre') === '1'; const agora = agoraMesmo(); hoje = diaDe(agora); if (prova) { vale = true; return; } if (GRAVAR) return;
      let o = null, casa_ = null; try { o = JSON.parse(le(GAVETA)); } catch { } try { casa_ = JSON.parse(le('jogo-casa')); } catch { }
      g = { v: 1, l: (o && o.v === 1 && Array.isArray(o.l) ? o.l : []).filter(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) && p[0] <= hoje && p[0] > hoje - 60), dito: o && o.dito === hoje ? hoje : null };
      const visto = casa_ && Number.isFinite(casa_.visto) ? casa_.visto - (parseFloat(busca.get('fora')) || 0) * 36e5 : null, longe = visto === null ? Infinity : agora - visto; if (longe < PERTO * 6e4) return; 
      vale = longe >= LONGE && g.dito !== hoje && !Folhinha.dias() && costuma(g.l, hoje, minuto(agora)); g.l.push([hoje, minuto(agora)]); const dias = [...new Set(g.l.map(p => p[0]))].sort((a, b) => b - a).slice(0, 15); g.l = g.l.filter(p => dias.includes(p[0])).slice(-90); poeEm(GAVETA, JSON.stringify(g));
    },
    passo() { if (tapete && (jogo && jogo.estado().dormindo || Andar.fora())) tapete = false; }, 
    zera() { tira(GAVETA); g = null; vale = tapete = false; },
  });
 
  return { costuma, tapete: () => tapete, frase(outra) { if (!vale || outra === 'pronto' || outra === 'calado' || TelaAv.cortina()) return outra; vale = false; tapete = true; if (!prova) { g.dito = hoje; poeEm(GAVETA, JSON.stringify(g)); } return 'sempre'; } };
})();
