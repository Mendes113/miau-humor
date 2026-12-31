let arco = null; 
const { soltaAbertura, abreConvite, imagemDoNome, maoDaAula, abreArco, passoArco, pintaArco, chaveArco, apertaArco, soltaArco, popArco, voltaDoArco, premiosNoQuarto, vestePremios, pintaLista, ondeLista, tocaLista, abasDaLoja, sobraDaLista, zeraLista, nomePassa, listaDe, abrePapel, abreAjustes, luzDoArco, vibra, nomeNaTela, antesDoFlagra, noQuartoAgora, papelDoArco, naParede, papelAgora, pedeDaLista, maozinha, chamaDaLista, zonaDaLista, tocaPapelDaLista } = (() => {
const LISTA_EM = 'jogo-lista', PAPEL = '#fbf5e6', PAUTA = '#e3d8bd', MUDO = '#7d786b', FRACO = '#c9cfc2', TINTA_RISCO = '#b0604f';
const seg = () => Math.ceil($('topo').offsetHeight * d / z), dedo44 = () => Math.ceil(44 * d / z), ela = () => !!ELA[id], suave = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }, conta3 = (a, b, u) => Math.round(a + (b - a) * suave(u));
let lista = null, novaDeFato = false, olhar = 0, bilhetes = [], bilhete = null, passando = null, brilho = null, aula = null, agrado = 0, ultimoT = 0;

 
function abreLista() { if (lista) return lista; let g = null; const cru = le(LISTA_EM); try { g = JSON.parse(cru); } catch { } novaDeFato = !cru; lista = Lista({ guardado: g }); return lista; }
const guardaLista = () => poeEm(LISTA_EM, JSON.stringify(lista.e)), zeraLista = () => { tira(LISTA_EM); tira(RETRATO_EM); lista = null; };
const diasDoDiario = () => { const s = new Set(); for (const g of ['rajado', 'meu']) { let o = null; try { o = JSON.parse(le('jogo-gato-diario:' + g)); } catch { } if (o && o.dias && typeof o.dias === 'object') for (const k in o.dias) if (o.dias[k] && o.dias[k].guardou) s.add(k); } return s.size; };
 
function achadosNoCade() { const j = JOGOS.find(j => j.id === 'cade'); if (!j) return null; let g = null; try { g = JSON.parse(le(j.guardado)); } catch { } if (!g) return 0; if (typeof j.achados === 'function') return j.achados(g) || 0; const a = g.achados; return Array.isArray(a) ? a.length : Number.isFinite(a) ? a : a && typeof a === 'object' ? Object.values(a).flat().filter(Boolean).length : 0; }
 
const contas = () => ({ marcas: lista.e.marcas, partidas: partidasDe(), pecas: casa.e.pecas, colecao: casa.e.colecao.length, diario: diasDoDiario(), semDiario: id !== 'rajado' && id !== 'meu', cade: achadosNoCade(), fotos: typeof window.fotosDele === 'function' ? window.fotosDele() : null, novas: typeof window.pecasNovas === 'function' ? window.pecasNovas() : null, jogos: JOGOS.length, visitas: Avanco.A ? Avanco.A.conf.hoje().dias : 0 });
function marcaLista(k) { if (!casa) return; abreLista(); if (lista.marca(k)) { guardaLista(); olhar = 0; } }
const listaMudou = () => { olhar = 0; };
 
function heranca() { const m = lista.e.marcas; if (le(ENSINOU)) m.pote = true; for (const n of [...TODOS, 'meu']) { let g = null; try { g = JSON.parse(le(CHAVE + n)); } catch { } if (g && g.avisou) m.carinho = true; if (g && g.v === 1 && g.pote > 0) m.pote = true; } if (casa.e.pecas.length || casa.e.colecao.length) m.pote = m.carinho = true; if (casa.e.colecao.length > 1) m.sono = true; } 
function confereLista() {
  abreLista(); if (novaDeFato) heranca(); if (lista.e.deve && !bilhetes.length && !bilhete) { casa.e.total += lista.e.deve; lista.e.deve = 0; guardaLista(); guardaCasa(); } const r = lista.confere(contas(), { ela: ela(), agora: agoraMesmo() }), itens = r.filter(x => x.tipo === 'item'); if (!r.length) { if (novaDeFato) { novaDeFato = false; guardaLista(); } return; }
  const soma = itens.reduce((s, x) => s + x.paga, 0);
 
  const fim = novaDeFato && itens.length > 1 ? 0 : r.findIndex(x => x.tipo === 'capitulo') + 1 || r.length, resto = r.slice(fim), feitos_ = resto.filter(x => x.tipo === 'item'), junta = feitos_.length > 1, avulso = x => bilhetes.push(x.tipo === 'item' ? { texto: x.texto, paga: x.paga, diz: x.diz, id: x.id } : { fecha: x.n, texto: lista.nome(x.n, ela()), ganha: CAPITULOS[x.n].ganha, premio: x.premio, diz: x.diz });
  r.slice(0, fim).forEach(avulso); if (junta) { for (const i of feitos_) lista.e.aulas[i.id] = true; bilhetes.push({ resumo: feitos_.length, texto: `Já estava feito: ${feitos_.length} exigências.`, paga: feitos_.reduce((s, x) => s + x.paga, 0), diz: 'Você já fazia isso tudo. Eu só anotei.', premio: (resto.filter(x => x.tipo === 'capitulo').at(-1) || {}).premio }); } else resto.forEach(avulso);
  novaDeFato = false; lista.e.deve += soma; guardaLista(); Avanco.exigencias(lista.e.feitas); sujo = true; 
}

 
const feitos = {};
function coresDosOlhos() { if (!id || !gato || !gato.cor || !gato.cor.y) return null; const c = gato.cor, um = [c.y, c.g]; return [um, um]; } 
const pintaNome = (cx, y, olhos, partes = 3) => { pintaLogo(q, cx, y, { ...olhos, partes, cores: coresDosOlhos() }); if (COMPLEMENTO && partes > 2) linhaDoNome(COMPLEMENTO, cx, y + LOGO.h + 2); }, ALTO_NOME = LOGO.h + (COMPLEMENTO ? 13 : 0), olhosEm = (t, curto) => quieto ? { fecha: 0, olha: 0 } : olhosDoLogo(Math.max(0, t), curto);
const meioDoQuarto = () => lado ? ox + M + 72 : Math.round(W / 2);

 
const OLHOS = { 1: ['.........', '.........', '.ggggggg.', '.........', '.........', '.........'], 2: ['.........', '..ggggg..', '.gyykyyg.', '..ggggg..', '.........', '.........'], 3: ['..ggggg..', '.gyykyyg.', 'gyyykyyyg', 'gyyykyyyg', '.gyykyyg.', '..ggggg..'], 4: ['..ggggg..', '.gykyyyg.', 'gyykyyyyg', 'gyykyyyyg', '.gykyyyg.', '..ggggg..'] }, COR_OLHO = { g: '#89903f', y: '#d6cd62', k: '#14101a' };
 
const CENAS_ABRE = [[900, 0], [1010, 1], [1130, 2], [1900, 3], [1970, 2], [2040, 1], [2120, 2], [2600, 3], [3560, 4]], FOGE = [2960, 3560], LUZ_EM = 3850, RABO = [750, 1050], NOME_EM = 5000, TOQUE_EM = 5950, SOFA = 40;
function pintaRabo(sai, mexe) { recorta(ox + M + SOFA, oy + 174, 40, 38, () => { q.globalAlpha = .86; for (let i = 0; i < 21; i++) { const x = ox + M + SOFA + i - sai, y = oy + 205 - Math.round(Math.max(0, i - 6) ** 1.55 * (mexe ? .27 : .18)), g = i > 19 ? 2 : i > 18 ? 4 : i > 9 ? 6 : 5; R('#17141f', x, y - (g >> 1), 1, g); } q.globalAlpha = 1; }); }
function abreArco() { arco = { t: 'abre', desde: relogio, sala: Cena(SALA, null, RONROM), zonas: [], toca: null }; for (const b of DO_QUARTO) $(b).hidden = true; $('tela').setAttribute('aria-label', `${NOME_DO_JOGO}. Toque para começar`); comeca(); arco.zonas = [{ k: 'comeca', x0: 0, y0: 0, x1: W, y1: H }]; }
const luzDoArco = l => { if (!arco || arco.t !== 'abre') return l; l.ab = arco.luz ? 1 : 0; l.lz = l.lz.map(() => 0); l.luz += 'abre' + l.ab; l.sala += l.luz; return l; };
 
function entraNoQuarto() { if (Avanco.podeTrocar() || busca.has('escolha')) return abreEscolha(); arco = { t: 'saiu', zonas: [] }; passouNome = true; lembra('rajado'); carrega('rajado'); }
 
const abreConvite = () => abreTela({ t: 'pergunta', convite: true, volta: 'agoraNao', texto: ['O seu gato já pode morar aqui.', '', 'Se ficar para depois, é no quadro da parede.'], botoes: [['montaMeu', 'Montar o meu gato', 1], ['agoraNao', 'Agora não', 0]] });
function passoAbre(t) {
  const A = arco, u = quieto ? 1e5 : t - A.desde, luz = u >= LUZ_EM, e = A.sala.estado({ hora: 22, t: t / 1000, quieto, frente: true, pote: 0 }); oy = oyBase; escuro = 1;
  const n = e.lz.length, acesas = Math.floor((u - LUZ_EM - 350) / 60); e.ab = luz ? 1 : 0; A.luz = luz; e.lz = e.lz.map((_, i) => i < acesas ? 1 : 0); if (acesas >= n) som.quarto(horaAgora(), e, t); e.luz += 'abre' + luz + Math.min(n, acesas); e.sala += e.luz; e.chave = e.sala;
  if (e.chave !== antesSala) { antesSala = e.chave; img.data.set(A.sala.pinta(e)); pq.putImageData(img, 0, 0); sujo = true; }
  const passo = CENAS_ABRE.find(([ate]) => u < ate), olho = passo ? passo[1] : 0, foge = olho === 4 ? Math.round(36 * Math.max(0, (u - FOGE[0]) / (FOGE[1] - FOGE[0])) ** 1.7) : 0, r = u - LUZ_EM, rabo = r >= 0 && r < RABO[1] ? 1 + Math.round(22 * suave((r - RABO[0]) / (RABO[1] - RABO[0]))) : 0, mexe = r > 330 && r < 480 || r > 620 && r < 740, veu = u < LUZ_EM ? .82 : u < LUZ_EM + 90 ? .5 : u < LUZ_EM + 200 ? .2 : 0, peca = u < NOME_EM ? 0 : u < NOME_EM + 180 ? 1 : u < NOME_EM + 360 ? 2 : 3, sobe = quieto ? 0 : Math.round(5 * (1 - suave((u - NOME_EM) / 500))), pisca = u >= TOQUE_EM && (quieto || Math.floor((u - TOQUE_EM) / 650) % 3 !== 2), fim = A.saiu ? Math.min(1, (t - A.saiu) / (quieto ? 1 : 380)) : 0, olhos = olhosEm(u - NOME_EM - 360);
  const nova = ['abre', olho, foge, rabo, mexe, veu, peca, sobe, pisca, olhos.fecha, olhos.olha, Math.ceil(fim * 5), dedo].join(); if (fim >= 1) { arco = null; botaoArco([]); antes = antesSala = ''; return entraNoQuarto(); } if (nova === antes && !sujo) return; antes = nova; sujo = false;
  fundo(); if (rabo) pintaRabo(rabo - 1, mexe); if (veu) { q.globalAlpha = veu; R('#0d0c18', 0, 0, W, H); q.globalAlpha = 1; } const cx = meioDoQuarto(), y = lado ? Math.max(seg() + 6, oy + 38) : Math.max(seg() + 14, oy + 30);
  if (olho) recorta(ox + M + SOFA, oy + 190, 80, 24, () => { for (const k of [0, 1]) icone(OLHOS[olho], ox + M + 44 + k * 17 - foge, oy + 198 - (foge >> 2) % 2, COR_OLHO); });
  if (peca) { q.globalAlpha = .18 * peca; R('#0d0c18', 0, 0, W, H); q.globalAlpha = 1; pintaNome(cx, y + sobe, olhos, peca); }
  if (u >= TOQUE_EM) linhaDoNome('Toque para começar', cx, lado ? Math.min(H - 20, oy + 250) : H - 40, pisca);
  if (fim) { q.globalAlpha = Math.ceil(fim * 5) / 5; R('#0d0c18', 0, 0, W, H); q.globalAlpha = 1; } mostra(); botaoArco([['comeca', 'Toque para começar']]);
}
 
function linhaDoNome(s, cx, y, forte = true) { const x = Math.round(cx - mede(s) / 2), era = q, c = feitos['l' + s + forte] ||= (() => { const c = novo(mede(s) + 4, 14); q = c.getContext('2d'); for (const [a, b] of [[-1, 1], [0, 2], [1, 1], [0, 1]]) escreveEm(s, 2 + a, 3 + b + 1, '#3a5262'); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) escreveEm(s, 2 + a, 3 + b, ESC); escreveEm(s, 2, 3, forte ? '#f6f4e6' : '#86a2ab'); if (forte) recorta(0, 7, c.width, 7, () => escreveEm(s, 2, 3, '#b5c8c9')); q = era; return c; })(); q.drawImage(c, x - 2, y - 3); }
 
