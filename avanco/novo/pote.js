(raiz => {
const ENCHE = [300, 700], CHEGA = 2400, CALMA = 1800, INSISTE = 800, OLHA_DE = 1000, PARADA = 9000, NOME = [2300, 4500], VOO = 520, QUANTOS = 5, NO_VIDRO = [71, 62, 108, 98];
const TEXTO = { titulo: 'O pote de fora', vem: 'Outro gato vem comer.', casa: s => `Só quando sobrar. ${s} ficam para a casa.`, hoje: s => `Quem veio hoje: ${s}.`, vieram: s => `Já vieram: ${s}.`, enche: 'Encher' };
const remenda = (ls, s) => { if (!s) return ls; const r = ls.slice(); for (const p of s.split(';')) { const a = p.indexOf(','), b = p.indexOf(',', a + 1), y = +p.slice(0, a), x = +p.slice(a + 1, b), t = p.slice(b + 1); r[y] = r[y].slice(0, x) + t + r[y].slice(x + t.length); } return r; };
raiz.PoteNaJanela = (P, D) => {
  const { pote } = D; let aberto = false, abriu = 0, encheu = null, recem = false, ms = null, calmo = 0, ult = null, dito = -1e9, pediu = -1e9, zonas = [], quieto = false, livre = false, nomes = '';
  if (pote.confere(D.gatos(), D.sorte)) D.guarda();
  const existe = () => { const t = D.tem(); return pote.vezes() > 0 || t.completo === true && t.nivel >= POTE.nivel; }, quem = () => pote.e.espera, dura = () => quieto ? PARADA : Visita.DURA, nivel = () => !quem() ? 0 : encheu === null || quieto ? 2 : encheu < ENCHE[0] ? 0 : encheu < ENCHE[1] ? 1 : 2;
 
  function passo(t, o) {
    quieto = !!o.quieto; livre = !!o.livre && !o.narede; const dt = ult === null ? 0 : t - ult; ult = t; if (dt < 0 || dt > 600) { aberto = false; calmo = 0; } const anda = Math.max(0, Math.min(100, dt)); if (!existe()) return;
 
    if (pote.e.conta) { const s = pote.frase(); if (o.fala === s) { pote.contou(); D.guarda(); } else if (o.livre && !o.fala && t - pediu > INSISTE) { pediu = t; if (!D.acorda()) D.diz(s); } }
    if (encheu !== null && (encheu += anda) > CHEGA) encheu = null; const g = quem(); if (!g) { ms = null; return; }
    if (!D.gato(g)) { D.busca(g); return; } if (!D.costas.tem()) D.costas.busca();
    if (ms === null) { if (o.livre) D.acorda(); calmo = livre && !o.fala && !o.ocupa && !pote.e.conta && encheu === null ? calmo + anda : 0; if (calmo >= (recem ? 1 : CALMA)) { ms = 0; calmo = 0; recem = false; D.lido(`${D.nome(g)} veio comer no pote de fora`); } return; }
    ms += anda; if (ms >= dura()) { ms = null; pote.viu(); D.guarda(); }
  }
  const segura = () => !!pote.e.conta || !!quem() && !!D.gato(quem()); 
 
  function noVidro() { if (!existe()) return {}; const g = quem() && ms !== null && D.gato(quem()); return g ? { visita: Visita.em(ms, g, quieto), passaro: null } : { visita: Visita.vazio(nivel()) }; }
 
 
  let costas = false; function deCostas() {
    if (costas) return; const { gato, desenho, meu } = D.costas, K = raiz.FLAGRAS[desenho].poses.parede, V = K.v[meu ? `b${meu.branco}${+meu.idoso}` : 'o'], S = gato.quadros['sentado-111'], troca = { D: 'k', O: 'h' };
    const linhas = remenda(K.linhas, raiz.FLAGRAS[desenho].textos[V['']]).map(l => l.replace(/[DO]/g, c => c in gato.cor ? c : troca[c]));
    if (gato.novo) { 
      const F = raiz.FLAGRAS[desenho], faz = (m, sem) => ({ x: K.x + 7, y: K.y + 12, linhas: remenda(linhas, F.textos[V[m]]).map(l => sem ? '.'.repeat(20) + l.slice(20) : l) });
      ['', 'r2', 'r3'].forEach((m, i) => { gato.quadros['costas-' + (i + 1)] = faz(m); }); ['', 'o2', 'o3'].forEach((m, i) => { gato.quadros['dentro-' + (i + 1)] = faz(m, true); }); costas = true; return;
    }
    const q = { x: Math.round(S.x + S.linhas[0].length / 2 - K.linhas[0].length / 2), y: S.y + S.linhas.length - linhas.length, linhas };
    Visita.rabo(q).forEach((r, i) => { gato.quadros['costas-' + (i + 1)] = r; }); Visita.dentro(q).forEach((r, i) => { gato.quadros['dentro-' + (i + 1)] = r; }); costas = true;
  }
  function ele(v, comODedo) {
    const L = v && v.lugar, caixa = !!L && (L.frente || []).join() === 'caixafrente'; if (ms === null || !v || v.fala || comODedo || L && !caixa || !/^(sentado|orelha)/.test(v.quadro) || !D.costas.tem()) return {}; const fim = dura() - 900; if (ms < OLHA_DE || ms > fim) return {};
    if (!quieto && (ms < OLHA_DE + 130 || ms > fim - 130)) return { quadro: 'sentado-131' }; deCostas(); const n = 1 + Visita.vigia(ms, quieto, D.costas.gato.novo); return caixa ? { quadro: 'dentro-' + n, lugar: Visita.lugar(['caixa'], D.costas.gato.quadros['costas-1']) } : { quadro: 'costas-' + n };
  }
 
  const cartao = a => {
    const t = D.tem(), pode = pote.pode(t, D.dia()), hoje = pote.e.dia === D.dia(), vieram = Object.keys(pote.e.visitas).filter(g => !(hoje && g === pote.e.ultimo)).map(D.nome), [vx, chao] = a.emCena(NO_VIDRO[0] - 18, 128);
    const mede_ = w => { const linhas = [...quebra(hoje ? TEXTO.hoje(D.nome(pote.e.ultimo)) : TEXTO.vem, w - 12).map(s => [s, ESC]), ...(vieram.length ? quebra(TEXTO.vieram(vieram.join(', ')), w - 12).map(s => [s, FRACA]) : []), ...(!hoje && !pode ? quebra(TEXTO.casa(P.mil(POTE.fica)), w - 12).map(s => [s, FRACA]) : [])]; return { w, linhas, h: 19 + linhas.length * 10 + (hoje ? 2 : pode ? 22 : 15), pode, hoje }; };
    if (!a.lado) { const c = mede_(Math.min(a.W - 4, 126)); return { ...c, x: Math.round((a.W - c.w) / 2), y: Math.min(a.H - c.h - 4, chao) }; }
 
    const c = mede_(Math.min(a.lado.w, 126)), y = a.seg + a.l + 4, e = Math.min(126, vx - 78); if (y + c.h > a.fala && e >= 100) { const m = mede_(e); return { ...m, x: vx - m.w, y: a.seg + 3 }; } return { ...c, x: a.lado.x + Math.max(0, a.lado.w - c.w >> 1), y: Math.max(a.seg + 3, Math.min(y, a.fala - c.h - 2)) };
  };
  function pinta(a, t) {
    zonas = []; if (!existe()) return zonas; const [px, py] = a.emCena(NO_VIDRO[0], NO_VIDRO[1]), [qx, qy] = a.emCena(NO_VIDRO[2], NO_VIDRO[3]), g = quem();
 
    if (encheu !== null && !a.quieto) { const [ax, ay] = a.contador, [bx, by] = a.emCena(99, 88); for (let i = 0; i < QUANTOS; i++) { const u = (encheu - i * 90) / VOO; if (u < 0 || u >= 1) continue; const k = u * u * (3 - 2 * u); ronrom(Math.round(ax + (bx - 4 - ax) * k), Math.round(ay + (by - 4 - ay) * k - Math.sin(u * Math.PI) * 10)); } }
 
    if (g && ms !== null && (ms > NOME[0] && ms < NOME[1] || t - dito < 1800)) { const s = D.nome(g), w = mede(s) + 10, x = Math.max(2, Math.min(a.W - w - 2, a.lado && py < a.seg + 18 ? qx + 14 : Math.round((px + qx - w) / 2))), y = py - 16 >= a.topo ? py - 16 : a.lado && py < a.seg + 18 ? Math.max(a.seg + 3, py) : qy + 2; placa(x, y, w, 13); escreveEm(s, x + 5, y + 3, OSSO); }
    const lado = Math.max(a.l, 18), dedo = g ? (ms === null ? null : { k: 'fora:quem', s: `${D.nome(g)}, no pote de fora`, x0: px, y0: Math.max(0, qy - Math.max(a.l, qy - py)), x1: qx, y1: qy }) : { k: 'fora:pote', s: 'O pote de fora', x0: qx + 1 - lado, y0: Math.max(0, qy - a.l), x1: qx + 1, y1: Math.max(a.l, qy) };
    if (!aberto) { if (dedo && livre) zonas.push({ ...dedo, vis: g ? [px, py, qx - px, qy - py] : [qx - 17, qy - 8, 17, 8] }); return zonas; }
    const c = cartao(a), k = a.quieto ? 1 : P.suave((t - abriu) / 160), { x, w, h } = c, y = c.y + Math.round((1 - k) * 5); q.globalAlpha = Math.max(.25, Math.ceil(k * 4) / 4); R(SOMBRA, x + 1, y + 2, w, h); redondo(AZUL, x, y, w, h); redondo(OSSO, x + 1, y + 1, w - 2, h - 2); R(VINHO, x + 1, y + h, w - 2, 1); escreveEm(TEXTO.titulo, x + 6, y + 6, VINHO); icone(XIS, x + w - 11, y + 6, AZUL);
    c.linhas.forEach(([s, cor], i) => escreveEm(s, x + 6, y + 19 + i * 10, cor)); const by = y + h - (c.pode ? 20 : 13), z = (kk, s, ...r) => P.zona(a.l, kk, s, ...r); zonas.push({ k: 'fora:fecha', s: 'Fechar', x0: 0, y0: 0, x1: a.W, y1: a.H, vis: [x + w - 13, y + 4, 9, 9] }, { k: 'fora:nada', s: TEXTO.titulo, x0: x, y0: y, x1: x + w, y1: y + h, vis: [x, y, w, h], mudo: true });
    if (!c.hoje) { ronrom(x + 6, by + (c.pode ? 3 : 0), !c.pode); escreveEm(P.mil(POTE.preco), x + 19, by + (c.pode ? 4 : 1), c.pode ? ESC : FRACA); } { const v = z('fora:fecha', 'Fechar', x + w - 13, y + 4, 9, 9, [x + w - 13, y + 4, 9, 9]), l = a.l; zonas.push({ ...v, x0: x + w - l, x1: x + w, y0: y, y1: y + Math.min(l, c.pode ? h - 20 : h) }); }
    if (c.pode) { P.botao(TEXTO.enche, x + w - 56, by - 1, 50, 16); const v = z('fora:enche', `Encher por ${P.mil(POTE.preco)} de ronrom`, x + w - 56, by - 1, 50, 16); zonas.push({ ...v, y0: Math.max(v.y0, y + 14), y1: Math.max(v.y0, y + 14) + (v.y1 - v.y0) }); } q.globalAlpha = 1; return zonas;
  }
 
  const em = (x, y) => { for (let i = zonas.length; i--;) { const a = zonas[i]; if (x >= a.x0 && x < a.x1 && y >= a.y0 && y < a.y1) return a.k; } return null; };
  function faz(k, t) {
    if (!String(k).startsWith('fora:')) return false; if (k === 'fora:pote') { aberto = true; abriu = t; D.lido(TEXTO.titulo); } else if (k === 'fora:fecha') aberto = false; else if (k === 'fora:quem') { dito = t; D.lido(`${D.nome(quem())} veio comer no pote de fora`); }
    else if (k === 'fora:enche') { const r = pote.enche(D.tem(), { dia: D.dia(), gatos: D.gatos(), sorte: D.sorte }); aberto = false; if (r) { D.paga(r.custa); encheu = 0; recem = true; ms = null; D.busca(r.veio); D.lido('O pote de fora está cheio'); } } return true;
  }
  function botoes(div, poeEmCima, faz) { const l = zonas.filter(a => !a.mudo && (a.k !== 'fora:fecha' || a.x0 > 0 || a.y0 > 0)), k = l.map(a => a.k + a.s).join('|'); if (k !== nomes) { nomes = k; div.replaceChildren(...l.map(a => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = a.k; b.setAttribute('aria-label', a.s); b.onclick = () => faz(a.k); return b; })); } [...div.children].forEach((b, i) => poeEmCima(b, l[i])); }
  const chave = () => [aberto && Math.floor(Math.min(200, (ult ?? 0) - abriu) / 33), encheu !== null && Math.floor(encheu / 16), !!quem(), ms !== null && [ms > NOME[0] && ms < NOME[1], livre], (ult ?? 0) - dito < 1800, livre].join();
  return { passo, segura, noVidro, ele, pinta, em, faz, botoes, chave, zonas: () => zonas, existe, aberto: () => aberto, fecha() { aberto = false; }, estado: () => ({ aberto, encheu, ms, quem: quem(), conta: pote.e.conta, nivel: existe() ? nivel() : null, dura: dura() }), pula(n) { if (ms !== null) ms += n; else if (encheu !== null) encheu += n; else calmo += n; } };
};
const SOMBRA = '#1c1524'; raiz.PoteNaJanela.TEXTO = TEXTO;
})(window);
