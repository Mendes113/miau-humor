(raiz => {
const { hx, ABAJUR, NIVEL, rampa, acesos, mix, mixv, luzDa, molha } = LuzDoQuarto, B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], ALTO = 282, CHAO = 216, VERGA = 57, BASE = { quarto: 200 }, baseDe = n => BASE[n] || CHAO; 
const COR = Object.fromEntries(Object.entries({ mold: '#efe1c6', moldE: '#b8937a', moldL: '#f6eacb', vao: '#d3c1a5', vaoE: '#ab8a72', reboco: '#c9b8a2', rebocoE: '#8d7568', alu: '#dfe3dc', aluE: '#8196a0', aluL: '#f3f2e6', preto: '#4b4149', ouro: '#d9a441', ouroE: '#a5762c',
  sol: '#c79a68', solE: '#855334', solL: '#e0b985', pedra: '#cfcabd', pedraE: '#8c8a88', pedraL: '#e8e3d3', par: '#a9bcc0', cpar: '#dcd3b0', lpar: '#d8c3a0', chao: '#a5673f', chaoE: '#8f5535', ch1: '#d9b98a', ch2: '#b5805a', bchao: '#d8d6cc', bchao2: '#6f7f8a', deck: '#a9774f', deckE: '#7d5236', deckL: '#c08e62', lchao: '#8d9ba0', lchaoE: '#728087', lchaoL: '#a3b0b2', molhado: '#8fa6ad', gota: '#eef4f2' }).map(([n, c]) => [n, hx(c)]));
 
const LAJE = [216, 224, 235, 250, 270], fiada = (l, y) => { let i = 0; while (i < l.length - 1 && y >= l[i + 1]) i++; return i; };
const LADOS = {
  quarto: { parede: 'par', piso: y => [209, 221, 237, 258].includes(y) ? 'chaoE' : 'chao' }, cozinha: { parede: 'cpar', piso: y => fiada(LAJE, y) % 2 ? 'ch2' : 'ch1' }, banheiro: { parede: 'cpar', molha: true, piso: y => fiada(LAJE, y) % 2 ? 'bchao2' : 'bchao' },
  lavanderia: { parede: 'lpar', molha: true, piso: y => LAJE.includes(y) ? 'lchaoE' : LAJE.includes(y - 1) ? 'lchaoL' : 'lchao' }, varanda: { parede: 'mold', fora: true, piso: y => [216, 223, 232, 243, 257, 274].includes(y) ? 'deckE' : [217, 224, 233, 244, 258, 275].includes(y) ? 'deckL' : 'deck' },
};
const larga = (esq, dir) => LADOS[esq].fora || LADOS[dir].fora ? 34 : 28;

 
function faz(esq, dir, chuva) {
  const F = larga(esq, dir), cor = Array(F * ALTO).fill(null), som = new Float32Array(F * ALTO).fill(1), R = (n, x0, y0, x1, y1, s) => { for (let y = Math.max(0, y0); y <= Math.min(ALTO - 1, y1); y++) for (let x = x0; x <= x1; x++) { if (n) cor[y * F + x] = n; if (s) som[y * F + x] = s; } }, V = F - 1, E = LADOS[esq], D = LADOS[dir], fora = E.fora, BE = baseDe(esq), BD = baseDe(dir), F0 = Math.min(BE, BD);
 
  R('reboco', 0, 0, V, VERGA - 1, .9); R(E.parede, 0, 0, 2, VERGA - 1, 1); R(D.parede, V - 2, 0, V, VERGA - 1, 1); R('rebocoE', 3, 0, 3, VERGA - 1); R('rebocoE', V - 3, 0, V - 3, VERGA - 1);
 
  R(fora ? 'pedra' : 'vao', 5, VERGA, V - 5, F0 - 1, .84); for (let i = 0; i < 9; i++) for (let x = 5; x <= V - 5; x++) if (i < 4 || (B4[(i & 3) * 4 + (x & 3)] + .5) / 16 > (i - 3) / 6) som[(VERGA + 5 + i) * F + x] = .66;
  R(null, 5, VERGA + 5, 6, F0 - 1, .7); R(null, V - 6, VERGA + 5, V - 5, F0 - 1, .7);
  if (fora) for (const [x, puxa] of [[8, 0], [18, 1]]) { 
    R('aluE', x, VERGA + 5, x + 8, CHAO - 1, 1); R('alu', x + 1, VERGA + 5, x + 7, CHAO - 1); R('aluL', x + 1, VERGA + 5, x + 1, CHAO - 1); R('aluE', x + 2, VERGA + 10, x + 6, CHAO - 11); R('vidro', x + 3, VERGA + 11, x + 6, CHAO - 12);
    for (let y = VERGA + 11; y <= CHAO - 12; y++) for (let k = 0; k < 4; k++) if ((y + k * 2) % 46 < 9 || (y + k * 2) % 46 > 11 && (y + k * 2) % 46 < 14) cor[y * F + x + 3 + k] = 'vidroL';
    if (puxa) { R('preto', x + 7, 136, x + 8, 152); R('aluL', x + 7, 137, x + 7, 138); }
  } else { 
    const x = F >> 1; R('moldL', x - 1, VERGA + 5, x - 1, F0 - 1, .92); R('mold', x, VERGA + 5, x + 1, F0 - 1, .9); R('vaoE', x + 2, VERGA + 5, x + 2, F0 - 1, .9); R('ouroE', x - 6, 138, x - 3, 150, 1); R('ouro', x - 6, 138, x - 4, 149); R('preto', x - 5, 142, x - 5, 145);
  }
 
  const [g, gE, gL] = fora ? ['alu', 'aluE', 'aluL'] : ['mold', 'moldE', 'moldL']; const guarnicao = () => { for (const [a, b, c, e, l, k] of [[0, 4, g, gE, gL, BE], [V - 4, V, 'mold', 'moldE', 'moldL', BD]]) { R(c, a, VERGA, b, k - 1, 1); R(e, a, VERGA, a, k - 1); R(e, b, VERGA, b, k - 1); R(l, a + 1, VERGA + 1, a + 1, k - 1); R(e, a, k - 8, b, k - 8); } }; guarnicao();
  R(g, 0, VERGA, V, VERGA + 4, 1); R(gL, 0, VERGA + 1, V, VERGA + 1); R(gE, 0, VERGA, V, VERGA); R(gE, 0, VERGA + 4, V, VERGA + 4);
 
  for (let y = F0; y < ALTO; y++) { if (y >= BE) R(E.piso(y), 0, y, 3, y, 1); if (y >= BD) R(D.piso(y), V - 3, y, V, y, 1); }
  const [s, sE, sL] = fora || E.molha || D.molha ? ['pedra', 'pedraE', 'pedraL'] : ['sol', 'solE', 'solL']; R(s, 4, F0, V - 4, ALTO - 1, 1); R(sL, 5, F0, 5, ALTO - 1); R(sE, 4, F0, 4, ALTO - 1); R(sE, V - 4, F0, V - 4, ALTO - 1); R(sL, V - 5, F0, V - 5, ALTO - 1);
  if (fora) { 
    R(null, 5, CHAO, 7, ALTO - 1, .8); R('pedraL', 8, CHAO, 8, ALTO - 1, 1); for (const x of [11, 21]) { R('preto', x, CHAO, x + 2, ALTO - 1, 1); R('aluL', x + 1, CHAO, x + 1, ALTO - 1); }
    if (chuva) for (let y = CHAO; y < ALTO; y++) for (let x = 0; x < 11; x++) { const k = (x * 37 + y * 61 + x * y * 7) % 53; if (x < 8 && k < 24) cor[y * F + x] = x > 3 ? 'molhado' : cor[y * F + x]; if (k === 30 || k === 31 && x < 8) cor[y * F + x] = 'gota'; if (x < 8) som[y * F + x] *= .86; }
  } else for (const [x, a, b, c] of E.molha || D.molha ? [[9, 231, 233, sE], [10, 234, 235, sE], [16, 222, 223, sL], [18, 252, 255, sE], [17, 256, 257, sE], [8, 269, 271, sL]] : [[9, 220, 238, sE], [10, 239, 243, sE], [13, 226, 247, sL], [17, 217, 230, sE], [16, 231, 236, sE], [18, 250, 272, sE], [8, 256, 281, sL], [12, 262, 281, sE]]) R(c, x, a, x, b); 
 
  R(null, 0, BE, 3, BE, .7); R(null, V - 3, BD, V, BD, .7); R(null, 4, F0, V - 4, F0, .7); R(null, 4, F0 + 1, V - 4, F0 + 2, .86); if (BE !== BD) { const m = BE > BD, a = m ? 5 : V - 6; guarnicao(); R(null, a, F0 + 3, a + 1, Math.max(BE, BD), .82); R(null, m ? 0 : V - 4, Math.max(BE, BD), m ? 4 : V, Math.max(BE, BD), .7); } return { F, cor, som };
}

 
const DE_CIMA = [[0, 5], [15, 5], [34, 3], [64, 3], [118, 0]], curva = (d, m) => { let i = 0; while (i < m.length - 2 && d > m[i + 1][0]) i++; const [a, u] = m[i], [b, v] = m[i + 1]; return mix(u, v, rampa(d, a, b)); }, cap = v => Math.max(0, Math.min(255, Math.round(v)));
const lampada = n => n === 'quarto' ? { x: 116, y: 144, base: 200, meio: 219, alto: 1.4, chao: 76, largo: 2.9, poca: 3, baixa: 1 } : { x: FICHAS[n].lampada[0], y: FICHAS[n].lampada[1], chao: (FICHAS[n].lampada[0] + 64) / 2, poca: FICHAS[n].poca, baixa: ComodosDaCasa.COMODOS[n].baixa || 1 };
const chega = (l, x, y) => y < (l.base || CHAO) ? curva(Math.hypot((x - l.x) / 1.12, y - l.y), DE_CIMA) : curva(Math.hypot((x - l.chao) / (l.largo || 2.3), (y - (l.meio || 233)) / (l.alto || 1)), [[0, l.poca], [21, 3], [l.poca > 3 ? 62 : 46, 0]]);
function acende({ F, cor, som }, { esq, dir, L, ab, W, m, qE = W - m, qD = -m }) {
  const c = document.createElement('canvas'); c.width = F; c.height = ALTO; const p = c.getContext('2d'), im = p.createImageData(F, ALTO), a = lampada(esq), b = lampada(dir), propria = { vidro: mixv(L.ceu[1], COR.aluE.map((v, i) => v * L.amb[i]), .45), vidroL: mixv(L.ceu[2], COR.aluL.map((v, i) => v * L.amb[i]), .4) };
  for (let y = 0; y < ALTO; y++) for (let x = 0; x < F; x++) {
    const i = y * F + x, s = som[i], n = cor[i], d = (B4[(y & 3) * 4 + (x & 3)] + .5) / 16, na = ab ? chega(a, qE + x, y) * a.baixa * (1 - .5 * x / F) : 0, nb = ab ? chega(b, x - F + qD, y) * b.baixa * (.5 + .5 * x / F) : 0, luz = ab * L.expo * NIVEL[Math.max(0, Math.min(5, Math.floor(Math.max(na, nb) + d)))], v = propria[n] || COR[n].map((v, j) => v * s * (L.amb[j] + ABAJUR[j] * luz) * (1 - L.lava[3]) + L.lava[j] * L.lava[3]);
    im.data[i * 4] = cap(v[0]); im.data[i * 4 + 1] = cap(v[1]); im.data[i * 4 + 2] = cap(v[2]); im.data[i * 4 + 3] = 255;
  }
  p.putImageData(im, 0, 0); return c;
}
const prontas = new Map();
function pronta({ esq, dir, h, chuva, W, m, qE, qD }) {
  const l = luzDa(h), ab = chuva ? 1 : acesos((h % 24 + 24) % 24).abajur, k = [esq, dir, l.chave, ab, !!chuva, W, m, qE, qD].join(); let r = prontas.get(k); if (r) return r;
  const L = chuva ? molha(l) : l, [u, a, b] = L.passo, baixo = chuva ? 0 : mix(+(a === 'entardecer'), +(b === 'entardecer'), u); if (prontas.size > 11) prontas.clear();
  prontas.set(k, r = { c: acende(faz(esq, dir, chuva), { esq, dir, L, ab, W, m, qE, qD }), sombra: 4 + Math.round(baixo * 3), forca: chuva ? .2 : .26 }); return r; 
}
function desenha(q, x, o) {
  const { c, sombra, forca } = pronta(o), { oy, H, W } = o, F = c.width, some = Math.min(1, Math.max(0, Math.min(W, x + F) - Math.max(0, x)) / F); 
  q.drawImage(c, x, oy); if (oy > 0) q.drawImage(c, 0, 0, F, 1, x, 0, F, oy); if (oy + ALTO < H) q.drawImage(c, 0, ALTO - 1, F, 1, x, oy + ALTO, F, H - oy - ALTO);
  q.fillStyle = '#180e1a'; const meio = sombra >> 1; for (const [a, w, k] of [[0, meio, 1], [meio, sombra - meio, .5]]) { q.globalAlpha = forca * k * some; q.fillRect(x - a - w, 0, w, H); q.fillRect(x + F + a, 0, w, H); } q.globalAlpha = 1;
}
 
 
 
 
 
const agora = (h, chuva) => { const l = luzDa(h); return { L: chuva ? molha(l) : l, ab: chuva ? 1 : acesos((h % 24 + 24) % 24).abajur, get chave() { return l.chave + this.ab + !!chuva; } }; };
function escurece(q, x, y, w, alto, { h, chuva, aceso, k = 1 }) {
  const { L, ab } = agora(h, chuva), e = L.expo, u = aceso ? .06 : Math.round((.35 + .2 * Math.max(0, (e - .25) / .75)) * 20) / 20; q.globalAlpha = u * k; q.fillStyle = e < .6 && !aceso ? '#5a5152' : '#17111c'; q.fillRect(x, y, w, alto);
  if (aceso && ab * e > .2) { q.globalCompositeOperation = 'lighter'; q.globalAlpha = ab * e * k; q.fillStyle = '#38200a'; q.fillRect(x, y, w, alto); q.globalCompositeOperation = 'source-over'; } q.globalAlpha = 1;
}
 
const claroes = new Map();
function clarao(q, x, { esq, dir, lado, h, chuva, oy, k = 1 }) {
  const { L, ab } = agora(h, chuva), f = ab * L.expo * k; if (f <= .2) return; const F = larga(esq, dir), id = [F, lado].join(); let c = claroes.get(id);
  if (!c) { c = document.createElement('canvas'); c.width = F; c.height = ALTO; const p = c.getContext('2d'), im = p.createImageData(F, ALTO); for (let y = VERGA + 5; y < ALTO; y++) for (let x = 5; x < F - 5; x++) { const u = (lado > 0 ? x - 4 : F - 5 - x) / (F - 10), v = 1 + u * 1.9, r = Math.floor(v), n = r + ((v - r - .5) * 2.6 + .5 > (B4[(y & 3) * 4 + (x & 3)] + .5) / 16); [72, 46, 20].forEach((c, j) => im.data[(y * F + x) * 4 + j] = c * n / 3); im.data[(y * F + x) * 4 + 3] = 255; } p.putImageData(im, 0, 0); claroes.set(id, c); }
  q.save(); q.beginPath(); q.rect(x + 5, 0, F - 10, 1e4); q.clip(); q.globalCompositeOperation = 'lighter'; q.globalAlpha = Math.min(1, f); q.drawImage(c, x, oy); q.restore();
}
const LP = 54, DA_PORTA = Object.fromEntries(Object.entries({ mold: '#d8c8ac', moldE: '#a98871', moldL: '#e2d3b5', folha: '#8a5636', folhaE: '#6d4029', folhaL: '#a56a44', caixa: '#4a2a22', ouro: '#d9a441', ouroE: '#a5762c', sol: '#c79a68', solE: '#855334', solL: '#e0b985' }).map(([n, c]) => [n, hx(c)])), fechadas = new Map();
function porta(q, x, { de, h, chuva, W, oy, m, pronta }) {
  const { L, ab, chave } = agora(h, chuva), k = [de, chave, W, m, x].join(), y0 = oy + baseDe(de) - 200; let c = fechadas.get(k);
  if (!c) {
    if (fechadas.size > 5) fechadas.clear(); const V = LP - 1, alto = 204, cor = Array(LP * alto).fill(null), D = (n, x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) cor[y * LP + x] = n; };
    D('caixa', 4, 62, V - 4, 199); D('folha', 6, 64, V - 6, 199); D('folhaL', 6, 64, 6, 199); D('folhaL', 6, 64, V - 6, 64); D('folhaE', V - 6, 65, V - 6, 199);
    for (const [a, b] of [[70, 108], [118, 191]]) { D('folhaE', 11, a, V - 11, b); D('caixa', 11, a, V - 11, a); D('caixa', 11, a, 11, b); D('folhaL', 12, b, V - 11, b); D('folhaL', V - 11, a + 1, V - 11, b); D('folha', 15, a + 4, V - 15, b - 4); D('folhaL', 15, a + 4, V - 15, a + 4); D('folhaE', V - 15, a + 5, V - 15, b - 4); } D('ouroE', V - 10, 133, V - 8, 138); D('ouro', V - 10, 133, V - 9, 137);
    D('mold', 0, 57, 3, 199); D('mold', V - 3, 57, V, 199); D('mold', 0, 57, V, 61); D('moldL', 0, 58, V, 58); D('moldE', 0, 57, V, 57); D('moldE', 4, 61, V - 4, 61); for (const a of [0, V - 3]) { D('moldE', a, 58, a, 199); D('moldL', a + 1, 59, a + 1, 199); D('moldE', a + 3, a ? 58 : 61, a + 3, 199); D('moldE', a, 191, a + 3, 191); } D('sol', 3, 200, V - 3, 202); D('solL', 3, 200, V - 3, 200); D('solE', 3, 203, V - 3, 203);
    c = document.createElement('canvas'); c.width = LP; c.height = alto; const p = c.getContext('2d'), im = p.createImageData(LP, alto), l = lampada(de), sobe = baseDe(de) - 200;
    for (let i = 0; i < cor.length; i++) { if (!cor[i]) continue; const X = i % LP, Y = i / LP | 0, luz = ab * L.expo * NIVEL[Math.max(0, Math.min(5, Math.floor(chega(l, x - m + X, Y + sobe) * l.baixa + (B4[(Y & 3) * 4 + (X & 3)] + .5) / 16)))]; DA_PORTA[cor[i]].forEach((v, j) => im.data[i * 4 + j] = cap((v * (L.amb[j] + ABAJUR[j] * luz) * (1 - L.lava[3]) + L.lava[j] * L.lava[3]) * .86 + 21 * L.amb[j])); im.data[i * 4 + 3] = 255; } 
    p.putImageData(im, 0, 0); fechadas.set(k, c);
  }
  q.fillStyle = '#180e1a'; q.globalAlpha = .2; q.fillRect(x + LP, y0 + 59, 2, 141); q.globalAlpha = 1; q.drawImage(c, x, y0);
  if (pronta) for (const [a, b, w, alto, u, n] of [[5, 199, LP - 10, 1, 1, '#ffd98a'], [LP - 6, 64, 1, 135, 1, '#ffd98a'], [4, 200, LP - 8, 3, .2 + .25 * L.expo, '#ffcf7a'], [1, 204, LP - 2, 3, .2 + .25 * L.expo, '#ffcf7a']]) { q.globalAlpha = u; q.fillStyle = n; q.fillRect(x + a, y0 + b, w, alto); } q.globalAlpha = 1;
}
raiz.PassagemDaCasa = { larga, desenha, faz, acende, agora, escurece, clarao, porta }; 
})(window);
