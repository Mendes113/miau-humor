const Escuro = (() => {
  const QUEDA = [[100, .35], [200, .7]], ABRE = [70, 830, 950, 2700], FALA = 2300, TIRA = .62, NOITE = [16, 18, 34], OLHO = 'ygIJB', hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  let desde = null, frase = null, teste = 0, u_ = 0, folha_ = null; 
 
  const queda = () => desde === null || luzMao !== 0 || flagra ? 0 : quieto ? 1 : (QUEDA.find(([ate]) => relogio - desde < ate) || [0, 1])[1], daHora = e => Math.max(0, Math.min(1, (e.L.expo - .42) / .58)), forca = e => queda() * daHora(e);
  function fim(a, e, c) {
    const u = u_ = forca(e); if (!u) return; const { W, H, livre } = c, k = 1 - TIRA * u, n = NOITE.map(v => v * .22 * u), g = c.gato(), olhos = [];
 
    for (const [i, l] of g) if (OLHO.includes(l) && c.pelo[l]) { const p = hx(c.pelo[l]); if (p.every((v, j) => Math.abs(a[i * 4 + j] - v) <= 4 + v * .16)) olhos.push([i, l, p]); }
    const dele = new Set(olhos.map(o => o[0]));
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { if (livre[i] === 1 || dele.has(i)) continue; const j = i * 4, f = y < 34 && a[j] > 200 ? .2 : 1, m = f === 1 ? k : 1 - TIRA * u * f; a[j] = a[j] * m + n[0] * f; a[j + 1] = a[j + 1] * m + n[1] * f; a[j + 2] = a[j + 2] * m + n[2] * f; }
    if (!olhos.length) return; const brilho = hx(c.pelo.y || c.pelo[olhos[0][1]]); for (const [i] of olhos) for (const q of [i - 1, i + 1, i - W, i + W]) if (!dele.has(q) && q >= 0 && q < W * H) for (let j = 0; j < 3; j++) a[q * 4 + j] += (brilho[j] - a[q * 4 + j]) * .1 * u;
    for (const [i, l, p] of olhos) for (let j = 0; j < 3; j++) a[i * 4 + j] = Math.min(255, p[j] * (1 + (l === 'y' ? .12 : .05) * u) + 12 * u);
  }
  const eu = {
    endereco: 'escuro',
    prepara() { if (busca.get('escuro') !== '1') return; if (HORA_FIXA === null) HORA_FIXA = 22; teste = 2000; },
    passo(t) { if (teste && v && jogo && noQuartoAgora() && !flagra && t > teste + (GRAVAR ? 0 : t0)) { teste = 0; if (luzMao === null) fazCoisa('abajur'); } if (frase && t - desde > (quieto ? 0 : FALA)) { const f = frase; frase = null; jogo.comenta(f); } },
    camada: () => queda() ? { chave: 'escuro' + queda(), fim } : null,
 
    quadro(v) { if (desde === null || luzMao !== 0 || quieto || flagra) return; const d = relogio - desde; if (d < ABRE[3] && /^sentado-\d{3}$/.test(v.quadro)) v.quadro = v.quadro.slice(0, 9) + (d < ABRE[0] ? 2 : d < ABRE[1] ? 3 : d < ABRE[2] ? 2 : 1) + v.quadro.slice(10); },
  };
  Detalhes.liga(eu);
 
  return { forca, ultima: () => queda() ? u_ : 0,
 
    porCima(faz, k = 1) { folha_ ||= novo(1, 1); if (folha_.width !== W || folha_.height !== H) { folha_.width = W; folha_.height = H; } const era = q, p = folha_.getContext('2d'); p.clearRect(0, 0, W, H); q = p; faz(); q = era; p.save(); p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'source-atop'; p.globalAlpha = TIRA * u_ * k; p.fillStyle = '#06060c'; p.fillRect(0, 0, W, H); p.restore(); q.drawImage(folha_, 0, 0); },
 
    luz(e) { const u = forca(e); return u ? { ...e, luz: e.luz + 'escuro' + u, L: { ...e.L, amb: e.L.amb.map(v => v * (1 - TIRA * u)), gato: e.L.gato.map(v => v * (1 - TIRA * u)) } } : e; },
    mao(acendeu) { desde = acendeu ? null : relogio; if (acendeu) frase = null; }, diz(f) { if (luzMao !== 0 || quieto || !(noite() || escuro > .3)) return false; frase = f; return true; } };
})();
