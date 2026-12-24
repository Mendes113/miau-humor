const Regras = (() => {
  const NUMEROS = { sobe: 212, cai: 690, corpo: 7, 
    longe: 108, comeca: 78, mais: 2.2, teto: 165, 
    encaixe: 4, beira: [18, 11, 34], espera: [.5, .16], adianta: .1, 
    varia: 6, altas: 10, hesita: 18, janela: .45 }; 
  const TIPOS = { comum: [40, 16], larga: [48, 13], pequena: [32, 15], alta: [36, 23] };
  const LUGARES = [[0, 'chão'], [60, 'estante'], [140, 'cortina'], [226, 'forro'], [246, 'sótão'], [318, 'telhado'], [400, 'prédios'], [620, 'nuvens'], [900, 'estrelas'], [1130, 'lua']]; 
  const FALAS = ['Eu ia descer mesmo.', 'Quem empurrou?', 'Eu caí de propósito.'], FALAS_RECORDE = ['Daqui eu via tudo.', 'Agora ninguém me acha.'];
  const lugarDe = alt => LUGARES.filter(l => alt >= l[0]).at(-1)[1];
  function novaFicha(g) { const o = g && g.v === 1 ? g : {}, n = v => Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0; return { v: 1, recorde: n(o.recorde), encaixes: n(o.encaixes), partidas: n(o.partidas), ensinou: o.ensinou === true }; }
  const velocidade = n => Math.min(NUMEROS.teto, NUMEROS.comeca + NUMEROS.mais * n);
  const beira = n => NUMEROS.beira[0] + (NUMEROS.beira[1] - NUMEROS.beira[0]) * Math.min(1, n / NUMEROS.beira[2]);
 
  const tempoAte = h => (NUMEROS.sobe + Math.sqrt(NUMEROS.sobe ** 2 - 2 * NUMEROS.cai * h)) / NUMEROS.cai;

 
  function Partida({ ensina = false, fase = null } = {}, sorte = Math.random) {
    const N = fase?.muda ? { ...NUMEROS, ...fase.muda } : NUMEROS, veloz = n => Math.min(N.teto, N.comeca + N.mais * n), ev = [], caixas = [], gato = { x: 0, alt: 0, vy: 0, noAr: false, cai: null }; let vem = null, pausa = .7, topo = 0, lado = sorte() < .5 ? -1 : 1, seguidos = 0, maior = 0, encaixes = 0, fim = false, pedido = -9, t = 0;
    function nova() {
      const n = caixas.length, r = sorte(); lado = sorte() < .72 ? -lado : lado; const tipo = fase?.so ? fase.so : n >= N.altas && r < .2 ? 'alta' : r < .4 ? 'larga' : n > 3 && r < .6 ? 'pequena' : 'comum', [w, h] = TIPOS[tipo], v = veloz(n) * (n >= N.varia ? .88 + sorte() * .3 : 1);
      vem = { x: gato.x + lado * N.longe, lado, w, h, tipo, v, para: n >= N.hesita && sorte() < .28 ? v * (tempoAte(h) + .16 + sorte() * .12) : 0, parou: 0, desenho: sorte() * 4 | 0, ensina: ensina && n < 2 }; ev.push({ tipo: 'vem', caixa: vem });
    }
    const pula = () => { if (vem && vem.ensina) vem.vale = (vem.x - gato.x) * vem.lado <= vem.v * tempoAte(vem.h) + 2 * N.encaixe; gato.vy = N.sobe; gato.noAr = true; pedido = -9; ev.push({ tipo: 'pula' }); };
    function pousa(c) {
      const dif = c.x - gato.x, certo = Math.abs(dif) <= N.encaixe; if (Math.abs(dif) > beira(caixas.length)) { fim = true; c.base = topo; gato.cai = Math.sign(dif); gato.alt = topo + c.h; return void ev.push({ tipo: 'tombou', caixa: c, n: caixas.length }); }
      if (certo) { c.x = gato.x; seguidos++; encaixes++; maior = Math.max(maior, seguidos); } else seguidos = 0;
      c.base = topo; caixas.push(c); topo += c.h; vem = null; gato.alt = topo; gato.vy = 0; gato.noAr = false; gato.x = c.x; pausa = N.espera[0] + (N.espera[1] - N.espera[0]) * Math.min(1, caixas.length / 30); ev.push({ tipo: 'pousa', caixa: c, dif, certo, seguidos, n: caixas.length }); if (t - pedido < N.adianta) pula();
    }
    function um(dt) {
      t += dt; if (fim) return; if (!vem && (pausa -= dt) <= 0) nova();
      if (vem) {
        const d = (vem.x - gato.x) * vem.lado, ideal = vem.v * tempoAte(vem.h); vem.dica = d <= ideal + 1;
        if (vem.ensina && !vem.vale && d <= ideal) { vem.x = gato.x + vem.lado * ideal; vem.espera = !gato.noAr; } 
        else if (vem.para && d <= vem.para && vem.parou < .32) { vem.parou += dt; if (vem.parou >= .32) vem.para = 0; }
        else { vem.espera = false; vem.x -= vem.lado * vem.v * dt; }
        if (d < -N.longe) { vem = null; pausa = .25; ev.push({ tipo: 'foi' }); }
      }
      if (gato.noAr) { gato.alt += gato.vy * dt; gato.vy -= N.cai * dt; }
      const pe = gato.alt - topo, toca = vem && Math.abs(vem.x - gato.x) < vem.w / 2 + N.corpo;
      if (toca && gato.noAr && gato.vy < 0 && pe <= vem.h && pe >= vem.h * (1 - N.janela)) return pousa(vem);
      if (toca && pe < vem.h * (gato.vy < 0 ? 1 - N.janela : .65)) { fim = true; gato.cai = -vem.lado; return void ev.push({ tipo: 'bateu', caixa: vem, n: caixas.length }); }
      if (gato.noAr && pe <= 0) { gato.alt = topo; gato.vy = 0; gato.noAr = false; ev.push({ tipo: 'chao' }); if (t - pedido < N.adianta) pula(); }
    }
    let resto = 0; const PASSO = 1 / 240;
    return { caixas, gato, get vem() { return vem; }, get topo() { return topo; }, eventos: () => ev.splice(0), estado: () => ({ n: caixas.length, seguidos, maior, encaixes, fim, lugar: lugarDe(topo), alto: topo }),
 
      recua(dt) { if (!vem || fim || gato.noAr || vem.ensina) return; const d = (vem.x - gato.x) * vem.lado, longe = Math.min(N.longe, vem.v * (tempoAte(vem.h) + .5)); if (d < longe && d > 0) vem.x += vem.lado * Math.min(longe - d, 180 * dt); },
      toca() { if (fim) return; if (gato.noAr) pedido = t; else pula(); }, passo(dt) { resto += dt; while (resto >= PASSO) { um(PASSO); resto -= PASSO; } } };
  }
  return { NUMEROS, TIPOS, LUGARES, FALAS, FALAS_RECORDE, lugarDe, novaFicha, velocidade, beira, tempoAte, Partida };
})();
if (typeof module !== 'undefined') module.exports = Regras;
