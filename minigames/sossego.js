(() => {
const PASSO = 1000 / 12, FOLGA = 12; let mexeu = performance.now(), ultimo = 0, vez = 0, pedida = null, calmo = false;
const S = window.Sossego = { depois: 60000, get calmo() { return calmo; }, pede(roda, espera) {
  const n = performance.now(); if (!espera) mexeu = n; calmo = n - mexeu > S.depois; pedida = roda; if (!calmo) { requestAnimationFrame(roda); return; }
  vez = setTimeout(() => { vez = 0; requestAnimationFrame(a => { ultimo = performance.now(); roda(a); }); }, Math.max(0, Math.min(PASSO, ultimo + PASSO - n) - FOLGA)); 
} };
const acorda = () => { mexeu = performance.now(); if (!vez) return; clearTimeout(vez); vez = 0; requestAnimationFrame(pedida); };
for (const t of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'resize', 'focus', 'pageshow']) addEventListener(t, acorda, { capture: true, passive: true }); document.addEventListener('visibilitychange', acorda);
})();
