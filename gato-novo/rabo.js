(raiz => {
const L = 25, R2 = 4.3, N = 100, EST = [0, .2, .4, .6, .8, 1];
 
const JEITOS = {
  chamado: { firme: [60, 86, 95, 85, 55, 12], balanca: [2, 5, 8, 10, 14, 20] }, 
  passeio: { firme: [-28, -52, -58, -28, 22, 58], balanca: [3, 6, 9, 12, 17, 24] }, 
};
const SENTADO = [0, -5, -60, -150, -180, -182], PONTA = [0, -5, -60, -150, -203, -240], ATRASO = [0, .25, .55, .9, 1.3, 1.7], VOLTA = 27;
 
const SOBE = { 1: [65, 227], 2: [65, 227], 3: [64.5, 224.5], 4: [64, 221.5], 5: [63.5, 218], 6: [63.5, 215] }, PASSO = [0, -1, -1, -1, -1, 0], GIRO = [[65, 227], [66, 227], [69, 226.5], [73, 226], [76, 225.5], [76, 225.5], [76, 230], [79, 229], [83, 228]];
const vira_ = b => [152 - b[0], b[1]], baseDe = (nome, n = 0) => { 
  const [, q, i, e] = /^([a-z]+)-(\d)?.*?(-e)?$/.exec(nome) || [], b = q === 'levanta' ? SOBE[i] : q === 'anda' ? [63.5, 213.5 + PASSO[i - 1]] : q === 'vira' ? GIRO[n] : [65, 227]; return { base: e ? vira_(b) : b, chao: q === 'anda' || q === 'levanta' && i > 2 ? 237 : 246, frente: q === 'anda' ? 999 : 233 };
};
 
function mono(ts, v, T) {
  const n = ts.length; if (T <= ts[0]) return v[0]; if (T >= ts[n - 1]) return v[n - 1]; let i = 0; while (i < n - 2 && ts[i + 1] <= T) i++;
  const d = j => (v[j + 1] - v[j]) / (ts[j + 1] - ts[j]), m = j => { if (j < 1 || j > n - 2) return 0; const a = d(j - 1), b = d(j); if (a * b <= 0) return 0; const h0 = ts[j] - ts[j - 1], h1 = ts[j + 1] - ts[j], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; return (w1 + w2) / (w1 / a + w2 / b); };
  const h = ts[i + 1] - ts[i], u = (T - ts[i]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v[i] + (u3 - 2 * u2 + u) * h * m(i) + (3 * u2 - 2 * u3) * v[i + 1] + (u3 - u2) * h * m(i + 1);
}
function linha([x, y], A, chao) {
  const P = [[x, y]]; for (let k = 0; k < N; k++) { const a = mono(EST, A, (k + .5) / N) * Math.PI / 180, dx = -Math.cos(a) * L / N; let X = x + dx, Y = y - Math.sin(a) * L / N; if (Y > chao) { X = x + (Math.sign(dx) || -1) * L / N; Y = y; } P.push([x = X, y = Y]); } return P;
}
const anel = n => n > L - 4.2 || n > 3 && (n - 3.4) % 5.2 < 2.5 ? 'k' : 'm';
function pinta(P, frenteY) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } x0 = Math.trunc(x0) - 3; y0 = Math.trunc(y0) - 3; const w = Math.trunc(x1) + 4 - x0, h = Math.trunc(y1) + 4 - y0;
  const a = Array(w * h).fill('.'), f = Array(w * h).fill(false); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let m = 1e9, i = 0; for (let k = 0; k <= N; k++) { const e = (P[k][0] - x - x0) ** 2 + (P[k][1] - y - y0) ** 2; if (e < m) { m = e; i = k; } } if (m <= R2) { a[y * w + x] = anel(i * L / N); f[y * w + x] = P[i][1] >= frenteY; } }
  const em = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? '.' : a[y * w + x], beira = (x, y) => em(x, y) !== '.' && (em(x - 1, y) === '.' || em(x + 1, y) === '.' || em(x, y - 1) === '.' || em(x, y + 1) === '.'), r = { tras: [], frente: [] };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let c = em(x, y); if (c === '.') continue; if (c !== 'k' && beira(x, y)) { let n = 0, k = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const e = em(x + i, y + j); if (e !== '.' && !beira(x + i, y + j)) { n++; if (e === 'k') k++; } } if (!n) continue; c = k * 2 > n ? 'k' : em(x + 1, y) === '.' && em(x - 1, y) !== '.' ? 'l' : 's'; }
    (f[y * w + x] ? r.frente : r.tras).push([x + x0, y + y0, c]);
  } return r;
}
function Rabo(lado0 = 0) {
  const doLado = (A, v) => v ? A.map(a => 180 - a) : A; let K = [[-1e6, doLado(SENTADO, lado0)]], bal = null;
  const curva = t => { const ts = K.map(k => k[0]); return EST.map((_, i) => mono(ts, K.map(k => k[1][i]), t)); };
  function angulos(t) { const A = curva(t); if (!bal || t < bal.de) return A; const f = Math.max(0, Math.min(1, (t - bal.de) / 8, (bal.ate - t) / 6)); return f ? A.map((a, i) => a + (bal.v ? -1 : 1) * bal.B[i] * f * Math.sin(2 * Math.PI * (t - bal.de) / VOLTA - ATRASO[i])) : A; }
  function poe(t, A, v = 0) { const era = K.at(-1)[1]; A = doLado(A, v); const d = A.map((a, i) => a - era[i]).sort((a, b) => a - b), g = 360 * Math.round((d[2] + d[3]) / 720); K.push([t, A.map(a => a - g)]); }
 
  function corta(t) { const a = angulos(t - 1), b = angulos(t); K = [[t - 1, a], [t, b]]; if (bal) bal = null; }
 
  function rumo(t, B, v, dura) { const A = angulos(t); corta(t); poe(t + dura, B, v); const F = K.pop()[1]; for (let k = 3; k <= dura; k += 3) K.push([t + Math.min(k, dura), A.map((a, i) => { const u = Math.max(0, Math.min(1, (k / dura - i * .09) / .55)); return a + (F[i] - a) * u * u * (3 - 2 * u); })]); K.at(-1)[1] = F; }
  const enrolado = (t, v) => { const A = angulos(t), S = doLado(SENTADO, v), g = 360 * Math.round((A[0] - S[0]) / 360); return A.every((a, i) => Math.abs(a - g - S[i]) < 62); }, sobe = (t, v) => { const a = doLado(angulos(t), v)[1]; return ((a % 360) + 360) % 360 < 135 && ((a % 360) + 360) % 360 > 30; };
  const eu = {
    angulos, jeito: null, pontos: (t, base, chao = 246, frente = 233) => pinta(linha(base, angulos(t), chao), frente), linha: (t, base, chao = 246) => linha(base, angulos(t), chao),
 
    levanta(t, jeito, v) {
      eu.jeito = jeito; const J = JEITOS[jeito], w = t + 6; if (!enrolado(t, v)) { rumo(t, J.firme, v, 26); bal = { de: w + 14, ate: 1e9, v, B: J.balanca }; return; }
      corta(t); poe(t + 3, [-45, -40, -52, -115, -172, -181], v); poe(t + 6, [-62, -74, -62, -52, -95, -160], v); poe(w + 3, [-42, -64, -70, -54, -42, -75], v);
      if (jeito === 'chamado') { poe(w + 6, [12, -28, -62, -66, -50, -48], v); poe(w + 10, [50, 48, 8, -26, -42, -38], v); poe(w + 14, [58, 80, 72, 40, 5, -12], v); poe(w + 19, J.firme, v); } else poe(w + 9, J.firme, v);
      bal = { de: w + (jeito === 'chamado' ? 17 : 7), ate: 1e9, v, B: J.balanca };
    },
 
    muda(t, jeito, v) { if (eu.jeito === jeito) return; eu.jeito = jeito; const J = JEITOS[jeito]; if (jeito !== 'chamado') rumo(t, J.firme, v, 20); else { corta(t); poe(t + 4, [8, -30, -50, -40, 8, 44], v); poe(t + 8, [46, 28, -8, -28, -10, 22], v); poe(t + 12, [58, 74, 58, 22, -4, -4], v); poe(t + 18, J.firme, v); } bal = { de: t + 16, ate: 1e9, v, B: J.balanca }; },
 
    senta(agora, t, v) {
      const alto = sobe(agora, v), J = JEITOS[eu.jeito], folga = alto ? 7 : 2; eu.jeito = null;
      if (J && bal && agora >= bal.de + 2 && t - agora >= 13) { bal.ate = t - folga; poe(t - folga, J.firme, v); } else corta(agora);
      t += Math.max(0, agora + 5 - t - (alto ? 1 : 4)); if (alto) { poe(t + 1, [22, 48, 78, 88, 72, 30], v); poe(t + 5, [-5, 4, 34, 64, 74, 52], v); poe(t + 9, [-5, -6, -8, 18, 40, 44], v); } else { poe(t + 4, [-22, -36, -32, -6, 24, 46], v); poe(t + 8, [-8, -20, -24, -6, 30, 58], v); }
      poe(t + 14, [0, -6, -32, -40, -14, 10], v); poe(t + 20, [0, -5, -55, -118, -128, -112], v); poe(t + 27, SENTADO, v);
    },
 
    vira(agora, t, v) {
      corta(agora); poe(t - 6, [0, -5, -42, -85, -105, -115], v); poe(t, [0, -12, -24, -30, -34, -28], v);
      for (const [d, A] of VIRADA) poe(t + d, A, v);
    },
 
    mexe(t, v) { if (!enrolado(t, v)) return; corta(t); for (const [d, A] of [[13, PONTA], [20, PONTA], [36, SENTADO]]) poe(t + d, A, v); },
 
    fita(t, F, v = 0, emenda = 10) {
      eu.jeito = null; const A0 = angulos(t); corta(t); let g = null; F.forEach((q, k) => { if (!q[3]) return;  const B = doLado(q[3], v); g ??= 360 * Math.round((A0[0] - B[0]) / 360); const u = Math.min(1, (k + 1) / emenda), m = u * u * (3 - 2 * u); K.push([t + k + 1, B.map((b, i) => A0[i] + (b + g - A0[i]) * m)]); });
    },
    parado(A) { K = [[-1e6, A]]; bal = null; eu.jeito = null; },
    enrola(v) { K = [[-1e6, doLado(SENTADO, v)]]; bal = null; eu.jeito = null; }, enrolado,
  }; return eu;
}
 
const SOME = Array.from({ length: 6 }, (_, k) => EST.map((_, i) => { if (!k) return [0, -12, -24, -30, -34, -28][i]; const u = Math.max(0, Math.min(1, (k - 3.3 - i * 1.55) / 6.6 + .5)), de = [0, -14, -18, -20, -20, -16][i]; return de + ([182, 188, 192, 192, 190, 186][i] - de) * u * u * (3 - 2 * u); }));
const VIRADA = [...SOME.map((A, k) => [k, A]).slice(1), ...[4, 3, 2, 1, 0].map((k, j) => [6 + j, SOME[k].map(a => 180 - a)]), [18, [180, 184, 214, 245, 258, 262]], [30, [180, 185, 240, 330, 360, 362]]];
Object.assign(raiz, { Rabo, RABO: { JEITOS, SENTADO, L, baseDe, GIRO, linha, pinta, VIRADA } });
})(typeof window === 'undefined' ? globalThis : window);
