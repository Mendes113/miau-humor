(raiz => {
const hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
 
 
const LUZ = {
  manha: { amb: [.95, .985, 1.04], sol: [.23, .16, .02], lava: [206, 216, 224, .10], gato: [1.02, 1.01, 1.0], expo: .25,
    ceu: ['#c3dbe1', '#d5e4e0', '#ebead8', '#f7e4c8'], cid: ['#bccdcd', '#a5bbbd'], astro: 0, parede: [[66, 88], [108, 126], [60, 209], [-20, 209]], chao: [[-14, 216], [66, 216], [40, 262], [-60, 262]] },
  tarde: { amb: [1.0, .985, .95], sol: [.21, .16, .06], lava: [206, 188, 170, .07], gato: [1, 1, 1], expo: .3,
    ceu: ['#f3e6bd', '#fbedc4', '#fbe7b2', '#f8dda0'], cid: ['#ecc98b', '#dcb37a'], astro: 0, parede: [[68, 66], [114, 82], [138, 209], [32, 209]], chao: [[30, 216], [138, 216], [130, 241], [12, 241]] },
  entardecer: { amb: [.84, .71, .74], sol: [.24, .12, .02], lava: [158, 122, 126, .16], gato: [1.0, .89, .83], expo: .42,
    ceu: ['#a98199', '#cf9390', '#eda980', '#f9c884'], cid: ['#a8707c', '#7d566c'], astro: 0, parede: [[66, 62], [112, 112], [82, 209], [-34, 209]], chao: [[-26, 216], [100, 216], [66, 274], [-84, 274]] },
  noite: { amb: [.36, .42, .60], sol: [0, 0, 0], lava: [70, 66, 104, .10], gato: [.52, .53, .66], expo: 1,
    ceu: ['#1d2442', '#242d4e', '#2e385b', '#3b4567'], cid: ['#2a3252', '#1b2139'], astro: 1, parede: [[66, 62], [112, 112], [82, 209], [-34, 209]], chao: [[-26, 216], [100, 216], [66, 274], [-84, 274]] },
};
const FIO = [232, 168, 112], CONFUNDE = 14; 
const ABAJUR = [.68, .33, .0], NO_GATO = [.50, .34, .13], LADO = [.12, .11, .07];
 
const NIVEL = [0, .15, .30, .45, .57, .69];
 
const MARCAS = [[0, 'noite'], [5, 'noite'], [7.2, 'manha'], [10, 'manha'], [13, 'tarde'], [15.4, 'tarde'], [17.6, 'entardecer'], [18.6, 'entardecer'], [20.4, 'noite'], [24, 'noite']], DEGRAUS = 36;
const HORA_DE = { manha: 8.5, tarde: 14, entardecer: 18.4, noite: 21.5 };
const rampa = (h, a, b) => Math.max(0, Math.min(1, (h - a) / (b - a)));
function acesos(h) { 
  const passo = v => Math.round(v * 10) / 10;
  return { abajur: h > 12 ? passo(rampa(h, 17.45, 17.65)) : 1 - rampa(Math.round((h - 5) / 2.2 * DEGRAUS), 12, 29), luz: (i, n) => h > 12 ? passo(rampa(h, 17.8 + .45 * i / n, 17.9 + .45 * i / n)) : 1 - passo(rampa(h, 6.3 + .45 * i / n, 6.4 + .45 * i / n)) };
}
const emLab = ([r, g, b]) => { const f = v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }, h = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, R = f(r), G = f(g), B = f(b), X = h((.4124 * R + .3576 * G + .1805 * B) / .95047), Y = h(.2126 * R + .7152 * G + .0722 * B), Z = h((.0193 * R + .1192 * G + .9505 * B) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
const longe = (a, b) => { const p = emLab(a), q = emLab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
const mix = (a, b, u) => a + (b - a) * u, mixv = (a, b, u) => a.map((v, i) => Array.isArray(v) ? mixv(v, b[i], u) : mix(v, b[i], u));
function luzDa(h) {
  h = (h % 24 + 24) % 24; let i = 0; while (i < MARCAS.length - 2 && MARCAS[i + 1][0] <= h) i++;
  const [ha, a] = MARCAS[i], [hb, b] = MARCAS[i + 1], u = a === b ? 0 : Math.round(rampa(h, ha, hb) * DEGRAUS) / DEGRAUS, A = LUZ[a], B = LUZ[b], r = {};
  for (const k of ['amb', 'sol', 'lava', 'gato']) r[k] = mixv(A[k], B[k], u);
 
  for (const k of ['parede', 'chao']) r[k] = a === 'noite' && b === 'manha' ? B[k] : mixv(A[k], B[k], u);
  r.expo = mix(A.expo, B.expo, u); r.astro = mix(A.astro, B.astro, u); r.ceu = A.ceu.map((c, j) => mixv(hx(c), hx(B.ceu[j]), u)); r.cid = A.cid.map((c, j) => mixv(hx(c), hx(B.cid[j]), u)); r.passo = [u, a, b];
  r.chave = a + b + u; return r;
}
 
const BRISAS = [4, 16.5, 27.5, 44.5, 54, 72, 85, 103, 112.5], VOLTA = 124;
const forte = [[0, 0], [.0, 1], [.28, 2], [.62, 3], [1.3, 2], [1.75, 1], [2.25, 0], [2.6, 4], [3.2, 0], [3.7, 1], [4.4, 0]], fraca = [[0, 1], [.35, 2], [1.0, 1], [1.6, 0], [2.0, 4], [2.6, 0]];
function cortina(t, lado) {
  t %= VOLTA; if (lado) t -= .45; 
  for (let i = 0; i < BRISAS.length; i++) { const e = t - BRISAS[i]; if (e < 0 || e > 5) continue; const s = (i % 3 === 1) !== (lado && i % 2 === 1) ? fraca : forte; let d = 0; for (const [q, v] of s) if (q <= e) d = v; return d; }
  return 0;
}
function molha(L) { const c = L.astro, cinza = [mixv([172, 184, 190], [44, 52, 74], c), mixv([140, 154, 163], [30, 37, 56], c)]; return { ...L, sol: [.04 * c, .10 * c, .15 * c], rua: c, amb: L.amb.map((v, i) => v * mix([.86, .92, .98][i], [.71, .86, 1][i], c)), lava: mixv(L.lava, [120, 140, 160, L.lava[3] + .03], .5), gato: L.gato.map((v, i) => v * [.93, .96, 1][i]), ceu: L.ceu.map((v, i) => mixv(v, cinza[0].map(x => x + i * 5 * (1 - c)), .82)), cid: L.cid.map(v => mixv(v, cinza[1], .72)), astro: 0, chave: L.chave + 'chuva' }; }
raiz.LuzDoQuarto = { hx, LUZ, ABAJUR, NO_GATO, LADO, NIVEL, MARCAS, rampa, acesos, mix, mixv, luzDa, cortina, molha };
})(window);
