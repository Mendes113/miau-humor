(() => {
const ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', CLARO = '#fbeecb';
let t = null; const folga = document.createElement('i'); folga.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;pointer-events:none;padding:0 var(--margem-right, env(safe-area-inset-right,0px)) 0 var(--margem-left, env(safe-area-inset-left,0px))'; document.body.append(folga);
const centro = (s, cx, y, cor) => t.escreve(s, Math.round(cx - t.mede(s) / 2), y, cor);
 
function quebra(s, cabe) { let l = t.quebra(s, cabe); for (let w = cabe - 4; w > 40; w -= 4) { const m = t.quebra(s, w); if (m.length > l.length || m.some(x => t.mede(x) > w)) break; l = m; } return l; }
function caixa(linhas, cx, y, cor, a = .84) { const w = Math.max(...linhas.map(t.mede)) + 10, h = linhas.length * 11 + 5; t.transparente(a); t.RR(ESC, Math.round(cx - w / 2), y, w, h); t.transparente(1); linhas.forEach((s, i) => centro(s, cx, y + 5 + i * 11, cor)); return y + h; }
window.Deitado = {
  mede(z, d, MEIO = 34) { 
    const w = innerWidth * d, h = innerHeight * d, Z = z * 2; if (innerHeight >= 500 || w / h < .8 || w / Z < 262) return null;
    const f = getComputedStyle(folga), p = v => Math.ceil((parseFloat(v) || 0) * d / Z), W = Math.ceil(w / Z), H = Math.ceil(h / Z), E = 3 + p(f.paddingLeft), D = Math.floor(w / Z) - 3 - p(f.paddingRight), M = Math.round(W / 2), pe = id => Math.ceil(document.getElementById(id).offsetHeight * d / Z);
    const le = Math.min(124, M - MEIO - E), ld = Math.min(124, D - M - MEIO); return { z: Z, W, H, alto: pe('topo'), baixo: pe('base'), E, D, M, esq: [M - MEIO - le, le, M - MEIO - Math.round(le / 2)], conta: Math.min(84, M - MEIO - E - 20), dir: [M + MEIO, ld, M + MEIO + Math.round(ld / 2)] };
  },
  pincel(o) { t = o; },
 
  aviso(G, s, lado, y, cor = OSSO) { const [x, w] = lado < 0 ? G.esq : G.dir, l = quebra(s, w - 10), L = Math.max(...l.map(t.mede)) + 10; return caixa(l, lado < 0 ? x + w - Math.ceil(L / 2) : x + Math.ceil(L / 2), y, cor); },
  dica(G, s, y = G.alto + 23) { return caixa(quebra(s, G.dir[1] - 10), G.dir[2], y, CLARO); },
  convite(G, s = 'Toque para começar') { const [, w, cx] = G.dir, l = t.mede(s) + 16 <= w ? [s] : t.quebra(s, Math.max(...s.split(' ').map(t.mede), t.mede(s) * .7)), L = Math.max(...l.map(t.mede)) + 16, h = l.length * 10 + 10, y = G.H - G.baixo - h - 4, x = Math.round(cx - L / 2); t.RR(AZUL, x, y, L, h); t.RR(VINHO, x + 1, y + 1, L - 2, h - 2); l.forEach((s, i) => centro(s, cx, y + 6 + i * 10, OSSO)); return y; },
 
  fim(G, A) { const x = G.M - 129, util = G.H - G.alto - G.baixo, y = G.alto + Math.max(1, Math.round((util - A - 2) / 2)), yF = Math.min(y + 77, G.H - G.baixo - 32); return { x, y, xF: x + 129, yF, xB: x + 132, yB: yF + 5, xs: x + 242, xv: x + 216 }; },
};
})();
