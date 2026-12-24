(() => {
const ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', FRASE = 'Toque para seguir', RESPIRO = 1000, ESPERA_SOM = 600;
let o = null, onde = 'anda', resta = 0, preso = null, volta = null, largura = innerWidth, deitada = innerWidth > innerHeight, acalma = 0;
 
function prende() { const c = typeof Sons === 'undefined' ? null : Sons.motor?.ctx; if (!c || preso === c) return; preso = c; c.resume = () => Promise.resolve(); c.suspend().catch(() => { }); }
function larga() { const c = preso; preso = null; if (c) { delete c.resume; c.resume().catch(() => { }); } }
const diz = s => { const l = document.getElementById('lido'); if (l) l.textContent = s; };
function para() { if (!o || !o.joga()) return; const era = onde; onde = 'espera'; volta = null; prende(); if (era === 'anda') o.para?.(); diz(FRASE + '.'); }
function toque() { if (onde !== 'espera') return; onde = 'respira'; resta = RESPIRO; diz(''); }
window.Parada = {
  FRASE, liga(q) { o = q; }, para, get sim() { return onde !== 'anda'; }, get espera() { return onde === 'espera'; },
  passo(ms) {
    if (onde === 'anda') return false; if (!o.joga()) { onde = 'anda'; larga(); return false; } if (onde === 'espera') { prende(); return true; }
    if ((resta -= ms) > 0) { o.respira?.(ms); return true; } if (preso) { volta = preso; larga(); }
    if (volta && volta.state !== 'running' && resta > -ESPERA_SOM) return true; 
    volta = null; onde = 'anda'; o.segue?.(); return true;
  },
 
  pinta(t, L, A, baixo, G) {
    if (onde === 'anda') return; t.transparente(.55 * (onde === 'espera' ? 1 : Math.max(0, resta / RESPIRO))); t.R(ESC, 0, 0, L, A); t.transparente(1); if (onde !== 'espera') return; if (G) { Deitado.convite(G, FRASE); return; }
    const M = Math.round(L / 2), w = t.mede(FRASE) + 16, y = A - baixo - 27; t.RR(AZUL, M - (w >> 1), y, w, 20); t.RR(VINHO, M - (w >> 1) + 1, y + 1, w - 2, 18); t.escreve(FRASE, Math.round(M - t.mede(FRASE) / 2), y + 6, OSSO);
  },
};
const botao = e => e.target.closest?.('button');
addEventListener('pointerdown', e => { if (onde === 'anda' || botao(e)) return; e.preventDefault(); e.stopImmediatePropagation(); if (!(e.button > 0)) toque(); }, true);
addEventListener('keydown', e => { if (onde === 'anda' || botao(e) || ![' ', 'Enter', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return; e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) toque(); }, true);
addEventListener('resize', () => { const w = innerWidth, de = w > innerHeight; if (de !== deitada && w !== largura) { deitada = de; largura = w; para(); } clearTimeout(acalma); acalma = setTimeout(() => { largura = innerWidth; deitada = innerWidth > innerHeight; }, 400); });
document.addEventListener('visibilitychange', () => { if (document.hidden) para(); }); addEventListener('pagehide', para);
})();
