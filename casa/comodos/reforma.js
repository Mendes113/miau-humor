window.Reforma = (() => {

function cozinha(folha, F) {
  const c = document.createElement('canvas'); c.width = folha.width; c.height = folha.height; const p = c.getContext('2d', { willReadFrequently: true }); p.drawImage(folha, 0, 0); const im = p.getImageData(0, 0, c.width, c.height), a = im.data, W = c.width, [x0, y0, , , ax, ay] = F.camadas.fundo;
  const n = Object.fromEntries(F.mats.map((m, i) => [m[0], i])), em = (x, y) => ((y - y0 + ay) * W + x - x0 + ax) * 4, le = (x, y) => a[em(x, y)], poe = (x, y, m) => { const i = em(x, y); a[i] = m; a[i + 3] = 255; };
  const LISA = le(-125, 100);
 
  const LAJE = [216, 224, 235, 250, 270, 290], f = y => .72 + (y - 216) / 150, mod = (v, m) => (v % m + m) % m;
  const piso = (x, y) => { let i = 0; while (y >= LAJE[i + 1]) i++; const k = Math.floor((x - 64) / f(y) / 18); return (k + i) % 2 ? n.ch2 : n.ch1; };
  const casa = (x, y) => {
    if (y >= 216) return piso(x, y); if (y === 209 || y === 215) return n.rodE; if (y > 209) return n.rod; if (y === 122 || y === 123) return n.cparE;
    if (y >= 124 && y <= 164) { const gx = mod(x - 1, 8), gy = (y - 124) % 8; if (gx === 0 || gy === 7) return n.lazuE; if (gy === 0) return n.lazuL; return mod(Math.floor((x - 1) / 8) * 7 + Math.floor((y - 124) / 8) * 13, 5) === 0 ? n.lazuL : n.lazu; }
    return y < 122 && x > 100 && x < 157 + (x + y) % 2 * 6 ? n.cpar : LISA; 
  };
 
  const DA_CASA = new Set(['cpar', 'cparS', 'cparL', 'cparE', 'lazu', 'lazuE', 'lazuL', 'rod', 'rodE', 'ch1', 'ch2'].map(k => n[k])).add(LISA), pega = (X0, Y0, X1, Y1) => { const l = []; for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const m = le(x, y); if (m > 1 && !DA_CASA.has(m)) l.push([x, y, m]); } return l; };
  const cadeira = pega(150, 149, 178, 225).filter(([x, y]) => x < 177 || y > 186 && y < 192 && x < 179), quadro = pega(149, 69, 186, 101), planta = pega(200, 138, 232, 175), mesa = pega(176, 176, 252, 225).filter(([x, y]) => !(x < 180 && y > 185));
  const limpa = (X0, Y0, X1, Y1) => { for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) if (!DA_CASA.has(le(x, y))) poe(x, y, casa(x, y)); }; limpa(131, 60, 268, 227); limpa(-188, 60, -132, 219);
  const solta = (l, dx, dy = 0) => { for (const [x, y, m] of l) poe(x + dx, y + dy, m); };
 
  const MESA = 202, CORTE = 16, A = 178, meio = 214; solta(mesa.filter(([x]) => x < meio), MESA - A); solta(mesa.filter(([x]) => x >= meio + CORTE), MESA - A - CORTE); solta(planta, MESA + 29 - 214); solta(quadro, MESA + 29 - 167);
  solta(cadeira, -178 - 152);
 
  frente = document.createElement('canvas'); frente.width = 90; frente.height = 120; const pf = frente.getContext('2d'); for (const k of ['sacolaTras', 'sacola']) { const [X, Y, w, h, bx, by] = F.camadas[k]; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (a[((j + by) * W + i + bx) * 4]) pf.fillRect(X + i - 50, Y + j - 160, 1, 1); }
  p.putImageData(im, 0, 0); return c;
}
let frente = null;
 
function sacola(q, X, oy) { if (!frente) return () => {}; const c = document.createElement('canvas'); c.width = 90; c.height = 120; const p = c.getContext('2d'); p.drawImage(q.canvas, -(X + 50), -(oy + 160)); p.globalCompositeOperation = 'destination-in'; p.drawImage(frente, 0, 0); return () => q.drawImage(c, X + 50, oy + 160); }
 
 
function tapa(folha, F, [X0, Y0, X1, Y1], dx, { troca = {}, tira = [] } = {}) {
  const c = document.createElement('canvas'); c.width = folha.width; c.height = folha.height; const p = c.getContext('2d', { willReadFrequently: true }); p.drawImage(folha, 0, 0); const im = p.getImageData(0, 0, c.width, c.height), a = im.data, W = c.width, [x0, y0, , , ax, ay] = F.camadas.fundo;
  const n = Object.fromEntries(F.mats.map((m, i) => [m[0], i])), em = (x, y) => ((y - y0 + ay) * W + x - x0 + ax) * 4, novo_ = Object.fromEntries(Object.entries(troca).map(([de, para]) => [n[de], n[para]]));
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const m = a[em(x + dx, y)]; a[em(x, y)] = novo_[m] ?? m; }
  for (const k of tira) { const [, , w, h, bx, by] = F.camadas[k]; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) a[((j + by) * W + i + bx) * 4] = 0; }
  p.putImageData(im, 0, 0); return c;
}
const banheiro = (folha, F) => tapa(folha, F, [-188, 48, -132, 215], 420, { tira: ['armarioBranco'] }), lavanderia = (folha, F) => tapa(folha, F, [-166, 60, -111, 215], 192, { troca: { lpar: 'lparS' } }); 
return { cozinha, sacola, FAZ: { cozinha, banheiro, lavanderia } };
})();
