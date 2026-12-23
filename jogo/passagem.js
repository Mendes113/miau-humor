(raiz => {
const CHAVE = 'jogo-passagem', COR = '#14101a', DURA = 330, MEIO = 60, LIMITE = 9000, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GRAVA = new URLSearchParams(location.search).has('gravar'); let tela = null, q = null, indo = false, fechada = false, nivel = 1, vez = 0; 
const guarda = v => { try { v ? sessionStorage.setItem(CHAVE, v) : sessionStorage.removeItem(CHAVE); } catch { } }, veio = () => { try { return sessionStorage.getItem(CHAVE); } catch { return null; } };
function faz() {
  if (tela) return; tela = document.createElement('canvas'); tela.setAttribute('aria-hidden', 'true'); Object.assign(tela.style, { position: 'fixed', left: 0, top: 0, width: '100%', height: '100%', zIndex: 99, imageRendering: 'pixelated', touchAction: 'none', margin: 0 });
  const p = Math.max(2, Math.round(Math.min(innerWidth, innerHeight) / 130)); tela.width = Math.ceil(innerWidth / p); tela.height = Math.ceil(innerHeight / p); q = tela.getContext('2d'); (document.body || document.documentElement).append(tela); const x = tela.getBoundingClientRect().left; if (x) tela.style.left = -x + 'px'; 
}
const some = () => { vez++; nivel = 1; if (tela) tela.remove(); tela = q = null; fechada = false; document.documentElement.style.background = ''; };
 
function pinta(aberto) { 
  nivel = aberto; const w = tela.width, h = tela.height; q.fillStyle = COR; q.fillRect(0, 0, w, h); if (aberto <= 0) return; const max = Math.hypot(w, h) * .82, min = 5, r = min * (max / min) ** aberto, cx = w / 2, cy = h / 2 + r * .1;
  for (let y = Math.max(0, Math.floor(cy - r * 1.3)); y < Math.min(h, cy + r); y++) { const v = (y + .5 - cy) / r, vaza = (a, b) => { const x0 = Math.round(cx + a * r), x1 = Math.round(cx + b * r); if (x1 > x0) q.clearRect(x0, y, x1 - x0, 1); }, rosto = 1 - (v / .84) ** 2; if (rosto > 0) { const k = Math.sqrt(rosto); vaza(-k, k); } if (v > -1.22 && v < 0) { const u = (v + 1.22) / 1.22, a = .8 + .16 * u, b = .8 - .66 * u; vaza(-a, -b); vaza(b, a); } }
}
const anda = (de, ate, fim) => { const minha = ++vez, dura = DURA * Math.abs(ate - de) || 1; let t0 = null; const f = t => { if (!tela || minha !== vez) return; if (t0 === null) t0 = t; const u = Math.min(1, (t - t0) / dura), e = de < ate ? u * u : 1 - (1 - u) ** 2; pinta(de + (ate - de) * e); if (u < 1) requestAnimationFrame(f); else fim(); }; requestAnimationFrame(f); };
if (veio() && !GRAVA) { fechada = true; document.documentElement.style.background = COR; faz(); pinta(0); setTimeout(() => { if (fechada) raiz.Passagem.abre(); }, LIMITE); }
addEventListener('pageshow', e => { if (e.persisted) { guarda(null); indo = false; some(); } }); 
raiz.Passagem = {
  get fechada() { return fechada; }, get indo() { return indo; },
  vai(onde) { if (indo) return; if (GRAVA) { location.href = onde; return; } indo = true; guarda('1'); const chega = haPagina(onde), sai = () => { fechada = true; pinta(0); document.documentElement.style.background = COR; setTimeout(async () => { if (!await chega) { indo = false; raiz.Passagem.abre(); semRede(); return; } location.href = onde; setTimeout(() => { if (indo) { indo = false; raiz.Passagem.abre(); } }, LIMITE); }, MEIO); }; faz(); tela.style.pointerEvents = 'auto'; if (quieto) sai(); else anda(nivel, 0, sai); }, 
  abre() { if (!fechada || indo) return; fechada = false; guarda(null); if (quieto) return some(); tela.style.pointerEvents = 'none'; const minha = ++vez; requestAnimationFrame(() => { if (minha === vez) anda(0, 1, some); }); }, 
};
 
const haPagina = async onde => { if (!navigator.standalone) return true; for (const espera of [0, 500]) { const c = new AbortController(), t = setTimeout(() => c.abort(), 6000); try { await new Promise(r => setTimeout(r, espera)); await fetch(onde, { cache: 'no-store', signal: c.signal }); return true; } catch { if (c.signal.aborted) return false; } finally { clearTimeout(t); } } return false; };
 
const AVISO = [['.........................................................#.#/...####.................................................#.#/..#/..#......###..######.......###..###..####...###..#...#..###...###/...###..#...#.#..#..#.....#....#...#.#...#.#...#..#.#......#.#...#/......#.#####.#..#..#.....#....#...#.#...#.#####...#....####.#...#/......#.#.....#..#..#.....#....#...#.#...#.#......#.#..#...#.#...#/..####...####.#..#..#......###..###..#...#..####.#...#..####..###..#', 14, 5], ['..#####..............#.................#/....#................#.................#/....#....###..####..####..###.......####..###......####...###..#...#..###/....#...#...#.#...#..#...#...#.....#...#.#...#.....#...#.#...#.#...#.#...#/....#...#####.#...#..#...#####.....#...#.#####.....#...#.#...#.#...#.#...#/....#...#.....#...#..#...#.........#...#.#.........#...#.#...#..#.#..#...#/....#....####.#...#...##..####......####..####.....#...#..###....#....###..#', 10, 20]];
function semRede() {
  dispatchEvent(new Event('passagem-parada')); document.getElementById('semrede')?.remove(); const c = document.createElement('canvas'), g = c.getContext('2d'), k = Math.max(2, Math.floor(Math.min(innerWidth, innerHeight) / 190)); c.id = 'semrede'; c.width = 96; c.height = 34; c.setAttribute('role', 'alert'); c.setAttribute('aria-label', 'Sem conexão. Tente de novo.');
  g.fillStyle = '#2e2320'; g.fillRect(0, 0, 96, 34); g.fillStyle = '#e9ead8'; g.fillRect(1, 1, 94, 32); g.fillStyle = '#2e2320'; for (const [m, x, y] of AVISO) m.split('/').forEach((l, j) => [...l].forEach((v, i) => { if (v === '#') g.fillRect(x + i, y + j, 1, 1); }));
  Object.assign(c.style, { position: 'fixed', left: 0, top: Math.round(innerHeight * .4 - 17 * k) + 'px', width: 96 * k + 'px', height: 34 * k + 'px', margin: 0, zIndex: 98, imageRendering: 'pixelated', pointerEvents: 'none' }); document.body.append(c); c.style.left = Math.round((innerWidth - 96 * k) / 2 - c.getBoundingClientRect().left) + 'px'; setTimeout(() => c.remove(), 3500);
}
 
let largura = innerWidth; const escrevendo = () => /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || ''), endireita = () => { if (innerWidth !== largura) { largura = innerWidth; dispatchEvent(new Event('resize')); } if ((scrollX || scrollY) && !escrevendo()) scrollTo(0, 0); };
if (!GRAVA) { addEventListener('resize', () => { largura = innerWidth; for (const ms of [0, 120, 400, 900]) setTimeout(endireita, ms); }); setInterval(endireita, 700); }
 
let preso = null, avisa = null;
raiz.Toque = {
  aperta(r, f) { if (!r) return; preso = { r: r.map(Math.round), desde: performance.now(), solto: 0 }; avisa = f || null; if (avisa) avisa(); this.soa(); },
  soa() { try { const S = typeof Sons === 'object' ? Sons : null, m = S && S.motor; if (!m || m.ctx.state !== 'running' || S.mudo() || S.canal && !S.canal('sons')) return; const c = m.ctx, t = c.currentTime, o = c.createOscillator(), v = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(170, t + .05); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(.09, t + .004); v.gain.exponentialRampToValueAtTime(.0001, t + .07); o.connect(v).connect(m.saida); o.start(t); o.stop(t + .08); } catch { } },
  pinta(q) { if (!preso) return; const agora = performance.now(); if (preso.solto && agora > preso.solto) { preso = null; return; } const [x, y, w, h] = preso.r, c = q.canvas; if (w < 2 || h < 2) return; q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.drawImage(c, x, y, w, h, x, y + 1, w, h); q.globalAlpha = .28; q.fillStyle = '#2e2320'; q.fillRect(x + 1, y + 1, w - 2, h - 1); q.restore(); },
};
const larga = () => { if (preso && !preso.solto) { const f = avisa; preso.solto = Math.max(performance.now(), preso.desde + 90); if (f) setTimeout(f, Math.max(0, preso.solto - performance.now()) + 5); } }; addEventListener('pointerup', larga, true); addEventListener('pointercancel', larga, true);
})(window);
