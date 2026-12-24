(raiz => {
const { hx, ABAJUR, NO_GATO, LADO, NIVEL, rampa, acesos, mix, mixv, luzDa, molha } = LuzDoQuarto, B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], OLHO = 'ygIJB';
const cap = v => Math.max(0, Math.min(255, Math.round(v))), tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const curva = (d, m) => { let i = 0; while (i < m.length - 2 && d > m[i + 1][0]) i++; const [a, u] = m[i], [b, v] = m[i + 1]; return mix(u, v, rampa(d, a, b)); };
const noPoligono = (q, x, y) => { let d = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if (q[i][1] > y !== q[j][1] > y && x < (q[j][0] - q[i][0]) * (y - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) d = !d; return d; };
 
const QUANTO = { manha: 0, tarde: .5, entardecer: 1, noite: 1 };
const solDe = (ficha, [u, a, b]) => { const v = a === 'noite' && b === 'manha' ? 0 : mix(QUANTO[a], QUANTO[b], u), { dia = [], tarde = [] } = ficha.sol; return dia.map((p, i) => mixv(p, tarde[i] || p, v)); };

function CenaComodo(D, F, folha, GATO, dele = {}) {
  const SW = folha.width, f0 = tela(SW, folha.height), p0 = f0.getContext('2d', { willReadFrequently: true }); p0.drawImage(folha, 0, 0); const mat = p0.getImageData(0, 0, SW, folha.height).data;
  const nomes = F.mats.map(m => m[0]), base = F.mats.map(m => m[1] ? hx(m[1]) : null), pega = F.mats.map(m => m[2]), [lx, ly] = F.lampada, cam = {}; let sois = [], L = null, ab = 0, forca = 0, chave = '', chove = false, pintados = {}, acesas = {}, nGato = 0;
  const nivel = (x, y) => { const v = y < F.chao ? curva(Math.hypot((x - lx) / 1.12, y - ly), [[0, 5], [15, 5], [34, 3], [64, 3], [118, 0]]) : curva(Math.hypot((x - (lx + 64) / 2) / 2.3, y - 233), [[0, F.poca], [21, 3], [F.poca > 3 ? 62 : 46, 0]]), u = Math.max(0, ...(D.pocas || []).map(p => curva(Math.hypot((x - p[0]) / p[2], (y - p[1]) / p[3]), [[0, 3], [.35, 3], [1, 0]]))); return Math.max(0, Math.min(5, Math.floor(Math.max(u, v) + (B4[(y & 3) * 4 + (x & 3)] + .5) / 16))); };
 
  const daRua = (D.rua || {}).mancha || F.sol.dia, RUA = 1.5 / F.forca, CEU = [.055, .08, .09], FRIO = [.9, .945, .99];
  const NO_MOVEL = .6, NELE = .45, luzEm = (b, n, s) => b.map((v, i) => cap(v * (L.amb[i] + (s ? L.sol[i] * F.forca * (s === 2 ? NO_MOVEL : 1) : 0) + ABAJUR[i] * NIVEL[n] * forca) * (1 - L.lava[3]) + L.lava[i] * L.lava[3]));
 
  const vidroDe = n => { const [x0, y0, w, h, ax, ay] = F.camadas[n], eh = nomes.map(n => /^(ceu|cid|astro|jan)\d/.test(n)), s = new Set(), luz = []; let q = [1e9, 1e9, -1e9, -1e9]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const m = mat[((y + ay) * SW + x + ax) * 4]; if (!eh[m]) continue; const X = x + x0, Y = y + y0; s.add(Y * 4096 + X + 1024); if (/^jan/.test(nomes[m])) luz.push([X, Y]); q = [Math.min(q[0], X), Math.min(q[1], Y), Math.max(q[2], X), Math.max(q[3], Y)]; } return s.size ? { s, q, luz } : null; };
  const vidro = vidroDe('fundo'), noEspelho = F.camadas.espelho && vidroDe('espelho');
  const matDe = (n, x, y) => { const [x0, y0, w, h, ax, ay] = F.camadas[n], a = x - x0, b = y - y0; return a < 0 || b < 0 || a >= w || b >= h ? 0 : mat[((b + ay) * SW + a + ax) * 4]; };

 
  const TUDO = [-1e9, 1e9]; let feita = TUDO, pintaAs = null;
  function hora(h, { chuva = false, faixa = TUDO } = {}) {
    const l = chuva ? molha(luzDa(h)) : luzDa(h), a = acesos((h % 24 + 24) % 24), A = chuva ? 1 : a.abajur, k = l.chave + A; chove = chuva; if (k === chave) { if (faixa[0] < feita[0] || faixa[1] > feita[1]) pintaAs(TUDO); return false; }
    chave = k; L = !chuva ? l : D.aberto ? { ...l, sol: l.sol.map(v => v * RUA), amb: l.amb.map((v, i) => v * mix(1, [.97, .98, 1][i], l.rua)) } : { ...l, vidro: 1, sol: l.sol.map((v, i) => (v + CEU[i] * (1 - l.rua)) * RUA), amb: l.amb.map((v, i) => v * mix(FRIO[i], [.88, .94, 1.01][i], l.rua)) }; ab = A; forca = ab * L.expo * (D.baixa || 1); if (D.tom) { const [m, a1, b1] = L.passo, manha = (a1 === 'manha' ? 1 - m : 0) + (b1 === 'manha' ? m || +(a1 === b1) : 0); L = { ...L, amb: L.amb.map((v, i) => v * mix(1, D.tom[i], Math.min(1, manha))) }; } pintados = {}; acesas = {}; sois = !chuva ? solDe(F, L.passo) : L.vidro || L.rua ? daRua : []; const [ju, na, nb] = L.passo, noite = nb === 'noite' && na !== 'noite' ? ju : na === 'noite' ? 1 - ju * (nb !== 'noite') : 0, apag = c => hx(c).map((v, i) => v * L.amb[i]), propria = {};
    L.ceu.forEach((c, i) => propria['ceu' + (i + 1)] = c); L.cid.forEach((c, i) => propria['cid' + (i + 1)] = c); for (const j of [0, 1]) propria['astro' + (j + 1)] = mixv(L.ceu[j], [222, 214, 190], L.astro * .8);
    for (let i = 0; i < 8; i++) propria['jan' + i] = noite >= .3 + i * .08 ? [240, 197, 114] : L.cid[i < 3 ? 0 : 1]; for (const [n, off, on] of [['cup', '#e4cfa4', '#eab56c'], ['cupL', '#e9d7b2', '#f7d08a'], ['cupB', '#b98f5c', '#c98a4a']]) propria[n] = mixv(apag(off), hx(on), ab);
    nomes.forEach(n => { if (/^luz\d/.test(n)) propria[n] = mixv(apag('#d9c79f'), hx(+n.slice(3) % 3 === 1 ? '#ffc27a' : '#ffe3a0'), chuva ? 1 : a.luz(+n.slice(3), 8)); });
    const prop = nomes.map(n => propria[n] ? propria[n].map(cap) : null), tab = new Map(), cor = (m, n, s) => { const id = m * 18 + n * 3 + s; let c = tab.get(id); if (!c) tab.set(id, c = luzEm(base[m], n, s)); return c; };
    const caixas = sois.map(q => [Math.min(...q.map(p => p[0])), Math.min(...q.map(p => p[1])), Math.max(...q.map(p => p[0])), Math.max(...q.map(p => p[1]))]), noSol = (x, y) => sois.some((q, i) => { const c = caixas[i]; return x >= c[0] && x <= c[2] && y >= c[1] && y <= c[3] && noPoligono(q, x + .5, y + .5); });
    pintaAs = ([de, ate]) => { feita = [de, ate]; for (const n in F.camadas) {
      const [x0, y0, w, h2, ax, ay] = F.camadas[n], i0 = Math.max(0, de - x0), i1 = Math.min(w, ate - x0), c = cam[n] ||= { c: tela(w, h2), x: x0, y: y0, w, h: h2 }, t = c.c.getContext('2d'), im = t.createImageData(w, h2), a = c.a = im.data;
      for (let y = 0; y < h2; y++) for (let x = i0; x < i1; x++) { const m = mat[((y + ay) * SW + x + ax) * 4], j = (y * w + x) * 4; if (!m) continue; if (m === 1) { a[j] = 24; a[j + 1] = 14; a[j + 2] = 26; a[j + 3] = 46; continue; }
        const X = x + x0, Y = y + y0, v = prop[m] || cor(m, forca ? nivel(X, Y) : 0, pega[m] && noSol(X, Y) ? pega[m] : 0); a[j] = v[0]; a[j + 1] = v[1]; a[j + 2] = v[2]; a[j + 3] = 255; }
      t.putImageData(im, 0, 0);
    } }; pintaAs(faixa); return true;
  }

 
  const quadroDe = pose => GATO.quadros[pose === 'sentado' ? 'sentado-111' : pose + '-1'];
 
  function posicao(lugar) { if (!lugar) return { ...D.come, l: D.lugares.prato }; const l = D.lugares[lugar.nome] || D.lugares.sentado, k = quadroDe(lugar.pose); return { dx: Math.round(l.cx - k.x - k.linhas[0].length / 2), dy: l.pe - k.y - k.linhas.length, l }; }
 
  function semEle(lista, antes) {
    const corte = antes && lista.includes(antes) ? lista.indexOf(antes) : lista.length, le = (x, y, de, ate, u = 0) => { let k = 1 - u; for (let i = ate - 1; i >= de; i--) { const c = cam[lista[i]]; if (!c) continue; const a = x - c.x, b = y - c.y; if (a < 0 || b < 0 || a >= c.w || b >= c.h) continue; const j = (b * c.w + a) * 4, t = c.a[j + 3]; if (t === 255) return [c.a[j] * k, c.a[j + 1] * k, c.a[j + 2] * k]; if (t) k *= .82; } return null; };
    return { id: lista.join() + antes, cor: (x, y, u) => le(x, y, corte, lista.length) || le(x, y, 0, corte, u), coberto: (x, y) => !!le(x, y, corte, lista.length), lado: c => (c.cx ?? c.x ?? c.pts?.[0][0] ?? 0) <= lx + 6 ? 1 : -1 };
  }
  function gatoPronto(quadro, l, some, dx, dy, casa) {
    const id = [quadro, l.cx, l.pe, some, casa.id].join(); if (pintados[id]) return pintados[id]; const k = GATO.quadros[quadro], w = k.linhas[0].length, h = k.linhas.length, perto = l.perto ?? 1, f1 = forca * L.expo ** .2 * perto, direita = l.cx <= lx + 6, cg = {}, cl = {}, p0 = quadroDe(quadro.split('-')[0]) || k;
 
    let noFoco = 0; for (const u of [.3, .5, .7]) for (const v of [.3, .55, .8]) { const x = p0.x + dx + p0.linhas[0].length * u, y = p0.y + dy + p0.linhas.length * v; if (sois.some(q => noPoligono(q, x, y))) noFoco++; } const solDele = L.sol.map(v => v * F.forca * NELE * noFoco / 9);
    for (const n in GATO.cor) { const b = hx(GATO.cor[n]), olho = OLHO.includes(n), borda = n === 'h' || n === 'q', faz = lado => b.map((v, i) => { let f = L.gato[i] + (olho ? 0 : solDele[i]) + NO_GATO[i] * f1 * (borda ? 1.25 : 1) + (lado ? LADO[i] * f1 : 0); if (olho) f = Math.max(f, .95); const c = v * f + (lado && !olho ? [10, 7, 4][i] * f1 : 0); return cap(olho ? c : Math.min(c, Math.max(v, [250, 226, 190][i]))); }); cg[n] = faz(false); cl[n] = n === 'k' ? cg[n] : faz(true); }
    const c = tela(w, h), t = c.getContext('2d'), im = t.createImageData(w, h), s = tela(w, h), ts = s.getContext('2d'), is = ts.createImageData(w, h), pes = [];
    for (let y = 0; y < h; y++) { let a = -1, b = -1; for (let x = 0; x < w; x++) if (k.linhas[y][x] !== '.') { if (a < 0) a = x; b = x; } if (a < 0) continue; const larg = Math.min(15, (b - a + 1) * .5);
      for (let x = a; x <= b; x++) { const n = k.linhas[y][x]; if (n === '.') continue; if (y >= h - 4) pes[x] = 1; if (some < 1 && (B4[(y & 3) * 4 + (x & 3)] + .5) / 16 > some) continue; const v = f1 && (direita ? x > b - larg : x < a + larg) ? cl[n] : cg[n], j = (y * w + x) * 4; im.data[j] = v[0]; im.data[j + 1] = v[1]; im.data[j + 2] = v[2]; im.data[j + 3] = 255; is.data[j] = 30; is.data[j + 1] = 20; is.data[j + 2] = 32; is.data[j + 3] = 255; } }
    if (some >= 1) { const s0 = l.parede && (L.sol[0] || forca) ? (direita ? -2 : 2) : 0, l0 = (x, y) => (k.linhas[y] || '')[x] || '.', X = k.x + dx, Y = k.y + dy; FioDeLuz(im.data, w, h, { letra: l0, atras: (x, y) => casa.cor(X + x, Y + y, s0 && l0(x - s0, y - 1) !== '.' ? .2 : 0), coberto: (x, y) => casa.coberto(X + x, Y + y), lado: direita ? 1 : -1, f1 }); }
    t.putImageData(im, 0, 0); ts.putImageData(is, 0, 0); return pintados[id] = { c, s, pes, w, h, x: k.x, y: k.y };
  }
  function poeGato(q, ox, oy, v, some, leva, casa) {
    const { dx, dy, l } = posicao(v.lugar), g = gatoPronto(v.quadro, l, some, dx, dy, casa); ox += leva; const x = ox + g.x + dx, y = oy + g.y + dy, luzDeCima = L.sol[0] || forca;
 
    if (l.parede && luzDeCima) { const lado = l.cx <= lx + 6 ? -2 : 2; q.save(); q.beginPath(); q.rect(ox - 1e3, 0, 3e3, oy + l.pe - 3); q.clip(); q.globalAlpha = .22 * some; q.drawImage(g.s, x + lado, y + 1); q.restore(); }
    q.globalAlpha = .34 * some; q.fillStyle = '#180e1a'; let a = -1; for (let i = 0; i <= g.w; i++) if (g.pes[i]) { if (a < 0) a = i; } else if (a >= 0) { q.fillRect(x + a - 1, oy + l.pe, i - a + 2, 1); q.fillRect(x + a + 1, oy + l.pe + 1, Math.max(0, i - a - 2), 1); a = -1; } q.globalAlpha = 1;
    q.drawImage(g.c, x, y);
  }

 
  let pedaco = PedacoDele(GATO, dele), arrumados = [], saiu = null, fantasma = null; const { canto: cantoDe, COMO } = CantosDaCasa;
  const jeitoDe = m => { const n = COMO[m] || m; return D.jeitos && D.jeitos[n] || (LugaresCade.jeitoDe[n] || ['treme'])[0]; }, DURA = 1.2; let mexe = {}, virada = {}; const dono = {}; for (const n in D.coisas) for (const c of D.coisas[n][0]) dono[c] = n; for (const n in COMO) if (dono[COMO[n]]) dono[n] = dono[COMO[n]];
 
  const ordens = {}; function ordem(id) { const k = [arrumados, id].join('|'); if (ordens[k]) return ordens[k]; let l = D.ordem; for (const c of [...arrumados.filter(a => a !== id), id].filter(Boolean).map(a => cantoDe(a, arrumados))) { l = l.flatMap(n => c.troca && c.troca[n] || [n]); } const c = id && cantoDe(id, arrumados); if (c && c.some) l = l.flatMap(n => n === c.some ? ['ELE'] : [n]); else if (c) l = l.flatMap(n => n === c.antes ? ['ELE', n] : [n]); return ordens[k] = l; }
 
  const frenteDe = (n, l) => { if (!n || l.includes(n)) return n; for (const a of arrumados) { const t = cantoDe(a).troca; if (t && t[n]) return t[n][0]; } return n; };
  const embala = u => u > DURA * 2 ? 0 : Math.round(Math.sin(u * 5) * 3 * Math.max(0, 1 - u / (DURA * 2))), vento = D.fundo.tipo === 'balanco' ? D.fundo.camadas : {};
 
  const fatias = (q, c, x, y, anda) => { for (let j = 0; j < c.h; j += 2) { const al = Math.min(2, c.h - j); q.drawImage(c.c, 0, j, c.w, al, x + Math.round(anda(j)), y + j, c.w, al); } };
  function camada(q, n, ox, oy, t, T, quieto) {
    const c = cam[n], x = ox + c.x, y = oy + c.y, m = saiu && saiu.n === n ? saiu.t : mexe[dono[n]], u = m === undefined || quieto ? 9 : t - m, jeito = jeitoDe(n), cai = Math.max(0, 1 - u / 1.1);
 
    const brisa = vento[n] ? (j => vento[n] * (.55 + .45 * Math.sin(T * .37)) * Math.sin(T * 1.15 - j * .035) * j / c.h) : null;
    if (jeito === 'embala' && u < DURA * 2) return fatias(q, c, x, y, j => embala(u) * Math.min(1, Math.max(0, (c.y + j - 24) / 66)));
    if (u > DURA) { if (brisa) return fatias(q, c, x, y, brisa); return poeVirada(q, c, n, x, y); }
    if (jeito === 'balanca' || jeito === 'folhas') { const A = (jeito === 'folhas' ? 3 : Math.min(5, 2 + c.h / 30)) * cai ** 1.5; return fatias(q, c, x, y, j => Math.sin(u * 11 - j * .03) * A * (jeito === 'folhas' ? 1 - j / c.h : j / c.h) + (brisa ? brisa(j) * (1 - cai) : 0)); }
    if (jeito === 'pula' || jeito === 'vira') { const p = u / .42, dy = p < 1 ? -Math.round(Math.sin(p * Math.PI) * 7) : p < 1.5 ? -Math.round(Math.sin((p - 1) * 2 * Math.PI) * 2) : 0; return poeVirada(q, c, n, x, y + dy, p < .5); }
    if (jeito === 'pinga') { q.drawImage(c.c, x, y); const [gx, de, ate] = D.pinga, Y = Math.round(de + 260 * Math.max(0, u - .25) ** 2); if (Y < ate) { q.fillStyle = `rgb(${luzEm([178, 214, 226], 0, 0)})`; q.fillRect(ox + gx, oy + Y, 1, 2); } return; }
    q.drawImage(c.c, x + (u < .35 ? [1, 0, -1, 0][Math.floor(u * 26) % 4] : 0), y);
  }
 
  function poeVirada(q, c, n, x, y, antes = false) { const k = virada[dono[n]] && jeitoDe(n) === 'vira'; if (jeitoDe(n) !== 'vira' || !(antes ? !k : k)) return void q.drawImage(c.c, x, y); q.save(); q.translate(2 * x + c.w, 0); q.scale(-1, 1); q.drawImage(c.c, x, y); q.restore(); }

 
  const FUNDOS = {
    vapor(q, ox, oy, t) { 
      const [r, g, b] = mixv([252, 248, 238], [206, 204, 216], L.astro).map(cap); for (let i = 0; i < 2; i++) for (let k = 0; k < 17; k++) { const some = (1 - k / 17) * Math.min(1, (k + 2) / 5), onda = .72 + .28 * Math.sin(t * .9 + i * 2.4 - k * .3), x = Math.round(D.fundo.x + i * 3 + Math.sin(k * .42 - t * 1.5 + i * 1.9) * (.4 + k * .13)); q.fillStyle = `rgba(${r},${g},${b},${(some * onda * .62).toFixed(3)})`; q.fillRect(ox + x, oy + D.fundo.y - k, k > 4 && k < 13 ? 2 : 1, 1); }
    },
  };
 
  function agua(q, ox, oy, t, quieto, V) {
    if (!V) return; const f = quieto ? 7 : Math.floor(t * 12), [x0, y0, x1, y1] = V.q, w = x1 - x0 + 1, h = y1 - y0 + 1, k = w * h / 3900, rua = L.rua || 0, [r, g, b] = mixv([236, 244, 246], [138, 152, 190], L.expo > .5 ? 1 : 0).map((v, i) => cap(v + [34, 36, 30][i] * rua));
    const poe = (x, y, u, c = `${r},${g},${b}`) => { if (!V.s.has(y * 4096 + x + 1024)) return; q.fillStyle = `rgba(${c},${u})`; q.fillRect(ox + x, oy + y, 1, 1); };
    if (D.aberto) {
      const f2 = quieto ? 7 : Math.floor(t * 18), n = rua ? 330 : 230; for (let i = 0; i < n; i++) { const X = x0 + (i * 211 + 5) % w, v = 5 + i % 3, Y = y0 + (f2 * v + i * 37) % h, perto = rua && i % 4 === 0, c = perto && quente(X, Y); for (let j = 0; j < (perto ? 11 : 7); j++) poe(X - (j >> 2), Y + j, perto ? .62 : i % 3 ? .3 : .5, c || undefined); } return;
    }
    if (L.vidro) {
      if (rua) for (const [x, y] of V.luz) for (let j = 1; j < 8; j++) { poe(x, y + j, (.5 * rua * (1 - j / 8)).toFixed(2), '240,190,110'); }
      for (let y = Math.max(y0, y1 - 10); y <= y1; y++) for (let x = x0; x <= x1; x++) if ((B4[(y & 3) * 4 + (x & 3)] + .5) / 16 < (y - y1 + 11) / 14) poe(x, y, mix(.2, .2, rua));
    }
    const mais = L.vidro ? 2.2 : 1; for (let i = 0; i < 16 * k; i++) { const X = x0 + (i * 29 + 5) % (w + 5), Y = y0 + (f * 5 + i * 37) % h; for (let j = 0; j < 5; j++) poe(X - (j >> 1), Y + j, .3); }
    for (let i = 0; i < 34 * k * mais; i++) poe(x0 + (i * 23 + (i * i) % 7) % w, y0 + (i * 31) % h, .5);
    for (let i = 0; i < 9 * k * mais; i++) { const X = x0 + 1 + (i * 13) % (w - 2), u = (f + i * 41) % (96 + i * 9) % (L.vidro ? h + 12 : 999), Y = y0 + u - (u % 13 > 8 ? u % 13 - 8 : 0); for (let j = 0; j < 9; j++) if (j < 2 || j % 2) poe(X, Y - j, j < 2 ? .85 : .35); }
  }
 
  const luzinhas = F.camadas.luzinhas ? (() => { const [x0, y0, w, h, ax, ay] = F.camadas.luzinhas, l = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (/^luz\d/.test(nomes[mat[((y + ay) * SW + x + ax) * 4]] || '')) { const X = x + x0, Y = y + y0; if (!l.some(p => Math.abs(p[0] - X) < 4)) l.push([X, Y]); } return l; })() : [];
  const quente = (x, y) => y < 62 && luzinhas.some(p => Math.hypot(p[0] - x, p[1] - y) < 15) ? '255,206,140' : null;
 
  const reta = (p, q, y) => p[0] + (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]);
  function escorre(q, ox, oy, t, quieto) {
    const f = quieto ? 9 : Math.floor(t * 5), fio = mixv([232, 242, 246], [168, 194, 230], L.rua).map(cap), forte = mix(.36, .42, L.rua); daRua.forEach(([a, b, c, d], i) => { const h = d[1] - a[1], chao = a[1] >= F.chao - 1, n = h < 45 ? 2 : 3; for (let k = 0; k < n; k++) { const u = (k + .5) / n + ((i * 7 + k * 5) % 5 - 2) * .04, v = (f * (chao ? .6 : 1) + i * 23 + k * 37) % (h + 10) | 0, L6 = chao ? 4 : 7; for (let j = 0; j < L6; j++) { const y = Math.round(a[1] + v - j); if (y < a[1] || y >= d[1]) continue; const x = Math.round(mix(reta(a, d, y), reta(b, c, y), u)); if (pega[matDe('fundo', x, y)] !== undefined && pega[matDe('fundo', x, y)] > 0) { q.fillStyle = `rgba(${fio},${(forte * (j ? 1 - j * .12 : 1.25)).toFixed(2)})`; q.fillRect(ox + x, oy + y, 1, 1); } } } });
  }
 
  const beira = x => 263 - Math.round(17 * Math.min(1, Math.max(0, (42 - Math.abs(x - 35)) / 14))) + Math.round(2.4 * Math.sin(x * .05 + 1) + 1.4 * Math.sin(x * .21 + 2) + ((x * 7 % 13) > 9 ? 1 : 0));
  let poca = null; function molhado(q, ox, oy, t, quieto) {
    const eh = nomes.map(n => /^deck/.test(n)), nele = (x, y) => y < beira(x) && eh[matDe('fundo', x, y)], poe = (x, y, c, u) => { if (!nele(x, y)) return; q.fillStyle = `rgba(${c},${u.toFixed(2)})`; q.fillRect(ox + x, oy + y, 1, 1); }, f = quieto ? 3 : Math.floor(t * 8);
    if (!poca || poca.de !== chave) { 
      const [x0, , w] = F.camadas.fundo, c = tela(w, 58), p = c.getContext('2d'); poca = { c, x: x0, de: chave }; for (let y = F.chao; y < 274; y++) for (let x = x0; x < x0 + w; x++) { if (!nele(x, y)) continue; const luz = y < 246 || (B4[(y & 3) * 4 + (x & 3)] + .5) / 16 < (254 - y) / 8; p.fillStyle = `rgba(22,30,62,${beira(x) - y < 2 ? .42 : .28})`; p.fillRect(x - x0, y - F.chao, 1, 1); if (luz) { p.fillStyle = 'rgba(104,130,186,.2)'; p.fillRect(x - x0, y - F.chao, 1, 1); } }
      p.fillStyle = 'rgba(22,30,62,.5)'; for (let i = 0; i < w >> 3; i++) { const x = x0 + (i * 37 + 245) % w, y = beira(x) + 2 + i * 5 % 7; if (eh[matDe('fundo', x, y)]) p.fillRect(x - x0, y - F.chao, 1 + i % 2, 1); } 
    } q.drawImage(poca.c, ox + poca.x, oy + F.chao);
 
    luzinhas.forEach(([x, y], i) => { const Y0 = 243 + ((y - 25) >> 1), m = quieto ? 0 : Math.floor(t * 3); [[0, 3, .8], [1, 5, .5], [3, 5, .6], [5, 4, .42], [8, 3, .4], [11, 3, .28], [15, 2, .2]].slice(0, 5 + i * 3 % 3).forEach(([dy, w, u], k) => { const d = [0, -1, 1, 0, 1, -1, 0][(k + i + m) % 7]; for (let j = 0; j < w; j++) poe(x + d - (w >> 1) + j, Y0 + dy, j === w >> 1 ? '255,212,140' : '226,150,88', u); }); });
    for (let i = 0; i < 16; i++) { const a = (f + i * 5) % 12, x = -6 + (i * 53) % 144, y = 240 + (i * 29) % 24, c = '206,220,246'; if (a > 3) continue; if (!a) { poe(x, y, c, .9); poe(x, y - 1, c, .6); } else for (const [dx, dy] of [[-a, 0], [a, 0], [-a + 1, -1], [a - 1, -1], [-a + 1, 1], [a - 1, 1]]) poe(x + dx, y + dy, c, .7 - a * .15); }
  }
 
  function figura(q, ox, oy, nome, dx, dy) { const id = 'f' + nome; let c = acesas[id]; const S = RONROM.sache[nome], n = nivel(cap(dx), cap(dy)); if (!c || c.n !== n) { const w = S.linhas[0].length, k = tela(w, S.linhas.length), t = k.getContext('2d'); S.linhas.forEach((l, y) => l.forEach((m, x) => { if (m === '.' || m === '-') return; t.fillStyle = `rgb(${luzEm(hx(RONROM.base[m]), forca ? n : 0, 0)})`; t.fillRect(x, y, 1, 1); })); c = acesas[id] = { c: k, n }; } q.drawImage(c.c, ox + S.x + dx, oy + S.y + dy); }
  function poeSache(q, ox, oy, s) {
    if (s.noChao) { q.fillStyle = 'rgba(24,14,26,.2)'; q.fillRect(ox + s.x - 2, oy + s.y + s.noChao, 12, 1); }
    for (const [x, y, claro] of s.cai || []) { q.fillStyle = `rgb(${luzEm(hx(RONROM.base[claro ? 'polpaL' : 'polpa']), forca ? 2 : 0, 0)})`; q.fillRect(ox + x, oy + y, 3, 1); q.fillStyle = `rgb(${luzEm(hx(RONROM.base.polpa), forca ? 2 : 0, 0)})`; q.fillRect(ox + x, oy + y + 1, claro ? 3 : 2, 1); }
    figura(q, ox, oy, s.qual, s.x, s.y); if (s.tira) figura(q, ox, oy, 'tira', ...s.tira);
  }

  const eu = { D, F, arruma(l) { arrumados = l.filter(a => CantosDaCasa.CANTOS[a] && CantosDaCasa.CANTOS[a].comodo && CantosDaCasa.CANTOS[a].fica); nGato++; }, canto: id => cantoDe(id, arrumados), caixaDoCanto: id => pedaco.caixa(cantoDe(id, arrumados)), noCanto: (id, x, y) => pedaco.nele(cantoDe(id, arrumados), x, y),
    assusta(id, t) { const c = cantoDe(id, arrumados); saiu = { n: c.some ? null : c.antes, t }; fantasma = c.troca && !c.fica ? { id, t: t + SAIDA_DO_CANTO / 1000 } : null; const n = COMO[c.antes] || c.antes; return LugaresCade.somDe[n] || 'toc'; }, W: F.camadas.fundo[2], M: -F.camadas.fundo[0], H: F.camadas.fundo[3], hora, posicao, come: D.come,
    get luz() { return { L, ab, chuva: chove, chave }; },
 
    chaveDe: (t, quieto, id) => [id && pedaco.chave(cantoDe(id, arrumados), t, quieto), saiu && t - saiu.t < 2.5 && t, chave, nGato, quieto ? 0 : Math.floor(t * (chove ? 12 : 10)), Object.values(mexe).some(m => t - m < 2.5) && t].join(),
 
    desenha(q, ox, oy, { t = 0, v = null, some = 1, pires = 0, quieto = false, canto = null, sai = 0, larga = false } = {}) {
      if (canto) v = null; const lista = ordem(canto), T = quieto ? 2 : t, l = v && posicao(v.lugar).l, naFrente = l && frenteDe(l.antes, lista), dp = [D.come.dx, D.come.dy], sobe = Math.round((1 - pires) * -7), prato = n => { if (!pires) return; q.globalAlpha = Math.min(1, pires * 1.4); q.drawImage(cam[n].c, ox + cam[n].x + dp[0], oy + cam[n].y + dp[1] + sobe); q.globalAlpha = 1; };
      const ele = () => { prato('pires'); if (v.molho) figura(q, ox, oy, 'molho' + v.molho, ...dp); poeGato(q, ox, oy, v, some, l.leva && !quieto && mexe[l.leva] !== undefined ? embala(t - mexe[l.leva]) : 0, semEle(lista, naFrente)); prato('piresfrente'); };
      const cor = canto && cantoDe(canto, arrumados), nelas = () => pedaco.poe(q, ox + (cor.leva && !quieto && mexe[cor.leva] !== undefined ? embala(t - mexe[cor.leva]) : 0), oy, cor, { t, sai, quieto, luz: { L, forca, chave, atras: semEle(lista.filter(n => n !== 'ELE'), lista[lista.indexOf('ELE') + 1]) } });
      for (const n of lista) { if (n === 'ELE') { nelas(); continue; } if (n === naFrente) ele(); if (D.fundo.antes === n) FUNDOS[D.fundo.tipo](q, ox, oy, T); const anda = larga && D.larga && n in D.larga ? D.larga[n] : 0; if (anda !== null) camada(q, n, ox + anda, oy, t, T, quieto); if (n === 'fundo' && chove) { agua(q, ox, oy, t, quieto, vidro); if (L.vidro) escorre(q, ox, oy, t, quieto); else if (L.rua) molhado(q, ox, oy, t, quieto); } if (n === 'espelho' && chove && noEspelho) agua(q, ox, oy, t, quieto, noEspelho); } if (l && !naFrente) ele();
 
      if (fantasma && !canto) { const u = (t - fantasma.t) / .24; if (u >= 1 || u < 0 || quieto) { fantasma = null; return; } const f = tela(q.canvas.width, q.canvas.height), p = f.getContext('2d'); for (const n of ordem(fantasma.id)) if (n !== 'ELE' && !lista.includes(n)) camada(p, n, ox, oy, t, T, quieto); q.save(); q.globalAlpha = 1 - u; q.setTransform(1, 0, 0, 1, 0, 0); q.drawImage(f, 0, 0); q.restore(); }
    },
 
    sache: poeSache,
 
    em(x, y) { for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 2], [-2, -2], [2, -2], [-2, 2], [4, 0], [-4, 0], [0, 4], [0, -4]]) for (let l = ordem(null), i = l.length - 1; i > 0; i--) { const c = cam[l[i]], a = Math.round(x + dx) - c.x, b = Math.round(y + dy) - c.y; if (a >= 0 && b >= 0 && a < c.w && b < c.h && c.a[(b * c.w + a) * 4 + 3] === 255) { if (dono[l[i]]) return dono[l[i]]; if (!dx && !dy) return null; break; } } return null; },
    caixaDe(n) { const o = ordem(null), c = D.coisas[n][0].map(k => cam[o.includes(k) ? k : o.find(x => COMO[x] === k) || k]); return { x0: Math.min(...c.map(k => k.x)), y0: Math.min(...c.map(k => k.y)), x1: Math.max(...c.map(k => k.x + k.w)), y1: Math.max(...c.map(k => k.y + k.h)) }; },
    toca(n, t) { mexe[n] = t; virada[n] = !virada[n]; const c = D.coisas[n][0].at(-1); return LugaresCade.somDe[c] || 'toc'; },
 
    nele(x, y, v) { const { dx, dy } = posicao(v.lugar), k = GATO.quadros[v.quadro]; for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) if (a * a + b * b <= 17) { const r = k.linhas[Math.round(y - dy - k.y + b)]; const c = r && r[Math.round(x - dx - k.x + a)]; if (c && c !== '.') return true; } return false; },
    quadroDele(v) { const k = GATO.quadros[v.quadro], { dx, dy } = posicao(v.lugar); return { x0: k.x - 3 + dx, y0: k.y - 3 + dy, x1: k.x + k.linhas[0].length + 3 + dx, y1: k.y + k.linhas.length + 3 + dy }; },
    troca(g, d = {}) { GATO = g; pedaco = PedacoDele(g, d); pintados = {}; nGato++; },
  };
  return eu;
}
raiz.CenaComodo = CenaComodo;
})(window);
