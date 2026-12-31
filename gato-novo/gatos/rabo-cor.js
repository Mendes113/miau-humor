(raiz => {
const COR = { laranja: 'slmm', preto: 'qhlm', siames: 'uxvv', cinza: 'shlm' }, PRETO = 'kjpp', LARANJA = 'flmm'; 
const VIZ = [[0, 1, 1], [0, -1, 1], [1, 0, 1], [-1, 0, 1], [1, 1, 1.41], [1, -1, 1.41], [-1, 1, 1.41], [-1, -1, 1.41]], ch = (x, y) => (y + 512) * 2048 + x + 512;
function caminho(P, [bx, by]) {
  const D = new Map(), S = new Set(P.map(([x, y]) => ch(x, y))); let p0 = null, m = 1e9; for (const [x, y] of P) { const d = Math.hypot(x - bx, y - by); if (d < m) { m = d; p0 = [x, y]; } } if (!p0) return D;
  D.set(ch(...p0), m); const fila = [p0]; while (fila.length) { const [x, y] = fila.shift(), d = D.get(ch(x, y)); for (const [j, i, w] of VIZ) { const n = ch(x + i, y + j); if (S.has(n) && d + w < (D.get(n) ?? 1e9) - 1e-9) { D.set(n, d + w); fila.push([x + i, y + j]); } } }
  return D;
}
 
function beiras(P, tem) {
  const r = new Map(), oco = (x, y) => !tem.has(ch(x, y)), beira = [];
  for (const [x, y] of P) {
    let nx = 0, ny = 0; for (let j = -3; j < 4; j++) for (let i = -3; i < 4; i++) if (i * i + j * j < 12 && oco(x + i, y + j)) { nx += i; ny += j; }
    if (oco(x - 1, y) || oco(x + 1, y) || oco(x, y - 1) || oco(x, y + 1)) { r.set(ch(x, y), nx - ny > 0 ? 1 : 0); beira.push([x, y]); } else r.set(ch(x, y), oco(x + 2, y) && nx > 1.5 * Math.abs(ny) ? 2 : 3);
  }
 
  for (const u of [1, 0]) { const visto = new Set(); for (const [x, y] of beira) { if (r.get(ch(x, y)) !== u || visto.has(ch(x, y))) continue; const g = [[x, y]]; visto.add(ch(x, y)); for (const [a, b] of g) for (const [j, i] of VIZ) { const n = ch(a + i, b + j); if (r.get(n) === u && !visto.has(n)) { visto.add(n); g.push([a + i, b + j]); } } if (g.length < 4) for (const [a, b] of g) r.set(ch(a, b), 1 - u); } }
  return r;
}
function corRabo(desenho, { tras = [], frente = [] }, base, { branco = desenho === 'tricolor' ? 3 : 0, montado = false, chao = 234 } = {}) {
  const fim_ = c => montado && c === 'k' ? 'D' : c; if (desenho === 'rajado') return { tras: tras.map(([x, y, c]) => [x, y, fim_(c)]), frente: frente.map(([x, y, c]) => [x, y, fim_(c)]) };
  let P = [...tras.map(([x, y]) => [x, y, 0]), ...frente.map(([x, y]) => [x, y, 1])]; const D = caminho(P, base), fim = Math.max(...D.values());
  if (desenho === 'cinza') { const tem = new Set(P.map(([x, y]) => ch(x, y))), mais = new Map(); for (const [x, y, f] of P) { const d = D.get(ch(x, y)); if (d < 5) continue; for (const [j, i] of VIZ.slice(0, 4)) { const n = ch(x + i, y + j); if (y + j <= Math.max(chao, y) && !tem.has(n) && d < (mais.get(n)?.[3] ?? 99)) mais.set(n, [x + i, y + j, f, d]); } } for (const [n, [x, y, f, d]] of mais) { P.push([x, y, f]); D.set(n, d); } }
  const tem = new Set(P.map(([x, y]) => ch(x, y))), papel = beiras(P, tem), r = { tras: [], frente: [] };
  for (const [x, y, f] of P) {
    const d = D.get(ch(x, y)), u = papel.get(ch(x, y));
    let c = (desenho === 'tricolor' ? branco === 3 || d <= fim * .34 ? PRETO : LARANJA : COR[desenho])[u];
    if (desenho === 'laranja' && (d + .6) % 4.6 < 1.9 && d < fim - 2) c = u ? 'f' : 'd'; if (desenho === 'siames' && d < 4) c = 'xzxx'[u];
    (f ? r.frente : r.tras).push([x, y, fim_(c)]);
  }
  return r;
}
raiz.corRabo = corRabo;
})(typeof window === 'undefined' ? globalThis : window);
