const Olhares = (() => {
  const LADO = 2, COMECA = 100, PASSO = 100, OLHO = /([yg]+)(k{2,5})([yg]+)/g, feitos = new WeakMap(), sabe = {}; let qual = null;
 
  function vira(ls, dx, dy) {
    const r = ls.slice(), linhas = r.flatMap((l, i) => /[yg]k{2,5}[yg]/.test(l) ? [i] : []); if (!linhas.length) return r;
    for (const i of linhas) r[i] = r[i].replace(OLHO, (_, a, k, b) => { const T = a + b, m = Math.max(0, Math.min(T.length, a.length + dx)); return T.slice(0, m) + k + T.slice(m); });
    if (dy) { const i = linhas[dy < 0 ? linhas.length - 1 : 0]; r[i] = r[i].replace(/([yg]*)(k{2,5})([yg]*)/g, (s, a, k, b) => a || b ? a + k.replace(/k/g, a ? a.at(-1) : b[0]) + b : s); } return r;
  }
  const centro = (a, n) => n === 'meu' ? a.meu ? [a.meu.x + a.meu.w / 2, a.meu.y + 28] : a.foto ? [a.foto.x + a.foto.w / 2, a.foto.y + 26] : null : a.casas[n] ? [a.casas[n].x + 28, a.casas[n].y + 28] : null;
 
  function rumo(a, n, E) {
    const s = sabe[n] ||= { para: null, vai: null }; if (E.qual !== qual) { qual = E.qual; for (const k in sabe) sabe[k].vai = null; } if (!E.qual || E.qual === n) return s.para = null;
    const eu = centro(a, n), ele = centro(a, E.qual); if (!eu || !ele) return null; const X = ele[0] - eu[0], Y = ele[1] - eu[1]; s.vai ??= E.desde + COMECA + Math.round(Math.hypot(X / 66, Y / 78) * PASSO);
    if (quieto || relogio >= s.vai) s.para = E.qual; if (!s.para || s.para === n) return null; const p = centro(a, s.para), dx = p[0] - eu[0], dy = p[1] - eu[1]; return [Math.abs(dx) < 20 ? 0 : LADO * Math.sign(dx), Math.abs(dy) < 20 ? 0 : Math.sign(dy)];
  }
 
  function veste(n, r, F, a, E) {
    const k = r && F && rumo(a, n, E); if (!k || !k[0] && !k[1]) return r; let g = feitos.get(r); if (!g) feitos.set(r, g = {}); const nome = k.join(); if (g[nome]) return g[nome];
    const o = pinta(vira(F.camadas['olhos-1'], ...k), F.cor, 57), s = novo(o.width, o.height), p = s.getContext('2d'); p.drawImage(o, 0, 0); p.globalCompositeOperation = 'source-atop'; p.globalAlpha = .16; p.fillStyle = '#26363d'; p.fillRect(0, 0, o.width, o.height); naSombra.set(o, s); 
    return g[nome] = { ...r, 'olhos-1': o };
  }
 
  const chave = E => { if (!E.qual) return ''; const a = arruma(); return [...TODOS, 'meu'].map(n => rumo(a, n, E)).join('|'); };
  let teste = null, desde = null;
  Detalhes.liga({
    endereco: 'olhares',
    prepara() { const p = busca.get('olhares'); if (p) teste = TODOS.includes(p) ? p : 'cinza'; },
    passo(t) { if (!teste || biblio || monte || !escolha && !(v && jogo && noQuartoAgora())) return; desde ??= t; if (!escolha) return abreEscolha(); if (t - desde > 1400 && !escolha.indo && !escolha.abrindo) { const n = teste; teste = null; chama(n); sujo = true; } },
  });
  return { veste, chave };
})();
