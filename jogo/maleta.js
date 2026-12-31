Object.assign(RONROM.base, PECASVET.base); Object.assign(RONROM.chao, { maleta: PECASVET.pecas.maleta, etiqueta: PECASVET.pecas.etiqueta });
const CONTOU = 'jogo-gato-maleta', MARGEM = 4, PAPEL = [251, 245, 230], PAPEL_NOITE = [240, 224, 188], AVISO = 4000, DESCE = 300, FALA_EM = 620;
let visita = null, modoVet = null, fichaJa = { chave: '', f: null };
 
function testaVet() { const m = busca.get('vet'); if (['perto', 'passou', 'sem'].includes(m)) modoVet = m; if (m === null || GRAVAR) return; const u = new URL(location.href); u.searchParams.delete('vet'); history.replaceState(history.state, '', u); }
function fichaAgora() { const hoje = Vet.hojeDe(agoraMesmo()), chave = [id, hoje, modoVet].join(); if (fichaJa.chave !== chave) fichaJa = { chave, f: Vet.comModo(Vet.lerVet(id, hoje), hoje, modoVet) }; return fichaJa.f; }
 
const daMaleta = () => { const f = id && !escolha ? fichaAgora() : null; return [{ id: 'maleta', x: 0, y: 0 }, ...(f && f.perto ? [{ id: 'etiqueta', x: 0, y: 0 }] : [])]; };
function toqueMaleta() { const l = Math.ceil(44 * d / z), w = Math.max(l, 32), h = Math.max(l, 23), [x, y] = emCena(3, 240), x0 = Math.max(0, x); return { x0, y0: y, x1: x0 + w, y1: y + h }; }
const noToqueMaleta = p => !!v && dentro(toqueMaleta(), p.x, p.y) && !noQuarto({ ...p, qx: p.x - ox - M, qy: p.y - oy }) && !(lado ? naFala(p) : tapado(p)); 
 
function tapado(p) { if (!v.fala) return false; qFolha.clearRect(0, 0, W, H); q = qFolha; caixa(v.fala); q = qCena; return qFolha.getImageData(Math.floor(p.x), Math.floor(p.y), 1, 1).data[3] > 0; }
 
let mais = null;
function sobeMais(f, dt, alto) { if (!f || lado) { mais = null; return alto; } const vai = f.chave === 'maleta' ? 1 : 0; mais = mais === null || quieto ? vai : mais + Math.max(-dt / 240, Math.min(dt / 240, vai - mais)); return alto + (Math.min(alto, H - 5 - gato.rosto.alt - 3 - 263) - alto) * mais; }
 
const BOCA_SENTADO = { rajado: [23, 26, 3], laranja: [22, 32, 5], preto: [21, 28, 5], siames: [23, 27, 3], tricolor: [20, 26, 5], cinza: [22, 35, 5] }, BOCA_NOVA = [24, 24, 3], bocaDe = G => G.novo ? BOCA_NOVA : BOCA_SENTADO[G.id]; 
function comBoca(G, nome, b) { 
  const chave = nome + '+' + b; if (!b || G.quadros[chave]) return b ? chave : nome; const k = G.quadros[nome], nariz = q => { let sx = 0, sy = 0, n = 0; q.linhas.slice(10, 25).forEach((l, y) => [...l].forEach((c, x) => { if (c === 'n') { sx += x + q.x; sy += y + 10 + q.y; n++; } })); return [sx / n, sy / n]; }, u = G.quadros['sentado-111'], [ax, ay] = nariz(u), [bx, by] = nariz(k), [L0, C0, w] = bocaDe(G);
  const y = L0 + u.y - k.y + Math.round(by - ay), x = C0 + u.x - k.x + Math.round(bx - ax), m = w >> 1, ls = k.linhas.map(l => [...l]), poe = (j, a, c, com) => { for (let i = -a; i <= a; i++) if ((ls[y + j] || [])[x + i] !== '.') ls[y + j][x + i] = com && Math.abs(i) === a ? com : c; };
  if (b === 1) { poe(0, m, 'k'); poe(1, m - 1 || 1, '1', m === 1 ? null : 'k'); } else if (G.novo) { poe(0, m, 'k'); poe(1, m, '2', 'k'); } else { 
    poe(0, m, 'k'); poe(1, m, '1', 'k'); poe(2, m - 1, '2'); }
  G.quadros[chave] = { ...k, linhas: ls.map(l => l.join('')) }; return chave;
}
function quadroVisita(t, boca) {
  if (quieto) return 'sentado-111'; const u = t / 1000 % 4.2, r = u < .35 ? 2 : u < 1.35 ? 3 : u < 1.85 ? 2 : 1, p = (t + 600) % 3700, o = p < 70 || p >= 170 && p < 240 ? 2 : p < 170 ? 3 : 1, w = (t + 2000) % 5600, a = w < 170 || w >= 760 && w < 940 ? 2 : w < 760 ? 3 : 1;
  return comBoca(visita.G, `sentado-${r}${o}${a}`, boca);
}
 