const nomePassa = () => { passando = { desde: relogio, sai: null }; }, PASSA = { entra: 180, fica: 1050, sai: 180 };
function pintaPassando() { const p = passando, u = relogio - p.desde, s = p.sai !== null ? relogio - p.sai : u - PASSA.entra - PASSA.fica; if (s >= PASSA.sai) { passando = null; return; } const k = quieto ? 1 : s > 0 ? 1 - s / PASSA.sai : Math.min(1, u / PASSA.entra); q.globalAlpha = Math.ceil(k * 4) / 4 * .42; R('#0d0c18', 0, 0, W, H); q.globalAlpha = Math.ceil(k * 4) / 4; pintaNome(meioDoQuarto(), (lado ? Math.max(seg() + 8, oy + 36) : lugarJogos().y + 30) + Math.round((1 - k) * 5), olhosEm(u, true)); q.globalAlpha = 1; }

 
const PATINHA = ['..#.#..', '#.#.#.#', '#.....#', '..###..', '.#####.', '.#####.', '..#.#..'];
function abasDaLoja(x, w) { const s = [['lista', 'Lista'], ['quarto', 'Quarto'], ['presentes', 'Presentes']], folga = (w - s.reduce((a, [, n]) => a + mede(n), 0)) / 3; let X = x; return s.map(([k, n], i) => { const x0 = Math.round(X), x1 = i === 2 ? x + w : Math.round(X += mede(n) + folga); return [k, n, x0, x1]; }); }
 
const risca = (x, y, w, ate = 1, cor = TINTA_RISCO) => { const n = Math.round(w * ate); for (let i = 0; i < n; i++) R(cor, x + i, y + [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, -1, -1, -1][(i >> 1) % 14], 1, 1); };
 
function quebraEm(frase, cabe) {
  const p = frase.split(' '); let bom = null, nota = Infinity;
  const tenta = (i, f, s) => { if (i === p.length) { const v = s + f.length * 1e6 + (f.length > 1 && !f.at(-1).includes(' ') && !/[.?!]$/.test(f.at(-2)) ? 1e5 : 0); if (v < nota) { nota = v; bom = f; } return; } const c = cabe(f.length); for (let j = i + 1; j <= p.length; j++) { const l = p.slice(i, j).join(' '), m = mede(l); if (m > c && j > i + 1) break; tenta(j, [...f, l], s + (f.length && j < p.length && j === i + 1 && l.length < 8 && /[.?!]$/.test(l) && !/[.?!]$/.test(f.at(-1)) ? 3e3 : 0) + (j < p.length && l.length < 4 ? 3e3 : 0) + (m > c ? 1e8 : j === p.length || /[.?!]$/.test(l) ? 0 : (c - m) ** 2 + (/(^| )[^ée]$/.test(l) ? 2e3 : 0))); } };
  tenta(0, [], 0); return bom;
}
const cabeValor = paga => paga ? mede(String(paga)) + 19 : 5;
 
function arrumaLista(a) {
  const n = lista.capitulo(), { x, w, h, rolo } = a, feitos = Math.min(n, 5), aberto = n < 5, linhas = aberto ? lista.linhas(n, contas(), ela()) : [], alto = rolo && aberto ? 12 : Math.max(9, Math.min(12, Math.floor((h - (aberto ? 162 : 104)) / Math.max(1, feitos)))), y0 = a.corpo + 4 + feitos * alto + (feitos ? 2 : 0) - (rolo && aberto ? a.rola : 0), cabeca = 14, tx = x + 16; let rodape = aberto ? 14 : 0;
  let y = y0 + cabeca, base = a.corpo + h - 3 - rodape; const prontas = linhas.filter(l => l.pronta).length, falta = linhas.length - prontas, pede = l => Math.max(2, l.ls.length) * 9 + 2, feita = l => 5 + 10 * l.ls.length;
  for (const l of linhas) if (l.pronta) l.ls = quebraEm(l.curto, () => w - 22);
  for (const l of linhas) if (!l.pronta) l.ls = quebraEm(l.texto, i => w - 16 - (i === 0 ? cabeValor(l.paga) : i > 1 ? 5 : l.de > 1 ? mede(`${l.n} de ${l.de}`) + 8 : l.leva ? 13 : 5));
  if (!rolo && base - y - linhas.reduce((s, l) => s + (l.pronta ? feita(l) : pede(l)), 0) < 0) for (const l of linhas) if (l.pronta) l.ls = [curta(l.curto, w - 22)];
  if (aberto && base - y - linhas.reduce((s, l) => s + (l.pronta ? 5 + 10 * (l.ls ? l.ls.length : 1) : rolo ? Math.max(30, dedo44(), l.ls.length * 10 + 9) : pede(l)), 0) >= 26) { rodape += 24; base -= 24; }
  const folga = Math.floor((base - y - linhas.reduce((s, l) => s + (l.pronta ? feita(l) : 0), 0) - linhas.reduce((s, l) => s + (l.pronta ? 0 : pede(l)), 0)) / Math.max(1, falta)); 
  for (const l of linhas) { l.y = y; l.h = l.pronta ? feita(l) : rolo ? Math.max(30, dedo44(), l.ls.length * 10 + 9) : Math.min(Math.max(44, pede(l)), pede(l) + folga); y += l.h; }
  return { n, x, w, alto, y0, aberto, cabeca, rodape, linhas, tx, fim: y, y1: base + 1 };
}
 
function sobraDaLista(a) { abreLista(); const L = arrumaLista({ ...a, rola: 0 }); return L.aberto ? { sobra: Math.max(0, L.fim - L.y1), comeca: L.n ? L.y0 - a.corpo - 2 : 0, y1: L.y1 } : { sobra: 0, comeca: 0, y1: a.corpo + a.h - 1 }; }
const curta = (s, w) => { while (mede(s) > w && s.includes(' ')) s = s.replace(/( (ao|o|a|os|as|no|na|do|da|de|para|um|uma|que|cada))* [^ ]+$/, '').replace(/( (ao|o|a|os|as|no|na|do|da|de|para|um|uma|que|cada))+$/, ''); return s.replace(/[,. ]+$/, ''); };
function pintaLista(a) {
  abreLista(); const L = arrumaLista(a), { x, w } = L; R(PAPEL, x + 1, a.corpo, w - 2, a.h - 1); if (!a.rolo || !L.aberto) pintaMiolo(a, L); else { recorta(x + 1, a.corpo, w - 2, L.y1 - a.corpo, () => pintaMiolo(a, L)); pintaRolo(a, PAPEL); } if (!L.aberto) return;
 
  const ry = a.corpo + a.h - 2 - L.rodape, t = CAPITULOS[L.n].ganha, s = mede(t) + 25 <= w ? t : (c => c[0].toUpperCase() + c.slice(1))(t.replace(/^(Uma?|[AO]s?) /, '')), lw = mede(s) + 13; R('#efe3c6', x + 1, ry, w - 2, L.rodape + 1); const ty = ry + L.rodape - 10; icone(['..#..#..', '...##...', '########', '#..##..#', '########', '.#.##.#.', '.######.'], Math.round(x + w / 2 - lw / 2), ty, '#b8503f'); escreveEm(s, Math.round(x + w / 2 - lw / 2) + 13, ty, '#7a6242'); if (L.rodape > 14) pintaPremios(x + 1, ry, w - 2, L.n);
}
 
