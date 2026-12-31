const CH_FLAGRAS = 'jogo-flagras', PASTA_F = 'flagras/', V_FLAGRAS = '?v=3';
const NOME_F = { passaro: 'Passarinho', sol: 'Ao sol', saco: 'Ração', parede: 'A parede', caixa: 'Caixa', lingua: 'Língua' }, DICA_F = { passaro: 'De manhã, perto da janela', sol: 'À tarde, onde bate sol', saco: 'Qualquer hora, perto da ração', parede: 'De madrugada, sem motivo', caixa: 'De noite, numa caixa', lingua: 'No meio do banho. É raro' };
const DICA2_F = { passaro: ['De manhã,', 'na janela'], sol: ['À tarde,', 'no sol'], saco: ['Perto da', 'ração'], parede: ['Madrugada,', 'à toa'], caixa: ['De noite,', 'na caixa'], lingua: ['No banho.', 'É raro'] }, HORA_F = { passaro: 8, sol: 14, saco: 11, parede: 3, caixa: 21, lingua: 16 };
const FALA_F = { passaro: 'A gente só estava conversando.', sol: 'Isso é ioga.', saco: 'Mmf. Comferimdo a validade.', parede: 'Você também viu, né?', caixa: 'Eu não estou aqui.', lingua: 'O que foi?' };
 
const ONDE_F = {
  passaro: { visor: [68, 54, 115, 142], foto: [54, 52, 76, 90], cartao: [68, 56], mini: [70, 60, 2] }, sol: { visor: [32, 192, 94, 261], foto: [23, 188, 78, 76], cartao: [35, 214], mini: [35, 190, 3] },
  saco: { visor: [27, 183, 127, 257], foto: [28, 180, 102, 80], cartao: [66, 212], mini: [24, 183, 3, 12, 39] }, parede: { visor: [34, 168, 88, 227], foto: [30, 124, 78, 104], cartao: [41, 171], mini: [42, 126, 3] },
  caixa: { visor: [27, 197, 97, 256], foto: [21, 192, 82, 68], cartao: [35, 198], mini: [43, 196, 2] }, lingua: { visor: [29, 178, 95, 238], foto: [23, 170, 78, 72], cartao: [41, 184], mini: [52, 182, 2] },
};
let flagra = null, album = null, estadoF = null, futuroF = false, decidido = null, quadroF = null, querQuadro = false, testeF = null;
const guardaF = () => { if (!futuroF) poeEm(CH_FLAGRAS, JSON.stringify(estadoF)); }, leF = () => { if (!estadoF) { estadoF = Flagras.le(le(CH_FLAGRAS)); if (!estadoF) { futuroF = true; estadoF = Flagras.novo(); } } return estadoF; };
const quantasFotos = () => Flagras.quantas(leF()); 
window.fotosDele = () => quantasFotos();
const diaF = () => { const h = new Date(agoraMesmo()); return Math.round(Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) / 864e5); }, dataF = (n, curto) => { const h = new Date(n * 864e5), p = v => String(v).padStart(2, '0'); return `${p(h.getUTCDate())}/${p(h.getUTCMonth() + 1)}/${curto ? p(h.getUTCFullYear() % 100) : h.getUTCFullYear()}`; };
const desenhoF = n => n === 'meu' ? meu.desenho : n, arquivoF = n => { const novo = GatosNovos.flagras(desenhoF(n)); return Promise.all([...novo || [PASTA_F + desenhoF(n) + '.js' + V_FLAGRAS], PASTA_F + 'coisas.js' + V_FLAGRAS].map(f => pega(f))).then(() => { if (novo) { Object.assign(ONDE_F, RECORTES_FLAGRA); ONDE_F.parede.marca = [44, 175]; } }); }, temArquivoF = n => !!window.FLAGRAS && !!FLAGRAS[desenhoF(n)] && typeof COISAS_FLAGRA === 'object' && (GatosNovos.antigo || !!window.RECORTES_FLAGRA);
const chuvaF = () => { try { return typeof chovendo === 'function' && !!chovendo(); } catch { return false; } };
 
function testaF() {
  if (testeF !== null) return; testeF = ''; const p = busca.get('flagra'), l = busca.get('fotos'); if (Flagras.ORDEM.includes(p)) testeF = p; if (l !== null) { leF(); for (const k of l.split(',')) if (Flagras.ORDEM.includes(k)) Flagras.fotografou(estadoF, k, diaF(), { passaro: 8, sol: 14, saco: 11, parede: 3, caixa: 21, lingua: 16 }[k]); guardaF(); }
  if (!GRAVAR && (p !== null || l !== null)) { const u = new URL(location.href); u.searchParams.delete('flagra'); u.searchParams.delete('fotos'); history.replaceState(history.state, '', u); }
}
 
function esperaFlagra(n) {
  if (decidido) return false; testaF(); leF(); let k = testeF || null; const fora = history.state && (history.state.jogos || history.state.livro || history.state.vet || history.state.ronrom || history.state.album || history.state.arco || history.state.avanco); testeF = '';
  if (!k && !GRAVAR && !chegouAgora && !fora && !Detalhes.prova) { k = Flagras.visita(estadoF, { dia: diaF(), hora: horaAgora(), agora: agoraMesmo(), chuva: chuvaF(), espera: antesDoFlagra(), sorte }); guardaF(); } decidido = { k, n };
  if (!k || temArquivoF(n)) return false; const D = decidido; arquivoF(n).catch(() => { D.k = null; }).then(() => { if (decidido === D) abre(n); }); return true;
}
 