function abreVisita(jaEsta) {
  if (visita || loja || biblio || escolha || !jogo) return; Andar.emCasa(); if (dono !== null) { dono = null; jogo.solta(); } regras.e.visto = agoraMesmo(); salva(regras.e); som.pausa(relogio - t0); poeEm(CONTOU, '1'); if (!jaEsta) Avanco.aviso('tela', { qual: 'maleta' }); 
  try { if (!jaEsta) history.pushState({ vet: 1 }, ''); } catch { }
  const f = fichaAgora(), D = PECASVET.canto, G = { ...gato, cor: { ...gato.cor, 1: '#5a2426', 2: '#c9705f' }, quadros: { ...gato.quadros } }, k = G.quadros['sentado-111'], c = novo(D.W, D.H), p = c.getContext('2d'), frase = Vet.falaDaVisita(f); let ms = 60; const tempos = [...frase].map(l => { const s = ms; ms += quieto ? 0 : '.?!'.includes(l) ? 420 : 52; return s; });
  visita = { desde: relogio, f, G, frase, tempos, c, p, img: p.createImageData(D.W, D.H), sala: Cena(D, G, { base: PECASVET.base, pecas: {}, chao: PECASVET.pecas }), feita: '', dx: 37 - Math.round(k.x + (G.id === 'rajado' && !G.novo ? 25 : bocaDe(G)[1])), topo: k.y + (G.novo ? 3 : 0), aviso: -1e9, disse: false, dedo: null, indo: false };
  som.trinco(); someBotoesCasa(); for (const b of DO_QUARTO) $(b).hidden = true; const cx = $('bvisita'); cx.hidden = false; cx.replaceChildren(...['volta', ...(f ? ['resumo'] : [])].map(k => { const b = document.createElement('button'); b.dataset.k = k; b.setAttribute('aria-label', k === 'volta' ? 'Voltar ao quarto' : 'Ver resumo'); b.onclick = () => fazVisita(k); return b; }));
  const x = f && f.proximo; $('tela').setAttribute('aria-label', `${id === 'meu' ? '' : 'Exemplo. '}${NOMES[id]} na balança, com a maleta da veterinária. ` + (f ? `${x ? `Próximo cuidado: ${x.nome}, ${Vet.escrito(x.dia)}, ${Vet.prazo(x.faltam).join(' ')}. ` : ''}${f.vacinas.map(v => `${v.nome}, reforço ${Vet.escrito(v.dia)}. `).join('')}Peso ${f.pesos.at(-1) || ''}. Última visita ${f.ultima === null ? '' : Vet.escrito(f.ultima)}, ${f.vet}` : TEXTO_SEM.join('. '))); antes = ''; sujo = true;
}
function fechaVisita() {
  if (!visita) return; t0 += relogio - visita.desde; visita = null; som.pausa(relogio - t0); $('bvisita').hidden = true; $('bvisita').replaceChildren(); for (const b of DO_QUARTO) $(b).hidden = false;
  $('tela').setAttribute('aria-label', `${NOMES[id]} no tapete do quarto, com o pote e o saco de ração`); antes = antesSala = postos = ''; sujo = true;
}
function voltaDaVisita() { if (!visita || visita.indo) return; const a = visita; a.indo = true; history.back(); setTimeout(() => { if (visita === a) fechaVisita(); }, 600); }
function fazVisita(k) { if (!visita || visita.indo) return; if (k === 'volta') return voltaDaVisita(); if (relogio - visita.aviso < AVISO) return; visita.aviso = relogio; $('lido').textContent = TEXTO_RESUMO; sujo = true; }
 
