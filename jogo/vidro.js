const Vidro = (() => {
  const GAVETA = 'jogo-vidro', X0 = 58, Y0 = 24, LG = 66, AL = 79, SECA = 4000, ESPERA = 800, DESCE = .009, EMBACA = 1500, B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const ESCURECE = [0, .30, .15, .24, .26]; 
  const PINCEL = [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]], PATA_NO_VIDRO = ['...##.##...', '...##.##...', '##.......##', '##..###..##', '...#####...', '..#######..', '..#######..', '...##.##...'], PW = 11, PH = 8;
  const vazio = () => new Uint8Array(LG * AL), le64 = s => { const m = vazio(); if (!s) return m; const b = atob(s); for (let i = 0; i < m.length; i++) m[i] = b.charCodeAt(i >> 3) >> (i & 7) & 1; return m; }, poe64 = m => { if (!m.some(Boolean)) return ''; const b = new Uint8Array(Math.ceil(m.length / 8)); m.forEach((v, i) => { if (v) b[i >> 3] |= 1 << (i & 7); }); return btoa(String.fromCharCode(...b)); };
  let g = null, agora_ = null, velho = null, pata = null, gotas = [], versao = 0, chovia = null, mudou = -1e9, visto = null, gesto = null, riscou = -1e9, teste = ''; 
  const hoje = () => { const d = new Date(agoraMesmo()); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; }, guarda = () => { if (teste) return; g.riscos = poe64(agora_); g.velho = poe64(velho); if (!g.riscos && !g.velho && !le(GAVETA)) return; g.gotas = gotas.map(p => [p.x, p.y]); poeEm(GAVETA, JSON.stringify(g)); };
  function abre() {
    if (g) return; try { const o = JSON.parse(le(GAVETA)); if (o && o.v === 1) g = o; } catch { } g ||= { v: 1, chuva: null, seco: true, riscos: '', velho: '', gotas: [], pata: null };
    try { agora_ = le64(g.riscos); velho = le64(g.velho); } catch { agora_ = vazio(); velho = vazio(); } gotas = (Array.isArray(g.gotas) ? g.gotas : []).filter(p => Array.isArray(p) && p.every(Number.isFinite)).slice(0, 6).map(([x, y]) => ({ x, y, desde: -1e9 })); pata = Array.isArray(g.pata) && g.pata.length === 2 && g.pata.every(Number.isFinite) ? g.pata : null;
  }
 
  function vira() { velho = agora_; agora_ = vazio(); gotas = []; pata = null; g.pata = null; versao++; }
  const ponto = (m, x, y) => { x -= X0; y -= Y0; if (x >= 0 && x < LG && y >= 0 && y < AL) m[y * LG + x] = 1; }, tem = (m, x, y) => { x -= X0; y -= Y0; return x >= 0 && x < LG && y >= 0 && y < AL && m[y * LG + x]; };
  const carimba = (x, y) => { for (const [a, b] of PINCEL) { const X = Math.round(x + a), Y = Math.round(y + b); ponto(agora_, X, Y); if (gesto && noVidro(X, Y)) gesto.cols.set(X, Math.max(Y, gesto.cols.get(X) || 0)); } };
  function risca(x0, y0, x1, y1) {
    const d_ = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d_ * 2)); for (let i = 1; i <= n; i++) carimba(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); versao++; riscou = relogio; sujo = true;
  }
 
  function escorre(cols) {
    const xs = [...cols.keys()].filter(x => noVidro(x, cols.get(x) + 3)).sort((a, b) => a - b), w = xs.at(-1) - xs[0]; if (!xs.length) return;
    (w < 8 ? [.5] : [.15, .5, .85]).forEach((u, i) => { const alvo_ = xs[0] + w * u, x = xs.reduce((a, b) => Math.abs(b - alvo_) < Math.abs(a - alvo_) ? b : a), y = cols.get(x) + 1; if (gotas.length < 6 && gotas.every(p => Math.abs(p.x - x) > 3 || Math.abs(p.y - y) > 20)) gotas.push({ x, y, desde: relogio + i * 620 }); });
  }
  const noVidro = (x, y) => { x = Math.floor(x); y = Math.floor(y); return !!visto && x >= X0 && x < X0 + LG && y >= Y0 && y < Y0 + AL && !!visto[(y - Y0) * LG + x - X0]; }, pertoDoVidro = (x, y) => [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]].some(([a, b]) => noVidro(x + a, y + b));
  const forca = () => { const u = quieto ? 1 : Math.min(1, Math.ceil((relogio - mudou) / EMBACA * 10) / 10); return chovia ? u : 1 - Math.min(1, u * 2); }; 
  const desceu = p => { const u = relogio - p.desde - ESPERA; return u < 0 ? 0 : quieto ? 99 : Math.min(99, Math.floor(u * DESCE)); };
 
  function lugarDaPata(pote) {
    let bom = null, nota = 1e9, sx = 0, n = 0; velho.forEach((v, i) => { if (v) { sx += X0 + i % LG; n++; } }); if (!n) return null; sx /= n;
    for (const y of [84, 80, 74, 68, 64, 46, 40]) for (let x = X0; x < X0 + LG - PW; x++) { let fora = 0, pisa = 0; for (let j = -1; j <= PH; j++) for (let i = -1; i <= PW; i++) { const dentro_ = i >= 0 && j >= 0 && i < PW && j < PH && PATA_NO_VIDRO[j][i] === '#'; if (dentro_ && !noVidro(x + i, y + j)) fora++; if (tem(velho, x + i, y + j)) pisa++; } const v = fora * 40 + pisa * 12 + (84 - y) * .6 + Math.abs(x + 5 - sx) * .3 + (pote && x + PW > pote[0] && x < pote[0] + pote[2] && y + PH > pote[1] ? 30 : 0); if (v < nota) { nota = v; bom = [x, y]; } }
    return bom;
  }
  function pinta_(a, e, c) {
    const { W, M, livre } = c, m = visto ||= vazio(), n = Math.max(0, Math.min(1, (e.L.expo - .3) / .5)), bafo = [138, 142, 170].map((v, i) => [214, 222, 224][i] + (v - [214, 222, 224][i]) * n).map(v => v * (1 - .35 * Escuro.forca(e))), agua = [206, 212, 232], f = forca(), some = e.visita && e.visita.gato ? .4 : 1, cor = new Uint8Array(LG * AL); 
    for (let y = 0; y < AL; y++) for (let x = 0; x < LG; x++) m[y * LG + x] = livre[(y + Y0) * W + x + X0 + M] === 1 ? 1 : 0;
    if (!pata && velho.some(Boolean)) { pata = g.pata = lugarDaPata(e.visita && e.visita.pote != null ? [Visita.POTE.x, Visita.POTE.y, 17, 8] : null); guarda(); }
    const pe = pata ? new Set(PATA_NO_VIDRO.flatMap((l, j) => [...l].flatMap((v, i) => v === '#' ? [(pata[1] + j - Y0) * LG + pata[0] + i - X0] : []))) : null;
    for (const p of gotas) { const q = desceu(p); for (let i = 0; i <= q; i++) { const k = (p.y + i - Y0) * LG + p.x - X0; if (p.y + i >= Y0 + AL || !m[k]) break; cor[k] = 3; if (i === q || !m[k + LG]) { if (q) cor[k + 1] = 3; break; } } }
    for (let i = 0; i < m.length; i++) if (agora_[i]) cor[i] = 1; else if (pe && pe.has(i)) cor[i] = 4; else if (velho[i] && cor[i] !== 3) cor[i] = 2;
    for (let i = 0; i < m.length; i++) {
      if (!m[i]) continue; const x = X0 + i % LG, y = Y0 + (i / LG | 0), k = cor[i]; let u = k === 1 ? .05 : k === 3 ? .12 : k === 4 ? .14 : k === 2 ? .36 : .50 + (y - 24) / 75 * .22 + ((B4[(y & 3) * 4 + (x & 3)] + .5) / 16 - .5) * .05; u *= f * some;
      const p = (y * W + x + M) * 4, cima = i >= LG ? cor[i - LG] : 0, molha = !k && (cima === 1 || cima === 4) ? .22 * f : 0; 
      const fundo_ = k ? 1 - ESCURECE[k] * (1 - n) * f : 1;
      for (let j = 0; j < 3; j++) { let v = a[p + j]; v += (bafo[j] - v) * u; v *= fundo_; if (molha) v += (agua[j] - v) * molha; a[p + j] = v; }
    }
  }
  const coracao = () => { const m = vazio(), era = agora_; agora_ = m; for (let i = 0; i <= 160; i++) { const a = Math.PI * 2 * i / 160; carimba(98.5 + 16 * Math.sin(a) ** 3 * .43, 73 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * .5); } agora_ = era; return m; };
  Detalhes.liga({
    endereco: 'vidro',
    prepara() { const p = busca.get('vidro'); if (p === null) return; chuvaPedida = true; teste = p === 'volta' ? 'volta' : ''; },
    zera() { tira(GAVETA); g = null; visto = null; chovia = null; },
    passo(t) {
      if (deProva || !casa || chovia === null && !(v && jogo)) return; const c = chove(); 
      if (c === chovia && !(c && !teste && g.chuva !== hoje())) return; abre(); const abrindo = chovia === null;
      if (c) { if (teste) { if (agora_.some(Boolean)) vira(); if (!velho.some(Boolean)) velho = coracao(); pata = null; } else if (g.seco || g.chuva !== hoje()) { if (g.chuva !== null) vira(); g.chuva = hoje(); g.seco = false; guarda(); } } else if (!abrindo && !teste) { g.seco = true; guarda(); }
      if (c !== chovia) mudou = abrindo ? -1e9 : t; chovia = c; sujo = true;
    },
    camada: larga => larga || !g || forca() <= 0 ? null : { chave: ['vidro', versao, forca(), gotas.map(desceu).join('.')].join(), vidro: pinta_ },
    aperta(ev, p) {
      if (gesto) return true; if (!chovia || !v || flagra || ev.button > 0 || !noQuartoAgora() || Andar.fora() || Andar.desl() || TelaAv.atras() && noQuarto(p) === 'gato' || dentro(toqueJogos(), p.x, p.y) || !pertoDoVidro(p.qx, p.qy) || alvo(p)) return false;
      const k = noToqueCasa(p), pote = TelaAv.oPote(); if (k && k !== 'janela' && !(/^fora:/.test(k) && pote && !pote.aberto())) return false; gesto = { id: ev.pointerId, k, x: p.qx, y: p.qy, ox: ev.clientX, oy: ev.clientY, moveu: false, cols: new Map() }; return true;
    },
    arrasta(ev) {
      if (!gesto || ev.pointerId !== gesto.id) return false; const p = pontos(ev); if (!gesto.moveu) { if (Math.hypot(ev.clientX - gesto.ox, ev.clientY - gesto.oy) < 7) return true; gesto.moveu = true; if (chovia) { carimba(gesto.x, gesto.y); tocouEm('janela'); } }
      if (chovia && noQuartoAgora()) risca(gesto.x, gesto.y, p.qx, p.qy); gesto.x = p.qx; gesto.y = p.qy; return true;
    },
    larga(ev) {
      if (!gesto || ev.pointerId !== gesto.id) return false; const o = gesto; gesto = null; if (o.moveu) { if (chovia) { escorre(o.cols); guarda(); } } else if (ev.type === 'pointerup' && chovia && noQuartoAgora()) { if (relogio - riscou < SECA) { carimba(o.x, o.y); versao++; riscou = relogio; sujo = true; guarda(); } else if (o.k) fazCasa(o.k); } return true;
    },
  });
  return { estado: () => ({ g, chovia, riscos: agora_ && agora_.reduce((s, v) => s + v, 0), velho: velho && velho.reduce((s, v) => s + v, 0), pata, gotas: gotas.map(p => [p.x, p.y, desceu(p)]) }), noVidro };
})();