const poeF = (ls, s) => { if (!s) return ls; const r = ls.slice(); for (const p of s.split(';')) { const a = p.indexOf(','), b = p.indexOf(',', a + 1), y = +p.slice(0, a), x = +p.slice(a + 1, b), t = p.slice(b + 1); r[y] = r[y].slice(0, x) + t + r[y].slice(x + t.length); } return r; };
function quadroDoF(k, m) { 
  const nome = `f${k}-${m}`; if (gato.quadros[nome]) return nome; const D = FLAGRAS[desenhoF(id)], P = D.poses[k], V = P.v[id === 'meu' ? `b${meu.branco}${+meu.idoso}` : 'o']; let ls = poeF(P.linhas, D.textos[V['']]); for (const p of m.match(/../g)) if (V[p]) ls = poeF(ls, D.textos[V[p]]); gato.quadros[nome] = { x: P.x, y: P.y, linhas: window.olhoFechado ? olhoFechado(gato, ls) : ls }; return nome; 
}
const corDoF = () => ({ D: gato.cor.k, O: gato.cor.h, A: '#8f8078', C: '#cdc2b2', W: '#f3ecdc', H: '#fffaee', ...gato.cor, T: '#e88a92', U: '#c4606c' });
 
 
function lugarDoF(k, pecas) {
  const tem = p => pecas.includes(p), f = (dx, dy, ...frente) => ({ dx, dy, frente });
  if (k === 'passaro') return tem('rede') ? f(3, 6, 'redefrente') : f(0, 0); if (k === 'sol') return ['caixa', 'caminha', 'casinha', 'fonte'].some(tem) ? f(-11, 2) : f(0, 0); if (k === 'saco') return f(0, 0, 'flsacofrente');
  if (k === 'parede') return tem('arranhador') ? f(9, -72) : tem('caminha') ? { ...f(-6, 30, 'caminhafrente'), foto: ['caminha'], alto: 4 } : tem('caixa') ? tem('casinha') ? { ...f(8, 12), foto: ['caixa', 'casinha'], alto: 0 } : f(19, 0) : f(0, 0); if (k === 'caixa') return tem('caixa') ? f(-29, gato.novo ? -5 : -4, 'caixafrente') : f(-18, 0, 'flcaixafrente');
  return tem('caixa') ? f(-35, -4, 'caixafrente') : tem('caminha') ? f(-5, 19, 'caminhafrente') : f(0, 0);
}
const claroF = () => { const c = corDoF(), l = c.m === undefined ? '#888888' : gato.id === 'tricolor' ? c.w : c.m; return [1, 3, 5].reduce((s, i, j) => s + parseInt(l.slice(i, i + 2), 16) * [.3, .59, .11][j], 0) > 165; };
 
 
function guardaNaCena(k, pecas, L, saco) {
  const lista = [], visto = {}; if (k !== 'sol' && k !== 'saco') return { lista, solto: () => false };
  const Gs = ['b1r1o1', 'b1r2o1', 'b1r3o1', 'b3r1o1', 'p1'].map(m => { const G = gato.quadros[quadroDoF(k, m)]; return { x: G.x + L.dx, y: G.y + L.dy, linhas: G.linhas }; }), tem = v => v && v !== '.' && v !== '-', atras = k === 'saco' ? Gs[0].y + Gs[0].linhas.length - 8 : 205;
  const toca = (p, Q, dx = 0, dy = 0) => p.linhas.some((l, y) => { const g = Q.linhas[p.y + dy + y - Q.y]; if (!g) return false; for (let x = 0; x < l.length; x++) if (tem(l[x]) && tem(g[p.x + dx + x - Q.x])) return true; return false; });
  const embaixo = (p, dx = 0, dy = 0) => !!p && p.y + dy + p.linhas.length - 1 > atras && Gs.some(G => toca(p, G, dx, dy)); lista.push(...pecas.filter(n => k === 'saco' && n === 'fonte' || embaixo(RONROM.pecas[n]) || embaixo(RONROM.pecas[n + 'frente'])));
  return { lista, solto(p) { const q = p.id + '@' + p.x + ',' + p.y, c = RONROM.chao[p.id]; if (!(q in visto)) { visto[q] = embaixo(c, p.x, p.y) || k === 'saco' && gato.novo && embaixo(c, p.x, p.y - 2) || k === 'saco' && !!c && toca(c, saco, p.x, p.y); if (visto[q]) lista.push(p.id); } return visto[q]; } };
}
 
function atrasDoPano(minhas) {
  const r = {}; for (const [n, p] of Object.entries(minhas)) if (/^fl(passaro|coruja)/.test(n)) for (let ce = 0; SALA.camadas['cortE' + ce]; ce++) { const c = SALA.camadas['cortE' + ce], tapa = (x, y) => { const v = (c.linhas[y - c.y] || [])[x + M - c.x]; return v && v !== '.' && v !== '-'; }; r[n + '|' + ce] = { ...p, linhas: p.linhas.map((l, y) => [...l].map((v, x) => tapa(p.x + x, p.y + y) ? '.' : v)) }; }
  return r;
}
 
 
function salaDoF(k, pecas, naFoto) {
  const S = { ...SALA, camadas: { ...SALA.camadas } }, C = COISAS_FLAGRA.pecas, era = lugarDoF(k, pecas), S0 = naFoto ? { ...era, dx: 0, dy: -era.alto } : era, vazio = { x: -15, y: 281, linhas: ['.'] }; if (k === 'passaro') S.camadas.caneca = vazio; if (k === 'saco') for (const c of ['pote', 'potefrente', 'racao1', 'racao2']) S.camadas[c] = { ...SALA.camadas[c], x: SALA.camadas[c].x - 47, y: SALA.camadas[c].y + 15 };
  const dx = k === 'caixa' ? -18 : 0, minhas = Object.fromEntries(Object.entries(C).map(([n, p]) => [n, { ...p, x: p.x + dx }])), movidas = naFoto ? Object.fromEntries(era.foto.flatMap(n => [n, n + 'frente']).filter(n => RONROM.pecas[n]).map(n => [n, { ...RONROM.pecas[n], x: RONROM.pecas[n].x + S0.dx - era.dx, y: RONROM.pecas[n].y + S0.dy - era.dy }])) : null, chao = { ...RONROM.chao, ...minhas, ...(k === 'passaro' ? atrasDoPano(minhas) : null) }, sala = Cena(S, { cor: corDoF(), quadros: gato.quadros }, { ...RONROM, base: { ...RONROM.base, ...COISAS_FLAGRA.base }, pecas: { ...RONROM.pecas, ...minhas, ...movidas }, chao });
  const traz = (h, t) => k === 'passaro' ? [`${Flagras.naHora('passaro', h) || h > 6 && h < 19 ? 'flpassaro' : 'flcoruja'}${t < 0 ? 1 : (u => u < 1.1 ? 2 : u > 2.6 && u < 2.75 || u > 2.9 && u < 3.05 ? 3 : 1)(t % 5.3)}`] : k === 'saco' ? ['flsaco', t >= 0 && t % 3.2 > 1.7 && Math.floor(t * 4) % 2 ? 'flsacofrente1' : 'flsacofrente'] : k === 'caixa' && !pecas.includes('caixa') ? ['flcaixa', 'flcaixafrente'] : [];
  const livre = mascaraF(S), luz = { feita: '', dados: null }, { lista: guarda, solto } = guardaNaCena(k, pecas, S0, minhas.flsaco);
  return {
    L: S0, guarda, funda: k === 'caixa' ? fundaF(S0, pecas.includes('caixa') ? RONROM.pecas.caixafrente : minhas.flcaixafrente) : 0, 
    estado(o, quadro, t) {
      const L = { ...S0, dy: S0.dy + (o.desce || 0) }, tras = traz(o.hora, t), fr = L.frente.map(n => n === 'flsacofrente' && tras.includes('flsacofrente1') ? 'flsacofrente1' : n), e = sala.estado({ ...o, quadro, pecas: [...o.pecas.filter(n => !guarda.includes(n)), 'flsaco', 'flsaco1', 'flcaixa', ...fr.map(n => n.replace('frente', ''))], presentes: [...tras.map(id => ({ id, x: 0, y: 0 })), ...o.presentes.filter(p => !solto(p))], saco: k === 'saco' ? { qual: 'nenhum', x: 0, y: 0 } : { qual: 'saco', x: 0, y: 0 }, lugar: (k === 'parede' || k === 'lingua') && !L.dx && !L.dy && !L.frente.length ? null : { ...L, frente: fr } });
      if (k === 'passaro') e.presentes = e.presentes.map(p => chao[p.id + '|' + e.ce] ? { ...p, id: p.id + '|' + e.ce } : p); 
      e.quadroF = quadro; e.lugarF = L; e.movidasF = movidas; return e;
    },
    pinta(e) {
      const a = sala.pinta(e), L = e.lugarF, G = gato.quadros[e.quadroF], gx = G.x + L.dx + M, gy = G.y + L.dy, noGato = i => { const y = (i / SW | 0) - gy, x = i % SW - gx; return y >= 0 && y < G.linhas.length && x >= 0 && x < G.linhas[0].length && G.linhas[y][x] !== '.'; }, vezes = (i, r, g, b) => { a[i * 4] *= r; a[i * 4 + 1] *= g; a[i * 4 + 2] *= b; };
      if (k === 'passaro' && claroF()) for (const i of livre.ceu) if (!noGato(i) && !naCoisa(i, e, chao)) vezes(i, .84, .89, .94);
      if (k === 'parede') sombraNaParede(e, L, livre, noGato, vezes, a);
      if (k === 'sol') { 
        const corpo = (i, sobe) => { const y = (i / SW | 0) - gy - sobe, x = i % SW - gx + sobe; return y >= 13 && y < G.linhas.length && x >= 0 && x < G.linhas[0].length && G.linhas[y][x] !== '.'; };
        for (const i of livre.chao) if (!noGato(i) && !naCoisa(i, e, chao)) { if (corpo(i, 1)) vezes(i, .58, .56, .62); else if (corpo(i, 2) || corpo(i, 3)) vezes(i, .78, .76, .8); }
      }
      if (k === 'sol') { 
        const forca = e.L.expo > .6 ? .16 : .3; for (const i of livre.chao) { const y = i / SW | 0, x = i % SW - M - L.dx; if (y < 201 || y > 265) continue; const u = x + (y - 201) * .5; if (forca > .2 ? u < 34 || u > 116 || Math.abs(u - 75) < 1.5 : ((x - 62) / 46) ** 2 + ((y - 240) / 22) ** 2 > 1) continue; if (noGato(i) || naCoisa(i, e, chao)) continue; a[i * 4] += (255 - a[i * 4]) * forca; a[i * 4 + 1] += (226 - a[i * 4 + 1]) * forca; a[i * 4 + 2] += (140 - a[i * 4 + 2]) * forca * .6; }
      }
      return a;
    },
  };
}
const naCoisa = (i, e, chao) => { const y = i / SW | 0, x = i % SW - M; for (const p of e.presentes) { const c = chao[p.id]; if (!c) continue; const l = c.linhas[y - c.y - p.y], v = l && l[x - c.x - p.x]; if (v && v !== '.' && v !== '-') return true; } for (const n of e.pecas) for (const k of [n, n + 'frente']) { const c = e.movidasF && e.movidasF[k] || RONROM.pecas[k]; if (!c) continue; const l = c.linhas[y - c.y], v = l && l[x - c.x]; if (v && v !== '.' && v !== '-') return true; } return false; };
 