const TEXTO_SEM = ['Ainda sem veterinária', 'Quando ela entrar pelo PataCasa, as vacinas, o peso e as visitas aparecem aqui.'], TEXTO_RESUMO = 'Abre aqui quando o PataCasa estiver ligado.', DOSES = 3;
function arrumaVisita() {
  const { f, frase, topo } = visita, seg = Math.ceil($('topo').offsetHeight * d / z), largo = W >= 300, folga = largo ? Math.max(0, W - 394) >> 1 : 0, w = largo ? 146 : Math.min(W - 6, 149), x = largo ? W - w - 6 - folga : Math.round((W - w) / 2), alt = f ? 120 + 11 * Math.min(DOSES, f.vacinas.length) : largo ? 131 : 100, y = seg + (largo ? 34 : 19), fim = y + alt;
  const X0 = largo ? Math.min(90 + folga, x - 131) : Math.round((W - 130) / 4), hx = X0 + 37, dir = largo ? x - 3 : W - 3; let Y0 = largo ? H - 270 : H - 257;
 
  const poe = (cheio, max) => { const cw = cheio - 2 - 2 * MARGEM, fr = frase.match(/[^.?!]+[.?!]/g).flatMap(s => quebra(s.trim(), cw)), l = quebra(frase, cw), bom = (fr.some(curtaSo) ? [l] : [fr, l]).find(q => q.length <= Math.min(3, max) && q.every(s => mede(s) <= cw)); return bom && { ls: bom, w: Math.max(...bom.map(mede)) + 2 + 2 * MARGEM, h: bom.length * 11 + 4 }; };
  const emCima = () => { const pe = Y0 + topo - 5, teto = largo ? seg + 20 : fim + 1, b = poe(Math.min(124, dir - 3), Math.floor((pe - teto - 4) / 11)); return b && { ...b, x: Math.max(3, Math.min(hx - 12, dir - b.w, X0 + 123 - b.w)), y: pe - b.h, cima: true }; };
  let b = emCima(); if (!b) { const bx = X0 + 60, pe = Y0 + 219, l = poe(dir - bx, Math.floor((pe - fim - 5) / 11)); if (l) b = { ...l, x: bx, y: pe - l.h, cima: false }; } for (let i = 0; !b && i < 24; i++) { Y0++; b = emCima(); }
  const vw = mede('Voltar') + 10, l = Math.ceil(44 * d / z), volta = { x: 3, y: seg + 3, w: vw, h: 13 }, by = fim - 19, zona = r => { const a = Math.max(l, r.w), h = Math.max(l, r.h), x0 = Math.max(0, Math.round(r.x + (r.w - a) / 2)), y0 = Math.max(0, Math.round(r.y + (r.h - h) / 2)); return { x0, y0, x1: x0 + a, y1: y0 + h }; }, resumo = { x: x + 2 + MARGEM, y: by, w: w - 4 - 2 * MARGEM, h: 14 };
  return { seg, largo, x, y, w, alt, fim, X0, Y0, hx, balao: b, volta, resumo, toques: { volta: zona(volta), ...(f ? { resumo: zona(resumo) } : {}) } };
}
const naVisita = ({ x, y }) => { const a = arrumaVisita(); return Object.keys(a.toques).find(k => dentro(a.toques[k], x, y)) || null; };
function apertaVisita(ev, p) { if (visita.dedo || visita.indo) return; const onde = naVisita(p); if (!onde) return; visita.dedo = { id: ev.pointerId, onde }; sujo = true; }
function soltaVisita(ev) { const o = visita.dedo; if (!o || ev.pointerId !== o.id) return; visita.dedo = null; sujo = true; if (ev.type === 'pointerup' && naVisita(pontos(ev)) === o.onde) fazVisita(o.onde); }
 
