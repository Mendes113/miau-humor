const Figuras = (() => {
  const E = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, R = (a, b, c, d) => (x, y) => x >= a && x < c && y >= b && y < d;
  const P = (...p) => (x, y) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, e] = p[j]; if (b > y !== e > y && x < (c - a) * (y - b) / (e - b) + a) d = !d; } return d; };
  const e_ = (...f) => (x, y) => f.every(g => g(x, y)), ou = (...f) => (x, y) => f.some(g => g(x, y)), nao = f => (x, y) => !f(x, y), em = (dx, dy, f) => (x, y) => f(x - dx, y - dy);
  const bola = E(0, 0, 13, 13), rato = ou(E(2, -9, 13, 9), P([-19, -6], [-7, -16], [-5, -1])), peixe = ou(E(-3, -12, 13.5, 9.5), P([7, -12], [18, -22], [15, -12], [18, -2]));
  const pena = (a, h) => { const c = Math.cos(a), s = Math.sin(a), f = l => (x, y) => { const v = y - 1, k = x * c + v * s, m = -x * s + v * c; return E(0, -h / 2, l, h / 2)(k, m); }; return [f(4.6), f(1)]; }, [p1, r1] = pena(-.72, 16), [p2, r2] = pena(.72, 16), [p3, r3] = pena(0, 19);
  const saco = (x, y) => { const a = Math.abs(x), b = Math.abs(y); return a <= 12.5 - 1.6 * Math.cos(y / 12.5 * 1.57) && b <= 12.5 - 1.6 * Math.cos(x / 12.5 * 1.57); }, folha = ou(E(0, -4.5, 2.6, 4), E(-4, -.5, 4, 2.4), E(4, -.5, 4, 2.4), R(-.7, 0, .7, 6));
  const gota = ou(E(0, 2, 13, 13), P([-8, -7], [8, -7], [2.2, -14], [-2.2, -14])), no = ou(R(-3, -17, 3, -14.6), R(-1.6, -15, 1.6, -12.6));
  const meia = ou(R(-11, -15, 2, 7), E(-4.5, 7.5, 7, 6.8), P([-4, 2], [3, 1], [12, 5], [12, 14], [-4, 14.3]), E(11, 9.6, 5, 4.7));
  const D = { 
    novelo: { contorno: '#5a1f33', f: [[bola, '#d8607a'], [e_(bola, (x, y) => ((x + y + 60) % 6 + 6) % 6 < 1.5), '#a83f5c'], [e_(E(3, -3, 9, 7), (x, y) => ((x - (y - 13) * .9 + 60) % 5 + 5) % 5 > 1.4), '#ee8fa0'], [e_(E(-6, 6, 7, 6), (x, y) => (((y - 13) * 1.3 - x * .4 + 60) % 5 + 5) % 5 > 1.6), '#c44f6b']] },
    ratinho: { contorno: '#2b2d3d', meio: [-1, -10], f: [[e_(E(13, -16, 6, 9), nao(E(12, -16, 4.2, 7)), x => x > 10), '#e58a9a'], [rato, '#a9adbd'], [e_(rato, (x, y) => y > -5), '#81859a'], [e_(rato, (x, y) => y < -14 && x > 0), '#c9ccd8'], [E(-3, -18, 5.4, 5.4), '#a9adbd'], [E(-3, -18, 3.2, 3.4), '#e58a9a'], [E(-18, -7, 1.9, 1.9), '#e0596a'], [E(-11, -10, 1.7, 1.9), '#1d1a26'], [ou(R(4, -13, 5.2, -4), R(2.6, -11.6, 6.6, -10.4), R(2.6, -7.6, 6.6, -6.4)), '#5a5e74']] },
    peixe: { contorno: '#5a2a1c', meio: [0, -12], f: [[peixe, '#ee8f45'], [e_(peixe, (x, y) => y > -8), '#cc6a30'], [e_(peixe, ou(R(-4, -30, -1, 0), R(2, -30, 5, 0), R(14, -30, 16, 0))), '#f8e3bd'], [P([-6, -20], [3, -26], [4, -19]), '#cc6a30'], [ou(P([-13, -16], [-12, -17], [-8, -13], [-9, -12]), P([-9, -17], [-8, -16], [-12, -12], [-13, -13])), '#2e1a18']] },
    penas: { contorno: '#2c2433', f: [[R(-1.3, 0, 1.4, 17), '#c99a63'], [p1, '#ec6f9a'], [r1, '#fbd0de'], [p2, '#7fc46a'], [r2, '#dcf2c8'], [p3, '#f4c84e'], [r3, '#fff2c0'], [E(0, 1.5, 3.2, 3.2), '#d9483e'], [E(-1, .5, 1, 1), '#ffb3a0'], [R(-2.4, 14, 2.4, 17), '#8a5f38']] },
    erva: { contorno: '#24452c', f: [[saco, '#7cb35a'], [e_(saco, (x, y) => x + y > 12), '#4f8a45'], [e_(saco, (x, y) => x + y < -13), '#a8d67a'], [e_(saco, (x, y) => Math.max(Math.abs(x), Math.abs(y)) > 8.6 && Math.max(Math.abs(x), Math.abs(y)) < 9.8 && (x + y + 60 | 0) % 3 > 0), '#dff0b4'], [folha, '#f2f7d8']] },
 
    meia: { contorno: '#4a2030', f: [[meia, '#f2e6cf'], [e_(meia, (x, y) => ((x * .2 + y + 60) % 7 + 7) % 7 < 2.6 && y < 4), '#d9604f'], [e_(meia, E(-6, 9, 5.4, 5.6)), '#d9604f'], [e_(meia, (x, y) => x > 9.5), '#d9604f'], [e_(meia, (x, y) => y < -11), '#d9604f'], [e_(meia, (x, y) => y < -11 && (x + 60 | 0) % 3 === 0), '#f08d72'], [e_(meia, (x, y) => x < -9.5 && y > -10 && y < 4), '#fffaf0'], [e_(meia, (x, y) => y > 12.5), '#c9b893']] },
    mola: { contorno: '#3b2336', f: [[(x, y) => Math.abs(x) <= 9.5 && Math.abs(y) < 13 && ((y - x * .32 + 60.6) % 6 + 6) % 6 < 1.7, '#8a4a6a'], ...['#e8574f', '#f3a43c', '#f6dc58', '#86c45c', '#c07ad0'].flatMap((c, i) => { const y0 = -11 + i * 5.6, faixa = (x, y) => Math.abs(x) <= 10.5 - (Math.abs(y - y0 - x * .22) > 1.2 ? 1 : 0) && Math.abs(y - y0 - x * .22) <= 1.9; return [[faixa, c], [e_(faixa, (x, y) => x > -7 && x < -1 && y - y0 - x * .22 < -.6), '#fff3cf']]; })] },
    guizo: { contorno: '#3a2352', f: [[E(0, 0, 12.5, 12.5), '#9a63c9'], [e_(E(0, 0, 12.5, 12.5), (x, y) => x + y > 9), '#6f3f9e'], [e_(E(0, 0, 12.5, 12.5), (x, y) => x + y < -9), '#c493e6'], [ou(E(0, 0, 5.8, 5.8), E(-9, -1, 1.8, 3), E(9, 1, 1.8, 3), E(1, -9.4, 3, 1.8), E(-1, 9.4, 3, 1.8)), '#3a2352'], [E(0, 0, 4.8, 4.8), '#f1bd3e'], [e_(E(0, 0, 4.8, 4.8), (x, y) => x + y > 3), '#b57f24'], [E(-1.8, -2, 1.5, 1.3), '#fff0b0'], [ou(R(-3.4, .6, 3.4, 1.7), R(-.6, .8, .6, 4)), '#5a3a18']] },
    abelha: { contorno: '#33261c', f: [[E(-4, -10, 4.6, 6), '#f4ead6'], [E(5, -10, 4.6, 6), '#f4ead6'], [E(-4, -9, 2.4, 3.8), '#d8c6a4'], [E(5, -9, 2.4, 3.8), '#d8c6a4'], [P([-17, 2], [-10, -1.6], [-10, 5.6]), '#33261c'], [E(0, 2, 13, 9), '#f5c541'], [e_(E(0, 2, 13, 9), (x, y) => y > 6), '#d3922a'], [e_(E(0, 2, 13, 9), ou(R(-9, -20, -5.4, 20), R(-2, -20, 1.6, 20))), '#4a3524'], [e_(E(0, 2, 13, 9), (x, y) => y < -3.6 && x > 2 && x < 9), '#ffe58e'], [E(8, .6, 1.7, 2), '#1d1a26'], [R(8, -1, 9, 0), '#ffffff'], [E(6.2, 5, 1.9, 1.3), '#ee8f7a']] },
    caixa: { contorno: '#4d3018', f: [[P([-17, -7], [-19, -12.5], [-8, -13], [-5, -7]), '#d9a866'], [P([17, -7], [19, -12.5], [8, -13], [5, -7]), '#d9a866'], [R(-17, -8, 17, 14), '#c48f50'], [R(-17, -8, 17, -5), '#8f6231'], [R(-17, 10, 17, 14), '#a87439'], [R(-17, -5, -14, 12), '#dba968'], [R(-2.5, -5, 2.5, 14), '#e7cf9b'], [R(-2.5, 10, 2.5, 14), '#c9ad74'], [ou(E(9, 5, 2.6, 2), E(6.4, 1.6, 1, 1.2), E(9, .6, 1, 1.2), E(11.6, 1.6, 1, 1.2)), '#6d4520'], [ou(R(-12, 1, -5, 2), R(-12, 4, -7, 5)), '#8f6231']] },
    sache: { contorno: '#5b2412', f: [[R(-10, -14, 10, 14), '#ef7f34'], [R(-10, -14, -7, 14), '#ffab5c'], [R(7, -14, 10, 14), '#bf5520'], [ou(R(-10, -14, 10, -11), R(-10, 11, 10, 14)), '#ffd69a'], [e_(ou(R(-10, -14, 10, -11), R(-10, 11, 10, 14)), (x, y) => (x + 60 | 0) % 3 === 0), '#d9823c'], [E(0, 0, 6.6, 6.6), '#fff1cf'], [ou(E(-1, 0, 3.6, 2.4), P([2, 0], [5.4, -2.8], [5.4, 2.8])), '#c4442c'], [R(-3, -1, -2, 0), '#fff1cf']] },
 
    bexiga: { contorno: '#16384f', f: [[no, '#e9fbff'], [gota, '#e9fbff'], [E(0, 2, 11.4, 11.4), '#8fdcf2'], [e_(E(0, 2, 11.4, 11.4), (x, y) => y > 2 + Math.sin(x * .55) * 1.1), '#3aa4d8'], [e_(E(0, 2, 11.4, 11.4), nao(E(-1.6, .4, 10.6, 10.6))), '#2579b0'], [ou(E(-5.4, -3.6, 2.6, 3.8), E(-7.4, 3.6, 1.3, 1.6)), '#ffffff'], [E(5.4, 8, 2, 1.4), '#bff0ff']] },
  };
  const feitas = {}, L = 24, novo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
 
  function figura(nome) {
    if (feitas[nome]) return feitas[nome]; const c = novo(L * 2, L * 2), g = c.getContext('2d', { willReadFrequently: true }), d = D[nome], [mx, my] = d.meio || [0, 0], cor = Array(L * L * 4).fill(null);
    for (const [f, tinta] of d.f) for (let j = 0; j < L * 2; j++) for (let i = 0; i < L * 2; i++) if (f(i - L + .5 + mx, j - L + .5 + my)) cor[j * L * 2 + i] = tinta;
    const tem = (i, j) => i >= 0 && j >= 0 && i < L * 2 && j < L * 2 && cor[j * L * 2 + i];
    for (let j = 0; j < L * 2; j++) for (let i = 0; i < L * 2; i++) { const cheio = tem(i, j); if (cheio || tem(i - 1, j) || tem(i + 1, j) || tem(i, j - 1) || tem(i, j + 1)) { g.fillStyle = cheio ? cor[j * L * 2 + i] : d.contorno; g.fillRect(i, j, 1, 1); } }
    return feitas[nome] = c;
  }
 
  function metades(nome, ang, dentro = '#f3ead2') {
    const f = figura(nome), g = f.getContext('2d').getImageData(0, 0, L * 2, L * 2).data, nx = -Math.sin(ang), ny = Math.cos(ang);
    return [-1, 1].map(lado => { const c = novo(L * 2, L * 2), t = c.getContext('2d'); let sx = 0, sy = 0, n = 0; for (let j = 0; j < L * 2; j++) for (let i = 0; i < L * 2; i++) { const o = (j * L * 2 + i) * 4; if (!g[o + 3]) continue; const d = ((i - L + .5) * nx + (j - L + .5) * ny) * lado + (i + j & 1 ? .5 : -.4); if (d < 0) continue; t.fillStyle = d < 2.2 ? dentro : `rgb(${g[o]},${g[o + 1]},${g[o + 2]})`; t.fillRect(i, j, 1, 1); sx += i; sy += j; n++; } return { c, nx: nx * lado, ny: ny * lado }; });
  }
  return { figura, metades, nomes: Object.keys(D), L };
})();
if (typeof module !== 'undefined') module.exports = Figuras;
