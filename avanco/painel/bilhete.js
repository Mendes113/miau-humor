(raiz => {
const TITULO = 'Hoje eu quero', RESPIRO = 7, PAPEL = '#fbf5e6', RISCO = [430, 1050], PAGA_EM = 1150, MEIO_PATA = [52, 88];
raiz.BilheteAvanco = (P, { pata = null } = {}) => {
  let lista = [], dia = null, modo = 'nada', desde = 0, qual = null, fila = [], fica = 3600, some = false; const { suave } = P, risca = (x, y, w, cor) => { for (let i = 0; i < w; i++) R(cor, x + i, y + [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, -1, -1, -1][(i >> 1) % 14], 1, 1); };
 
  let guarda = new Map(), guardaDe = [];
  function confere(l) { const de = [SALA.fonte, dia && dia.nome, dia && dia.texto, ...l.map(p => p.texto)]; if (de.length !== guardaDe.length || de.some((x, i) => x !== guardaDe[i])) { guarda = new Map(); guardaDe = de; } }
  const umaVez = (k, faz) => { if (!guarda.has(k)) guarda.set(k, faz()); return guarda.get(k); }, emLinhas = (s, w) => umaVez(w + s, () => quebra(s, w));
 
  const comConta = (p, w) => { if (!(p.de > 1) || p.pronta) return emLinhas(p.texto, w); const cabe = w - mede(`${p.de} de ${p.de}`) - 6; for (let a = w; a > cabe; a--) { const l = emLinhas(p.texto, a); if (mede(l.at(-1)) <= cabe) return l; } return emLinhas(p.texto, cabe); };
  const linhasDe = (w, l = lista, curta = false) => (confere(l), [...l.map(p => ({ p, ls: comConta(p, w - 22) })), ...(dia ? [{ p: dia, ls: [dia.nome, ...(curta ? [] : emLinhas(dia.texto, w - 22))] }] : [])]), contaDia = () => qual === 'dia', prontas = () => lista.filter(p => p.pronta).length, riscadas = (u, quieto) => prontas() - (modo === 'aberto' && qual && !contaDia() && !quieto && u < RISCO[1] ? 1 : 0), TRACO = 3, largura = () => umaVez('largura', () => mede(TITULO) + RESPIRO + mede('0 de 3') + 12), desce = w => w < largura() ? 10 : 0, 
 
    vaoDe = (ls, curta) => curta && ls.reduce((s, l) => s + l.ls.length, 0) > 8 ? 2 : 4, alto = (w, l, curta) => { const ls = linhasDe(w, l, curta), vao = vaoDe(ls, curta); return 19 + desce(w) + (dia ? TRACO : 0) + ls.reduce((s, l) => s + l.ls.length * 10 + vao, 0); };
  function desenha({ x, y, w, l, quieto, orelha, sobe, curta }, t) {
    if (modo === 'nada') return []; const u = t - desde, tudo = prontas() === lista.length; if (modo === 'aberto' && u > fica) { modo = some ? 'nada' : 'orelha'; desde = t; qual = null; if (modo === 'nada') return []; }
    if (modo === 'orelha') { const s = `${prontas()} de 3`, resta = tudo && dia && !dia.pronta, W_ = mede(s) + 20 + (resta ? 13 : 0), { x: X, y: Y } = orelha; R('#1c1524', X + 1, Y + 2, W_, 13); redondo('#8d7850', X, Y, W_, 14); redondo(PAPEL, X + 1, Y + 1, W_ - 2, 12); R(AZUL, X + 4, Y + 3, 8, 8); R(PAPEL, X + 5, Y + 4, 6, 6); if (resta) P.peixe(X + W_ - 14, Y + 4, false); if (tudo && !resta) icone(VISTO, X + 5, Y + 4, VERDE); else for (let i = 0; i < 3; i++) R(i < prontas() ? VERDE : '#b9ab8a', X + 6, Y + 4 + i * 2, 4, 1); escreveEm(s, X + 15, Y + 3, ESC); return [P.zona(l, 'pedidos', `${P.ela ? 'Ela' : 'Ele'} pediu três coisas. ${prontas()} de 3 feitas${resta ? '. Falta a fase do dia' : ''}`, X, Y, W_, 14)].map(v => ({ ...v, x0: Math.max(0, v.x0), y0: Y - 2, y1: Y - 2 + l })); }
    const h = alto(w, lista, curta), sai = quieto || u < fica - 200 ? 0 : 1 - (fica - u) / 200, k = quieto ? 1 : Math.min(1, u / 220) * (1 - sai), Y = y - Math.round((1 - suave(k)) * 12) * (sobe ? -1 : 1); q.globalAlpha = Math.max(.01, Math.ceil(k * 4) / 4); R('#1c1524', x + 1, Y + 2, w, h); R('#8d7850', x - 1, Y, w + 2, h); R('#8d7850', x, Y - 1, w, h + 2); R(PAPEL, x, Y, w, h); for (let i = 3; i < w - 2; i += 5) R('#d8c9a2', x + i, Y, 2, 1);
    escreveEm(TITULO, x + 6, Y + 5, VINHO); const D = desce(w); { const s = `${riscadas(u, quieto)} de 3`; dito = s; P.dir(s, x + w - 6, Y + 5 + D, '#7d786b'); } R('#e3d8bd', x + 4, Y + 15 + D, w - 8, 1); let yy = Y + 19 + D;
    let zDia = null; const todas = linhasDe(w, lista, curta), vao = vaoDe(todas, curta); for (const { p, ls } of todas) {
      const agora = p.id === qual, ate = !p.pronta ? 0 : !agora || quieto ? 1 : Math.max(0, Math.min(1, (u - RISCO[0]) / (RISCO[1] - RISCO[0]))); if (p === dia) { yy += TRACO; R('#e3d8bd', x + 4, yy - 4, w - 8, 1); P.peixe(x + 4, yy + 1, ate === 1); } else { R(AZUL, x + 5, yy - 1, 9, 9); R(PAPEL, x + 6, yy, 7, 7); if (ate === 1) icone(VISTO, x + 6, yy + 1, VERDE); } ls.forEach((s, i) => escreveEm(s, x + 18, yy + i * 10, p.pronta && !agora ? '#7d786b' : ESC));
      let falta = ate * ls.reduce((s, r) => s + mede(r), 0), px = null, py = 0; ls.forEach((s, i) => { const m = mede(s), n = Math.max(0, Math.min(m, falta)); if (n > 0) { risca(x + 17, yy + 4 + i * 10, Math.round(n + 2), agora ? '#a8493a' : '#c98a7c'); if (agora && n > 3) risca(x + 19, yy + 6 + i * 10, Math.round(n - 2), '#c98a7c'); } if (falta > 0 && falta <= m) { px = x + 17 + falta; py = yy + 4 + i * 10; } falta -= m; });
      if (p === dia) { P.dir('' + p.paga, x + w - 5, yy, '#7d786b'); ronrom(x + w - 16 - mede('' + p.paga), yy - 1); if (!p.pronta) zDia = { k: 'dia', s: `Fase do dia: ${p.nome}. ${p.texto} Mais ${p.paga} de ronrom. Jogar`, x0: x, y0: yy - 2, x1: x + w, y1: Math.max(yy - 2 + l, y + h), vis: [x, yy - 2, w, ls.length * 10 + 4] }; }
      if (p.de > 1 && !p.pronta && p.n) P.dir(`${p.n} de ${p.de}`, x + w - 5, yy + (ls.length - 1) * 10, '#7d786b');
      if (agora && pata && !quieto && u > 220 && u < 1300) { const vem = 1 - suave((u - 220) / 200), vai = suave((u - RISCO[1]) / 220), X = (px ?? (u < RISCO[0] + 40 ? x + 17 : x + 17 + mede(ls.at(-1)))) + (vem + vai) * (w + 30), Yp = px === null ? u < RISCO[0] + 40 ? yy + 4 : yy + 4 + (ls.length - 1) * 10 : py; agoraPata = () => recorta(x, Y, w, h, () => { q.save(); q.translate(Math.round(X), Math.round(Yp)); q.rotate(-Math.PI / 2); q.drawImage(pata, -MEIO_PATA[0], -MEIO_PATA[1]); q.restore(); }); }
      if (agora && !fila.pago && u > (quieto ? 0 : PAGA_EM)) { fila.pago = true; fila.push({ paga: p.paga, x: x + w - 30, y: yy }, { diz: p.diz }); } if (agora && p.peixinho && u > (quieto ? 0 : PAGA_EM)) P.peixe(x + w - 14, yy + (ls.length - 1) * 10, true); yy += ls.length * 10 + vao;
    }
    if (agoraPata) { agoraPata(); agoraPata = null; } q.globalAlpha = 1; const z = P.zona(l, 'pedidos', 'Fechar o bilhete', x, Y, w, h); return u > 300 && !qual ? zDia ? [z, zDia] : [z] : [];
  }
  let agoraPata = null, dito = ''; 
  return { desenha, dito: () => dito, modo: () => modo, alto, largura, comDia(d) { dia = d; }, mexe: () => modo === 'aberto',
    chega(l, t) { lista = l; modo = 'aberto'; desde = t; qual = null; some = false; fica = 4200; fila = []; }, mostra(l) { lista = l; modo = 'orelha'; some = false; },
 
    fez(l, id, t) { lista = l; modo = 'aberto'; desde = t; qual = id; fica = 2900; fila = []; some = l.every(p => p.pronta) && !(dia && !dia.pronta); },
    toca(k, t) { if (k !== 'pedidos') return false; if (modo === 'orelha') { modo = 'aberto'; desde = t; qual = null; fica = 6000; } else if (modo === 'aberto' && !qual) fica = Math.min(fica, t - desde + 200); return true; },
    avisos: () => { const r = fila.slice(); fila.length = 0; return r; } };
};
})(window);