const direitaEm = (s, x1, y, c) => escreveEm(s, x1 - mede(s), y, c), encurta = (s, w) => { if (mede(s) <= w) return s; while (s && mede(s + '.') > w) s = s.slice(0, -1); return s.trimEnd() + '.'; }, curtaData = n => { const s = Vet.escrito(n); return s.slice(0, 6) + s.slice(8); };
 
function linhaDoPeso(ps, x, y, w) {
  const n = ps.map(p => Math.round(parseFloat(p.replace(',', '.')) * 10)), a = Math.max(...n), b = Math.min(...n), k = Math.min(1, 8 / (a - b || 1)), p = n.map((v, i) => [n.length > 1 ? Math.round(x + 1 + i * (w - 3) / (n.length - 1)) : x + w - 2, Math.round(y + 4 - (v - (a + b) / 2) * k)]);
  p.slice(1).forEach(([x1, y1], i) => { const [x0, y0] = p[i]; for (let c = x0; c <= x1; c++) R('#8b9a9c', c, Math.round(y0 + (y1 - y0) * (c - x0) / (x1 - x0)), 1, 1); }); for (const [c, e] of p) R(AZUL, c - 1, e - 1, 3, 3);
}
function caderneta(a, dy) {
  const { f } = visita, { x, w, alt } = a, y = a.y + dy, X = x + 2 + MARGEM, L = w - 4 - 2 * MARGEM, X1 = X + L, FRACO = '#c9cfc2', MUDO = '#5b5a52';
  redondo('#223532', x, y, w, alt); redondo('#4f8076', x + 1, y + 1, w - 2, alt - 2); R(`rgb(${PAPEL.map((v, i) => Math.round(v + (PAPEL_NOITE[i] - v) * escuro))})`, x + 2, y + 2, w - 4, alt - 5); R('#d9c9a4', x + 2, y + alt - 3, w - 4, 1); for (let i = x + 9; i < x + w - 8; i += 12) { R('#a48d6a', i, y + 3, 2, 1); R('#7f8a88', i, y - 2, 2, 5); R('#d3d5cb', i, y - 2, 1, 4); }
  if (!f) { escreveEm(TEXTO_SEM[0], X, y + 9, VINHO); let Y = y + 24; for (const l of quebra(TEXTO_SEM[1], L)) { escreveEm(l, X, Y, ESC); Y += 11; } for (Y += 8; Y < y + alt - 6; Y += 11) R('#d5dccd', X, Y, L, 1); return; }
  const p = f.proximo, b0 = X - 2, b1 = X1 + 2; let Y = y + 5; const venceu = !!p && p.faltam < 0; redondo(venceu ? '#a83a2c' : f.perto ? '#e0a94a' : '#345452', b0, Y, b1 - b0, 37); redondo(VERDE, b0 + 1, Y + 1, b1 - b0 - 2, 35); if (venceu) R('#a83a2c', b0 + 1, Y + 1, b1 - b0 - 2, 12); escreveEm(venceu ? `${p.vacina ? 'Venceu' : 'Passou'} há ${p.faltam === -1 ? '1 dia' : -p.faltam + ' dias'}` : 'Próximo cuidado', b0 + 5, Y + (venceu ? 3 : 4), venceu ? CLARO : '#d5e0d2');
  if (venceu) { escreveEm(encurta(p.nome, b1 - b0 - 9), b0 + 5, Y + 15, CLARO); escreveEm('era ' + Vet.escrito(p.dia), b0 + 5, Y + 26, CLARO); } else if (p) { const ls = Vet.prazo(p.faltam), pw = Math.max(41, Math.max(...ls.map(mede)) + 2 * MARGEM), px = b1 - 4 - pw; escreveEm(encurta(p.nome, px - b0 - 8), b0 + 5, Y + 15, CLARO); escreveEm(Vet.escrito(p.dia), b0 + 5, Y + 26, CLARO); redondo(f.perto ? OURO : CLARO, px, Y + 12, pw, 22); ls.forEach((l, i) => noMeio(l, px + pw / 2, Y + (ls.length > 1 ? 14 + 10 * i : 19), ESC)); } else escreveEm('Nada marcado', b0 + 5, Y + 15, CLARO);
  Y += 42; escreveEm('Vacinas', X, Y, VINHO); direitaEm('reforço', X1, Y, MUDO); Y += 11; for (const v of f.vacinas.slice(0, DOSES)) { const s = curtaData(v.dia); escreveEm(encurta(v.nome, L - mede(s) - 4), X, Y, ESC); direitaEm(s, X1, Y, ESC); Y += 11; }
  R(FRACO, X, Y, L, 1); Y += 4; escreveEm('Peso', X, Y, VINHO); if (f.pesos.length) { escreveEm(f.pesos.at(-1), X + 28, Y, ESC); linhaDoPeso(f.pesos, X1 - 44, Y, 44); } Y += 10;
  R(FRACO, X, Y, L, 1); Y += 5; const ls = relogio - visita.aviso < AVISO ? quebra(TEXTO_RESUMO, L) : null; if (!ls) escreveEm('Última visita', X, Y, VINHO); Y += 11; if (f.ultima !== null && !ls) escreveEm(encurta(`${curtaData(f.ultima)}, ${f.vet.split(' ').slice(0, 2).join(' ')}`, L), X, Y, ESC);
  const r = a.resumo, ry = r.y + dy; if (ls) ls.forEach((l, i) => noMeio(l, r.x + r.w / 2, ry + (ls.length > 2 ? -17 : -8) + 11 * i, VINHO)); else { 
    R(ESC, r.x, ry, r.w, r.h); R(visita.dedo && visita.dedo.onde === 'resumo' ? AZUL : VERDE, r.x + 1, ry + 1, r.w - 2, r.h - 2); noMeio('Ver resumo', r.x + r.w / 2, ry + 3, CLARO); }
}
function balaoDele(a, letras) {
  const b = a.balao; if (!b) return; redondo(AZUL, b.x, b.y, b.w, b.h); redondo(creme(), b.x + 1, b.y + 1, b.w - 2, b.h - 2); R(VINHO, b.x + 1, b.y + b.h, b.w - 2, 1);
  if (b.cima) { const rx = Math.max(b.x + 5, Math.min(b.x + b.w - 10, a.hx - 2)), y1 = b.y + b.h - 1; [[0, 5], [1, 3], [2, 1]].forEach(([i, l]) => { R(creme(), rx + i, y1 + i, l, 1); R(AZUL, rx + i - 1, y1 + i, 1, 1); R(AZUL, rx + i + l, y1 + i, 1, 1); }); R(AZUL, rx + 2, y1 + 3, 1, 1); }
  else { const ry = Math.max(b.y + 4, Math.min(b.y + b.h - 9, a.Y0 + visita.topo + 14)); [[0, 5], [1, 3], [2, 1]].forEach(([i, h]) => { R(creme(), b.x - i, ry + i, 1, h); R(AZUL, b.x - i, ry + i - 1, 1, 1); R(AZUL, b.x - i, ry + i + h, 1, 1); }); R(AZUL, b.x - 3, ry + 2, 1, 1); }
  let i = 0; b.ls.forEach((l, j) => { let x = b.x + 1 + MARGEM; q.fillStyle = ESC; for (const c of l) { if (i++ >= letras) return; escreve(c, x, b.y + 4 + j * 11); x += larg(c); } i++; });
}
const PASSOS_BOCA = [1, 2, 2, 1, 0, 2, 1];
function passoVisita(t) {
  const B = visita, u = t - B.desde, D = PECASVET.canto, fala = u - FALA_EM, hora = horaAgora(); if (fala >= 0 && !B.disse) { B.disse = true; som.chama(vozDe(id), B.frase); $('lido').textContent = B.frase; }
  const letras = fala < 0 ? 0 : B.tempos.filter(s => s <= fala).length, ult = B.frase[letras - 1], boca = letras && letras < B.frase.length && !'.?! '.includes(ult) ? PASSOS_BOCA[Math.floor(fala / 95) % 7] : 0;
  const e = B.sala.estado({ hora, t: 0, quieto: true, quadro: quadroVisita(u, quieto ? 0 : boca), pote: 0, presentes: [{ id: B.f ? 'aberta' : 'fechada', x: 0, y: 0 }, { id: 'balanca', x: 0, y: 0 }], lugar: { dx: B.dx, dy: 0, frente: [] } }); som.quarto(hora, e, t); escuro = Math.max(0, Math.min(1, (e.L.expo - .42) / .58));
  if (e.chave !== B.feita) { B.feita = e.chave; B.img.data.set(B.sala.pinta(e)); B.p.putImageData(B.img, 0, 0); sujo = true; }
  const p = quieto ? 1 : Math.min(1, u / DESCE), a = arrumaVisita(), dy = -Math.round((1 - p) ** 2 * (a.fim + 2)), veu = quieto || u >= 180 ? 0 : u < 90 ? .5 : .25, nova = ['visita', dy, veu, letras, fala > -120, t - B.aviso < AVISO, B.dedo && B.dedo.onde, dedo && dedo.join(), caladoAgora()].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false;
 
  const X = a.X0 - D.M, Y = a.Y0, tira = (sx, sy, sw, sh, x, y, w, h) => { if (w > 0 && h > 0) q.drawImage(B.c, sx, sy, sw, sh, x, y, w, h); }; tira(0, 0, D.W, 1, X, 0, D.W, Y); tira(0, 0, D.W, D.H, X, Y, D.W, D.H); tira(0, D.H - 1, D.W, 1, X, Y + D.H, D.W, H - Y - D.H); tira(0, 0, 1, D.H, 0, Y, X, D.H); tira(D.W - 1, 0, 1, D.H, X + D.W, Y, W - X - D.W, D.H); if (Y > 0) { tira(0, 0, 1, 1, 0, 0, X, Y); tira(D.W - 1, 0, 1, 1, X + D.W, 0, W - X - D.W, Y); }
  R('#a9c0a4', a.X0 + 36, Y + 237, 18, 9); if (B.f && B.f.pesos.length) { 
    const s = B.f.pesos.at(-1).replace(' kg', ''); escreveEm(s, a.X0 + 33 + 12 - (mede(s) >> 1), Y + 238, ESC); }
  if (veu) { q.globalAlpha = veu; R(ESC, 0, 0, W, H); q.globalAlpha = 1; }
  caderneta(a, dy); const v0 = a.volta; placa(v0.x, v0.y, v0.w, v0.h); escreveEm('Voltar', v0.x + 5, v0.y + 3, OSSO); iconeSom(); const ew = mede('Exemplo') + 8, ex = a.largo ? a.x + a.w - ew : Math.round((W + v0.w - 13 - ew) / 2), ey = a.largo ? a.y - 16 + dy : a.seg + 3; if (id !== 'meu') { redondo('#8fa3a6', ex, ey, ew, 13); escreveEm('Exemplo', ex + 4, ey + 3, '#26363d'); } 
  if (fala > -120) balaoDele(a, letras);
  if (dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; } mostra(); poeBotaoSom(); for (const b of $('bvisita').children) poeEmCima(b, a.toques[b.dataset.k]);
}