function fundaF(L, frente) { const G = gato.quadros[quadroDoF('caixa', 'p1')], col = 62 + L.dx - frente.x, vazio = c => !c || c === '.' || c === '-'; return Math.max(0, frente.y + frente.linhas.findIndex(l => !vazio(l[col])) - 5 - (G.y + L.dy + G.linhas.findIndex(l => /[^.]/.test(l)))); }
 
function mascaraF(S) {
  const tapa = new Uint8Array(SW * SH), planta = new Uint8Array(SW * SH), r = { parede: [], cortina: [], chao: [], ceu: [] }; for (const n of ['cortE0', 'cortD0', 'varao', 'cordao', 'prateleira', 'pendente', 'areca', 'poltrona', 'manta', 'movel', 'livros', 'toca0', 'abajur', 'bola', 'caneca', 'pote', 'saco']) { const c = S.camadas[n]; if (c) c.linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.' && l[x] !== '-') (n === 'areca' ? planta : tapa)[(c.y + y) * SW + c.x + x] = n === 'cortE0' ? 2 : 1; }); } r.planta = planta;
  S.camadas.fundo.linhas.forEach((l, y) => { for (let x = 0; x < l.length; x++) { const i = y * SW + x, m = S.letras[l[x]] || ''; if (tapa[i] === 2) r.cortina.push(i); if (tapa[i]) continue; if (/^(ceu|cid|astro|jan)/.test(m)) r.ceu.push(i); else if (y >= 200) { if (!planta[i]) r.chao.push(i); } else if (y < 194 && !/^(cx|mold|qua|luz|cup)/.test(m)) r.parede.push(i); } }); return r;
}
 
 
const sombraLonge = L => L.dy < -20 && ['cinza', 'laranja'].includes(desenhoF(id));
function sombraNaParede(e, L, livre, noGato, vezes, a) {
  const G = gato.quadros[e.quadroF], longe = sombraLonge(L), base = 222 - G.y, meio = 69 - G.x, alto = base - G.linhas.findIndex(l => /[^.]/.test(l)), cranio = alto - 9, alta = L.dy < -20, s = alta ? 1 : L.sombra || 1.22, sx = longe ? 43 : alta ? 47 : 74 + L.dx * .6, sy = alta ? 165 : 195, f = e.L.expo > .6 ? .5 : .74;
  const A = alta && RONROM.pecas.arranhador, noPoste = (x, y) => { const l = A && A.linhas[Math.round(222 + L.dy + (y - sy) / s) - A.y], c = l && l[Math.round(69 + L.dx + (x - sx) / s) - A.x]; return !!c && c !== '.' && c !== '-'; }, dentro = [], escurece = i => { if (!noGato(i) && !naCoisa(i, e, {})) dentro.push(i); };
  for (const i of alta ? [...livre.parede, ...livre.cortina] : livre.parede) { const y = i / SW | 0, x = i % SW - M; if (y < 104 || x > 108) continue; let v = (sy - y) / s; if (v < 0) { if (noPoste(x, y)) escurece(i); continue; } if (v > cranio) v = cranio + (v - cranio) / 1.75; const u = (x - sx) / s; if (Math.abs(u) > 22) continue; const l = G.linhas[Math.round(base - v)], c = l && l[Math.round(meio + u)]; if (!c || c === '.' || v < 5 && u < -14) continue; escurece(i); }
 
  const lin = {}; for (const i of dentro) if (!livre.planta[i]) { const l = lin[(i / SW | 0) >> 3] ||= [0, 0, 0, 0]; for (let c = 0; c < 3; c++) l[c] += a[i * 4 + c]; l[3]++; }
  for (const i of dentro) { const l = livre.planta[i] && lin[(i / SW | 0) >> 3]; if (l) for (let c = 0; c < 3; c++) a[i * 4 + c] += (l[c] / l[3] - a[i * 4 + c]) * (longe ? 1 : .8); vezes(i, f, f, f + .06); }
}
 
function comecaFlagra() {
  flagra = null; const D = decidido; decidido = null; if (quadroF && quadroF.de !== leF().ultima + gatoDaFoto()) quadroF = null; pedeQuadro(); if (!D || !D.k || D.n !== id || !temArquivoF(id)) return; const e = estadoF; Flagras.apareceu(e, D.k, diaF(), sorte); guardaF();
  flagra = { k: D.k, fase: 'vendo', t: 0, desde: 0, sala: salaDoF(D.k, prontas()), feita: '', mexe: { r: 2600, o: 1700 }, foto: null, fala: null, veu: 0, dedo: null, h: horaAgora() }; vesteCarasF();
}
 
function vFlagra(dt) {
  const F = flagra, k = F.k; F.t += dt; t0 += dt; const u = F.t, d = u - F.desde; let m, desce = 0;
  if (F.fase === 'vendo' || F.fase === 'foto' || quieto && F.fase === 'espanto') {
    const s = u % 4200 / 1000, b = quieto || k === 'lingua' ? 1 : s < .35 ? 2 : s < 1.35 ? 3 : s < 1.85 ? 2 : 1, w = u - F.mexe.r, r = quieto || w < 0 ? 1 : w < 170 ? 2 : w < 760 ? 3 : w < 940 ? 2 : 1, p = u - F.mexe.o, olho = k === 'lingua' || k === 'caixa', o = quieto || p < 0 ? 1 : olho ? p < 70 ? 2 : p < 180 ? 3 : p < 250 ? 2 : 1 : p < 80 ? 2 : p < 420 ? 3 : p < 500 ? 2 : 1;
    if (w > 940) F.mexe.r = u + 1700 + sorte() * 3400; if (p > 500) F.mexe.o = u + (olho ? 2400 : 3200) + sorte() * 3600; m = `b${b}r${r}o${o}`;
    if (F.fase === 'espanto' && d > 200) poeFalaF();
  } else { 
    const uma = k === 'saco'; if (k === 'caixa') { 
      const fundo = F.sala.funda, ate = v => Math.round(fundo * Math.max(0, Math.min(1, v))); if (F.fase === 'espanto') { m = d < 90 ? 'p3' : d < 170 ? 'p2' : 'p1'; desce = ate((d - 700) / 1100); if (d > 2000) poeFalaF(); }
      else if (F.fase === 'fala') { m = 'p1'; desce = fundo; andaFalaF(dt); } else { m = d < 1700 ? 'p1' : d < 1780 ? 'p2' : 'p3'; desce = quieto ? 0 : ate(1 - (d - 250) / 900); if (d > (quieto ? 900 : 1930)) return acabaFlagra(); }
    } else if (F.fase === 'espanto') { m = uma ? 'p1' : d < 90 ? 'p3' : d < 170 ? 'p2' : 'p1'; if (d > (quieto ? 0 : 700)) poeFalaF(); }
    else if (F.fase === 'fala') { const c = d % 3300; m = uma || quieto || c < 2900 ? 'p1' : c < 2970 || c > 3080 ? 'p2' : 'p3'; andaFalaF(dt); }
    else { m = uma ? 'p1' : d < 80 ? 'p2' : 'p3'; if (d > (quieto ? 0 : 230)) return acabaFlagra(); }
  }
  const t = quieto || F.fase === 'foto' ? -1 : k === 'saco' && F.fase !== 'vendo' ? -1 : u / 1000; if (quieto && k === 'caixa' && F.fase === 'espanto') desce = F.sala.funda; return { quadro: quadroDoF(k, m), tF: t, desce, pote: regras.e.pote, saco: { qual: 'saco', x: 0, y: 0 }, graos: [], fala: F.fala && { ...F.fala, fica: k === 'passaro' }, lugar: F.sala.L, peso: k === 'passaro' && prontas().includes('rede') ? 1 : 0 };
}
 
const estadoDoF = (o, v) => flagra.sala.estado({ ...o, ...(flagra.k === 'passaro' ? { passaro: null, sem: [...(o.sem || []), 'livros', 'caneca'] } : {}), pote: v.pote, graos: [], peso: v.peso, desce: v.desce }, v.quadro, v.tF);
function acabaFlagra() { 
  const F = flagra; flagra = null; Flagras.acabou(estadoF); guardaF(); const guardou = F.sala.guarda.length > 0; veuF = quieto && !guardou ? -1e9 : relogio; veuCheio = guardou; antes = antesSala = postos = ''; $('bgato').setAttribute('aria-label', ELA[id] ? 'Fazer carinho na gata' : 'Fazer carinho no gato'); sujo = true; vestePendente(); v = Andar.passo(relogio, agoraMesmo(), 0); if (!quieto) v.quadro = 'sentado-131'; return v;
}
 
let veuF = -1e9, veuCheio = false;
const veuDe = () => { const F = flagra, u = relogio - veuF, d = F && F.fase === 'sai' && F.sala.guarda.length && !quieto ? F.t - F.desde : -1; if (d >= 0) return d < 70 ? .4 : d < 140 ? .75 : 1; if (u < 0) return 0; return veuCheio ? u < 110 ? 1 : quieto ? 0 : u < 190 ? .75 : u < 270 ? .4 : 0 : u < 90 ? .45 : u < 180 ? .22 : 0; };
 
function vesteCarasF() { 
  const F = gato.rosto, S = sustoDe(), ls = F.camadas['boca-fechada'], y0 = ls.findIndex(l => /[^.]/.test(l)), xs = [...ls[y0 + 2]].flatMap((c, x) => c === '.' ? [] : [x]), cx = Math.round((xs[0] + xs.at(-1)) / 2), com = faz => Object.fromEntries(['boca-fechada', 'boca-2-meio', 'boca-2-aberta'].filter(b => rosto[b]).map(b => { const c = novo(rosto[b].width, rosto[b].height), p = c.getContext('2d'); p.drawImage(rosto[b], 0, 0); faz((cor, x, y, w, h) => { p.fillStyle = cor; p.fillRect(cx + x, y0 + y, w, h); }); return [b, c]; }));
  muda.flagrado = S; muda.farelo = { ...S, ...com(r => [[-10, -5], [-7, 2], [-13, 0], [7, -4], [10, 1], [5, 4], [-4, -8], [12, -6], [-9, 5], [1, -11], [-1, 7]].forEach(([x, y], i) => { r(i % 2 ? '#8f5a30' : '#b5743a', x, y, 2, 2); r('#e8b878', x, y, 1, 1); })) };
  muda.lingua = { ...S, ...com(r => { r('#c4606c', -2, 4, 5, 6); r('#e88a92', -2, 4, 4, 5); r('#e88a92', -1, 9, 3, 1); r('#c4606c', 0, 4, 1, 4); }) };
}
function poeFalaF() { const F = flagra, frase = FALA_F[F.k]; F.fase = 'fala'; F.desde = F.t; let s = quieto ? 0 : 480; const tempos = [...frase].map(c => { const q = s; s += quieto ? 0 : '.?!'.includes(c) ? 420 : c === ',' ? 240 : 52; return q; }); F.fala = { alt: quieto ? 1 : 0, chave: 'flagra', frase, fase: 'fala', letras: 0, tempos, fim: s, rosto: { cara: { saco: 'farelo', lingua: 'lingua' }[F.k] || 'flagrado', olhos: 1, esq: 1, dir: 1, boca: 0 } }; F.disse = false; }
function andaFalaF(dt) {
  const F = flagra, f = F.fala, d = F.t - F.desde; if (f.fase === 'desce') { f.lin = Math.max(0, f.lin - (quieto ? 1 : dt / 420)); f.alt = f.lin ** 2; if (!f.lin) { F.fala = null; F.fase = 'sai'; F.desde = F.t; } return; }
  f.lin = quieto ? 1 : Math.min(1, d / 420); f.alt = 1 - (1 - f.lin) ** 2; if (!F.disse && d >= (quieto ? 0 : 420)) { F.disse = true; som.chama(vozDe(id), f.frase); } f.letras = f.pulou ? 1e9 : f.tempos.filter(s => s <= d).length; const c = f.frase[f.letras - 1]; f.rosto.boca = !quieto && c && f.letras < f.frase.length && !/[.?!, ]/.test(c) ? [1, 2, 2, 1, 0, 2, 1][Math.floor(d / 95) % 7] : 0;
  const p = d % 2600; f.rosto.olhos = !quieto && f.letras >= f.frase.length && p < 200 ? p < 60 || p > 140 ? 2 : 3 : 1; if (d > (f.pulou || f.fim) + 1700 + f.frase.length * 28) f.fase = 'desce';
}
function pulaFalaF() { const f = flagra.fala; if (!f || f.fase === 'desce') return; if (f.letras < f.frase.length) { f.pulou = flagra.t - flagra.desde; som.cala(); } else f.fase = 'desce'; }
 
const naFotoF = p => { const r = visorF(); return dentro({ x0: r.x0 - 2, y0: r.y0 - 2, x1: r.x1 + 3, y1: r.y1 + 3 }, p.x, p.y); }; 
function visorF() { const { visor: [a, b, c, e] } = ONDE_F[flagra.k], { dx, dy } = flagra.sala.L, x = ox + M; return { x0: Math.max(1, a + dx + x), y0: b + dy + oy, x1: Math.min(W - 3, c + dx + x), y1: Math.min(H - 3, e + dy + oy) }; }
function pintaFlagra() {
  const veu = veuDe(); if (veu) { q.globalAlpha = veu; R(ESC, 0, 0, W, H); q.globalAlpha = 1; } if (!flagra) return; const F = flagra;
  if (F.fase === 'vendo' && !nomeNaTela()) { const r = visorF(), aperta = F.dedo ? 3 : 0, canto = (x, y, sx, sy) => { for (const [cor, e] of [[ESC, 1], [CLARO, 0]]) { q.globalAlpha = e ? .8 : 1; R(cor, (sx > 0 ? x : x - 5) + e, y + e, 6, 1); R(cor, x + e, (sy > 0 ? y : y - 5) + e, 1, 6); } q.globalAlpha = 1; }; canto(r.x0 + aperta, r.y0 + aperta, 1, 1); canto(r.x1 - aperta, r.y0 + aperta, -1, 1); canto(r.x0 + aperta, r.y1 - aperta, 1, -1); canto(r.x1 - aperta, r.y1 - aperta, -1, -1); }
}
const chaveFlagra = () => [flagra && flagra.fase, flagra && !!flagra.dedo, relogio - veuF < 300 && relogio, veuDe(), flagra && flagra.foto && Math.min(260, Math.floor((relogio - flagra.foto.desde) / 20)), flagra && flagra.foto && flagra.foto.dedo && flagra.foto.dedo.onde].join();
 
function tocaFlagra(ev, p) {
  const F = flagra; if (nomeNaTela()) return true; if (F.fase === 'fala') { if (naFala(p)) pulaFalaF(); return true; } if (F.fase !== 'vendo') return true; if (naFotoF(p)) { F.dedo = { id: ev.pointerId }; sujo = true; return true; }
  const a = noQuarto(p); if (a === 'pote' || a === 'saco') { acabaFlagra(); return false; } return a === 'gato';
}
function soltaFlagra(ev) { const F = flagra; if (!F || !F.dedo || ev.pointerId !== F.dedo.id) return false; F.dedo = null; sujo = true; if (ev.type === 'pointerup') { const p = pontos(ev), r = visorF(); if (dentro({ x0: r.x0 - 8, y0: r.y0 - 8, x1: r.x1 + 8, y1: r.y1 + 8 }, p.x, p.y)) tiraFoto(); } return true; }
 
function tiraFoto() {
  const F = flagra; if (!F || F.fase !== 'vendo') return; const { dx, dy } = F.sala.L, [x, y, w, h] = ONDE_F[F.k].foto, X = Math.max(0, Math.min(SW - w, x + dx + M - (F.k === 'parede' && dy < -20 ? 14 : 0))), Y = Math.max(0, Math.min(SH - h, y + dy)), hora = horaAgora(); let c;
  if (F.sala.L.foto) { const { cores, chuva, abajur } = daCasa(); c = recorteF({ ...revela(F.k, hora, { pecas: F.sala.L.foto, cores, chuva, abajur }), dy: 0 }, ONDE_F[F.k].foto); }
  else { c = novo(w, h); c.getContext('2d').drawImage(quarto, X, Y, w, h, 0, 0, w, h); }
  const era = estadoF.fotos[F.k]; F.h = hora; if (!era) { Flagras.fotografou(estadoF, F.k, diaF(), hora); guardaF(); pedeQuadro(); Avanco.aviso('flagra', { qual: F.k, nova: true }); } F.fase = 'foto'; F.desde = F.t; F.foto = { c, era, dia: diaF(), desde: relogio, dedo: null }; if (Sons.ligado && !GRAVAR) Sons.toca('lampada', { volume: .7 });
  $('lido').textContent = `Foto: ${NOME_F[F.k]}, ${dataF(diaF())}`; botoesFoto(); sujo = true;
}
const opcoesF = () => flagra.foto.era ? ['trocar', 'deixar'] : ['guardar'], TEXTO_F = { trocar: 'Trocar a foto', deixar: 'Ficar com a antiga', guardar: 'Guardar' };
function botoesFoto() { const c = $('balbum'); c.hidden = false; someBotoesCasa(); for (const b of DO_QUARTO) $(b).hidden = true; c.replaceChildren(...opcoesF().map(k => { const b = document.createElement('button'); b.dataset.k = k; b.setAttribute('aria-label', TEXTO_F[k]); b.onclick = () => fechaFoto(k); return b; })); }
function fechaFoto(k) {
  const F = flagra; if (!F || !F.foto) return; if (k === 'trocar') { Flagras.fotografou(estadoF, F.k, F.foto.dia, F.h); guardaF(); pedeQuadro(); } if (F.foto.era) { Flagras.acabou(estadoF); guardaF(); Avanco.aviso('flagra', { qual: F.k, nova: false }); } 
  F.foto = null; F.fase = 'espanto'; F.desde = F.t; $('balbum').hidden = true; $('balbum').replaceChildren(); for (const b of DO_QUARTO) $(b).hidden = false; antes = postos = ''; sujo = true;
}
 
function arrumaFoto(c, ops) {
  const seg = Math.ceil($('topo').offsetHeight * d / z), w = c.width + 8, h = c.height + 32, passo = Math.max(18, Math.ceil(44 * d / z)), bh = 15, total = h + 8 + ops.length * passo, x = Math.round((W - w) / 2), y = Math.max(seg + 3, Math.round((H - total) / 2)), bw = Math.max(70, ...ops.map(k => mede(TEXTO_F[k]) + 16));
  return { x, y, w, h, botoes: Object.fromEntries(ops.map((k, i) => { const by = y + h + 8 + i * passo; return [k, { x: Math.round((W - bw) / 2), y: by, w: bw, h: bh, zona: { x0: Math.round((W - bw) / 2) - 3, y0: by - (passo - bh >> 1), x1: Math.round((W + bw) / 2) + 3, y1: by - (passo - bh >> 1) + passo } }]; })) };
}
function papelF(x, y, w, h) { q.globalAlpha = .35; R(ESC, x + 2, y + 2, w, h); q.globalAlpha = 1; R('#fbf6e6', x, y, w, h); R('#d8cdb2', x, y + h - 1, w, 1); R('#d8cdb2', x + w - 1, y, 1, h); }
const botaoF = (s, b, preso, forte = true) => { R('#3a2722', b.x, b.y + b.h, b.w, 1); R(ESC, b.x, b.y, b.w, b.h); R(preso ? '#2b4a45' : forte ? VERDE : AZUL, b.x + 1, b.y + 1, b.w - 2, b.h - 2); noMeio(s, b.x + b.w / 2, b.y + 4, CLARO); };
function pintaFoto() {
  const P = flagra.foto, u = quieto ? 1 : Math.min(1, (relogio - P.desde) / 240), a = arrumaFoto(P.c, opcoesF()), sobe = Math.round((1 - u) ** 2 * 26); q.globalAlpha = .55 * u; R(ESC, 0, 0, W, H); q.globalAlpha = 1; if (u < .3) return; folhaFoto(P.c, NOME_F[flagra.k], P.dia, a, sobe); if (u === 1) for (const k in a.botoes) botaoF(TEXTO_F[k], a.botoes[k], P.dedo && P.dedo.onde === k, k !== 'deixar');
}
function folhaFoto(c, nome, dia, a, sobe = 0) { papelF(a.x, a.y + sobe, a.w, a.h); q.drawImage(c, a.x + 4, a.y + 4 + sobe); escreveEm(nome, a.x + 5, a.y + c.height + 10 + sobe, ESC); escreveEm(dataF(dia), a.x + 5, a.y + c.height + 21 + sobe, '#a4553f'); }
 
const gatoDaFoto = () => id === 'meu' ? JSON.stringify(meu) : id;
function revela(k, h, mais, sombra) { const S = salaDoF(k, mais ? mais.pecas : [], !!mais); if (sombra) S.L.sombra = sombra; const e = S.estado({ hora: h, t: 0, quieto: true, pote: 1, pecas: [], presentes: [], ...mais }, quadroDoF(k, 'b1r1o1'), -1), c = novo(SW, SH), p = c.getContext('2d'), i = p.createImageData(SW, SH); i.data.set(S.pinta(e)); p.putImageData(i, 0, 0); return { c, dx: S.L.dx, dy: S.L.dy, G: gato.quadros[e.quadroF], noite: e.L.expo > .6 }; }
const recorteF = ({ c, dx, dy }, [x, y, w, h]) => { const r = novo(w, h); r.getContext('2d').drawImage(c, Math.max(0, Math.min(SW - w, x + dx + M)), Math.max(0, Math.min(SH - h, y + dy)), w, h, 0, 0, w, h); return r; };
 
function pedeQuadro() { querQuadro = true; const k = leF().ultima, quem = gatoDaFoto(); if (!k) { querQuadro = null; return; } if (quadroF && quadroF.de === k + quem) { querQuadro = null; return; } const n = id; arquivoF(n).then(() => { if (id === n) vestePendente(); }, () => { querQuadro = false; }); }
function vestePendente() {
  if (!querQuadro || flagra && flagra.fase !== 'foto' && flagra.fase !== 'espanto' || escolha || biblio || !jogo || !temArquivoF(id)) return; const k = estadoF.ultima, f = estadoF.fotos[k]; querQuadro = null; if (!f) return; const h = k === 'parede' || k === 'caixa' ? f.h : k === 'sol' ? 14 : 10, { c, dx, dy, G, noite } = revela(k, h), px = new Uint8Array(19 * 25 * 3), larg = c.width; const s = c.getContext('2d').getImageData(0, 0, larg, c.height).data, [x0, y0, p, pula = 99, falta = 0] = ONDE_F[k].mini;
  for (let y = 0; y < 25; y++) for (let x = 0; x < 19; x++) { 
    const v = {}; let bom = null; if (!x || !y || x === 18 || y === 24) bom = 0xfbf6e6; else for (let j = 0; j < p; j++) for (let i = 0; i < p; i++) { const a = ((y0 + dy + y * p + j) * larg + x0 + dx + M + x * p + i + (x >= pula ? falta : 0)) * 4, c = (s[a] & 248) << 16 | (s[a + 1] & 248) << 8 | s[a + 2] & 248, l = G.linhas[y0 + y * p + j - G.y], b = l && l[x0 + x * p + i + (x >= pula ? falta : 0) - G.x]; v[c] = (v[c] || 0) + (p === 3 && b && b !== '.' ? 2 : 1); if (bom === null || v[c] > v[bom]) bom = c; } px.set([bom >> 16 & 255, bom >> 8 & 255, bom & 255].map(v => noite && x && y && x < 18 && y < 24 ? Math.min(255, v * 1.3 + 12) : v), (y * 19 + x) * 3);
  }
  quadroF = { de: k + gatoDaFoto(), px }; antesSala = ''; sujo = true;
}
 
function poeQuadroF(a, e) {
  if (!quadroF) return a; const f = (1 - .16 * Math.min(1, e.L.expo)) * (1 - .62 * Escuro.forca(e)), px = quadroF.px; for (let y = 0; y < 25; y++) for (let x = 0; x < 19; x++) { const i = ((75 + y) * SW + 13 + M + x) * 4, j = (y * 19 + x) * 3; for (let c = 0; c < 3; c++) a[i + c] = px[j + c] * (c === 2 ? Math.min(1, f + .06) : f); } return a;
}
 
function abreAlbum(jaEsta) {
  if (album || biblio || escolha || loja || visita || livro || monte || !jogo || flagra && flagra.fase !== 'vendo') return; Andar.emCasa(); if (dono !== null) { dono = null; jogo.solta(); } regras.e.visto = agoraMesmo(); salva(regras.e); som.pausa(relogio - t0); try { if (!jaEsta) history.pushState({ album: 1 }, ''); } catch { }
  album = { desde: relogio, dedo: null, indo: null, fotos: {}, grande: null }; const A = album; someBotoesCasa(); for (const b of DO_QUARTO) $(b).hidden = true; $('tela').setAttribute('aria-label', `Álbum: ${quantasFotos()} de 6 fotos`); Avanco.aviso('tela', { qual: 'album' }); botoesAlbum(); antes = ''; sujo = true;
  arquivoF(id).then(() => { if (album === A) A.fila = [...Object.keys(estadoF.fotos), ...Flagras.ORDEM.filter(k => !estadoF.fotos[k])]; }, () => { }); 
}
 
const rotuloGato = () => Avanco.podeTrocar() ? 'Trocar de gato' : `Seu gato entra no nível ${Avanco.NIVEL_DO_GATO}`, rotuloCurto = () => mede(rotuloGato()) + 22 > W ? `Seu gato: nível ${Avanco.NIVEL_DO_GATO}` : rotuloGato(); 
const rotulaQuadro = () => $('bquadro').setAttribute('aria-label', 'Abrir o álbum' + (Avanco.podeTrocar() ? '' : `. ${rotuloGato()}`));
function botoesAlbum() { const c = $('balbum'), A = album; c.hidden = false; c.replaceChildren(...(A.grande ? ['fecha'] : [...Flagras.ORDEM, 'gato', 'volta']).map(k => { const b = document.createElement('button'), f = estadoF.fotos[k]; b.dataset.k = k; b.setAttribute('aria-label', k === 'fecha' ? 'Fechar a foto' : k === 'gato' ? rotuloGato() : k === 'volta' ? 'Voltar ao quarto' : f ? `${NOME_F[k]}, ${dataF(f.dia)}. Ver a foto` : `Falta: ${DICA_F[k]}`); b.onclick = () => fazAlbum(k); return b; })); }
function fechaAlbum() {
  if (!album) return; const A = album; t0 += relogio - A.desde; album = null; $('balbum').hidden = true; $('balbum').replaceChildren(); for (const b of DO_QUARTO) $(b).hidden = false; $('tela').setAttribute('aria-label', `${NOMES[id]} no tapete do quarto, com o pote e o saco de ração`); antes = antesSala = postos = ''; sujo = true; if (A.indo === 'gato') Avanco.podeTrocar() ? abreEscolha() : TelaAv.abrePainel('ele');
}
function popAlbum(s) { const n = s && s.album; if (n) { if (!album) abreAlbum(true); if (album && n === 1 && album.grande) { album.grande = null; album.indo = null; botoesAlbum(); sujo = true; } return true; } if (album) { const troca = album.indo === 'gato'; fechaAlbum(); return troca; } return false; }
function voltaDoAlbum(para = 'quarto') { if (!album || album.indo) return; const A = album; A.indo = para; const n = A.grande ? 2 : 1; history.go(-n); setTimeout(() => { if (album === A && A.indo === para) fechaAlbum(); }, 700); }
function fazAlbum(k) {
  const A = album; if (!A || A.indo) return; if (k === 'gato') return voltaDoAlbum('gato'); if (k === 'volta') return voltaDoAlbum(); if (k === 'fecha') { if (A.grande) history.back(); return; }
  if (estadoF.fotos[k] && A.fotos[k]) { A.grande = k; try { history.pushState({ album: 2 }, ''); } catch { } botoesAlbum(); $('lido').textContent = `${NOME_F[k]}, ${dataF(estadoF.fotos[k].dia)}`; sujo = true; }
}
 
function arrumaAlbum() {
  const seg = Math.ceil($('topo').offsetHeight * d / z), cols = W >= 6 * 62 + 8 ? 6 : W >= 3 * 62 + 8 ? 3 : 2, filas = 6 / cols, w = 58, l = Math.max(17, Math.ceil(44 * d / z)), g = mede(rotuloCurto()) + 14, v0 = mede('Voltar ao quarto') + 14, par = g + v0 + 6 <= W - 8, pe = par ? l : l * 2, vao = 4, cabe = H - seg - 21 - pe - 4, h = Math.min(72, Math.floor(cabe / filas) - vao), usa = 21 + filas * (h + vao) + pe, y0 = seg + Math.max(0, Math.round((H - seg - usa) / 2)), larg0 = cols * (w + 4) - 4, x0 = Math.round((W - larg0) / 2) + (cols === 2);
  const casas = Object.fromEntries(Flagras.ORDEM.map((k, i) => [k, { x: x0 + i % cols * (w + 4), y: y0 + 21 + Math.floor(i / cols) * (h + vao), w, h }])), by = y0 + 21 + filas * (h + vao) + (l - 15 >> 1), bw = Math.max(g, v0), X = Math.round((W - (par ? g + v0 + 6 : bw)) / 2) + 1, b = { gato: { x: X, y: by, w: par ? g : bw, h: 15 }, volta: par ? { x: X + g + 6, y: by, w: v0, h: 15 } : { x: X, y: by + l, w: bw, h: 15 } };
  const zonas = { ...Object.fromEntries(Object.entries(casas).map(([k, c]) => [k, { x0: c.x, y0: c.y, x1: c.x + w, y1: c.y + h }])), ...Object.fromEntries(Object.entries(b).map(([k, c]) => [k, { x0: c.x - 2, y0: c.y - (l - 15 >> 1), x1: c.x + c.w + 2, y1: c.y - (l - 15 >> 1) + l }])) }; return { seg, x0, y0, larg: larg0, casas, b, zonas };
}
const noAlbum = p => { if (flagra && flagra.foto) { const a = arrumaFoto(flagra.foto.c, opcoesF()), k = Object.keys(a.botoes).find(k => dentro(a.botoes[k].zona, p.x, p.y)); return k || (flagra.foto.era ? null : 'guardar'); } if (album.grande) return 'fecha'; const z0 = arrumaAlbum().zonas; return Object.keys(z0).find(k => dentro(z0[k], p.x, p.y)) || null; };
const modalF = () => !!album || !!(flagra && flagra.foto), donoF = () => album || flagra.foto;
function apertaAlbum(ev, p) { const o = donoF(); if (o.dedo || o.indo || !album && relogio - o.desde < 350) return; if (album && dentro(toqueSom(), p.x, p.y) && !album.grande) return trocaSom(); o.dedo = { id: ev.pointerId, onde: noAlbum(p), x: p.x, y: p.y }; sujo = true; }
 
function soltaAlbum(ev) { const o = donoF(); if (!o.dedo || ev.pointerId !== o.dedo.id) return; const { onde, x, y } = o.dedo, p = pontos(ev), andou = album && !album.grande && Math.hypot(p.x - x, p.y - y) * z / d > 10; o.dedo = null; sujo = true; if (ev.type !== 'pointerup' || andou || !onde || noAlbum(p) !== onde) return; if (album) fazAlbum(onde); else fechaFoto(onde); }
 
function fotoAberta(k) {
  const f = album.fotos[k], de = W + 'x' + H; if (f.de === de) return f.foto; const seg = Math.ceil($('topo').offsetHeight * d / z), [x, y, w, h] = ONDE_F[k].foto, dw = W - 14, dh = H - seg - 42, dobra = 2 * w <= dw && 2 * h <= dh; f.de = de;
  if (dobra) { const c = recorteF(f.r, ONDE_F[k].foto), g = novo(2 * w, 2 * h), p = g.getContext('2d'); p.imageSmoothingEnabled = false; p.drawImage(c, 0, 0, 2 * w, 2 * h); return f.foto = g; }
  const w1 = Math.max(w, Math.min(dw, w + 48)), h1 = Math.max(h, Math.min(dh, h + 48)); return f.foto = recorteF(f.r, [x - (w1 - w >> 1), y - (h1 - h >> 1), w1, h1]);
}
 
const TOM_F = [[128, 96, 72], [156, 120, 90], [180, 143, 108]];
 
function marcaF(k) {
  const r = revela(k, HORA_F[k]), [x0, y0] = ONDE_F[k].marca || ONDE_F[k].cartao, frente = gato.novo ? { caixa: COISAS_FLAGRA.pecas.flcaixafrente, saco: COISAS_FLAGRA.pecas.flsacofrente }[k] : null, tapa = (x, y) => { if (gato.novo && k === 'parede' && x < x0 + 5) return true; const v = frente && (frente.linhas[y - frente.y] || '')[x - frente.x]; return !!v && v !== '.' && v !== '-'; }, c = recorteF(r, [x0, y0, 54, 42]), p = c.getContext('2d'), m = p.getImageData(0, 0, 54, 42), G = r.G, le = (x, y) => tapa(x, y) ? '.' : (G.linhas[y - G.y] || '')[x - G.x] || '.', X0 = Math.max(0, Math.min(SW - 54, x0 + r.dx + M)) - r.dx - M, Y0 = Math.max(0, Math.min(SH - 42, y0 + r.dy)) - r.dy, lum = []; for (let i = 0; i < 54 * 42; i++) lum.push(m.data[i * 4] * .3 + m.data[i * 4 + 1] * .59 + m.data[i * 4 + 2] * .11); const hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), cs = {}, claro = l => cs[l] ??= (([r, g, b]) => { const v = r * .3 + g * .59 + b * .11; return v < meia * .72 ? 0 : v > meia * 1.3 ? 2 : 1; })(hx(gato.cor[l] || '#808080')), conta = {}; for (const l of G.linhas) for (const v of l) if (v !== '.') conta[v] = (conta[v] || 0) + 1; const todos = Object.values(conta).reduce((a, b) => a + b, 0), meia = Object.entries(conta).reduce((a, [l, n]) => { const [r, g, b] = hx(gato.cor[l] || '#808080'); return a + (r * .3 + g * .59 + b * .11) * n / todos; }, 0); const o = [...lum].sort((a, b) => a - b), t1 = o[700], t2 = o[1560];
  for (let y = 0; y < 42; y++) for (let x = 0; x < 54; x++) { const i = y * 54 + x, X = X0 + x, Y = Y0 + y, nele = le(X, Y) !== '.', beira = nele && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => le(X + a, Y + b) === '.'), v = nele ? beira ? [201, 163, 116] : TOM_F[claro(le(X, Y))] : lum[i] < t1 ? [62, 41, 37] : lum[i] < t2 ? [71, 49, 43] : [82, 58, 50]; for (let j = 0; j < 3; j++) m.data[i * 4 + j] = v[j]; }
  p.putImageData(m, 0, 0); return c;
}
function passoAlbum(t) {
  const A = album; if (A.fila && A.fila.length && !estadoF.fotos[A.fila[0]]) { const k = A.fila.shift(); (A.marcas ||= {})[k] = marcaF(k); sujo = true; } else if (A.fila && A.fila.length) { const k = A.fila.shift(), r = revela(k, estadoF.fotos[k].h); A.fotos[k] = { cartao: recorteF(ONDE_F[k].sombra ? revela(k, estadoF.fotos[k].h, null, ONDE_F[k].sombra) : r, [...ONDE_F[k].cartao, 54, 42]), r }; sujo = true; } oy = oyBase; if (!sujo && antes === 'album' + caladoAgora() + dedo) return; antes = 'album' + caladoAgora() + dedo; sujo = false;
  const a = arrumaAlbum(), preso = A.indo || A.dedo && A.dedo.onde; R('#5b4038', 0, 0, W, H); q.fillStyle = '#614539'; for (let y = 0; y < H; y += 4) for (let x = y / 4 % 2 * 2; x < W; x += 4) q.fillRect(x, y, 1, 1); if (W < 200) { R('#4a322d', 0, 0, 4, H); R('#d8b073', 4, 0, 1, H); }
  escreveEm('Álbum', a.x0 + 2, a.y0 + 8, CLARO); { const s = quantasFotos() + ' de 6'; escreveEm(s, Math.min(a.x0 + a.larg - 2, lugarSom().x - 5) - mede(s), a.y0 + 8, '#d8b073'); }
  for (const k of Flagras.ORDEM) { const { x, y, w, h } = a.casas[k], f = estadoF.fotos[k], fh = Math.min(42, h - 28); if (f) { papelF(x, y, w, h); R('#d9d0b8', x + 2, y + 2, 54, fh); if (A.fotos[k]) q.drawImage(A.fotos[k].cartao, 0, 42 - fh >> 1, 54, fh, x + 2, y + 2, 54, fh); escreveEm(NOME_F[k], x + 3, y + fh + 6, ESC); escreveEm(dataF(f.dia, true), x + 3, y + fh + 17, '#a4553f'); continue; }
    R('#523831', x, y, w, h); const mk = A.marcas && A.marcas[k]; if (mk) q.drawImage(mk, 0, 42 - fh >> 1, 54, fh, x + 2, y + 2, 54, fh); for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w - 1, y, -1, 1], [x, y + h - 1, 1, -1], [x + w - 1, y + h - 1, -1, -1]]) for (let j = 0; j < 7; j++) R('#d8b073', sx > 0 ? cx : cx - 6 + j, cy + sy * j, 7 - j, 1); if (mk) { DICA2_F[k].forEach((s, j) => noMeio(s, x + w / 2, y + fh + 5 + j * 11, '#e6cfa6')); continue; } const l = DICA_F[k].split(' ').reduce((ls, p) => { const u = ls.length ? ls.at(-1) + ' ' + p : p; return ls.length && mede(u) <= w - 8 ? [...ls.slice(0, -1), u] : [...ls, p]; }, []); l.forEach((s, j) => noMeio(s, x + w / 2, y + 2 + Math.round((h - l.length * 11) / 2) + j * 11, '#e6cfa6')); }
  botaoF(rotuloCurto(), a.b.gato, preso === 'gato', false); botaoF('Voltar ao quarto', a.b.volta, preso === 'volta' || preso === 'quarto'); if (!A.grande) iconeSom();
  if (A.grande) { const c = fotoAberta(A.grande), m = arrumaFoto(c, []); q.globalAlpha = .6; R(ESC, 0, 0, W, H); q.globalAlpha = 1; folhaFoto(c, NOME_F[A.grande], estadoF.fotos[A.grande].dia, m); }
  if (dedo) { q.globalAlpha = dedo[2] ? .85 : .4; q.fillStyle = '#fff'; q.beginPath(); q.arc(dedo[0], dedo[1], dedo[2] ? 5 : 6, 0, 7); q.fill(); q.globalAlpha = 1; } mostra(); poeBotaoSom(); const Z = A.grande ? { fecha: { x0: 0, y0: 0, x1: W, y1: H } } : a.zonas; for (const b of $('balbum').children) poeEmCima(b, Z[b.dataset.k]);
}
function zeraFlagras() { tira(CH_FLAGRAS); estadoF = null; futuroF = false; quadroF = null; }
