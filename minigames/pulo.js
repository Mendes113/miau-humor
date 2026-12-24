(raiz => {
 
const ONDE = { rajado: { b: 12, m: 22, n: 27 }, preto: { b: 12, m: 24, n: 30 }, cinza: { b: 17, m: 32, n: 40 }, laranja: { b: 11, m: 28, n: 36 }, siames: { b: 15, m: 24, n: 30 }, tricolor: { b: 11, m: 22, n: 28 } };
const P = 14, CABE = 18; 
function parte(l, o) { 
  const h = l.length, w = l[0].length, corpo = l.map(r => [...r]), rabo = l.map(() => Array(w).fill('.'));
  for (let y = Math.max(0, h - 30); y < h; y++) { let e = o.b; for (let x = 1; x < w; x++) if (l[y][x] !== '.' && l[y][x - 1] === '.' && x >= o.b - 1 && x < o.m) { e = x; break; } for (let x = 0; x < e; x++) { rabo[y][x] = l[y][x]; corpo[y][x] = '.'; } }
  return { corpo, rabo, h, w };
}
function monta(q, o, sobe) {
  const { corpo, rabo, h, w } = parte(q.linhas, o), alt = h + CABE, S = Array.from({ length: alt }, () => Array(w + 4).fill('.')), D = 2, poe = (x, y, c) => { if (c && c !== '.' && y >= 0 && y < alt && x + D >= 0 && x + D < w + 4) S[y][x + D] = c; }, topo = h - P;
  const fila = (de, ate, quer) => { const L = []; const n = ate - de, dedos = 4; for (let j = 0; j < quer; j++) L.push(j >= quer - dedos ? ate - (quer - j) : de + Math.min(n - dedos - 1, Math.floor(j * (n - dedos) / Math.max(1, quer - dedos)))); return L; }; 
 
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (rabo[y][x] !== '.') { if (sobe) poe(x + 1, h - 10 + (h - 1 - y) - 2, rabo[y][x]); else poe(x + 1, y - 9, rabo[y][x]); }
  const dir = Math.max(...corpo.slice(h - 8, h - 3).map(r => { let x = w - 1; while (x && r[x] === '.') x--; return x; }));
  if (sobe) {
    const pe = fila(h - 10, h, 12); 
    pe.forEach((yo, j) => { for (let x = o.b; x < o.m; x++) { const c = corpo[yo][x]; if (c !== '.' && x < o.b + 9) poe(dir - (x - o.b) - 1, h - 6 + j, c); } });
  }
  for (let y = 0; y < topo; y++) for (let x = 0; x < w; x++) poe(x, y, corpo[y][x]);
 
  const coxa = fila(topo, h, sobe ? P + 7 : P - 3); coxa.forEach((yo, j) => { const tira = sobe ? Math.max(0, Math.round((j - 5) / 15 * 6)) : 0; let e = o.b; while (e < o.m && corpo[yo][e] === '.') e++; for (let x = e; x < o.m; x++) { if (x >= e + 3 && x < e + 3 + tira) continue; poe(x < e + 3 ? x + tira : x, topo + j, corpo[yo][x]); } });
 
  const mao = fila(topo, h, sobe ? P - 5 : P + 6); if (sobe) for (let y = topo; y < h - 2; y++) for (let x = o.m; x <= dir - 1; x++) poe(x, y, corpo[topo + 1][Math.min(dir - 1, x)] === '.' ? corpo[topo + 1][o.m + 2] : corpo[topo + 1][x]);
  mao.forEach((yo, j) => { const abre = sobe ? 0 : j > 10 ? 1 : 0; for (let x = o.m; x < o.n; x++) poe(x - abre, topo + j, corpo[yo][x]); for (let x = o.n; x < w; x++) poe(x + (abre && x > o.n ? 1 : 0), topo + j, corpo[yo][x]); });
  return { x: q.x - D, y: q.y, linhas: S.map(r => r.join('')) };
}
raiz.Pulo = { ONDE, monta, poe(gato, desenho) { const o = ONDE[desenho] || ONDE.rajado, Q = gato.quadros; for (const r of [1, 2, 3]) { Q['pulo-sobe-' + r] ||= monta(Q['sentado-11' + r], o, true); Q['pulo-desce-' + r] ||= monta(Q['sentado-11' + r], o, false); } return gato; } };
})(typeof window === 'undefined' ? globalThis : window);
