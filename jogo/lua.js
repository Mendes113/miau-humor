const Lua = (() => {
 
  function fase(ms) {
    const s = g => Math.sin(g * Math.PI / 180), T = (ms / 864e5 + 2440587.5 - 2451545) / 36525, e = 297.8501921 + 445267.1114034 * T, sol = 357.5291092 + 35999.0502909 * T, lua = 134.9633964 + 477198.8675055 * T;
    const a = (e + 6.289 * s(lua) - 2.1 * s(sol) + 1.274 * s(2 * e - lua) + .658 * s(2 * e) + .214 * s(2 * lua) + .11 * s(e)) / 360; return a - Math.floor(a);
  }
  const claro = u => (1 - Math.cos(2 * Math.PI * u)) / 2; 
  if (typeof module !== 'undefined') return module.exports = { fase, claro };
  const X0 = 99, Y0 = 45, FUNDO = 26, R = 5.6, CLARA = [243, 234, 208], MAR = [221, 208, 178], ESCURA = [46, 56, 92], HALO = [150, 160, 196], MARES = new Set(['-2,-2', '-1,-2', '-2,-1', '-1,-1', '1,0', '2,0', '2,1', '-1,2', '0,2', '0,-3', '-3,1']);
  let pedida = null, desce = 0, u = 0, k = 0, q = 0, visto = null, pontos_ = [];
 
  function desenha() {
    pontos_ = []; const lx = u < .5 ? -.8 : .8, ly = .6, abre = Math.cos(2 * Math.PI * (u < .5 ? u : 1 - u));
    for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) {
      const r = Math.hypot(x, y); if (r > R) { if (r < 9.4 && k > .02) pontos_.push([X0 + x, Y0 + y, HALO, (r < 7.4 ? .30 : .13) * k]); continue; }
      const a = (x * lx + y * ly) / R, b = (y * lx - x * ly) / R, acesa = k > .015 && a > abre * Math.sqrt(Math.max(0, 1 - b * b)) - .02; pontos_.push([X0 + x, Y0 + y, acesa ? MARES.has(x + ',' + y) ? MAR : CLARA : ESCURA, acesa ? 1 : .9]);
    }
  }
  Detalhes.liga({
    endereco: 'lua',
    prepara() { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(busca.get('lua') || ''); if (!m) return; pedida = new Date(+m[1], m[2] - 1, +m[3], 22).getTime(); if (HORA_FIXA === null) HORA_FIXA = 22; chuvaPedida ??= false; },
    passo() {
 
      let b = 0; if (lado) while (b < FUNDO && pontoDe(X0, Y0 + b - 8)[1] < 0) b++; if (b !== desce) { desce = b; sujo = true; }
      const n = Math.round(fase(pedida ?? agoraMesmo()) * 180) % 180; if (n === visto) return; visto = n; u = n / 180; k = claro(u); q = Math.round(Math.max(0, k - .55) / .45 * 4) / 4; desenha(); }, 
    camada: () => visto === null || chove() ? null : { chave: ['lua', visto, desce].join('.'),
      luz: L => q && L.astro ? { ...L, sol: L.sol.map((v, i) => v + [.07, .13, .20][i] * q * L.astro), chave: L.chave + 'lua' + q } : L,
      ceu(a, e, c) { const f = e.L.astro; if (!f) return; for (const [x, y, cor, forca] of pontos_) { const i = (y + desce) * c.W + x + c.M; if (c.noCeu(i)) for (let j = 0; j < 3; j++) a[i * 4 + j] += (cor[j] - a[i * 4 + j]) * forca * f; } } },
  });
  return { fase, claro, estado: () => ({ u, k, q }) };
})();