function pintaPremios(x, y, w, n) {
  CAPITULOS.forEach((c, i) => { const l = PREMIOS[c.premio].l.map(s => s.replace(/-/g, '.')).filter(s => /[^.]/.test(s)), lw = l[0].length, cx = Math.round(x + w * (i + .5) / 5), X = cx - (lw >> 1), Y = y + 13 - (l.length >> 1), agora = i === n; if (agora) { R('#c39a5e', cx - 11, y + 2, 22, 21); R('#fffaf0', cx - 10, y + 3, 20, 19); }
    l.forEach((s, j) => [...s].forEach((v, k) => { if (v !== '.') R(i > n ? '#d3c3a0' : RONROM.base[LETRAS[v]], X + k, Y + j, 1, 1); })); });
}
function pintaMiolo(a, L) {
  const { x, w } = L, nf = Math.min(L.n, 5), todos = CAPITULOS.slice(0, nf).every((_, i) => mede(lista.nome(i, ela())) + 20 <= w), topo = L.y0 - nf * L.alto - (nf ? 2 : 0); for (let i = 0; i < nf; i++) { const y = topo + i * L.alto, s = lista.nome(i, ela()), cabe = todos, X = x + (cabe ? 15 : 5); if (cabe) PATINHA.forEach((l, j) => [...l].forEach((c, k) => { if (c === '#') R('#c39a5e', x + 5 + k, y + j, 1, 1); })); escreveEm(s, X, y, MUDO); R('#a79f8c', X - 1, y + 4, mede(s) + 2, 1); }
  if (!L.aberto) return pintaListaCheia(a, L);
  R(AZUL, x + 1, L.y0, w - 2, 12); escreveEm(lista.nome(L.n, ela()), x + 5, L.y0 + 3, CLARO); if (mede(lista.nome(L.n, ela())) + 5 + 6 + 21 <= w) for (let i = 0; i < 5; i++) R(i <= L.n ? '#f0c56a' : '#6d8794', x + w - 6 - (5 - i) * 3, L.y0 + 5, 2, 3);
  L.linhas.forEach((l, i) => {
    const Y = l.y; if (i) R(PAUTA, x + 3, Y - 1, w - 6, 1); if (l.pronta) { icone(VISTO, x + 5, Y + 4, VERDE); l.ls.forEach((s, k) => { escreveEm(s, L.tx, Y + 4 + k * 10, '#8a8577'); R('#a79f8c', L.tx - 1, Y + 8 + k * 10, mede(s) + 2, 1); }); return; }
    const ls = l.ls, passo = l.h >= ls.length * 10 + 2 ? 10 : 9, ty = Y + Math.max(1, Math.round((l.h - Math.max(ls.length, l.de > 1 ? 2 : 1) * passo + 1) / 2)), preso = loja.dedo && loja.dedo.onde === 'item:' + l.id; if (preso) R('#f0e4c4', x + 1, Y, w - 2, l.h - 1);
    R(AZUL, x + 4, ty - 1, 9, 9); R(PAPEL, x + 5, ty, 7, 7); ls.forEach((s, k) => escreveEm(s, L.tx, ty + k * passo, ESC));
    const rx = x + w - 5; if (l.paga) { const s = String(l.paga); escreveEm(s, rx - mede(s), ty, VINHO); ronrom(rx - mede(s) - 11, ty - 1); } if (l.de > 1) { const s = `${l.n} de ${l.de}`; escreveEm(s, rx - mede(s), ty + 11, VERDE); } else if (l.leva) icone(['#...', '.#..', '..#.', '.#..', '#...'], rx - 4, ty + 12, '#8fa3a6');
  });
}
function pintaListaCheia(a, L) { const { x, w } = L, y = L.y0 + 4, h = a.corpo + a.h - y - 24, ph = Math.min(h, 104), pw = Math.round(ph * .66), cx = x + w / 2; R(PAUTA, x + 4, y - 3, w - 8, 1); const X = Math.round(cx - pw / 2); R('#c9b98f', X + 2, y + 3, pw, ph); R(ESC, X - 1, y, pw + 2, ph + 2); R('#fffaf0', X, y + 1, pw, ph); for (let i = 0; i < 6; i++) R('#cfc3a6', X + 7, y + 34 + i * 6, pw - 14 - (i % 3) * 6, 1); noMeio('Contrato', cx, y + 7, VINHO); R('#d9c9a4', X + 7, y + 18, pw - 14, 1); carimbo(Math.round(cx), y + ph - 20, .75); botaoVerde('Abrir o contrato', x + 8, a.corpo + a.h - 19, w - 16); }
const zonaPapel = a => ({ x0: a.x, y0: a.corpo + a.h - 22 - Math.max(0, dedo44() - 22), x1: a.x + a.w, y1: a.corpo + a.h });
function ondeLista(a, x, y) { const L = arrumaLista(a); if (!L.aberto) return dentro(zonaPapel(a), x, y) || y > L.y0 && y < a.corpo + a.h && x >= a.x && x < a.x + a.w ? 'papel' : null; if (x < a.x || x >= a.x + a.w || a.rolo && (y < a.corpo || y >= L.y1)) return null; const l = L.linhas.find(l => y >= l.y && y < l.y + l.h); return l && l.leva ? 'item:' + l.id : null; }
function tocaLista(k) { const depois = f => { const era = loja; voltaDaLoja(); const espera = () => loja === era ? setTimeout(espera, 30) : f(); setTimeout(espera, 30); }; if (k === 'papel') return depois(() => abrePapel('ver')); const l = lista.linhas(lista.capitulo(), contas(), ela()).find(l => 'item:' + l.id === k); if (!l) return; if (l.leva === 'quarto' || l.leva === 'presentes') { loja.aba = l.leva; sujo = true; } else if (l.leva === 'jogos') depois(() => abreBiblio()); }

 
function tintas() { if (lista && lista.e.fim && lista.e.fim.tinta) return lista.e.fim.tinta; const g = window.GATOS && GATOS[id] || gato, c = g.cor, des = id === 'meu' ? meu.desenho : id, p = GatoAtual.pelo(des, g, id === 'meu' ? meu : null), hexa = v => typeof v === 'string' ? v : '#' + v.map(n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0')).join(''), claro = h => [1, 3, 5].reduce((s, i, k) => s + parseInt(h.slice(i, i + 2), 16) * [.3, .59, .11][k], 0), base = p && (p.ponta || p.base), cor = base ? hexa(base[2]) : c.m, clara = claro(cor) > 170; return { cor: clara ? '#c9bca4' : cor, beira: clara ? '#9a8a74' : base ? hexa(base[1]) : c.s, manchas: p && p.manchas ? p.manchas.map(m => hexa(m[2])) : null }; }
 
const PADS = [[-8.7, -3.4, 2.7, 3.9, -.5], [-3.6, -9.2, 2.8, 4.3, -.14], [3.4, -9.4, 2.8, 4.3, .12], [8.8, -3.9, 2.7, 3.9, .46]], GIRO = -.2;
const sorteado = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }, macio = (x, y) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, f = t => t * t * (3 - 2 * t), m = (p, r, t) => p + (r - p) * f(t); return m(m(sorteado(a, b), sorteado(a + 1, b), u), m(sorteado(a, b + 1), sorteado(a + 1, b + 1), u), v); };
function carimbo(cx, cy, k = 1, ate = 1) { 
  const T = tintas(), r = Math.ceil(16 * k), cg = Math.cos(GIRO), sg = Math.sin(GIRO), molha = (a, b, u) => { const A = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u))})`; }, papel_ = '#fffaf0', seca = T.manchas ? null : molha(T.cor, papel_, .34);
  const qual = (X, Y) => { let bom = null; for (let i = 0; i < 4; i++) { const [px, py, rx, ry, g] = PADS[i], a = X - px, b = Y - py, c = Math.cos(g), s = Math.sin(g), A = a * c + b * s, B = -a * s + b * c, v = (A / (rx * (1 + B * .05))) ** 2 + (B / ry) ** 2; if (v < 1.3 && (!bom || v < bom[1])) bom = [i, v]; } const v = Math.min((X / 6.6) ** 2 + ((Y - 3.4) / 4.7) ** 2, ((X + 4.7) / 3.9) ** 2 + ((Y - 6.6) / 3.4) ** 2, ((X - 4.7) / 3.9) ** 2 + ((Y - 6.6) / 3.4) ** 2, (X / 3.8) ** 2 + ((Y - 7.4) / 3) ** 2, (X / 3.9) ** 2 + ((Y - .6) / 3.4) ** 2); return v < 1.3 && (!bom || v < bom[1]) ? [4, v] : bom; };
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const X0 = (x + .5) / k, Y0 = (y + .5) / k, X = X0 * cg + Y0 * sg, Y = -X0 * sg + Y0 * cg, p = qual(X, Y); if (!p) continue; const beira = macio(x / 2.1 + 31, y / 2.1 + 17), pesa = macio(x / 6.5 + 5, y / 5 + 9) + (X + Y) * .012, v = p[1] + (beira - .5) * .62 + Math.max(0, pesa - .66) * 1.5; if (v > 1 || v > ate * 1.05) continue;
    const cor = T.manchas && p[0] === 1 ? T.manchas[0] : T.manchas && p[0] === 3 ? T.manchas[1] : T.cor; R(p[1] > .68 && beira < .58 ? T.beira : pesa > .6 && (x + y) % 2 === 0 ? (seca || molha(cor, papel_, .34)) : cor, cx + x, cy + y, 1, 1); }
}

 
const CLAUSULAS = ['A casa é minha.', 'Você pode ficar.', 'Pote até a borda.', 'Sem devolução.', 'Vale sete vidas.'], MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const LARG_PAPEL = 122, altoPapel = () => medir.perto ? H - seg() - 9 : Math.min(lado ? 234 : 222, H - seg() - (lado ? 14 : 54));
function folhaDoContrato(x, y, h, { tinta = 1, linhas = 99, rosto = true } = {}) { 
  const w = LARG_PAPEL, f = lista && lista.e.fim, sobra = h - 186, nome = f ? f.nome : NOMES[id], e_ = f ? f.ela : ela(), dt = new Date(f ? f.quando : agoraMesmo()), pessoa = f && f.pessoa; let n = 0; const vez = () => n++ < linhas;
  R('#0d0c18', x + 2, y + 3, w, h); R('#8d7850', x - 1, y - 1, w + 2, h + 2); R('#fffaf0', x, y, w, h); R('#f1e6cc', x, y + h - 3, w, 3); R('#f1e6cc', x + w - 2, y, 2, h);
  R('#c9a660', x + 4, y + 4, w - 8, 1); R('#c9a660', x + 4, y + h - 6, w - 8, 1); R('#c9a660', x + 4, y + 4, 1, h - 9); R('#c9a660', x + w - 5, y + 4, 1, h - 9); for (const [a, b] of [[4, 4], [w - 7, 4], [4, h - 8], [w - 7, h - 8]]) R('#c9a660', x + a, y + b, 3, 3);
  let Y = y + 11; if (vez()) noMeio('Contrato de adoção', x + w / 2, Y, VINHO); Y += 13 + Math.round(sobra * .1);
  const fx = x + 10, fy = Y, fw = 45, fh = 43; if (vez()) { R(ESC, fx, fy, fw, fh); R('#a9bcc0', fx + 1, fy + 1, fw - 2, fh - 2); R('#ccd8d2', fx + 1, fy + 1, fw - 2, 4); if (rosto) recorta(fx + 1, fy + 1, fw - 2, fh - 2, () => { const c = retratoDele(); if (c) q.drawImage(c, fx + Math.round((fw - c.width) / 2), fy + fh - 1 - c.height); }); }
  const tx = fx + fw + 6, tw = x + w - 8 - tx; if (vez()) { const l = quebra(`Eu, ${nome}, adoto ${pessoa || 'você'}.`, tw), passo = l.length > 4 ? 9 : 11, ty = fy + Math.max(0, Math.round((fh - l.length * passo + 3) / 2)); l.slice(0, 5).forEach((s, i) => escreveEm(s, tx, ty + i * passo, ESC)); }
  Y = fy + fh + 6 + Math.round(sobra * .12); const passo = 11; CLAUSULAS.forEach((s, i) => { if (vez()) { escreveEm(`${i + 1}.`, x + 11, Y, VINHO); escreveEm(s, x + 22, Y, ESC); } Y += passo; });
  const ly = y + h - 20, lx = x + 44, lw = w - 55; if (vez()) { R('#8a8577', lx, ly, lw, 1); noMeio(nome, lx + lw / 2, ly + 4, ESC); escreveEm(`${dt.getDate()} ${MESES[dt.getMonth()]}`, x + 10, ly - 6, MUDO); escreveEm(String(dt.getFullYear()), x + 10, ly + 4, MUDO); }
  const k = Math.min(2, 1.5 + sobra * .02), s = { x: Math.round(lx + lw / 2) - 1, y: ly - Math.round(10.6 * k) + 1 }; if (tinta) carimbo(s.x, s.y, k, tinta); return s;
}
const desenhaRetrato = (G = gato) => { const k = G.quadros['sentado-111'], alto = G.novo ? 4 : 0, L = k.linhas.slice(alto, alto + 34).map(l => [...l]), xs = L.slice(0, 20).flatMap(l => l.map((v, x) => v === '.' ? -1 : x)).filter(x => x >= 0), x0 = Math.max(0, Math.min(...xs) - 1), w = Math.max(...xs) + 2 - x0, c = novo(w, 34), p = c.getContext('2d'); L.forEach((l, y) => l.slice(x0, x0 + w).forEach((v, x) => { if (v !== '.') { p.fillStyle = G.cor[v]; p.fillRect(x, y, 1, 1); } })); return c; };
 
const RETRATO_EM = 'jogo-retrato', DESENHO_DO_GATO = '2', anotaRetrato = () => GatosNovos.antigo ? tira(RETRATO_EM) : poeEm(RETRATO_EM, DESENHO_DO_GATO); let refez = null;
function refazRetrato() {
  const f = lista.e.fim; if (!f || !f.retrato || refez === f || GatosNovos.antigo || testeMeu) return; refez = f; if (le(RETRATO_EM) === DESENHO_DO_GATO) return;
  const quem = [id, 'meu', ...TODOS].find(n => NOMES[n] === f.nome) || (meu ? 'meu' : id); 
  (quem === 'meu' ? fazMeu() : GatosNovos.pega(quem)).then(() => { if (!lista || lista.e.fim !== f || !GATOS[quem]) return; f.retrato = desenhaRetrato(GATOS[quem]).toDataURL('image/png'); foto = null; guardaLista(); anotaRetrato(); sujo = true; }, () => { refez = null; });
}
let foto = null; const retratoDele = () => { const f = lista && lista.e.fim; if (!f || !f.retrato) return desenhaRetrato(); if (!foto || foto.de !== f.retrato) { const i = new Image(); foto = { de: f.retrato, i }; i.onload = () => { sujo = true; }; i.src = f.retrato; } return foto.i.complete && foto.i.width ? foto.i : null; }; 
function lugarPapel() { const h = altoPapel(), x = Math.round((W - LARG_PAPEL) / 2) - (lado ? 40 : 0), y = seg() + (medir.perto ? 4 : lado ? Math.max(6, Math.round((H - seg() - h) / 2)) : 6); return { x, y, h }; }
 
function abreTela(o) {
  if (!jogo || arco) return false; if (dono !== null) { dono = null; jogo.solta(); } som.pausa(relogio - t0); arco = { desde: relogio, abriu: relogio, zonas: [], toca: null, indo: false, ...o }; someBotoesCasa(); for (const b of DO_QUARTO) $(b).hidden = true; $('bsom').hidden = true; try { history.pushState({ arco: 1 }, ''); } catch { } antes = ''; sujo = true; return true;
}
const vaiPara = o => { arco = { ...arco, volta: null, aviso: null, ...o, desde: relogio, zonas: [], toca: null }; antes = ''; sujo = true; };
function fechaArco() { if (!arco) return; const { depois, convite } = arco; if (convite) { Avanco.convidou(); rotulaQuadro(); } t0 += relogio - arco.abriu; arco = null; if (!GRAVAR) Sons.ronrona(false, {}); $('bpessoa').hidden = true; $('bpessoa').blur(); botaoArco([]); $('bsom').hidden = false; for (const b of DO_QUARTO) $(b).hidden = false; $('tela').setAttribute('aria-label', `${NOMES[id]} no tapete do quarto, com o pote e o saco de ração`); antes = antesSala = postos = ''; sujo = true; if (depois) depois(); }
function saiArco() { if (!arco || arco.indo || arco.t === 'abre') return; const a = arco; a.indo = true; history.back(); setTimeout(() => { if (arco && arco.abriu === a.abriu) fechaArco(); }, 600); }
function popArco(estado) { const meu_ = estado && estado.arco; if (!arco || arco.t === 'abre') { if (!meu_) return false; history.back(); return true; } if (meu_) return true; fechaArco(); return true; }
const voltaDoArco = () => { if (!arco || arco.t === 'abre') return; if (arco.t === 'papel' && arco.modo === 'assina' && !arco.pronto) return; fazArco(arco.volta || 'fecha'); };
const abrePapel = (modo = 'ver') => abreTela({ t: 'papel', modo, pronto: modo === 'ver' || quieto });
 
let braco = null, bracoDe = ''; const MEIO_PATA = [52, 114];
function pedePata() { const quem = id === 'meu' ? JSON.stringify(meu) : id; if (bracoDe === quem) return; bracoDe = quem; braco = null; const p = GatoAtual.pelo(id === 'meu' ? meu.desenho : id, gato, id === 'meu' ? meu : null), i = new Image(); i.onload = () => { if (bracoDe !== quem) return; if (p) braco = GatoAtual.pata(i, p, null, [0, 0, 156, 304]); else { braco = novo(156, 304); braco.getContext('2d').drawImage(i, 0, 304, 156, 304, 0, 0, 156, 304); } sujo = true; }; i.onerror = () => { if (bracoDe === quem) { braco = false; } }; i.src = '../minigames/a-pata/' + (p ? 'molde' : 'pata') + '.png'; }
 
const TEMPO = { sobe: [350, 1050], linhas: 1200, cada: 240, chega: [3700, 4500], pesa: 4720, larga: 5020, sai: 5850, fim: 6100 };
function comecaFim() { foto = null; const f = { quando: agoraMesmo(), nome: NOMES[id], ela: ela(), pessoa: '', viu: false, tinta: tintas(), retrato: null }; f.retrato = desenhaRetrato().toDataURL('image/png'); lista.e.fim = f; guardaLista(); anotaRetrato(); abrePapel('assina'); if (!GRAVAR) Sons.ronrona(true, { gato: vozDe(id) }); }
function passoPapel(t) {
  const A = arco, p = lugarPapel(); if (!A.pronto && braco === null) { pedePata(); if (t - A.desde > TEMPO.chega[0] - 200 && t - A.abriu < 9000) A.desde += t - (A.antes || t); } A.antes = t; const u = A.pronto ? 1e9 : t - A.desde; if (!A.pronto && u >= TEMPO.fim) { A.pronto = true; sujo = true; }
  if (!A.bateu && !A.pronto && u >= TEMPO.pesa) { A.bateu = true; som.chega(); vibra(35); }
  const nova = ['papel', A.modo, A.pronto ? 'fim' : Math.floor(u / 16), A.aviso, dedo, W, H, lista.e.fim && lista.e.fim.pessoa].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false; fundo(); q.globalAlpha = .62 * Math.min(1, Math.ceil(Math.min(1, u / 500) * 6) / 6); R('#14121f', 0, 0, W, H); q.globalAlpha = 1;
  const treme = !A.pronto && u >= TEMPO.pesa && u < TEMPO.pesa + 120 ? 1 : 0, y = conta3(H + 6, p.y, (u - TEMPO.sobe[0]) / (TEMPO.sobe[1] - TEMPO.sobe[0])) + treme, linhas = u < TEMPO.linhas ? 1 : 2 + Math.floor((u - TEMPO.linhas) / TEMPO.cada), s = folhaDoContrato(p.x, y, p.h, { linhas, tinta: u >= TEMPO.pesa ? 1 : 0 });
  if (!A.pronto && u >= TEMPO.chega[0] && u < TEMPO.sai && braco) { 
    const [a, b] = TEMPO.chega, longe = u < b ? 1 - suave((u - a) / (b - a)) : u > TEMPO.larga ? suave((u - TEMPO.larga) / (TEMPO.sai - TEMPO.larga)) : 0, ar = u < b ? 1 : u < TEMPO.pesa ? 1 - suave((u - b) / (TEMPO.pesa - b)) : u < TEMPO.larga ? 0 : Math.min(1, (u - TEMPO.larga) / 160), px = s.x + Math.round(longe * 46 + ar * 3), py = s.y + Math.round(longe * (H - s.y + 40) - ar * 7);
    q.globalAlpha = .2; for (let j = -9; j <= 9; j++) { const l = Math.round(21 * Math.sqrt(1 - (j / 9.5) ** 2)); R(ESC, px - l + Math.round(ar * 3), py + j + 2 + Math.round(ar * 7), l * 2, 1); } q.globalAlpha = 1; q.drawImage(braco, px - MEIO_PATA[0], py - MEIO_PATA[1]);
  }
  if (!A.pronto) { mostra(); return; }
  const anda = Math.max(22, dedo44() + 2), bw = 92, bx0 = lado ? p.x + LARG_PAPEL + 14 : Math.round(W / 2) - 62, by = lado ? Math.round(H / 2 - anda * 1.5) : p.y + p.h + 7;
 
  A.zonas = [['nome', lista.e.fim && lista.e.fim.pessoa ? 'Mudar o nome' : 'Pôr meu nome', 0, 0, 0, 124], ['imagem', A.aviso || 'Guardar imagem', 1, 1, 0, 85], ['segue', A.modo === 'assina' ? 'Seguir' : 'Voltar', 2, 1, 88, 36]].map(([k, s, n, r, dx, larg]) => { const x = lado ? bx0 : bx0 + dx, y = lado ? by + n * anda : by + r * 20, w = lado ? bw : larg; botaoArcoDes(s, x, y, w, 16, k !== 'segue'); return { k, s, vis: [x, y, w, 16], x0: x, y0: lado ? Math.round(y + 8 - anda / 2) : y - 2, x1: x + w, y1: lado ? Math.round(y + 8 + anda / 2) : y + 18 }; }); if (A.nome) pintaPessoa(); fimDeTela();
}
const botaoArcoDes = (s, x, y, w, h, forte, cor) => { R(VINHO, x, y + h, w, 1); R(ESC, x, y, w, h); R(cor || (forte ? VERDE : AZUL), x + 1, y + 1, w - 2, h - 2); noMeio(s, x + w / 2, y + (h - 7 >> 1), CLARO); };
const fimDeTela = () => { mostra(); botaoArco(arco.zonas.map(k => [k.k, k.s])); };
 
function pintaPessoa() {
  q.globalAlpha = .5; R('#14121f', 0, 0, W, H); q.globalAlpha = 1; const w = 122, x = Math.round((W - w) / 2), y = seg() + 14, l = Math.max(16, dedo44()), h = 36 + l + 5, campo = { x: x + 7, y: y + 16, w: w - 14, h: 15 }, i = $('bpessoa'); cartaoBase(x, y, w, h); noMeio('Seu nome', x + w / 2, y + 5, VINHO);
  R(ESC, campo.x, campo.y, campo.w, campo.h); R('#fffaf0', campo.x + 1, campo.y + 1, campo.w - 2, campo.h - 2); escreveEm(i.value, campo.x + 5, campo.y + 4, ESC); if (document.activeElement === i && Math.floor(relogio / 500) % 2 === 0) R(VINHO, campo.x + 6 + (i.value ? mede(i.value) + 1 : 0), campo.y + 3, 1, 9);
  poeEmCima(i, { x0: campo.x, y0: campo.y - 3, x1: campo.x + campo.w, y1: campo.y + campo.h + 3 }); arco.zonas = [['semnome', 'Sem nome', x + 7, 58, false], ['nomepronto', 'Pronto', x + w - 7 - 46, 46, true]].map(([k, s, X, bw, forte]) => { const Y = y + 36 + (l - 16 >> 1); botaoArcoDes(s, X, Y, bw, 16, forte); return { k, s, vis: [X, Y, bw, 16], x0: X - 2, y0: y + 36, x1: X + bw + 1, y1: y + 36 + l }; }); setTimeout(() => { if (arco && arco.nome) sujo = true; }, 260);
}
const nomeDaPessoa = s => nomeLimpo(s).trim().slice(0, 12), poePessoa = s => { lista.e.fim.pessoa = s; guardaLista(); arco.nome = false; $('bpessoa').hidden = true; $('bpessoa').blur(); antes = ''; sujo = true; };
{ const i = document.getElementById('bpessoa'); i.oninput = () => { const s = nomeLimpo(i.value); if (s !== i.value) i.value = s; sujo = true; }; i.onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); fazArco('nomepronto'); } ev.stopPropagation(); }; for (const e of ['pointerdown', 'pointerup']) i.addEventListener(e, ev => ev.stopPropagation()); }
 
async function imagemDoContrato() {
  const h = 222, m = 9, c = novo(LARG_PAPEL + 2 * m, h + 2 * m), era = q; q = c.getContext('2d'); R('#3a5262', 0, 0, c.width, c.height); R('#46616f', 0, 0, c.width, 3); folhaDoContrato(m, m - 1, h); q = era; const g6 = novo(c.width * 6, c.height * 6), p = g6.getContext('2d'); p.imageSmoothingEnabled = false; p.drawImage(c, 0, 0, g6.width, g6.height); const b = await new Promise(r => g6.toBlob(r, 'image/png')); if (b) await entrega(b, `contrato-${arquivoDe(lista.e.fim ? lista.e.fim.nome : NOMES[id])}.png`);
}
const arquivoDe = s => s.normalize('NFD').replace(/[^\w ]/g, '').trim().toLowerCase().replace(/ +/g, '-') || 'gato', diaEscrito = ms => { const D = new Date(ms); return `${D.getDate()} ${MESES[D.getMonth()]} ${D.getFullYear()}`; };
 
async function entrega(b, nome) { try { const f = new File([b], nome, { type: b.type }); if (navigator.maxTouchPoints && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e && e.name === 'AbortError') return; } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nome; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); avisa('Guardado'); }
function avisa(s) { if (!arco) return; const a = arco; a.aviso = s; sujo = true; setTimeout(() => { if (arco === a) { a.aviso = null; sujo = true; } }, 2200); }

 
const CARTAZES = () => [['Um jogo de', QUEM_FEZ], ...(id === 'rajado' ? [] : [[NOMES[id], 'no papel principal']]), ['Tigrinho', 'no papel dele mesmo'], ['Sons gravados por', 'Joseph Sardin,', 'BigSoundBank'], ['Instrumentos', 'FreePats, Karoryfer', 'e Versilian Studios'], ['Nenhum sofá foi ferido.', 'Quase nenhum.'], [ela() ? 'Obrigada por ficar.' : 'Obrigado por ficar.']], CARTAZ = 2600;
function passoCreditos(t) {
  const A = arco, l = CARTAZES(), n = Math.floor((t - A.desde) / CARTAZ), u = (t - A.desde) % CARTAZ; if (n >= l.length) { if (!A.indo) saiArco(); return; } const k = quieto ? 1 : Math.min(1, Math.ceil(Math.min(u, CARTAZ - u) / 60) / 5), olhos = olhosEm(t - A.desde), nova = ['creditos', n, k, olhos.fecha, olhos.olha, dedo].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false; fundo(); q.globalAlpha = .68; R('#14121f', 0, 0, W, H); q.globalAlpha = 1; const cx = meioDoQuarto(), y = medir.perto ? seg() + 2 : lado ? Math.max(seg() + 8, oy + 30) : Math.max(seg() + 14, oy + 30);
  pintaNome(cx, y, olhos); q.globalAlpha = k; l[n].forEach((s, i) => { const Y = y + ALTO_NOME + (medir.perto ? 6 : 14) + i * (medir.perto ? 13 : 14); if (l[n].length > 1 && i === 0) noMeio(s, cx, Y, '#efe3cf'); else linhaDoNome(s, cx, Y); }); q.globalAlpha = 1; const w = 52, Y = H - 24 - (lado ? 6 : 8); arco.zonas = [{ k: 'proximo', s: 'Próximo', x0: 0, y0: 0, x1: W, y1: H }]; l.forEach((_, i) => R(i === n ? '#dfe5dc' : '#5d6b74', Math.round(cx - l.length * 3 + i * 6), Y + 8, 3, 3)); fimDeTela();
}

 
const vibraSim = () => { const s = le('pet-vibra'); return s !== '0'; }, podeVibrar = () => typeof navigator.vibrate === 'function' && navigator.maxTouchPoints > 0; function vibra(ms) { if (!GRAVAR && podeVibrar() && vibraSim()) try { navigator.vibrate(ms); } catch { } }
const CANAIS = [['musica', 'Música'], ['sons', 'Sons'], ['voz', 'Voz']], ligado = c => !Sons.mudo() && Sons.canal(c);
function trocaCanal(c) { const sim = !ligado(c); if (sim && Sons.mudo()) { for (const [k] of CANAIS) Sons.canal(k, k === c); Sons.mudo(false); } else Sons.canal(c, sim); if (!CANAIS.some(([k]) => Sons.canal(k))) Sons.mudo(true); sujo = true; }
const abreAjustes = () => !arco && noQuartoAgora() && abreTela({ t: 'ajustes' });
function cartaoBase(x, y, w, h) { R('#0d0c18', x + 2, y + 3, w, h); redondo(AZUL, x, y, w, h); redondo(OSSO, x + 1, y + 1, w - 2, h - 2); R(VINHO, x + 1, y + h, w - 2, 1); }
const chave_ = (x, y, sim) => { redondo(sim ? VERDE : '#8d8f86', x, y, 18, 10); redondo(CLARO, x + (sim ? 9 : 1), y + 1, 8, 8); };
function passoAjustes() {
  const linhas = [...CANAIS.map(([k, s]) => ['c:' + k, s, ligado(k)]), ...(podeVibrar() ? [['vibra', 'Vibrar', vibraSim()]] : []), ['guarda', 'Guardar uma cópia'], ['traz', 'Trazer uma cópia'], ['creditos', 'Créditos'], ['zera', 'Recomeçar']], nova = ['ajustes', linhas.map(l => l[2]), dedo, W, H].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false; fundo(); q.globalAlpha = .5; R(ESC, 0, 0, W, H); q.globalAlpha = 1;
  const rh = Math.max(18, dedo44()), nl = linhas.findIndex(l => l[2] === undefined), cols = lado ? [linhas.slice(0, nl), linhas.slice(nl)] : [linhas], cw = lado ? 118 : Math.min(W - 6, 132), w = cw * cols.length + (lado ? 6 : 0), n = Math.max(...cols.map(c => c.length)), th = Math.max(18, dedo44()), h = th + n * rh + (lado ? 5 : 9), x = Math.round((W - w) / 2), y = Math.max(seg() + 3, Math.round((H - h) / 2)); cartaoBase(x, y, w, h); escreveEm('Ajustes', x + 7, y + (th - 7 >> 1), VINHO); const xis = { k: 'fecha', s: 'Fechar', x0: x + w - th - 1, y0: y, x1: x + w, y1: y + th }; icone(XIS, x + w - 6 - (th >> 1), y + (th - 5 >> 1), ESC); R('#c9cfc2', x + 4, y + th - 1, w - 8, 1); arco.zonas = [xis];
  cols.forEach((c, i) => c.forEach(([k, s, sim], j) => { const X = x + i * (cw + 6), Y = y + th + j * rh + (!lado && j >= nl ? 4 : 0); if (!lado && j === nl) R('#c9cfc2', X + 4, Y - 2, cw - 8, 1); escreveEm(s, X + 7, Y + (rh - 7 >> 1), k === 'zera' ? VINHO : ESC); if (sim !== undefined) chave_(X + cw - 26, Y + (rh - 10 >> 1), sim); else icone(['#...', '.#..', '..#.', '.#..', '#...'], X + cw - 12, Y + (rh - 5 >> 1), '#8fa3a6'); arco.zonas.push({ k, s: sim === undefined ? s : `${s}: ${sim ? 'ligado' : 'desligado'}`, vis: [X + 3, Y + 1, cw - 6, rh - 2], x0: X, y0: Y, x1: X + cw, y1: Y + rh }); }));
  if (lado) R('#c9cfc2', x + cw + 2, y + th + 3, 1, h - th - 7); fimDeTela();
}
 
const pergunta = (texto, botoes, volta = 'ajustes') => vaiPara({ t: 'pergunta', texto, botoes, volta });
function passoPergunta() {
  const A = arco, nova = ['pergunta', A.texto, dedo, W, H].join(); if (nova === antes && !sujo) return; antes = nova; sujo = false; fundo(); q.globalAlpha = .5; R(ESC, 0, 0, W, H); q.globalAlpha = 1; const w = Math.min(W - 6, 140), ls = A.texto.flatMap(s => s ? quebra(s, w - 16) : ['']), rh = Math.max(20, dedo44() + 1), h = 9 + ls.length * 11 + 4 + A.botoes.length * rh + 3, x = Math.round((W - w) / 2), y = Math.max(seg() + 3, Math.round((H - h) / 2)); cartaoBase(x, y, w, h); ls.forEach((s, i) => escreveEm(s, x + 8, y + 9 + i * 11, ESC));
  A.zonas = A.botoes.map(([k, s, tom], i) => { const Y0 = y + 13 + ls.length * 11 + i * rh, Y = Y0 + (rh - 17 >> 1); botaoArcoDes(s, x + 7, Y, w - 14, 16, tom === 1, tom === 2 ? VINHO : null); return { k, s, vis: [x + 7, Y, w - 14, 16], x0: x + 4, y0: Y0, x1: x + w - 4, y1: Y0 + rh }; }); fimDeTela();
}
 
const GAVETA = () => { const P = window.CALCO || ''; return { chaves: () => { const S = window.localStorage, l = []; for (let i = 0; i < S.length; i++) { const k = S.key(i); if (k.startsWith(P)) l.push(k.slice(P.length)); } return l; }, le, poe: (k, v) => localStorage.setItem(k, v), tira }; };
function salvaTudo() { lembra(id); regras.e.visto = agoraMesmo(); salva(regras.e); guardaCasa(); if (lista) guardaLista(); }
function guardaCopia() { salvaTudo(); const D = new Date(agoraMesmo()), p = n => String(n).padStart(2, '0'); return entrega(new Blob([Copia.guarda(GAVETA(), { gato: NOMES[id], quando: agoraMesmo(), jogo: NOME_DO_JOGO })], { type: 'application/json' }), `${arquivoDe(NOME_DO_JOGO)}-${arquivoDe(NOMES[id])}-${D.getFullYear()}-${p(D.getMonth() + 1)}-${p(D.getDate())}.json`); }
let chegou = null; function escolheCopia() { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.id = 'barquivo'; i.style.cssText = 'position:fixed;left:-99px;width:1px;height:1px'; $('barquivo')?.remove(); document.body.append(i); i.onchange = async () => { const f = i.files[0]; i.remove(); if (!f) return; let s = ''; try { if (f.size < 6e6) s = await f.text(); } catch { } leuCopia(Copia.le(s)); }; i.click(); }
function leuCopia(r) { if (!arco) return; if (r.erro) return pergunta([r.erro, '', 'Nada mudou aqui.'], [['ajustes', 'Voltar', 1]]); chegou = r; pergunta([`Cópia de ${r.gato}, do dia ${diaEscrito(r.quando)}.`, '', 'Ela entra no lugar do que está neste aparelho.'], [['troca', 'Trocar', 1], ['ajustes', 'Cancelar', 0]]); }
 
function largaTudo(faz) { const c = casa, s = salva; casa = null; salva = () => { }; const ok = faz(); if (!ok) { casa = c; salva = s; return false; } arco = { t: 'saiu', zonas: [] }; lista = null; location.replace(location.pathname); return true; }
function trocaPelaCopia() { const r = chegou; chegou = null; if (r && !largaTudo(() => Copia.troca(GAVETA(), r.dados))) pergunta(['Este aparelho não deixou guardar a cópia.', '', 'Nada mudou aqui.'], [['ajustes', 'Voltar', 1]]); }

 
const noQuartoAgora = () => !!(jogo && casa && v && !escolha && !biblio && !loja && !visita && !livro && !monte && !modalF() && !TelaAv.toma());
const RISCO = [430, 1050], PAGA_EM = 1150, FICA = b => b.fecha !== undefined ? 3300 : b.resumo ? 3300 : 2500;
function andaBilhete(t) { 
  if (!bilhete) { if (!bilhetes.length || passando || chegando || ganho || t < vago || TelaAv.papel() || temPlaca() || Andar.emFesta()) return; bilhete = { ...bilhetes.shift(), desde: t, pago: false }; pedePata(); if (bilhete.id) { lista.e.aulas[bilhete.id] = true; guardaLista(); } $('lido').textContent = bilhete.fecha !== undefined ? `Capítulo cumprido: ${bilhete.texto}. ${bilhete.ganha}` : `Cumprida: ${bilhete.texto}`; }
  const u = t - bilhete.desde; if (!bilhete.riscou && bilhete.fecha === undefined && u > RISCO[0]) { bilhete.riscou = true; vibra(12); }
  if (!bilhete.pago && u >= PAGA_EM) { bilhete.pago = true; if (bilhete.paga) { const g_ = lugarBilhete(bilhete); casa.e.total += bilhete.paga; lista.e.deve = Math.max(0, lista.e.deve - bilhete.paga); guardaLista(); guardaCasa(); voo = { s: '+' + bilhete.paga, x: g_.x + g_.w - 26, y: g_.y + 8, desde: t }; } if (bilhete.premio) { brilho = { de: bilhete.premio, desde: t }; antesSala = ''; som.chega(); } if (bilhete.diz) jogo.comenta(bilhete.diz, bilhete.fecha !== undefined ? 'contente' : 'normal', bilhete.fecha !== undefined); }
  if (u >= FICA(bilhete)) { if (bilhete.fecha === 0) despedida = true; bilhete = null; vago = t + 350; sujo = true; }
}
let vago = 0;
 
let tetoDele = { k: '', y0: 149, y1: 235 };
function naParede(h) { if (v) { const k = String(v.quadro).replace(/[-\d]+$/, '') + (v.lugar ? 1 : 0) + id; if (tetoDele.k !== k) { const r = quadroAgora(); tetoDele = { k, y0: r.y0, y1: r.y1 }; } } const { y0, y1 } = tetoDele; return Math.max(linhaHud() + 16, oy + (y1 <= 126 ? 126 : Math.min(126, y0 - h - 1))); }
function lugarBilhete(b) { const w = Math.min(W - 8, 126), ls = b.fecha !== undefined ? quebra(b.texto, w - 24) : quebraEm(b.texto, i => w - 17 - (i ? 5 : cabeValor(b.paga))), cab = b.fecha !== undefined ? 13 : 0, h = 9 + ls.length * 10 + cab + (cab ? 12 : 0); return { w, h, ls, cab, x: Math.round((lado ? meioDoQuarto() : W / 2) - w / 2), y: lado ? seg() + 5 : naParede(h) }; }
function pintaPapel(b, u, fixo) {
  const G = lugarBilhete(b), fica = fixo ? 1e9 : FICA(b), some_ = u > fica - 200 ? 1 - (fica - u) / 200 : 0, k = quieto ? 1 : Math.min(1, u / 200) * (1 - some_), y = G.y - Math.round((1 - suave(k)) * 12), { x, w, h, ls, cab } = G; q.globalAlpha = Math.max(.01, Math.ceil(k * 4) / 4); R('#1c1524', x + 1, y + 2, w, h); R('#8d7850', x - 1, y, w + 2, h); R('#8d7850', x, y - 1, w, h + 2); R(PAPEL, x, y, w, h); for (let i = 3; i < w - 2; i += 5) R('#d8c9a2', x + i, y, 2, 1); let Y = y + 6;
  if (cab) { R(AZUL, x + 1, y + 1, w - 2, 12); noMeio('Capítulo cumprido', x + w / 2, y + 4, CLARO); Y += 10; ls.forEach((s, i) => noMeio(s, x + w / 2, Y + i * 10, ESC)); const s = b.ganha; noMeio(s, x + w / 2, Y + ls.length * 10 + 2, VINHO); q.globalAlpha = 1; return; }
  const feito_ = !fixo && !b.resumo, tot = ls.reduce((s, l) => s + mede(l), 0); let ate = feito_ ? quieto ? 1 : Math.max(0, Math.min(1, (u - RISCO[0]) / (RISCO[1] - RISCO[0]))) : 0; R(AZUL, x + 4, Y - 1, 9, 9); R(PAPEL, x + 5, Y, 7, 7); if (ate === 1 || b.resumo) icone(VISTO, x + 5, Y + 1, VERDE); ls.forEach((s, i) => escreveEm(s, x + 17, Y + i * 10, ESC)); if (b.paga && !b.pago) { const s = String(b.paga); escreveEm(s, x + w - 5 - mede(s), Y, VINHO); ronrom(x + w - 16 - mede(s), Y - 1); }
  let falta = ate * tot, px = null, py = 0; ls.forEach((s, i) => { const l = mede(s), n = Math.max(0, Math.min(l, falta)); if (n > 0) { risca(x + 16, Y + 4 + i * 10, n + 2, 1, '#a8493a'); if (n > 3) risca(x + 18, Y + 6 + i * 10, n - 2, 1, '#c98a7c'); } if (falta > 0 && falta <= l) { px = x + 16 + falta; py = Y + 4 + i * 10; } falta -= l; });
  if (feito_ && braco && !quieto && u > 220 && u < 1300) { const vem = 1 - suave((u - 220) / 200), vai = suave((u - RISCO[1]) / 220), X = (px ?? (u < RISCO[0] + 40 ? x + 16 : x + 16 + mede(ls.at(-1)))) + vem * (w + 30) + vai * (w + 30), Yp = px === null ? u < RISCO[0] + 40 ? Y + 4 : Y + 4 + (ls.length - 1) * 10 : py; recorta(x, y, w, h, () => { q.save(); q.translate(Math.round(X), Math.round(Yp)); q.rotate(-Math.PI / 2); q.drawImage(braco, -MEIO_PATA[0], -88); q.restore(); }); }
  q.globalAlpha = 1;
}
 
const DEDO = ['..kkk....', '.kwwwk...', '.kwwwk...', '.kwwwk...', '.kwwwkkk.', '.kwwwwwwk', 'kkwwwwwwk', 'kwwwwwwwk', 'kwwwwwwwk', '.kwwwwwwk', '.kwwwwwk.', '..kwwwwk.', '..kkkkkk.'];
 
const AULA_FICA = 20000, COM_MAO = ['presente', 'diario3'], temPresente = () => casa.e.chao.slice(0, 2).some(Boolean); let vistas = {}, despedida = false, adeus = 0;
function daVez(c) {
  const cap = lista.capitulo(); if (cap > 1) return null; const l = lista.linhas(cap, c, ela()).filter(l => !l.pronta), da = k => l.find(x => x.id === k); if (!cap) return l[0] || null; const d3 = da('diario3');
  return temPresente() && da('presente') || d3 && (d3.leva === 'jogos' || temDiario() && !TelaAv.anotouHoje()) && d3 || casa.e.total >= PECAS.find(p => p.id === 'caminha').preco && da('caminha') || da('sono') || null; 
}
 
const semPapel = () => TelaAv.temPedidos();
function aulaDaVez() { if (!lista || bilhete || bilhetes.length || passando || ganho || TelaAv.papel() || temPlaca() || TelaAv.daMao()) return null; const l = daVez(contasRapidas()); if (l && semPapel() && lista.capitulo() && !COM_MAO.includes(l.id)) return null; return l && lista.capitulo() && (jogo.estado().porDizer || v && v.fala && !['espera', 'desce'].includes(v.fala.fase) || (vistas[l.id] || 0) > AULA_FICA) ? null : l; }
let rapidas = null, rapidasEm = -1e9; function contasRapidas() { if (relogio - rapidasEm > 900) { rapidas = contas(); rapidasEm = relogio; } return rapidas; }
 
const LIDO = l => Math.max(4200, 1600 + 75 * l.texto.length), DOBRA = 460, ACENDE = 2100; let dobra = { id: null, leu: 0, desde: null, abriu: -1e9 }, zonaDaAula = null;
const dobrado = () => !!aula && dobra.id === aula.id && dobra.desde !== null;
function andaDobra(dt) {
  if (!aula || flagra || semPapel() || relogio - aula.desde < 500) return; const l = aulaDaVez(); if (!l) return; if (dobra.id !== l.id) dobra = { id: l.id, leu: 0, desde: null, abriu: -1e9 };
  if (dobra.desde === null && !(v && v.fala) && (dobra.leu += dt) > LIDO(l)) dobra.desde = relogio;
}
function tocaPapelDaLista() { if (!aula) return; sujo = true; mexeu(); if (dobrado()) dobra = { id: aula.id, leu: 0, desde: null, abriu: relogio }; else dobra = { ...dobra, id: aula.id, desde: relogio }; }
function pintaDobra(l) {
  const u = relogio - dobra.desde, k = quieto ? 1 : suave(Math.min(1, u / DOBRA)), G = lugarBilhete(l), O = TelaAv.lugarOrelha(), s = 'Pedido', W_ = mede(s) + 20, m = (a, b) => Math.round(a + (b - a) * k), x = m(G.x, O.x), y = m(G.y, O.y), w = m(G.w, W_), h = m(G.h, 14);
  R('#1c1524', x + 1, y + 2, w, h - 1); redondo('#8d7850', x, y, w, h); redondo(PAPEL, x + 1, y + 1, w - 2, h - 2); R(AZUL, x + 4, y + 3, 8, 8); R(PAPEL, x + 5, y + 4, 6, 6); if (k < 1) return;
  for (let i = 0; i < 3; i++) R('#b9ab8a', x + 6, y + 4 + i * 2, 4, 1); escreveEm(s, x + 15, y + 3, ESC);
  if (u - DOBRA < ACENDE && (quieto || Math.floor((u - DOBRA) / 350) % 2 === 0)) for (const [a, b, c, d] of [[x, y - 2, w, 1], [x, y + h + 1, w, 1], [x - 2, y, 1, h], [x + w + 1, y, 1, h]]) R('#ffe08a', a, b, c, d);
  const T = dedo44(); zonaDaAula = { s: `Pedido: ${l.texto} Abrir`, x0: Math.max(0, x - 3), y0: y - 2, x1: Math.max(0, x - 3) + Math.max(T, w + 6), y1: y - 2 + T, vis: [x, y, w, h] };
}
 
function topoDele() {
  const k = gato.quadros[v.quadro] || gato.quadros['sentado-111'], { dx, dy } = v.lugar || { dx: 0, dy: 0 }, cabeca = k.linhas.slice(0, 24), cheio = (l, x) => l[x] && l[x] !== '.'; let e = 1e9, d_ = -1; for (const l of cabeca.slice(0, 7)) for (let x = 0; x < l.length; x++) if (cheio(l, x)) { e = Math.min(e, x); d_ = Math.max(d_, x); }
  const x = e + d_ >> 1, y = Math.max(0, cabeca.findIndex(l => cheio(l, x))); return [k.x + x + dx, k.y + y + dy];
}
function pintaAula() {
  const l = aulaDaVez(); if (!l) { aula = null; return; } if (!aula || aula.id !== l.id) aula = { id: l.id, desde: relogio, mexeu: -1e9 }; const u = relogio - aula.desde; if (u < 500) return; const mudo = semPapel(); if (!mudo) { if (dobrado()) pintaDobra(l); else { pintaPapel(l, Math.min(u - 500, relogio - dobra.abriu), true); const G = lugarBilhete(l); if (u > 900) zonaDaAula = { s: 'Fechar o bilhete', x0: G.x, y0: G.y, x1: G.x + G.w, y1: G.y + G.h, vis: [G.x, G.y, G.w, G.h] }; } }
  const m = maoAgora(l); if (!m) return; if (m.areia) aula.areia = true; aula.mao = [m.x, m.y]; if (l.id === 'carinho') maoNaCabeca(m.x, m.y); else maozinha(m.x, m.y, quieto || m.desce);
}
 
 
function maoAgora(l) {
  if (lista.capitulo() && !COM_MAO.includes(l.id)) return null; const mudo = semPapel(); let areia = false;
  if (lista.e.aulas[l.id] || relogio - aula.desde < 1100 || relogio - aula.mexeu < 2500 || dono !== null) return null; const J = jogo.estado(), c = relogio % 1500 / 1500; let x, y, desce = false;
  if (l.id === 'pote') { if (J.saco !== 'chao' || J.sache) return null;[x, y] = emCena(96, 237); desce = c > .45 && c < .7; } else if (l.id === 'carinho') { if (J.pose || J.fora || J.ato) return null; [x, y] = emCena(...topoDele()); x = Math.round(x + Math.sin(c * 2 * Math.PI) * 5); desce = true; } else if (l.id === 'presente') { const i = casa.e.chao[0] ? 0 : 1; if (!casa.e.chao[i]) return null; [x, y] = emCena(vaga(i).cx, vaga(i).pe - 6); desce = c > .45 && c < .7; } else if (l.id === 'diario3' && l.leva !== 'jogos') { if (v && v.fala) return null; [x, y] = emCena(47, 88); const P = lugarBilhete(l); if (!mudo && !dobrado() && y < P.y + P.h + 4 && x > P.x && x < P.x + P.w || y < 12) { const r = lugarAreia(); x = r.x + (r.w >> 1); y = r.y + 9; areia = true; } desce = c > .45 && c < .7; } else if (l.id === 'jogo' || l.id === 'diario3') { const r = lugarJogos(); x = r.x + (r.w >> 1); y = r.y + 9; desce = c > .45 && c < .7; } else { if (casa.e.total < 120) return null; const r = lugarRonrom(); x = r.x + 14; y = r.y + 9; desce = c > .45 && c < .7; }
  return { x, y, desce, areia };
}
 
const aulaParada = l => relogio - aula.desde > 1100 && aula.id === l.id && (semPapel() || dobrado() && relogio - dobra.desde > DOBRA + ACENDE + 100);
function chaveAula(l) { if (!aulaParada(l)) return Math.floor(relogio / 16); const m = maoAgora(l); return ['aula', l.id, m && m.x, m && m.y, m && m.desce, semPapel()].join(); }
 
function maoNaCabeca(x, y) { for (let a = 0; a < 28; a++) { const g = a / 28 * 2 * Math.PI; R(CLARO, Math.round(x + 11 * Math.cos(g)), Math.round(y - 3 + 9 * Math.sin(g)), 1, 1); } icone(DEDO, x - 4, y - 9, { k: ESC, w: CLARO }); }
 
function maozinha(x, y, toca) { if (toca) for (let a = 0; a < 28; a++) { const g = a / 28 * 2 * Math.PI; R(CLARO, Math.round(x + 9 * Math.cos(g)), Math.round(y + 5 * Math.sin(g)), 1, 1); } icone(DEDO, x - 3, y + (toca ? 0 : 4), { k: ESC, w: CLARO }); }
 
function andaAula(dt) {
  andaDobra(dt);
  if (despedida && lista.capitulo() === 1 && !flagra && !bilhete && !bilhetes.length && !temPlaca() && !TelaAv.papel() && dono === null && jogo.estado().fala === 'nada' && !jogo.estado().porDizer && (adeus += dt) > 6000) { despedida = false; jogo.comenta('Amanhã eu trago uma coisa.'); }
  if (lista.e.aulas.presente && !temPresente() && !lista.feita('presente')) { delete lista.e.aulas.presente; delete vistas.presente; guardaLista(); } 
  if (!aula || flagra || lista.capitulo() !== 1 || relogio - aula.desde < 500 || !aulaDaVez()) return; const k = aula.id, u = vistas[k] = (vistas[k] || 0) + dt; if (u > AULA_FICA) { sujo = true; if (!lista.e.aulas[k]) { lista.e.aulas[k] = true; guardaLista(); } }
}
const mexeu = () => { if (aula) aula.mexeu = relogio; };
 
const chamaDaLista = k => { const l = aula && relogio - aula.desde >= 500 && aulaDaVez(); return !!l && !(semPapel() && lista.e.aulas[l.id]) && (k === 'jogos' ? l.id === 'jogo' || l.leva === 'jogos' : !!aula.areia); };

 
Object.assign(RONROM.base, { apLat: '#d9a63f', apLatE: '#94682b', apLatL: '#f4d98c', apMad: '#7a4a34', apMadE: '#54301f', apPap: '#f7efda', apPapE: '#c4b48f', apTin: '#7b3f38', apFit: '#b8503f', apFitE: '#7a3029', apCeu: '#a9c6cf', apEsc: '#2e2320', apPata: '#937a58' });
const LETRAS = { L: 'apLat', l: 'apLatE', B: 'apLatL', M: 'apMad', m: 'apMadE', P: 'apPap', p: 'apPapE', T: 'apTin', F: 'apFit', f: 'apFitE', C: 'apCeu', K: 'apEsc', A: 'apPata', '-': '-' };
const PREMIOS = {
  plaquinha: { x: 80, y: 250, l: ['mmmmmmmmmmm', 'mBBBBBBBBBm', 'mLLKLKLKLLm', 'mLLLLLLLLLm', 'mLLLKKKLLLm', 'mLLLKKKLLLm', 'mlllllllllm', 'mmmmmmmmmmm', '..M.....M..', '..M.....M--', '..m-----m--'] },
  retrato: { x: 60, y: 118, l: ['.......K.......', '......K.K......', 'mMMMMMMMMMMMMMm', 'MCCCCCCCCCCCCCM', ...Array(10).fill('MCCCCCCCCCCCCCM'), 'mMMMMMMMMMMMMMm', '.-------------.'] },
  chave: { x: 79, y: 121, l: ['..K..', '.LBL.', 'LK.KL', 'L...L', 'l...l', '.lLl.', '..L..', '..L..', '..LL.', '..L..', '..LL.', '..l..'] },
  trofeu: { x: 86, y: 119, l: ['.FFfFF.', '.FFfFF.', '.FFfFF.', '..FfF..', '..FfF..', '.lLBLl.', 'lLBLLLl', 'LBLKLLl', 'LLKKLLl', 'lLLKLll', '.lLLLl.', '..lll..'] },
  contrato: { x: 96, y: 118, l: ['......K......', 'mMMMMMMMMMMMm', 'MPPPPPPPPPPPM', 'MPPTTTTTTTPPM', 'MPPPPPPPPPPPM', 'MPpppppppppPM', 'MPPPPPPPPPPPM', 'MPppppppppPPM', 'MPPPPPPPPPPPM', 'MPpppppPPPPPM', 'MPPPPPPAPAPPM', 'MPPPPPAPPPAPM', 'MPPPPPPAAAPPM', 'MPPPPPPAAAPPM', 'MPPPPPPPPPPPM', 'mMMMMMMMMMMMm', '.-----------.'] },
};
const CEU_RETRATO = RONROM.base.apCeu;
function vestePremios() {
  for (const k in PREMIOS) RONROM.chao['arco_' + k] = { x: PREMIOS[k].x, y: PREMIOS[k].y, linhas: PREMIOS[k].l.map(l => [...l].map(v => v === '.' ? '.' : LETRAS[v])) };
 
  if (gato && gato.cor) { const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), a = rgb(CEU_RETRATO), b = rgb(gato.cor.y); RONROM.base.apCeu = Math.hypot(...a.map((v, i) => v - b[i])) < 60 ? '#587886' : CEU_RETRATO; }
  if (gato && gato.cor) { RONROM.base.apPata = tintas().cor; carinhaDaParede().l.forEach((s, j) => s.forEach((v, i) => { if (v !== '.') RONROM.chao.arco_retrato.linhas[4 + j][3 + i] = 'fhg' + v; })); } 
}
const guardados = () => { const s = new Set(); for (const b of [bilhete, ...bilhetes]) if (b && b.premio && !b.pago) s.add(b.premio); return s; }; 
const premiosNoQuarto = () => { if (!casa) return []; abreLista(); const fora = guardados(); return lista.premios().filter(p => !fora.has(p) && (p !== 'contrato' || lista.e.fim && lista.e.fim.viu)).map(p => ({ id: 'arco_' + p, x: 0, y: 0 })); };
function pintaBrilho() { const u = relogio - brilho.desde; if (u > 1100) { brilho = null; sujo = true; return; } const p = PREMIOS[brilho.de]; if (!p) return; const w = p.l[0].length, h = p.l.length, [x, y] = emCena(p.x, p.y); for (let i = 0; i < 7; i++) { const g_ = i / 7 * 2 * Math.PI + .4, f = u / 1100, r = 4 + 9 * Math.sqrt(f), X = Math.round(x + w / 2 + Math.cos(g_) * (w / 2 + r)), Y = Math.round(y + h / 2 + Math.sin(g_) * (h / 2 + r)), k = f < .55 ? 1 : 0; R(LUZ_X2, X, Y, 1, 1); if (k) { R('#f0c56a', X - 1, Y, 1, 1); R('#f0c56a', X + 1, Y, 1, 1); R('#f0c56a', X, Y - 1, 1, 1); R('#f0c56a', X, Y + 1, 1, 1); } } }

 
let nomesB = ''; function botaoArco(l) { const c = $('barco'), k = l.join('|'); c.hidden = !l.length; if (k !== nomesB) { nomesB = k; c.replaceChildren(...l.map(([k, s]) => { const b = document.createElement('button'); b.dataset.k = k; b.setAttribute('aria-label', s); b.onclick = () => fazArco(k); return b; })); } if (arco && arco.zonas.length) [...c.children].forEach((b, i) => { const r = arco.zonas[i]; if (r) poeEmCima(b, r); }); }
function fazArco(k) {
  const A = arco; if (!A || A.indo) return; sujo = true;
  if (k === 'comeca') { if (!quieto && relogio - A.desde < NOME_EM + 360) { A.desde = relogio - TOQUE_EM; return; } if (!A.saiu) A.saiu = relogio; return; }
  if (k === 'agoraNao') { Avanco.convidou(); return saiArco(); } if (k === 'montaMeu') { Avanco.convidou(); A.depois = () => { abreEscolha(); abreMontagem('A'); }; return saiArco(); }
  if (k === 'fecha') return saiArco(); if (k === 'ajustes') return vaiPara({ t: 'ajustes' });
  if (k === 'segue') { if (A.modo !== 'assina') return saiArco(); lista.e.fim.viu = true; guardaLista(); if (!GRAVAR) Sons.ronrona(false, {}); return vaiPara({ t: 'creditos' }); }
 
  if (k === 'nome') { A.nome = true; const i = $('bpessoa'); i.hidden = false; i.value = lista.e.fim.pessoa; poeEmCima(i, { x0: 10, y0: seg() + 27, x1: W - 10, y1: seg() + 48 }); const foca = () => { if (arco && arco.nome) i.focus({ preventScroll: true }); }, segura = ev => ev.preventDefault(); foca(); addEventListener('mousedown', segura, { capture: true, once: true }); addEventListener('click', foca, { capture: true, once: true }); setTimeout(() => { removeEventListener('mousedown', segura, true); removeEventListener('click', foca, true); }, 500); return; } if (k === 'nomepronto') return poePessoa(nomeDaPessoa($('bpessoa').value)); if (k === 'semnome') return poePessoa('');
  if (k === 'imagem') { imagemDoContrato().catch(() => avisa('Não deu')); return; } if (k === 'creditos') return vaiPara({ t: 'creditos' }); if (k === 'proximo') { A.desde = relogio - (Math.floor((relogio - A.desde) / CARTAZ) + 1) * CARTAZ; return; }
  if (k.startsWith('c:')) return trocaCanal(k.slice(2)); if (k === 'vibra') { poeEm('pet-vibra', vibraSim() ? '0' : '1'); vibra(30); return; }
  if (k === 'guarda') { guardaCopia().catch(() => { }); return; } if (k === 'traz') return escolheCopia(); if (k === 'troca') return trocaPelaCopia();
  if (k === 'zera') return pergunta([`Recomeçar apaga ${ela() ? 'a gata' : 'o gato'}, o quarto, a lista e o diário deste aparelho.`, '', 'Não tem volta. Uma cópia tem.'], [['guarda', 'Guardar uma cópia', 1], ['apaga', 'Apagar tudo', 2], ['ajustes', 'Cancelar', 0]]); if (k === 'apaga') { largaTudo(() => { Copia.apaga(GAVETA()); return true; }); }
}
function passoArco(t) {
  const dt = Math.min(100, Math.max(0, t - ultimoT)); ultimoT = t; if (lado && (arco || emPainel()) && (medir.perto ? oy > oyBase : oy !== oyBase)) { oy = oyBase; sujo = true; } 
  if (arco) { ({ abre: passoAbre, papel: passoPapel, creditos: passoCreditos, ajustes: passoAjustes, pergunta: passoPergunta, saiu: () => { } })[arco.t](t); return true; }
  if (casa) { abreLista(); refazRetrato(); } 
  if (visita && casa) marcaLista('maleta'); if (flagra || !noQuartoAgora() || Andar.longe() || Andar.tapa()) { olhar = 0; if (Andar.tapa()) { if (bilhete) bilhete.desde += dt; if (brilho) brilho.desde += dt; } if (biblio && casa && !abreLista().e.aulas.jogo && lista.capitulo() === 0) { lista.e.aulas.jogo = true; guardaLista(); } if (casa && (livro || biblio) && abreLista().capitulo() === 1 && !lista.e.aulas.diario3) { const l = lista.linhas(1, contasRapidas(), ela()).find(l => l.id === 'diario3'); if (!l.pronta && (l.leva === 'jogos' ? biblio : livro)) { lista.e.aulas.diario3 = true; guardaLista(); } } return false; }
  abreLista(); andaAula(dt); const J = jogo.estado(); regras.semFim = lista.soFalta('ultima'); if (regras.semFim) pedePata(); if (regras.e.pote === 2) marcaLista('pote'); if (J.fora) marcaLista('carinho');
  if (dormiuFora && !novaDeFato) { dormiuFora = false; if (lista.capitulo() === 1) marcaLista('sono'); } 
  if (J.dormindo && !lista.e.marcas.sono) { const era = Math.floor(lista.e.sono / 10); lista.e.sono += dt / 1000; if (lista.e.sono >= 60) marcaLista('sono'); else if (Math.floor(lista.e.sono / 10) !== era) guardaLista(); }
  if (regras.semFim && J.gosta) { agrado += dt; if (agrado > 7500 && !passando && !bilhete) { agrado = 0; lista.marca('ultima'); lista.confere(contas(), { ela: ela(), agora: agoraMesmo() }); Avanco.exigencias(lista.e.feitas); jogo.solta(); dono = null; comecaFim(); return true; } }
  if (lista.acabou() && !lista.e.fim) { comecaFim(); return true; } if (lista.e.fim && !lista.e.fim.viu && !passando) { abrePapel('assina'); return true; }
  if (t >= olhar && !bilhete && !bilhetes.length) { olhar = t + 1500; confereLista(); } andaBilhete(t); return false;
}
const chaveArco = () => { if (passando || bilhete || brilho) return Math.floor(relogio / 16); const l = aula && !flagra && aulaDaVez(); return l ? chaveAula(l) : lista ? lista.capitulo() + ',' + bilhetes.length : ''; };
function pintaArco() { zonaDaAula = null; if (passando) return pintaPassando(); if (Andar.tapa()) return; if (brilho) pintaBrilho(); if (bilhete) pintaPapel(bilhete, relogio - bilhete.desde, false); else if (!flagra) pintaAula(); }
 
const nomeNaTela = () => !!passando;
function antesDoFlagra() {
  if (arco || chegando) return true; abreLista(); const e = lista.e; if (novaDeFato || bilhete || bilhetes.length || e.deve || lista.acabou() && !(e.fim && e.fim.viu)) return true; const c = contas(); if (Lista({ guardado: JSON.parse(JSON.stringify(e)) }).confere(c, { agora: 1 }).length) return true;
  const l = daVez(c); return !!l && !e.aulas[l.id] && (lista.capitulo() ? COM_MAO.includes(l.id) : l.id !== 'caixa' || casa.e.total >= 120);
}
 
let pedeAjustes = null;
function visivelEm(p) { 
  const f = Math.max(0, (dedo44() - 13) / 2), perto = (r, k = f) => r && p.x >= r[0] - k && p.x < r[0] + r[2] + k && p.y >= r[1] - k && p.y < r[1] + r[3] + k, de = r => [r.x, r.y, r.w, r.h || 13];
  if (TelaAv.toma()) return TelaAv.vis(p); if (arco) { const k = arco.zonas.find(k => dentro(k, p.x, p.y)); return k && k.vis; } const s = lugarSom(), S = [s.x, s.y, s.L, s.L]; if (livro) { const k = livro.zonas.find(k => dentro(k, p.x, p.y)); return k && k.nome !== 'grade' ? [k.x0, k.y0, k.x1 - k.x0, k.y1 - k.y0] : null; } if (monte) return null;
  if (biblio) { const a = arrumaBiblio(), o = noDedo(p); return o === 'mais' || o === 'antes' ? null : [S, de(a.volta), ...a.cartoes.map(de)].find(r => perto(r, r[3] > 30 ? 0 : 4)); } if (loja) { const a = arrumaLoja(); if (perto(S, 2)) return S; if (dentro(a.fecha, p.x, p.y)) return [a.X.x, a.X.y, 13, 13]; const i = loja.aba === 'quarto' && p.y >= a.lista.y0 && p.y < a.lista.y1 ? a.pecas.findIndex(r => dentro(r, p.x, p.y)) : -1, Y = i >= 0 && a.linhas[i] + a.FILA - 17; if (i >= 0 && loja.ordem[i] && !casa.e.pecas.includes(loja.ordem[i].id) && Y >= a.lista.y0 && Y + 14 <= a.lista.y1) return [a.x + 55, Y, a.w - 59, 14]; return null; }
  if (escolha) { const a = arruma(), n = escolha.qual; return [S, ...(n === 'meu' ? a.par.map(de) : n ? [de(a.fica), ...(meu || a.meu ? [] : [de(a.mais)])] : a.meu || meu ? [] : [de(a.montar)])].find(r => perto(r, 4)); } if (visita || !jogo || !casa) return perto(S, 2) ? S : null;
  const j = lugarJogos(), l = [S, de(j)]; { const a = dentro(TelaAv.toquePeca(), p.x, p.y); if (a) return de(TelaAv.lugar()); l.push(de(lugarRonrom())); } if (id === 'rajado' || id === 'meu') l.push(de(lugarAreia())); if (temPlaca()) { const b = placaVolta(); l.unshift([b.x + b.w - 41, b.y + 3, 36, 14]); } return l.sort((a, b) => Math.abs(a[1] + 6 - p.y) - Math.abs(b[1] + 6 - p.y)).find(r => perto(r));
}
function apertaArco(ev, p) {
  if (passando && passando.sai === null) passando.sai = relogio; mexeu(); const r = visivelEm(p); if (r) Toque.aperta(r, () => { sujo = true; }); if (!arco) { if (noQuartoAgora() && dentro(toqueSom(), p.x, p.y)) { pedeAjustes = ev.pointerId; return true; } return false; }
  if (arco.toca) return true; if (arco.t === 'abre') arco.toca = { id: ev.pointerId, k: 'comeca' }; else { const k = arco.zonas.find(k => dentro(k, p.x, p.y)); arco.toca = { id: ev.pointerId, k: k ? k.k : null }; } return true;
}
function soltaArco(ev) {
  if (pedeAjustes === ev.pointerId) { pedeAjustes = null; const p = pontos(ev); if (ev.type === 'pointerup' && dentro(toqueSom(), p.x, p.y)) abreAjustes(); return true; } if (!arco) return false; const o = arco.toca; if (!o || o.id !== ev.pointerId) return true; arco.toca = null; sujo = true; const p = pontos(ev), k = arco.zonas.find(k => dentro(k, p.x, p.y)); if (ev.type === 'pointerup' && o.k && (o.k === 'comeca' || k && k.k === o.k)) fazArco(o.k); return true;
}
 
const imagemDoNome = () => { const c = novo(LOGO.w, ALTO_NOME), era = q; q = c.getContext('2d'); pintaNome(LOGO.w / 2, 0, { fecha: 0, olha: 0 }); q = era; return c; };
return { soltaAbertura: () => { if (arco && arco.t === 'saiu') arco = null; }, abreConvite, imagemDoNome, zonaDaLista: () => zonaDaAula, tocaPapelDaLista, maoDaAula: () => aula && { id: aula.id, em: aula.mao, dobrado: dobrado(), lugar: zonaDaAula && zonaDaAula.vis }, maozinha, chamaDaLista, abreArco, passoArco, pintaArco, chaveArco, apertaArco, soltaArco, popArco, voltaDoArco, premiosNoQuarto, vestePremios, pintaLista, ondeLista, tocaLista, abasDaLoja, sobraDaLista, zeraLista, nomePassa, listaDe: () => abreLista(), abrePapel, abreAjustes, luzDoArco, vibra, nomeNaTela, antesDoFlagra, noQuartoAgora, papelDoArco: () => !Andar.fora() && !!(bilhete || bilhetes.length && !temPlaca() || brilho), naParede, pedeDaLista: () => daLista(abreLista(), contas()), papelAgora: () => bilhete ? lugarBilhete(bilhete) : aula && !semPapel() && aulaDaVez() ? lugarBilhete(aulaDaVez()) : null };
})();
