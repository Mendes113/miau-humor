(raiz => {
const { acende, pedacos, pintaPedaco, tela } = CenaCade, { COMODOS_DE, LUGARES, jeitoDe } = LugaresCade;
 
function Palco({ comodo, hora, gato, id = null, iscas = [], folha, xMin, xMax, luz }) {
  const C = COMODOS_DE[comodo], l = id && LUGARES[id]; luz ||= acende(COMODOS[comodo], folha, hora, xMin, xMax);
  const deIsca = new Set(C.iscas.map(i => i[0])), vale = new Set(iscas.map(i => i[0])), saiu = new Set(iscas.map(i => i[2]).filter(Boolean)); if (l && l.some) { saiu.add(l.some); }
  const ordem = C.ordem.filter(n => (!deIsca.has(n) || vale.has(n)) && !saiu.has(n));
 
  const lista = []; for (const n of C.ordem) { if (l && l.antes === n) lista.push('ELE'); const isca = iscas.find(i => i[2] === n), troca = l && l.troca && l.troca[n]; if (troca) lista.push(troca); else if (isca) { lista.push(isca[0]); } else if (ordem.includes(n) && !lista.includes(n)) lista.push(n); }
  const quadros = {}, olhos = {}; let achado = false;
  function pedaco(jeito) {
    if (quadros[jeito]) return quadros[jeito]; const o = { ...l, branco: gato.branco }, mexe = jeito === 'mexe', pisca = jeito === 'pisca'; if (mexe) { if (o.pts) o.pts = o.pts.map((p, i) => i === 0 ? [p[0] + 3, p[1] - 2] : i === 1 ? [p[0] + 2, p[1]] : p); else if (o.pedaco === 'pata') o.y -= 2; else if (o.pedaco === 'patas') o.sobe = 3; else if (o.pedaco === 'bola') { o.olho = 1; o.y -= o.ry < 6 ? 0 : 1; } else o.quadro = 'orelha-2'; } else if (pisca && (o.pedaco === 'cabeca' || o.pedaco === 'corpo')) o.quadro = 'sentado-131';
    const p = pintaPedaco(pedacos[l.pedaco](gato.G, gato.d, o), gato.G, hora, l); if (l.recorte) { const t = p.c.getContext('2d'), [, x0, y0, x1, y1] = l.recorte, m = tela(p.c.width, p.c.height), k = m.getContext('2d'); k.fillRect(x0 - p.x, y0 - p.y, x1 - x0 + 1, y1 - y0 + 1); t.globalCompositeOperation = 'destination-in'; t.drawImage(m, 0, 0); t.globalCompositeOperation = 'source-over'; }
    if (l.espelho) { const t = p.c.getContext('2d'); t.globalCompositeOperation = 'source-atop'; t.fillStyle = hora === 'noite' ? 'rgba(60,80,110,.14)' : 'rgba(180,207,208,.16)'; t.fillRect(0, 0, p.c.width, p.c.height); }
    if (l.sombra) { const s = tela(p.c.width, p.c.height), t = s.getContext('2d'); t.drawImage(p.c, 0, 0); t.globalCompositeOperation = 'source-in'; t.fillStyle = '#1e1420'; t.fillRect(0, 0, s.width, s.height); p.s = s; } return quadros[jeito] = p;
  }
  function camada(q, n, ox, oy, m) {
    const c = luz[n]; if (!c) return; const x = ox + c.x, y = oy + c.y; if (!m) return void q.drawImage(c.c, x, y); const [jeito] = jeitoDe[n] || ['treme'], t = m.t, cai = Math.max(0, 1 - t / 1.1);
    if (jeito === 'balanca' || jeito === 'folhas') { const A = (jeito === 'folhas' ? 3 : Math.min(5, 2 + c.h / 30)) * cai ** 1.5; for (let j = 0; j < c.h; j += 2) { const k = jeito === 'folhas' ? 1 - j / c.h : j / c.h; q.drawImage(c.c, 0, j, c.w, 2, x + Math.round(Math.sin(t * 11 - j * .03) * A * k), y + j, c.w, 2); } return; }
    if (jeito === 'pula' || jeito === 'vira') { const u = t / .42, dy = u < 1 ? -Math.round(Math.sin(u * Math.PI) * 7) : u < 1.5 ? -Math.round(Math.sin((u - 1) * 2 * Math.PI) * 2) : 0; if (jeito === 'vira' && m.virada !== (u > .5)) { q.save(); q.translate(2 * x + c.w, 0); q.scale(-1, 1); q.drawImage(c.c, x, y + dy); q.restore(); } else q.drawImage(c.c, x, y + dy); return; }
    q.drawImage(c.c, x + (t < .35 ? [1, 0, -1, 0][Math.floor(t * 26) % 4] : 0), y);
  }
  return { comodo, hora, id, lugar: l, luz, lista, pedaco, iscas,
    achou() { achado = true; },
 
    desenha(q, ox, oy, { jeito = 'parado', mexe = {}, sem = false } = {}) { for (const n of lista) { if (n === 'ELE') { if (sem || achado) continue; const p = pedaco(jeito); if (p.s) { q.globalAlpha = .34; q.drawImage(p.s, ox + p.x + l.sombra[0], oy + p.y + l.sombra[1]); q.globalAlpha = 1; } q.drawImage(p.c, ox + p.x, oy + p.y); } else { const volta = achado && l && l.troca && Object.entries(l.troca).find(t => t[1] === n), nome = volta ? volta[0] : n; camada(q, nome, ox, oy, mexe[nome]); } } if (achado && l && l.some) camada(q, l.some, ox, oy, mexe[l.some]); },
 
    em(x, y) { for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 2], [-2, -2], [2, -2], [-2, 2]]) for (let i = lista.length - 1; i > 0; i--) { const c = luz[lista[i]]; if (!c) continue; const a = Math.round(x + dx) - c.x, b = Math.round(y + dy) - c.y; if (a >= 0 && b >= 0 && a < c.w && b < c.h && c.a[(b * c.w + a) * 4 + 3] === 255) return lista[i]; } return 'fundo'; },
 
    olhos(jeito) {
      if (olhos[jeito]) return olhos[jeito]; const p = pedaco(jeito), w = p.c.width, h = p.c.height, c = tela(w, h), t = c.getContext('2d', { willReadFrequently: true }), cor = pintaPedaco({ m: new Map([['y', [0, 0, 'y']], ['g', [1, 0, 'g']]]) }, gato.G, hora, l).c.getContext('2d').getImageData(0, 0, 2, 1).data; this.desenha(t, -p.x, -p.y, { jeito });
      const im = t.getImageData(0, 0, w, h), a = im.data; for (let i = 0; i < a.length; i += 4) if (![0, 4].some(k => a[i] === cor[k] && a[i + 1] === cor[k + 1] && a[i + 2] === cor[k + 2])) a[i + 3] = 0; t.putImageData(im, 0, 0); return olhos[jeito] = { c, x: p.x, y: p.y };
    },
 
    visto() {
      const p = pedaco('parado'), w = p.c.width, h = p.c.height, tira = f => { const c = tela(w, h), t = c.getContext('2d', { willReadFrequently: true }); f(t); return t.getImageData(0, 0, w, h).data; }, s = p.s; p.s = null; const com = tira(t => this.desenha(t, -p.x, -p.y)), sem = tira(t => this.desenha(t, -p.x, -p.y, { sem: true })); p.s = s;
      let x0 = 999, y0 = 999, x1 = -999, y1 = -999, n = 0, soma = 0, salta = 0; for (let i = 0; i < w * h; i++) { const d = Math.hypot((com[i * 4] - sem[i * 4]) * .55, (com[i * 4 + 1] - sem[i * 4 + 1]) * .77, (com[i * 4 + 2] - sem[i * 4 + 2]) * .33); if (!d) continue; const x = p.x + i % w, y = p.y + (i / w | 0); n++; soma += d; salta += d >= 26; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      return { q: [x0, y0, x1, y1], n, media: n ? soma / n : 0, salta };
    },
  };
}
raiz.Palco = Palco;
})(window);
