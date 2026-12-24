(raiz => {
const FRASES = ['Eu puxei por baixo.', 'A porta que espere.', 'Essa coube por baixo.']; 
const PAPEL = '#fbf5e6', BORDA = '#8d7850', SOMBRA = '#1c1524', LIDO = '#7d786b', FORA = 10, ALTO = 11, DURA = 2900;
 
const SAIU = [[0, 0], [450, 0], [640, 3], [1400, 3], [1620, 6], [2020, 6], [2320, FORA + 1], [2440, FORA], [DURA, FORA]];
 
const PATA = [[0, 36, -17], [900, 36, -17], [1240, 0, -2], [1330, 0, 0], [1660, 0, 0], [1780, 2, -4], [1900, 2, -4], [1980, 0, 0], [2480, 0, 0], [2600, 2, -3], [DURA, 36, -17]];
const entre = (l, t) => { let i = 0; while (i < l.length - 2 && t >= l[i + 1][0]) i++; const [a, ...p] = l[i], [b, ...q] = l[i + 1], u = Math.max(0, Math.min(1, (t - a) / (b - a))), k = u * u * (3 - 2 * u); return p.map((v, j) => Math.round(v + (q[j] - v) * k)); };
raiz.PapelDaPorta = (P, { baixo, guarda = () => {} }) => {
  let desde = null, ult = -1e9, feita = null, dita = null; const e = () => baixo() && baixo().e, { BLOCOS, POR_BLOCO } = raiz.Fases;
  const fase = comodo => { const i = BLOCOS.indexOf(comodo), g = e(); return g && i > 0 && g.ate > i * POR_BLOCO && g.ate <= (i + 1) * POR_BLOCO ? g.ate : null; }, porVer = n => !!n && e().viu < n;
 
  function pata() {
    if (feita) return feita; const F = CenaCade.pedacos.pata(P.gato, P.desenho, { de: [30, -14], x: 0, y: 0, branco: P.branco }), a = CenaCade.pintaPedaco(F, P.gato, 'dia', { perto: 0 }), c = P.novo(a.c.width + 2, a.c.height + 2), p = c.getContext('2d'); p.drawImage(a.c, 1, 1);
    const im = p.getImageData(0, 0, c.width, c.height), d = im.data; let luz = 0, n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3]) { luz += d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; n++; } const fio = luz / n < 96 ? '#c9bfb6' : SOMBRA, b = P.novo(c.width, c.height), q2 = b.getContext('2d');
    q2.fillStyle = fio; for (const [x, y] of F.m.values()) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) q2.fillRect(x - a.x + 1 + i, y - a.y + 1 + j, 1, 1); q2.drawImage(c, 0, 0); return feita = { c: b, x: a.x - 1, y: a.y - 1 };
  }
  function desenha({ comodo, n, nome, falta, peixes = 0, cx, cy, col, lin, alto, mapa, l, quieto }, t) {
    if (t < ult || t - ult > 600) desde = null; ult = t; if (desde === null) desde = t; const anda = porVer(n) && !quieto, u = anda ? t - desde : DURA; if (porVer(n) && u >= DURA) { baixo().viu(n); guarda(); }
 
    const ph = alto + 1, pw = Math.round(ph * .66), y0 = Math.round(cy - (13 + ph + ALTO) / 2), Y = y0 + 13, chao = Y + ph, s = falta.peixinhos.ok ? String(falta.peixinhos.pede) : `${falta.peixinhos.tem}/${falta.peixinhos.pede}`, sw = mede(s) + 17, sx = cx - (sw >> 1);
    P.porta(cx - (pw >> 1), Y, pw, ph, 0); redondo(ESC, sx, y0, sw, 11); P.peixe(sx + 3, y0 + 3, falta.peixinhos.ok, true); P.dir(s, sx + sw - 2, y0 + 2, falta.peixinhos.ok ? OURO : OSSO);
    const [saiu] = entre(SAIU, u), w = Math.max(14, mede(String(n)) + 6), x = cx - (w >> 1), y = chao - ALTO + saiu; R('#17111c', cx - (pw >> 1), chao - 1, pw, 1); 
    if (saiu > 0) recorta(mapa[0], chao, mapa[2], 40, () => { R(SOMBRA, x + 1, y + 1, w, ALTO); R(BORDA, x, y, w, ALTO); R(PAPEL, x + 1, y, w - 2, ALTO - 1); noMeio(String(n), cx, y + 2, peixes ? LIDO : VINHO); });
    if (anda) { const [dx, dy] = entre(PATA, u), p = pata(); recorta(...mapa, () => q.drawImage(p.c, cx + 4 + dx + p.x, chao + saiu - 4 + dy + p.y)); }
    const x0 = Math.round(cx - col / 2), x1 = Math.round(cx + col / 2), fim = Math.round(cy + lin / 2), meio = Math.min(chao - 2, fim - l);
    return [{ k: 'porta:' + comodo, s: `${nome}, fechada: ${falta.peixinhos.tem} de ${falta.peixinhos.pede} peixinhos`, x0, y0: Math.round(cy - lin / 2), x1, y1: meio, vis: [sx, y0, sw, meio - y0] }, { k: `fase-joga:${n}:porta`, s: `Fase ${n}, passou por baixo da porta. Jogar`, x0, y0: meio, x1, y1: fim, vis: [x, chao, w, FORA + 1] }];
  }
 
  const diz = n => { if (!dita || dita.n !== n) { const l = FRASES.filter(f => !dita || f !== dita.f); dita = { n, f: l[Math.floor(Math.random() * l.length)] }; } return dita.f; };
  return { fase, desenha, diz, FRASES, DURA, passou: n => !!baixo() && baixo().passou(n), mexe: c => porVer(fase(c)) };
};
raiz.PapelDaPorta.FRASES = FRASES;
})(window);
