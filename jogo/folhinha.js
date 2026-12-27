const Folhinha = (() => {
  const TETO = 7, X0 = 39, Y0 = 84, LG = 17, AL = 18, COMECA = 660, SOLTA = 117, DURA = 833, VAO = n => n > 4 ? 200 : 333;
  let dias = null, calmo = null, desde = null, folhas = null; 
  const diaDe = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; }, fim = () => COMECA + (dias.length - 1) * VAO(dias.length) + DURA;
  const livre = () => !!(v && jogo && noQuartoAgora() && !flagra && !chegando && !nomeNaTela() && !papelDoArco() && !TelaAv.papel() && !TelaAv.atras() && !Andar.fora() && !Andar.desl() && !(v.fala && v.fala.alt > .02));
 
  const folha = n => { const H = diaDaFolhinha(); if (!folhas || folhas.H !== H) folhas = { H }; return folhas[n] ||= folhinhaDe(false, H - n).linhas.slice(15).map(l => l.slice(1, 1 + LG)); };
  function pinta_(a, e, c) {
    const { W, H, M } = c, k = desde === null ? -1 : relogio - desde - COMECA, vao = VAO(dias.length), tiradas = k < 0 ? 0 : Math.min(dias.length, Math.floor(k / vao) + 1), cores = {};
    const em = (x, y) => y * W + x + M, tinta = m => cores[m] ||= c.cor(m, em(X0 + 8, Y0 + 1)), poe = (x, y, t) => { if (x + M < 0 || x + M >= W || y < 0 || y >= H) return; const i = em(x, y) * 4; for (let j = 0; j < 3; j++) a[i + j] = t[j]; };
    const papel = tinta('fhPapel'), verso = papel.map(v => v * .86), beira = papel.map(v => v * .62), sofa = (x, y) => x < 25 ? y >= 154 : x < 41 && y >= 155; 
    if (tiradas < dias.length) { const f = folha(dias[tiradas]); for (let y = 0; y < AL; y++) for (let x = 0; x < LG; x++) poe(X0 + x, Y0 + y, tinta(f[y][x])); }
    for (let n = tiradas - 1; n >= 0; n--) {
      const u = k - n * vao, f = folha(dias[n]); if (u > DURA) continue;
      if (u < SOLTA) { 
        const d = Math.round(u / SOLTA * 20); for (let y = 0; y < AL; y++) for (let x = 0; x < LG; x++) { const s = x + y - (LG + AL - 2 - d); if (s <= 0) poe(X0 + x, Y0 + y, tinta(f[y][x])); else if (s <= Math.max(2, d / 2)) poe(X0 + x, Y0 + y, s === 1 ? beira : verso); } continue;
      }
      const t = (u - SOLTA) / (DURA - SOLTA); if (t > .97) continue; const gira = Math.cos(t * 11), l = Math.max(3, Math.round(LG * (.38 + .62 * Math.abs(gira)))), incl = Math.sin(t * 9.5 + n * .5) * .22, alto = Math.round(AL * (1 - .16 * Math.sin(t * 6) ** 2));
      const cx = X0 + 8 + Math.round(-18 * t + 5 * Math.sin(t * 9.5 + n * .5) * Math.min(1, t * 3)), ty = Y0 + Math.round(2 + 80 * (.25 * t + .75 * t * t));
      for (let x = 0; x < l; x++) { const des = Math.round((x - l / 2) * incl * 1.6); for (let y = 0; y < alto; y++) { const X = cx - (l >> 1) + x, Y = ty + y + des; if (!sofa(X, Y)) poe(X, Y, x === l - 1 && l < LG || y === alto - 1 ? beira : gira > 0 ? tinta(f[Math.min(AL - 1, Math.floor(y / alto * AL))][Math.min(LG - 1, Math.floor(x / l * LG))]) : verso); } }
    }
  }
  const acaba = () => { dias = null; sujo = true; };
  Detalhes.liga({
    endereco: 'folhinha',
    prepara() {
      let n = parseInt(busca.get('folhinha')); if (!(n > 0)) { let g = null; try { g = JSON.parse(le('jogo-casa')); } catch { } if (!g || !Number.isFinite(g.visto)) return; const agora = agoraMesmo(); n = diaDe(agora) - diaDe(Math.min(agora, g.visto) - (parseFloat(busca.get('fora')) || 0) * 36e5) - 1; }
      if (n < 1) return; dias = n <= TETO ? Array.from({ length: n }, (_, i) => n - i) : [n, 6, 5, 4, 3, 2, 1];
    },
    passo(t) {
      if (!dias) return; if (quieto) return acaba(); calmo ??= t;
      if (desde === null) { if (livre()) { if (t - calmo > 120) desde = t; } else calmo = t; return; }
      if (!noQuartoAgora() || t - desde > fim()) return acaba(); if (t - desde > COMECA) sujo = true;
    },
    segura: () => !!dias && !flagra && !TelaAv.atras() && !papelDoArco(),
    camada: () => dias ? { chave: ['folhinha', dias.length, desde === null || relogio - desde < COMECA ? 0 : Math.floor((relogio - desde) / 16)].join(), vidro: pinta_ } : null,
    zera: acaba,
  });
  return { dias: () => dias };
})();
