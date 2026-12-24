(raiz => {
const { hx, NO_GATO } = LuzDoQuarto, { pedacos } = CenaCade, { canto: cantoDe } = CantosDaCasa, OLHO = 'ygIJB', cap = v => Math.max(0, Math.min(255, Math.round(v)));
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const SAIDA = 280; 
 
 
const linear = Float32Array.from({ length: 256 }, (_, v) => (v /= 255) > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92), raizC = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
const emLab = c => { const [r, g, b] = c.map(v => linear[cap(v)]), x = raizC((.4124 * r + .3576 * g + .1805 * b) / .95047), y = raizC(.2126 * r + .7152 * g + .0722 * b), z = raizC((.0193 * r + .1192 * g + .9505 * b) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
function FioDeLuz(a, w, h, { letra, atras, coberto, lado = 1, f1 = 0 }) {
  const CONFUNDE = 15, some = new Map(), tem = (x, y) => x >= 0 && y >= 0 && x < w && y < h && letra(x, y) !== '.' && a[(y * w + x) * 4 + 3], quente = [255, 232, 190].map((v, i) => v + ([232, 168, 112][i] - v) * Math.min(1, f1)), frio = [176, 190, 214], DOSES = [.6, -.6, .8, -.8, 1, -1], tinge = (c, sombra, k) => c.map((v, i) => k > 0 ? v + ((sombra ? frio : quente)[i] - v) * .45 * k : v * (1 + .4 * k));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!tem(x, y) || OLHO.includes(letra(x, y)) || coberto(x, y)) continue;
    let viz = [], sombra = true, frente = false; const tapa = []; for (const [i, j, luz] of [[lado, 0, 1], [0, -1, 1], [-lado, 0, 0]]) if (!tem(x + i, y + j)) { viz.push([x + i, y + j]); if (luz) sombra = false; } else if (coberto(x + i, y + j)) tapa.push([x + i, y + j]); if (!viz.length) { if (!tapa.length) continue; viz = tapa; frente = true; }
    const j = (y * w + x) * 4, meu = [a[j], a[j + 1], a[j + 2]], casas = viz.map(([X, Y]) => atras(X, Y)).filter(Boolean).map(emLab); if (!casas.length) continue;
    const longe = c => { const l = emLab(c); return Math.min(24, ...casas.map(f => Math.hypot(f[0] - l[0], f[1] - l[1], f[2] - l[2]))); }; some.set(y * w + x, [longe(meu) < CONFUNDE, DOSES.map(k => longe(tinge(meu, sombra, k)) * !(frente && k > 0)), sombra, frente, longe(meu)]); }
 
  for (const [i, [perto, doses, sombra, frente, antes]] of some) { let n = 0, t = 0; const soma = DOSES.map(() => 0); let m = 0; for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const v = some.get(i + y * w + x); if (!v || v[3] !== frente || Math.abs((i + x) % w - i % w) > 4) continue; if (Math.max(Math.abs(x), Math.abs(y)) < 3) { t++; if (v[0]) n++; } if (v[0]) { v[1].forEach((d, k) => soma[k] += (d > 13) + d / 999); m++; } } if (perto ? n * 4 <= t : n * 2 <= t) continue;
    const j = i * 4; let k = soma.findIndex(d => d / m > .9); if (k < 0) k = soma.indexOf(Math.max(...soma)); for (const passo of [2, 1]) if (doses[k] < 14) for (let o = passo === 2 ? k % 2 : 0; o < 6; o += passo) if (doses[o] > doses[k]) k = o; if (doses[k] <= antes) continue; const v = tinge([a[j], a[j + 1], a[j + 2]], sombra, DOSES[k]); a[j] = v[0]; a[j + 1] = v[1]; a[j + 2] = v[2]; }
}
function PedacoDele(G, { desenho = 'rajado', branco = 0 } = {}) {
  let formas = {}, prontos = {}, luzDe = '';
 
  function vida(c, t, quieto) {
    if (quieto) return [0, 0]; if (c.pedaco === 'rabo') return [Math.round(Math.sin(t * 2.1) * Math.max(.25, Math.sin(t * .6)) * 4) / 4, 0];
    if (c.pedaco === 'pata' || c.pedaco === 'patas') { const u = t % 3.4; return [u > 2.4 && u < 2.6 || u > 2.8 && u < 3 ? 1 : 0, 0]; }
    if (c.pedaco === 'bola') return [t % 4 > 2.2 ? 1 : 0, t % 5.3 > 4.1 ? 1 : 0];
    const p = t % 3.7, o = t % 6.1; return [0, p < .07 || p > .17 && p < .24 ? 2 : p < .24 ? 3 : o > 5 && o < 5.4 ? 4 : 0];
  }
  function forma(c, [a, b]) {
    const id = [c.id, c.x, a, b].join(); if (formas[id]) return formas[id]; const o = { ...c, branco }; if (c.fino) o.g = c.fino[desenho] || 1;
    if (c.pedaco === 'rabo') o.pts = c.pts.map((p, i) => i < 3 ? [p[0] + [3, 2, 1][i] * a, p[1] - [1, 0, 0][i] * a] : p); else if (c.pedaco === 'pata') o.y -= 2 * a; else if (c.pedaco === 'patas') o.sobe = 3 * a; else if (c.pedaco === 'bola') { o.y -= o.ry < 6 ? 0 : a; o.olho = b; } else o.quadro = b === 2 ? 'sentado-121' : b === 3 ? 'sentado-131' : b === 4 ? 'orelha-2' : 'sentado-111';
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const l = [...pedacos[c.pedaco](G, desenho, o).m.values()].filter(([x, y]) => !c.recorte || x >= c.recorte[0] && y >= c.recorte[1] && x <= c.recorte[2] && y <= c.recorte[3]); for (const [x, y] of l) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const m = new Set(l.map(([x, y]) => (y + 100) * 4096 + x + 1024)); return formas[id] = { id, l, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, tem: (x, y) => m.has((y + 100) * 4096 + x + 1024) };
  }
 
  function pronto(c, f, { L, forca, chave, atras }) {
    if (chave !== luzDe) { prontos = {}; luzDe = chave; } const quem = f.id + (atras ? atras.id : ''); if (prontos[quem]) return prontos[quem];
    const f1 = forca * L.expo ** .2 * (c.perto ?? 1), e = c.escuro || 0, tab = {}, cor = n => tab[n] ||= 'rgb(' + hx(G.cor[n]).map((v, i) => { const olho = OLHO.includes(n); let k = L.gato[i] + NO_GATO[i] * f1 * (n === 'h' || n === 'q' ? 1.25 : 1); if (olho) return cap(v * Math.max(k, .95)); return cap(Math.min(v * k, Math.max(v, [250, 226, 190][i])) * (1 - e) + [22, 18, 30][i] * e); }) + ')';
    const a = tela(f.w, f.h), p = a.getContext('2d'), s = tela(f.w, f.h), r = s.getContext('2d'); r.fillStyle = '#1e1420'; for (const [x, y, n] of f.l) { p.fillStyle = cor(n); p.fillRect(x - f.x, y - f.y, 1, 1); r.fillRect(x - f.x, y - f.y, 1, 1); }
    if (atras) { const im = p.getImageData(0, 0, f.w, f.h), de = new Map(f.l.map(([x, y, n]) => [(y - f.y) * f.w + x - f.x, n])), [sx, sy] = c.sombra || [0, 0], escura = (x, y) => c.sombra && f.tem(x + f.x - sx, y + f.y - sy) ? .34 : 0; FioDeLuz(im.data, f.w, f.h, { letra: (x, y) => de.get(y * f.w + x) || '.', atras: (x, y) => atras.cor(x + f.x, y + f.y, escura(x, y)), coberto: (x, y) => atras.coberto(x + f.x, y + f.y), lado: atras.lado(c), f1 }); p.putImageData(im, 0, 0); }
    return prontos[quem] = { c: a, s };
  }
  const fuga = c => { if (c.sai) return c.sai; if (c.pedaco === 'bola') return [0, 0]; if (c.pedaco !== 'rabo') return [0, c.pedaco === 'patas' || c.pedaco === 'pata' ? -18 : 26]; const [a, b] = c.pts.slice(-2), n = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / n * 34, (b[1] - a[1]) / n * 34]; };
  return {
    desenho, poe(q, ox, oy, c, { t = 0, sai = 0, quieto = false, luz, tapado = null }) {
      const f = forma(c, vida(c, t, quieto || sai > 0)), p = pronto(c, f, luz), u = sai * sai, d = fuga(c).map(v => Math.round(v * u)); if (sai >= 1) return;
      q.save(); q.beginPath(); if (tapado) { for (let y = f.y - 2; y <= f.y + f.h + 2; y++) for (let x = f.x - 3; x <= f.x + f.w + 3; x++) if (!tapado(x, y)) q.rect(ox + x, oy + y, 1, 1); q.clip(); } else if (c.recorte) { const [x0, y0, x1, y1] = c.recorte; q.rect(ox + x0, oy + y0, x1 - x0 + 1, y1 - y0 + 1); q.clip(); }
      const some = sai < .4 ? 1 : sai < .7 ? .66 : .33; if (c.sombra) { q.globalAlpha = .34 * some; q.drawImage(p.s, ox + f.x + d[0] + c.sombra[0], oy + f.y + d[1] + c.sombra[1]); } q.globalAlpha = some; q.drawImage(p.c, ox + f.x + d[0], oy + f.y + d[1]); q.restore();
    },
    vida, caixa(c) { if (c.toque) { const [x0, y0, x1, y1] = c.toque; return { x0, y0, x1, y1 }; } const f = forma(c, [0, 0]); return { x0: f.x - 3, y0: f.y - 3, x1: f.x + f.w + 3, y1: f.y + f.h + 3 }; }, forma: c => forma(c, [0, 0]), chave: (c, t, quieto) => vida(c, t, quieto).join(),
    nele(c, x, y) { const f = forma(c, [0, 0]); for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) if (a * a + b * b <= 17 && f.tem(Math.round(x) + a, Math.round(y) + b)) return true; return false; },
  };
}
 
 
 
