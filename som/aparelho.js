const Aparelho = (() => {
  const GRAVA = new URLSearchParams(location.search).has('gravar'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, sessao = navigator.audioSession, CANAIS = ['musica', 'sons', 'voz'], PISCA = 500;
  const desligado = () => Sons.mudo() || !CANAIS.some(k => Sons.canal(k)), esperando = () => !GRAVA && !desligado() && !Sons.ligado;
  let tocou = false; const veste = () => { if (!sessao || GRAVA || !tocou) return; 
    const tipo = desligado() ? 'ambient' : 'playback'; try { if (sessao.type !== tipo) sessao.type = tipo; } catch { } };
 
  for (const [k, n] of [['mudo', 0], ['canal', 1]]) { const f = Sons[k]; Sons[k] = function (...a) { const r = f.apply(this, a); if (a[n] !== undefined) { veste(); avisa(); } return r; }; }
  let ctx = null, primeiro = false, solta = 0; const eu = { esperando, soLiga: () => primeiro, aoMudar: null, ondas: () => !esperando() || !quieto && Math.floor(performance.now() / PISCA) % 2 === 0, icone: (alto, mudo, n) => Sons.mudo() ? mudo : eu.ondas() ? alto : alto.map(l => l.slice(0, n)) };
  const avisa = () => { if (eu.aoMudar) eu.aoMudar(); };
 
  const muda = () => { if (ctx.state === 'interrupted' && !document.hidden) ctx.resume().catch(() => { }); avisa(); };
  const cuida = () => { const c = Sons.motor && Sons.motor.ctx; if (c && c !== ctx) { ctx = c; c.addEventListener('statechange', muda); } };
  const desce = () => { tocou = true; veste(); clearTimeout(solta); primeiro = esperando(); cuida(); }, sobe = () => { cuida(); clearTimeout(solta); solta = setTimeout(() => { primeiro = false; }, 600); };
  for (const [t, f] of [['pointerdown', desce], ['keydown', desce], ['pointerup', sobe], ['pointercancel', sobe], ['touchend', sobe], ['keyup', sobe]]) addEventListener(t, f, { capture: true, passive: true });
  if (!GRAVA && !quieto) setInterval(() => { if (!document.hidden && esperando()) avisa(); }, PISCA);
  return eu;
})();