const CORPO = { cabeca: [3, 71, 12.5, 10], barriga: [2.5, 94, 13, 17] }, DOBRAS = [[.32, .5, 2], [.71, .82, 1]]; 
function PanoComEle(SALA, lado) {
  const k = SALA.camadas[`cort${lado}0`], s = lado === 'E' ? 1 : -1, meio = lado === 'E' ? 62 : 116, feitos = {}, x0 = k.x - SALA.M, liso = v => v * v * (3 - 2 * v);
  return (f, a, h = 12) => {
    const dia = h >= 5.5 && h < 19.5, id = lado + [f, a, +dia].join(); if (feitos[id]) return feitos[id]; const pontos = [], [hx_, hy, hr, hs] = CORPO.cabeca, [bx, by, br, bs] = CORPO.barriga, r = br + a * .8, meia = (y, cy, ry) => Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2));
    const linha = y => { const l = k.linhas[y - k.y], c = []; for (let x = 0; x < l.length; x++) if (l[x] !== '.') c.push([(x0 + x - meio) * s, SALA.letras[l[x]]]); return c.sort((p, q) => p[0] - q[0]); }, dentro_ = y => y < hy ? hx_ + hr * (y > hy - hs ? meia(y, hy, hs) : 0) : y < by ? Math.max(hx_ + hr * meia(y, hy, hs), bx + r * meia(y, by, bs)) : bx + r * meia(y, by, bs);
    const borda = (y, k) => { let t = 0; for (let i = -5; i <= 5; i++) { const l = linha(y + i); t += l[k ? l.length - 1 : 0][0]; } return t / 11; }; 
    const abre = y => { let n = 0, t = 0; for (let i = -3; i <= 3; i++) { t += dentro_(y + i); n++; } return t / n; };
    for (let y = k.y; y < k.y + k.linhas.length; y++) {
      const l = linha(y), a0 = l[0][0], b0 = l.at(-1)[0], sobe = y < 66 ? liso(Math.max(0, (y - 57) / 9)) : y > 108 ? liso(Math.max(0, (124 - y) / 16)) : 1, alvo = y < 66 ? abre(66) : y > 104 ? abre(104) : abre(y), abriu = Math.max(0, alvo - b0) * sobe * f, b1 = Math.round(b0 + abriu), a1 = Math.round(a0 - (y > 60 && y < 118 ? 1 : 0) * f);
      const passa = dia && f > .5 && abriu > 1.5 ? DOBRAS.map(([onde, vai, larga]) => { const u = Math.round(borda(y, 0) * (1 - onde) + borda(y, 1) * onde + vai * abriu); return [u, u + larga]; }) : null;
      for (let u = a1; u <= b1; u++) {
        let m = l[Math.min(l.length - 1, Math.round((u - a1) / Math.max(1, b1 - a1) * (l.length - 1)))][1]; const h = [(u - hx_) / hr, (y - hy) / hs], b = [(u - bx) / r, (y - by) / bs], dh = Math.hypot(...h), db = Math.hypot(...b);
        if (f > .5 && (dh < 1 || db < 1) ) { const [p, d] = dh < 1 && (db >= 1 || y < hy + 6) ? [h, dh] : [b, db], luz = p[0] * .55 - p[1] * .85; m = u === b1 ? 'cortE' : d > .55 && luz > .45 ? 'cortL' : d > .72 && luz < -.35 ? 'cortE' : 'cort'; } else if (passa && u > a1 + 1 && u < b1) m = 'cort';
        if (passa) { if (passa.some(([de, ate]) => u >= de && u < ate)) m = 'cortE'; else if (u === passa[0][1]) m = 'cortL'; }
        pontos.push([meio + u * s, y, m]);
      }
    }
    return feitos[id] = { de: 'C' + lado, id, pontos };
  };
}
function RaboDaCortina(SALA, RONROM, pedaco, premios = []) {
  const FRENTE = ['varao', 'cordao', 'prateleira', 'pendente', 'areca', 'poltrona', 'manta', 'movel', 'livros', 'toca0', 'abajur', 'bola'], c = cantoDe('cortina', premios), pontos = {}, W = 4096;
  const da = n => pontos[n] ||= (() => { const s = new Set(), k = SALA.camadas[n]; if (k) k.linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.' && SALA.letras[l[x]]) s.add((k.y + y) * W + k.x - SALA.M + x + 1024); }); return s; })(), peca = n => pontos['p-' + n] ||= (() => { const s = new Set(), k = RONROM.pecas[n]; if (k) k.linhas.forEach((l, y) => l.forEach((v, x) => { if (v !== '.' && v !== '-') s.add((k.y + y) * W + k.x + x + 1024); })); return s; })(), premio = n => pontos['a-' + n] ||= RONROM.chao[n] && (() => { const s = new Set(), k = RONROM.chao[n]; k.linhas.forEach((l, y) => l.forEach((v, x) => { if (v !== '.' && v !== '-') s.add((k.y + y) * W + k.x + x + 1024); })); return s; })(); 
  const doPano = e => e.pano && (e.pano.tem ||= new Set(e.pano.pontos.map(([x, y]) => y * W + x + 1024))), camadas = e => [...premios.map(premio).filter(Boolean), da('cortD' + e.cd), ...(e.pano ? [doPano(e)] : []), ...FRENTE.filter(n => !(e.sem || []).includes(n)).map(da), ...(e.pecas || []).flatMap(n => [peca(n), peca(n + 'frente')])], tapado = e => { const l = camadas(e); return (x, y) => y < 127 || l.some(s => s.has(y * W + x + 1024)); };
 
  const lado = c.pts.at(-1)[0] < 90 ? 'E' : 'D', s = lado === 'E' ? 1 : -1, pano = PanoComEle(SALA, lado), grande = pedaco.desenho === 'siames', orelha = { id: 'cortina-orelha', pedaco: 'cabeca', ate: 'orelhas', x: (lado === 'E' ? 62 : 116) + (grande ? 2 : 5) * s, y: grande ? 69 : 71, recorte: lado === 'E' ? [70, 40, 90, 66] : [88, 40, 108, 66], sai: [-14 * s, 6] };
  return { canto: c, naBarriga: (x, y) => y > 54 && y < 112 && (u => u > -11 && u < 17)((x - (lado === 'E' ? 62 : 116)) * s), pano: (t, sai, quieto, h) => pano(sai ? Math.max(0, Math.round((1 - sai * sai) * 6) / 6) : 1, sai ? 0 : +pedaco.vida(c, t, quieto)[0], h),
    poe: (q, ox, oy, e, o) => { const l = { ...o, luz: { L: e.L, forca: e.ab * e.L.expo, chave: e.luz } }, t = tapado(e), so = camadas(e); pedaco.poe(q, ox, oy, c, { ...l, tapado: t }); if (e.pano) pedaco.poe(q, ox, oy, orelha, { ...l, tapado: (x, y) => y > orelha.recorte[3] || so.some(k => k.has(y * W + x + 1024)) }); },
 
    aVista(e) { const f = pedaco.forma(c), l = tapado(e), fora = f.l.filter(([, y]) => y > 126); return fora.filter(([x, y]) => !l(x, y)).length / fora.length; } };
}
Object.assign(raiz, { FioDeLuz, PedacoDele, RaboDaCortina, SAIDA_DO_CANTO: SAIDA });
})(window);
