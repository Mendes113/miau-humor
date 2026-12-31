const busca = new URLSearchParams(location.search), $ = id => document.getElementById(id), GRAVAR = busca.has('gravar'), tela = $('tela'), g = tela.getContext('2d');
const novaTela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, cena = novaTela(1, 1), barra = novaTela(1, 1), qCena = cena.getContext('2d'), qBarra = barra.getContext('2d'); let q = qCena;
let semente = +busca.get('gravar') || 3; const sorte = GRAVAR ? () => { semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } : Math.random;
const quieto = matchMedia('(prefers-reduced-motion: reduce)'), ESC = '#2e2320', OSSO = '#eaeadb', AZUL = '#3a5262', VINHO = '#7b3f38', LUZ = '#f7d08a';
const { LUGARES, COMODOS_DE, somDe, jeitoDe } = LugaresCade, TOTAL = Object.keys(LUGARES).length, ELE = ATUAL.ela ? 'ela' : 'ele', CADE = `Cadê ${ELE}?`;

 
const CHAVE = 'cade:rajado'; let ficha; { let g0 = null; try { if (busca.get('zerar') === '1') localStorage.removeItem(CHAVE); g0 = JSON.parse(localStorage.getItem(CHAVE)); } catch { } ficha = Regras.novaFicha(g0, LUGARES); }
const guarda = () => { try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch { } };

 
 
const ALTURA = 282, FOLHA = [-265, 394]; let W = 130, H = 282, z = 1, Z = 1, d = 1, alto = 0, baixo = 0, OX = 0, OY = 0, postos = '', lupa = false, rola = 0, vai = null, solto = 0, arrastou = false, B1 = null;
const rolaMax = () => Math.max(0, ALTURA - H), prende = v => Math.max(0, Math.min(rolaMax(), v)), poeRola = v => { rola = prende(v); OY = H - ALTURA + (lupa ? Math.round(rola) : 0); };
 
 
let G = null; function naBarra(f) { if (!lupa) return f(); const era = [q, W, H, alto, baixo, z]; q = qBarra; [W, H, alto, baixo] = B1; if (G) z = G.z; f(); [q, W, H, alto, baixo, z] = era; }
function medir() {
  if (!innerWidth || !innerHeight) return; 
  d = window.devicePixelRatio || 1; const w = Math.round(innerWidth * d), h = Math.round(innerHeight * d); z = Math.max(1, w / h < .8 ? Math.min(Math.floor(h / 256), Math.floor(w / 129)) : Math.floor(h / 256)); if (w / z > 170 && innerHeight >= 500) z = Math.max(1, Math.min(z, Math.floor((h - ($('topo').offsetHeight + $('base').offsetHeight) * d) / 258))); 
  lupa = w / h >= .8 && innerHeight < 500; Z = lupa ? z * 2 : z; const mede1 = k => [Math.ceil(w / k), Math.ceil(h / k), Math.ceil($('topo').offsetHeight * d / k), Math.ceil($('base').offsetHeight * d / k)], meio = lupa && rolaMax() ? rola / rolaMax() : .5;
  tela.width = w; tela.height = h; tela.style.width = w / d + 'px'; tela.style.height = h / d + 'px'; [W, H, alto, baixo] = mede1(Z); G = lupa ? Deitado.mede(z, d) : null; B1 = G ? [G.W, G.H, G.alto, G.baixo] : mede1(z); cena.width = W; cena.height = H; barra.width = B1[0]; barra.height = B1[1]; vai = null; solto = 0; poeRola(meio * rolaMax()); OX = Math.round((W - 130) / 2); postos = '';
}
const R = (c, x, y, w, h) => { q.fillStyle = c; q.fillRect(x, y, w, h); }, RR = (c, x, y, w, h) => { R(c, x + 1, y, w - 2, h); R(c, x, y + 1, 1, h - 2); R(c, x + w - 1, y + 1, 1, h - 2); };
 
const ACENTO = { '\u0301': ['.#', '#.'], '\u0300': ['#.', '.#'], '\u0302': ['.#.', '#.#'], '\u0303': ['.#.#', '#.#.'] };
function letra(c) { const [b, ...ac] = c.normalize('NFD'), f = DADOS.fonte[ac.length && b === 'i' && ac[0] !== '\u0327' ? 'ı' : b] || DADOS.fonte['?']; return { f, w: f[0].length, ac, alto: b >= 'A' && b <= 'Z' }; }
const larg = c => c === ' ' ? 3 : letra(c).w + 1, mede = l => [...l].reduce((s, c) => s + larg(c), 0) - 1;
function letraEm(c, x, y, p = 1) {
  if (c === ' ') return; const l = letra(c), risca = (m, a, b) => m.forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') q.fillRect(a + i * p, b + j * p, p, p); }));
  risca(l.f, x, y); for (const a of l.ac) a === '\u0327' ? risca(['.#', '#.'], x + ((l.w >> 1) - 1) * p, y + 7 * p) : ACENTO[a] && risca(ACENTO[a], x + p * Math.max(0, Math.round((l.w - ACENTO[a][0].length) / 2)), y - (l.alto ? 3 : 1) * p);
}
const escreve = (s, x, y, cor, p = 1) => { q.fillStyle = cor; for (const c of s) { letraEm(c, x, y, p); x += larg(c) * p; } }, centro = (s, cx, y, cor, p = 1) => escreve(s, Math.round(cx - mede(s) * p / 2), y, cor, p);
function quebraLinha(frase, cabe) { const l = []; let a = ''; for (const w of frase.split(' ')) { if (a && mede(a + ' ' + w) > cabe) { l.push(a); a = w; } else a = a ? a + ' ' + w : w; } l.push(a); return Letra.semCurta(l, cabe, mede); }
if (ATUAL.rosto) DADOS.rosto = ATUAL.rosto; $('tela').setAttribute('aria-label', `Um cômodo da casa, com ${ATUAL.nome} em algum lugar`);
Deitado.pincel({ R: (...a) => R(...a), RR: (...a) => RR(...a), escreve: (...a) => escreve(...a), mede: s => mede(s), quebra: (...a) => quebraLinha(...a), transparente: a => { q.globalAlpha = a; } });
DADOS.fonte['+'] ||= ['.....', '.....', '..#..', '..#..', '#####', '..#..', '..#..']; 
const F = DADOS.rosto, rosto = {}; { const pinta = linhas => { const c = novaTela(F.larg, linhas.length), p = c.getContext('2d'); linhas.forEach((l, y) => [...l].forEach((v, x) => { if (v !== '.') { p.fillStyle = F.cor[v]; p.fillRect(x, y, 1, 1); } })); return c; }; for (const k in F.camadas) rosto[k] = pinta(F.camadas[k]); for (const e of ['desdem', 'susto']) for (const k in F[e] || {}) rosto[(e === 'susto' ? 'susto-' : '') + k] = pinta(F[e][k]); }
let fala = null; const SUSTO = 700; 
 
function diz(frase, susto) { const tempos = Sons.temposDe(frase).map(s => s * 1000); fala = { frase, tempos, t: susto ? -SUSTO : 0, fim: tempos.at(-1), boca: 0, troca: 0, piscar: 2600, soou: false }; $('lido').textContent = frase; }
function andaFala(ms) {
  const f = fala; if (!f) return; f.t += ms; if (f.t >= 0 && !f.soou) { f.soou = true; som('fala', f.frase); } const k = f.tempos.filter(s => s <= f.t).length, c = f.frase[k - 1];
  if (f.t >= f.fim || !k || '.?!,;:'.includes(c)) f.boca = 0; else if (f.t >= f.troca) { let b = [1, 2, 2, 1, 0, 2, 1][sorte() * 7 | 0]; if (b === f.boca) b = f.boca === 2 ? 1 : 2; f.boca = b; f.troca = f.t + 80 + sorte() * 50; }
}
const jaFala = f => !!f && f.t >= f.tempos[0]; 
 
function falaDoFim(y1, x0, w) { if (!jaFala(fala)) return; const u = quieto.matches ? 1 : Math.min(1, (fala.t - fala.tempos[0]) / 160); q.save(); q.beginPath(); q.rect(x0 - 4, 0, w + 8, y1 + 2); q.clip(); caixaFala(y1 + Math.round((1 - u) ** 2 * 12), x0, w); q.restore(); }
function caixaFala(y1, x0, w) {
  const f = fala; if (!f) return; const y0 = y1 - 54, m = x0 + F.larg; R(AZUL, x0, y0, w, 55); R(VINHO, x0, y1 + 1, w, 1); R(OSSO, m + 1, y0 + 1, x0 + w - m - 1, 53); R('#a9bcc0', x0, y0 + 1, m - x0, 53); R('#ccd8d2', x0, y0 + 1, m - x0, 3); if (w < W) { R(AZUL, x0, y0, 1, 55); R(AZUL, x0 + w - 1, y0, 1, 55); }
  const e = f.t - f.piscar, S = f.t < 0 && rosto['susto-cabeca'] ? 'susto-' : '', u = S ? f.t + SUSTO : 999, pula = quieto.matches ? 0 : u < 140 ? 2 : u < 220 ? 1 : 0, olhos = S || e < 0 ? 1 : e < 80 ? 2 : e < 200 ? 3 : e < 290 ? 2 : (f.piscar = f.t + 2400 + sorte() * 2600, 1);
  for (const c of [S && rosto['susto-pescoco'], rosto[S + 'orelha-esquerda-1'], rosto[S + 'orelha-direita-1'], rosto[S + 'cabeca'], rosto[f.boca ? `boca-2-${f.boca === 1 ? 'meio' : 'aberta'}` : 'boca-fechada'], rosto[S + 'olhos-' + olhos]]) if (c) q.drawImage(c, x0, y1 - F.alt - pula);
  const linhas = quebraLinha(f.frase, x0 + w - m - 7), n = f.tempos.filter(s => s <= f.t).length; let y = y0 + Math.round((55 - (linhas.length * 12 - 5)) / 2) + 1, i = 0; q.fillStyle = ESC; for (const l of linhas) { let x = m + 4; for (const c of l) { if (i++ >= n) return; letraEm(c, x, y); x += larg(c); } i++; y += 12; }
}
const img = {}, figuraDe = (n, vez = 0) => img[n] ? Promise.resolve() : new Promise((ok, no) => { const i = new Image(); i.onload = () => { img[n] = i; ok(); }; i.onerror = no; i.src = 'comodos/' + n + '.png?v=' + VERSAO + (vez ? '.' + vez : ''); }).catch(e => { if (vez === 4) throw e; return new Promise(r => setTimeout(r, 200 * 2 ** vez)).then(() => figuraDe(n, vez + 1)); });
function desenhada(l, cor) { const c = novaTela(l[0].length, l.length), p = c.getContext('2d'); l.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { p.fillStyle = cor[v]; p.fillRect(i, j, 1, 1); } })); return c; }

 
const GATO = { G: ATUAL.gato || GATOS.rajado, d: (ATUAL.gato && ATUAL.gato.id) || 'rajado', branco: GatoAtual.qual().r?.branco || 0 }, inteiros = {}; Pulo.poe(GATO.G, GatoAtual.qual().r?.desenho || GATO.d);
function inteiro(n) { const k = n + hora; if (inteiros[k]) return inteiros[k]; const f = GATO.G.quadros[n], m = new Map(); f.linhas.forEach((l, y) => [...l].forEach((c, x) => { if (c !== '.') m.set(x + ',' + y, [f.x - 70 + x, f.y - 235 + y, c]); })); return inteiros[k] = CenaCade.pintaPedaco({ m }, GATO.G, hora); } 
 
const EFEITOS = ['pano', 'toc', 'folha', 'louca', 'gota', 'pato', 'achou', 'nivel'], caderno = []; let manual = 0;
function som(nome, o) { if (GRAVAR) { caderno.push([manual, nome, o]); return; } if (nome === 'fala') Sons.fala(o, { gato: ATUAL.voz, cara: 'desdem' }); else if (nome === 'ronrona') Sons.ronrona(!!o, o ? { gato: ATUAL.voz, ...o } : { sai: .5 }); else Sons.toca(nome, o); }
const FASE = window.Fase?.atual || null; 
if (FASE) Fase.pincel({ R: (...a) => R(...a), RR: (...a) => RR(...a), escreve: (...a) => escreve(...a), mede: s => mede(s), quebra: (...a) => quebraLinha(...a), transparente: a => { q.globalAlpha = a; }, som: () => som('nivel') }); if (!GRAVAR) window.Fim?.pincel({ R: (...a) => R(...a), escreve: (...a) => escreve(...a), mede: s => mede(s) });
let feito = { erros: 0, ajudas: 0 }; 
 
let modo = 'abre', hora = 'dia', lista = [], n = 0, palcos = [], P = null, visto = null, novos = [], t = 0, tModo = 0, tSala = 0, parado = 0, erros = 0, mexe = {}, pecas = [], aviso = null, ajuda = null, ronronando = false, ultimas = [], tFim = 0;
const entre = (a, b) => a + (b - a) * sorte(), outra = l => { const pode = l.filter(s => !ultimas.includes(s)), s = (pode.length ? pode : l)[sorte() * (pode.length || l.length) | 0]; ultimas = [...ultimas, s].slice(-5); return s; };
const JEITO = FASE?.ajuste.jeito || ''; 
function palcoDe(i, luz) { if (palcos[i]) return palcos[i]; const id = lista[i], c = LUGARES[id].comodo; const p = Palco({ comodo: c, hora, gato: GATO, id, iscas: iscasDe[i], folha: img[c], luz, xMin: Math.max(FOLHA[0], -OX - 2), xMax: Math.min(FOLHA[1], W - OX + 2) }); p.v = p.visto(); return palcos[i] = p; }
let iscasDe = [];
function sorteiaPartida() {
  feito = { erros: 0, ajudas: 0 }; if (FASE) Fase.fim = null;
  hora = CenaCade.HORAS.includes(busca.get('hora')) ? busca.get('hora') : CenaCade.HORAS[Regras.horaDe(ficha)]; lista = Regras.sorteia(ficha, LUGARES, sorte); const quer = busca.get('lugar'); if (FASE) { hora = FASE.ajuste.hora; lista = Regras.sorteiaFase(FASE.ajuste, LUGARES, sorte); } else if (Object.hasOwn(LUGARES, quer || '')) lista = [quer, ...lista.filter(k => LUGARES[k].comodo !== LUGARES[quer].comodo)];
  iscasDe = lista.map(k => JEITO === 'sosias' ? COMODOS_DE[LUGARES[k].comodo].iscas.filter(i => i[1] !== k) : Regras.iscas(COMODOS_DE[LUGARES[k].comodo].iscas, k, sorte)); palcos = []; n = 0; novos = []; P = null;
}
const muda = m => { modo = m; tModo = 0; postos = ''; };
async function abre() { sorteiaPartida(); await figuraDe(LUGARES[lista[0]].comodo); P = palcoDe(0); muda('abre'); fala = null; aviso = null; $('lido').textContent = FASE ? `${Fase.titulo}. ${FASE.meta} Toque para começar.` : `${CADE} Toque para começar.`; for (const k of lista) figuraDe(LUGARES[k].comodo).catch(() => { }); }
async function entraNo(i) {
  const c = LUGARES[lista[i]].comodo; if (!img[c]) { muda('espera'); try { await figuraDe(c); } catch { return location.reload(); } }
  n = i; P = palcoDe(i); visto = P.v.q; muda('entra'); vai = null; solto = 0; poeRola(rolaMax() / 2); tSala = parado = erros = 0; mexe = {}; pecas = []; fala = null; aviso = null; ajuda = Regras.ajuda(0, 0); $('lido').textContent = `${COMODOS_DE[c].nome}. ${CADE}`;
}
async function comeca() { if (modo === 'abre') { Sons.liga(); if (!GRAVAR) Sons.musica(true, { volume: .5 }); else caderno.push([manual, 'musica', { volume: .5 }]); entraNo(0); } else if (modo === 'fim' && tFim > 320) { muda('espera'); fala = null; sorteiaPartida(); await figuraDe(LUGARES[lista[0]].comodo); entraNo(0); } }
const calaRonrom = () => { if (ronronando) { ronronando = false; som('ronrona', null); } }, ladoDele = () => Math.max(-1, Math.min(1, ((visto[0] + visto[2]) / 2 + OX) / W * 2 - 1));
const CORES = { pano: ['#eadfc8', '#cdbfa4'], folha: ['#6d9a68', '#4b7a55', '#93b97c'], louca: ['#ffffff', '#d9e6e4'], gota: ['#a8d8ea', '#d8f0f6'], pato: ['#f2c94c', '#fff0b8'], toc: ['#d9c8ac', '#b8a487'] };
function solta(x, y, tipo, k = 7) { for (let i = 0; i < k; i++) pecas.push({ x: x + entre(-4, 4), y: y + entre(-3, 3), vx: entre(-22, 22), vy: tipo === 'gota' ? entre(5, 20) : entre(-34, -8), g: tipo === 'folha' ? 40 : 110, t: 0, vida: entre(.35, .8), cor: CORES[tipo][i % CORES[tipo].length], l: 1 + (sorte() * 2 | 0) }); }
const comenta = (s, cor = OSSO) => { aviso = { s, cor, t: 0, dura: 1.3 + s.length * .045 }; $('lido').textContent = s; };
 
function toque(px, py) {
  if (modo === 'achou') { if (tModo > 1.1) segue(); return; } if (modo !== 'procura') return; const x = px * d / Z - OX, y = py * d / Z - OY; parado = 0; const s0 = setaEm(px * d / Z, py * d / Z); if (s0) { arrastou = true; vai = prende(rola + s0 * H * .6); return; }
  if (Regras.acertou(Regras.alvo(visto, Z / d), x, y)) return achou();
  const c = P.em(x, y), s = somDe[c] || 'toc', isca = P.iscas.find(i => i[0] === c), quente = Regras.temperatura(visto, x, y); erros++; feito.erros++; mexe[c] = { t: 0, virada: !!mexe[c] && !mexe[c].virada }; som(s, { lado: Math.max(-1, Math.min(1, (x + OX) / W * 2 - 1)) * .6 }); solta(x, y, s, c === 'fundo' ? 4 : 7);
  if (JEITO === 'muda') { mudaDeLugar(); return comenta(isca ? isca[3] + ' E eu mudei.' : outra(Regras.MUDEI)); }
  comenta(isca ? isca[3] : outra(Regras.LONGE[quente]), isca ? OSSO : { frio: '#bfe0ee', morno: '#f3ddb0', quente: '#ffb98a' }[quente]);
}
function mudaDeLugar() { 
  const { luz, ajudou } = P; solta((visto[0] + visto[2]) / 2, (visto[1] + visto[3]) / 2, 'pano', 9); calaRonrom(); lista[n] = Regras.outroLugar(lista[n], LUGARES, iscasDe[n], sorte); palcos[n] = null; P = palcoDe(n, luz); P.ajudou = ajudou; visto = P.v.q;
}
function achou() {
  const id = lista[n], novo = !ficha.achados[id]; calaRonrom(); ficha.achados[id] = (ficha.achados[id] || 0) + 1; ficha.ultimos = [...ficha.ultimos.filter(k => k !== id), id].slice(-Regras.NUMEROS.memoria); if (novo) novos.push(id); guarda();
  muda('achou'); aviso = null; som('achou'); solta((visto[0] + visto[2]) / 2, (visto[1] + visto[3]) / 2, 'pano', 12); P.novo = novo; P.frase = outra(novo && sorte() < .35 ? Regras.FALAS_NOVO : Regras.FALAS);
}
function segue() { if (modo !== 'achou') return; muda('sai'); }
const resultado = () => ({ achou: lista.length, ...feito });
function acaba() { muda('fim'); if (FASE) Fase.termina(resultado()); tFim = 0; fala = null; calaRonrom(); ficha.partidas++; guarda(); window.Fim?.fecha('cade'); const l = lista.map(k => LUGARES[k].nome).join('; '); $('lido').textContent = `Achou os cinco. ${Regras.quantos(ficha)} de ${TOTAL} esconderijos. ${l}.${FASE ? Fase.lido() : ''}${window.Fim?.lido() || ''}`; minis = null; fimFalou = false; }
let fimFalou = false, minis = null; const PULO = .3; 
function anda(ms) {
  andaFala(ms); const dt = Math.min(.05, ms / 1000); t += dt; tModo += dt; for (const p of pecas) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; } pecas = pecas.filter(p => p.t < p.vida); for (const k in mexe) mexe[k].t += dt; if (aviso && (aviso.t += dt) > aviso.dura) aviso = null;
  if (lupa) {
    if (vai !== null) { poeRola(quieto.matches ? vai : rola + (vai - rola) * Math.min(1, dt * 7)); if (Math.abs(vai - rola) < .6) { poeRola(vai); vai = null; } } else if (solto && !dedo) { poeRola(rola + solto * dt); solto *= Math.exp(-dt * 6); if (Math.abs(solto) < 4 || quieto.matches) solto = 0; }
    if (modo === 'procura' && ajuda.clarao && fora() && !dedo && parado > 1.5 && vai === null) vai = prende(H * .55 - (visto[1] + visto[3]) / 2 + ALTURA - H); 
  }
  if (modo === 'entra' && tModo > .55) muda('procura');
  if (modo === 'procura') {
    tSala += dt; parado += dt; ajuda = Regras.ajuda(tSala, parado); if (ajuda.ronrona && !ronronando) { ronronando = true; if (!P.ajudou) { P.ajudou = true; feito.ajudas++; } const l = ladoDele(); som('ronrona', { lado: Math.abs(l) < .15 ? 0 : Math.sign(l) * Math.max(.55, Math.abs(l)), volume: .9 }); }
  }
  if (modo === 'achou' && !fala && tModo > PULO + .34) diz(P.frase, true);
  if (modo === 'achou' && P.adiante !== n && tModo > 1.6 && n + 1 < lista.length && img[LUGARES[lista[n + 1]].comodo]) { P.adiante = n; palcoDe(n + 1); } 
  if (modo === 'sai' && tModo > .3) { if (n + 1 < lista.length) entraNo(n + 1); else acaba(); }
  if (modo === 'fim') { tFim += ms; if (!fimFalou && tFim > Math.max(900, FASE ? Fase.contou() : 0)) { fimFalou = true; if (novos.length) som('nivel'); diz(Regras.quantos(ficha) === TOTAL ? Regras.FALA_TODOS : outra(Regras.FALAS_FIM)); } }
}

 
const MARCA = desenhada(['.k..k.', 'kwkkwk', 'kwkkwk', '.kwwk.', 'kwwwwk', 'kwwwwk', '.kkkk.'], { k: ESC, w: '#fff3d6' });
function comodo(op) {
  P.desenha(q, OX, OY, op); for (let y = OY - 4; y > -4; y -= 4) q.drawImage(cena, 0, OY, W, 4, 0, y, W, 4); 
  const e = OX + FOLHA[0], f = OX + FOLHA[1] + 1; if (e > 0) q.drawImage(cena, e, 0, 1, H, 0, 0, e, H); if (f < W) q.drawImage(cena, f - 1, 0, 1, H, f, 0, W - f, H);
}
function jeitoAgora() { 
  if (modo === 'achou') return Math.floor(tModo / .06) % 2 && !quieto.matches ? 'mexe' : 'parado'; if (modo === 'procura' && ajuda.mexe) { const u = tSala % 2.4; if (u < .22 || u > .4 && u < .62) return 'mexe'; } return t % 3.7 < .14 ? 'pisca' : 'parado';
}
function rastro() { 
  const n0 = 7, cx = (visto[0] + visto[2]) / 2, cy = (visto[1] + visto[3]) / 2, dx = cx < 65 ? 1 : -1, de = [cx + dx * 46, Math.min(276, cy > 200 ? 276 : 270)], dist = Math.hypot(cx - de[0], cy - de[1]), ate = Math.max(.3, 1 - 20 / dist), m = Math.max(2, Math.min(n0, Math.round(dist * ate / 17)));
  for (let i = 0; i < m; i++) { const u = i / (m - 1 || 1), a = Math.max(0, Math.min(1, ajuda.rastro * m - i)); if (!a) continue; const w = u * ate, px = de[0] + (cx - de[0]) * w ** 1.25, py = de[1] + (cy - de[1]) * w; q.globalAlpha = a * .8; q.drawImage(MARCA, Math.round(OX + px - 3 + (i % 2 ? 3 : -3)), Math.round(OY + py - 3)); } q.globalAlpha = 1;
}
const fora = () => { const y = (visto[1] + visto[3]) / 2 + OY; return !lupa ? 0 : y < alto + (G ? 20 : 12) ? -1 : y > H - baixo - 3 ? 1 : 0; }; 
function rrr() { 
  const l = ladoDele(), f = fora(), fase = tSala % 3, a = quieto.matches ? .9 : Math.min(1, fase * 2, (2.6 - fase) * 2); if (a <= 0) return; const s = 'rrrr', w = mede(s) + 8 + (f ? 8 : 0);
  let x = l < 0 ? Math.max(3, OX - 34) : Math.min(W - w - 3, OX + 134), y; if (f) { x = Math.max(3, Math.min(W - w - 3, Math.round((visto[0] + visto[2]) / 2 + OX - w / 2))); y = f < 0 ? alto + 15 + (aviso ? 11 * quebraLinha(aviso.s, 112).length + 8 : 0) : H - baixo - 14; } else { const em = x + w + 3 > visto[0] + OX && x - 3 < visto[2] + OX; y = Math.max(aviso ? alto + (lupa ? 11 : 23) + 11 * quebraLinha(aviso.s, 112).length + 11 : alto + (lupa ? 15 : 46), Math.min(H - baixo - 14, (em ? visto[3] + 9 : Math.round((visto[1] + visto[3]) / 2)) + OY)); }
  q.globalAlpha = a * .85; RR(ESC, x, y - 4, w, 15); q.globalAlpha = a; q.fillStyle = LUZ; let X = x + 4; [...s].forEach((c, i) => { letraEm(c, X, y + (quieto.matches ? 0 : Math.round(Math.sin(t * 16 + i * 1.7) * .8))); X += larg(c); }); if (f) seta(X + 2, y + 2, f, LUZ); q.globalAlpha = 1;
}
const seta = (x, y, f, cor) => { q.fillStyle = cor; for (let i = 0; i < 3; i++) q.fillRect(x + (f < 0 ? 2 - i : i), y + i, f < 0 ? 1 + 2 * i : 5 - 2 * i, 1); };
 
const SETAS = () => [[-1, rola < rolaMax() - 1, alto + (G ? 27 : 14)], [1, rola > 1, H - baixo - 21]], setaX = () => W - 34;
function setaEm(x, y) { if (!lupa) return 0; const m = 22 * d / Z, a = SETAS().find(([f, ha, sy]) => ha && Math.abs(x - setaX() - 7) <= m && Math.abs(y - sy - 7) <= m); return a ? -a[0] : 0; }
function setas() { for (const [f, ha, sy] of SETAS()) { if (!ha) continue; const b = arrastou || quieto.matches ? 0 : Math.round(Math.max(0, Math.sin(t * 5)) * 2) * f; q.globalAlpha = .78; RR(ESC, setaX(), sy + b, 15, 14); q.globalAlpha = 1; seta(setaX() + 5, sy + b + 5, f, OSSO); } }
function clarao() { const a = Regras.alvo(visto, Z / d), cx = (a[0] + a[2]) / 2 + OX, cy = (a[1] + a[3]) / 2 + OY, r = Math.max(a[2] - a[0], a[3] - a[1]) / 2 + 1 + (quieto.matches ? 0 : Math.round(Math.sin(t * 4))); q.fillStyle = LUZ; const m = Math.round(r * 1.6); for (let i = 0; i < m; i++) { const u = i / m * Math.PI * 2; q.fillRect(Math.round(cx + Math.cos(u) * r), Math.round(cy + Math.sin(u) * r), 2, 2); } }
const placa = (s, cx, y, cor = OSSO, p = 1) => { const w = mede(s) * p + 8; q.globalAlpha = .8; RR(ESC, Math.round(cx - w / 2), y - 4, w, 7 * p + 8); q.globalAlpha = 1; centro(s, cx, y, cor, p); };
function balao(s, y, cor) { const l = quebraLinha(s, 112), w = Math.max(...l.map(mede)) + 10, M = Math.round(W / 2); q.globalAlpha = .84; RR(ESC, M - (w >> 1), y, w, l.length * 11 + 5); q.globalAlpha = 1; l.forEach((v, i) => centro(v, M, y + 5 + i * 11, cor)); }
function mostra() {
  if (lupa) qBarra.clearRect(0, 0, barra.width, barra.height); q.imageSmoothingEnabled = false; const M = Math.round(W / 2), saiu = modo === 'achou' && tModo >= PULO || modo === 'sai' || modo === 'fim';
  if (!P) return; comodo({ jeito: jeitoAgora(), sem: modo === 'abre' || saiu || JEITO === 'escuro' && modo !== 'achou' || JEITO === 'espia' && (modo === 'entra' || modo === 'procura' && !Regras.espiando(tSala, ajuda)), mexe: quieto.matches ? Object.fromEntries(Object.entries(mexe).map(([k, m]) => [k, m.t < .35 ? { t: 0, virada: m.virada, calmo: true } : m])) : mexe });
  if (JEITO === 'escuro' && (modo === 'abre' || modo === 'entra' || modo === 'procura')) { q.globalAlpha = .74; R('#0b0912', 0, 0, W, H); q.globalAlpha = 1; if (modo !== 'abre') { const o = P.olhos(jeitoAgora()); q.drawImage(o.c, OX + o.x, OY + o.y); } } 
  for (const p of pecas) if (!quieto.matches || p.t < .3) R(p.cor, Math.round(p.x) + OX, Math.round(p.y) + OY, p.l, p.l);
  if (modo === 'procura') { if (ajuda.rastro) rastro(); if (ajuda.ronrona) rrr(); if (ajuda.clarao) clarao(); if (lupa) setas(); }
  if (modo === 'achou' || modo === 'sai') {
    if (saiu) { 
      const u = modo === 'sai' ? 1 : Math.min(1, (tModo - PULO) / .2); q.globalAlpha = .28 * u; R('#1a0f12', 0, 0, W, H); q.globalAlpha = 1; const y1 = H - baixo - 3, pe = lupa ? y1 : y1 - 57, C = W > 170 ? 130 : W, x0 = lupa ? M - 44 : W > 170 ? M - 65 : 0, x0_ = (visto[0] + visto[2]) / 2 + OX, G0 = lupa ? x0 - 26 : x0 + F.larg + Math.round((C - F.larg) / 2) + 4, lado_ = G0 < x0_ && !quieto.matches && GATO.G.quadros['pulo-sobe-1-e'] && GATO.G.quadros['sentado-111-e'] ? '-e' : '', G = G0 - (lado_ && lupa ? 6 : 0); 
      const salto = modo === 'achou' && !quieto.matches ? Math.min(1, (tModo - PULO) / .26) : 1, v = modo === 'achou' ? tModo - PULO - (quieto.matches ? 0 : .26) : 9; if (salto < 1) { 
        const y0_ = (visto[1] + visto[3]) / 2 + OY + 24, sX = Math.round(x0_ + (G - x0_) * salto), sY = Math.round(y0_ + (pe - y0_) * salto - 34 * Math.sin(salto * Math.PI)), p_ = salto < .5 ? 'pulo-sobe-1' : 'pulo-desce-1', s_ = inteiro(p_ + lado_); q.drawImage(s_.c, sX + s_.x, sY + s_.y); } else {
      q.globalAlpha = .35; R('#1a0f12', G - 19, pe - 1, 38, 3);  q.globalAlpha = 1;
      const k = v < .14 ? 'sentado-131' : v < .8 ? 'sentado-111' : `sentado-${1 + Math.floor(t / 1.2) % 2}${t % 3.7 < .14 ? 3 : 1}${1 + Math.floor(t / .8) % 3}`, f = inteiro((GATO.G.quadros[k] ? k : 'sentado-111') + lado_); q.drawImage(f.c, G + f.x, pe + f.y); } if (fala) caixaFala(y1, x0, C);
      if (P.novo && v > .5) placa(`Novo! ${Regras.quantos(ficha)} de ${TOTAL}`, M, alto + (lupa ? 16 : 30), LUZ); if (fala && fala.t > fala.fim + 300 && Math.floor(t * 1.6) % 2) q.drawImage(SEGUE, x0 + C - 11, y1 - 7);
    } else { const s = '!', y = Math.max(alto + (lupa ? 14 : 24), visto[1] + OY - 16); placa(s, Math.max(8, Math.min(W - 8, Math.round((visto[0] + visto[2]) / 2) + OX)), y, LUZ); }
  }
  if (modo === 'abre') { q.globalAlpha = .3; R('#1a0f12', 0, 0, W, H); q.globalAlpha = 1; naBarra(() => { const M = Math.round(W / 2); if (G) { if (FASE) Fase.abertura(0, 0, '', G); else { Letra.gato = ATUAL.gato?.cor; Letra.nome(q, 'cade', G.esq[2], alto + 44, LUZ, CADE); } if (!FASE || !ficha.partidas) Deitado.dica(G, `Ache um pedaço ${ATUAL.ela ? 'dela' : 'dele'} e toque. Arraste para olhar o cômodo todo.`); Deitado.convite(G); return; } if (FASE) Fase.abertura(M, alto + 34, ficha.partidas ? '' : `${ATUAL.nome} sumiu. Ache um pedaço ${ATUAL.ela ? 'dela' : 'dele'} e toque. ${lupa ? 'Arraste para olhar o cômodo todo.' : ''}`.trim()); else { Letra.gato = ATUAL.gato?.cor; Letra.nome(q, 'cade', M, alto + 40, LUZ, CADE); balao(`${ATUAL.nome} sumiu em algum lugar da casa. Ache um pedaço ${ATUAL.ela ? 'dela' : 'dele'} e toque. ${lupa ? 'Arraste para olhar o cômodo todo.' : 'Sem pressa.'}`, alto + 64, OSSO); } const s = 'Toque para começar', w = mede(s) + 16, yy = H - baixo - 27; RR(AZUL, M - (w >> 1), yy, w, 20); RR(VINHO, M - (w >> 1) + 1, yy + 1, w - 2, 18); centro(s, M, yy + 6, OSSO); }); }
  const escuro = modo === 'entra' ? Math.max(0, 1 - Math.max(0, tModo - .25) / .3) : modo === 'sai' ? Math.min(1, tModo / .25) : modo === 'espera' ? 1 : 0; if (escuro) { q.globalAlpha = escuro; R(ESC, 0, 0, W, H); q.globalAlpha = 1; if (modo === 'entra') { const e = Math.min(1, escuro * 1.5); naBarra(() => { q.globalAlpha = lupa ? e : 1; Letra.centro(q, COMODOS_DE[P.comodo].nome, Math.round(W / 2), (H >> 1) - 8, LUZ); q.globalAlpha = 1; }); } }
  if (modo === 'fim') desenhaFim(); else if (aviso && modo === 'procura') balao(aviso.s, alto + (lupa ? 11 : 23), aviso.cor);
  naBarra(hud); if (window.dedoDe) { const [x, y, a] = dedoDe; q.globalAlpha = a ? .85 : .35; q.fillStyle = '#fff'; q.beginPath(); q.arc(x, y, a ? 6 : 5, 0, 7); q.fill(); q.globalAlpha = 1; } if (!lupa) window.Toque?.pinta(q); g.imageSmoothingEnabled = false; g.drawImage(cena, 0, 0, W * Z, H * Z); if (lupa) { const b = G ? G.z : z; g.drawImage(barra, 0, 0, barra.width * b, barra.height * b); } naBarra(poeBotoes);
}
const SEGUE = desenhada(['kkkkk', '.kkk.', '..k..'], { k: VINHO });
const SETA = ['...k.....', '..kk.....', '.kkkkkkkk', 'kkkkkkkkk', '.kkkkkkkk', '..kk.....', '...k.....'], ALTO = ['....k....', '...kk.k..', '.kkkk..k.', '.kkkk.k.k', '.kkkk..k.', '...kk.k..', '....k....'], MUDO = ['....k....', '...kk....', '.kkkk.k.k', '.kkkk..k.', '.kkkk.k.k', '...kk....', '....k....'];
let areas = {};
function hud() {
  const fim = G && modo === 'fim' && Deitado.fim(G, altoFim()), x = fim ? fim.xv : G ? G.E : Math.round((W - 124) / 2), xs = fim ? fim.xs : G ? G.D - 17 : x + 107, y = alto + 3, so = G && FASE && (modo === 'abre' || modo === 'espera'), xc = G ? x : x + 20, yc = G ? y + 18 : y, wc = G ? Math.min(84, G.M - 63 - x) : 84; q.globalAlpha = .78; RR(ESC, x, y, 17, 15); RR(ESC, xs, y, 17, 15); if (modo !== 'fim' && !so) RR(ESC, xc, yc, wc, 15); q.globalAlpha = 1; 
  if (so) ; else if (FASE && modo !== 'fim') { const achou = modo === 'abre' || modo === 'espera' ? 0 : n + (modo === 'achou' || modo === 'sai' ? 1 : 0), e = feito.erros; Fase.contador(xc, yc + 1, wc, { achou, ...feito }, null, e && achou < lista.length ? `${achou} de ${lista.length}, ${e} ${e > 1 ? 'erros' : 'erro'}` : ''); } 
  else if (modo === 'abre' || modo === 'espera') centro(`${Regras.quantos(ficha)} de ${TOTAL}`, xc + (wc >> 1), yc + 4, OSSO); else if (modo !== 'fim') { const s = `${G ? '' : CADE + ' '}${n + 1} de ${lista.length}`; centro(s, xc + (wc >> 1), yc + 4, OSSO); }
  q.fillStyle = OSSO; SETA.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(x + 4 + i, y + 4 + j, 1, 1); })); areas.volta = [x, y, 17, 15]; (GRAVAR ? ALTO : Aparelho.icone(ALTO, MUDO, 5)).forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.fillRect(xs + 4 + i, y + 4 + j, 1, 1); })); areas.som = [xs, y, 17, 15];
}
function fazMinis() { return lista.map((k, i) => { const p = palcoDe(i), v = p.v.q, c = novaTela(36, 30), cx = Math.round((v[0] + v[2]) / 2), cy = Math.round((v[1] + v[3]) / 2), x = Math.max(cx - 18, -OX), y = Math.min(cy - (novos.includes(k) ? 11 : 15), 252); p.desenha(c.getContext('2d'), -Math.min(x, W - OX - 36), -y); return c; }); }
 
function fimDaFase() { const l = Fase.painel({ W, H, alto, baixo, G, orelha: F.alt, toque: Math.ceil(44 * d / z), ms: tFim, quieto: quieto.matches, recorde: null, nivel: null }); falaDoFim(l.yF, l.xF, l.larg); Object.assign(areas, l.areas); B.quarto.setAttribute('aria-label', Fase.segundo().join(' ')); }
function desenhaFim() { if (FASE) return naBarra(fimDaFase); if (!lupa) return fimEm(); if (W < 262) return naBarra(fimEm); fimEm(true); }
const altoFim = () => 103 + (window.Fim?.alto() || 0);
function fimEm(lado) {
  minis ||= fazMinis(); const A = altoFim(); const u = Math.min(1, tFim / 300), x = lado ? Math.round(W / 2) - 129 : Math.round((W - 124) / 2), util = H - alto - baixo, y = lado ? alto + Math.max(3, Math.round((util - A) / 2)) : alto + 19 + Math.round(Math.max(0, util - 117 - A) * .4) + (quieto.matches ? 0 : Math.round((1 - u) ** 3 * 50)); q.globalAlpha = .5 * u; R(ESC, 0, 0, W, H); q.globalAlpha = 1; RR(OSSO, x, y, 124, A); R(VINHO, x + 1, y + A, 122, 1); centro(ATUAL.ela ? 'Achada, cinco vezes' : 'Achado, cinco vezes', x + 62, y + 5, VINHO);
  minis.forEach((c, i) => { const a = i < 3 ? x + 4 + i * 40 : x + 24 + (i - 3) * 40, b = i < 3 ? y + 15 : y + 48; if (tFim < 200 + i * 110) return; R(novos.includes(lista[i]) ? VINHO : AZUL, a - 1, b - 1, 38, 32); q.drawImage(c, a, b); if (novos.includes(lista[i])) { const m = mede('novo'); R(VINHO, a + 33 - m, b + 20, m + 4, 11); escreve('novo', a + 35 - m, b + 22, OSSO); } });
  const k = Regras.quantos(ficha), yb = y + 82;
   R('#cfc9b4', x + 7, yb, 110, 5); R(VINHO, x + 7, yb, Math.round(110 * k / TOTAL * Math.min(1, tFim / 900)), 5); centro(`${k} de ${TOTAL} esconderijos`, x + 62, yb + 9, ESC); window.Fim?.faixa(x, y + A - Fim.alto(), 124, tFim);
  const yF = y + A + 4 + F.alt, C = W > 170 ? 130 : W; if (lado) { const y1 = y + 77, k = G ? 1 : Z / z; falaDoFim(y1, x + 129, 130); return naBarra(() => botoesFim(Math.round((x + 129 + 65) * k) - 62, (y1 + 5) * k)); }
  falaDoFim(yF, W > 170 ? x - 3 : 0, C); botoesFim(x, yF + 4);
}
function botoesFim(x, yB) {
  [['novo', ['De novo'], true], ['quarto', ['Voltar ao', 'quarto'], false]].map(([k, l, forte]) => [k, l, ...(forte ? [VINHO, OSSO] : [OSSO, ESC])]).forEach(([k, l, c, tt], i) => { const a = x + i * 63; RR(AZUL, a, yB, 61, 24); RR(c, a + 1, yB + 1, 59, 22); l.forEach((s, j) => centro(s, a + 30, yB + (l.length === 1 ? 8 : 3 + j * 10), tt)); areas[k] = [a, yB, 61, 24]; });
}

 
let dedo = null;
 
let quemAbre = null;
addEventListener('pointerdown', e => { if (e.button > 0 || e.target.closest?.('button')) return; e.preventDefault(); if (modo === 'abre') { quemAbre ??= e.pointerId; return; } if (!lupa) return toque(e.clientX, e.clientY); if (dedo) return; dedo = { id: e.pointerId, y0: e.clientY, x0: e.clientX, rola, y: e.clientY, t: performance.now(), v: 0, anda: false }; vai = null; solto = 0; });
 
addEventListener('pointermove', e => { if (!dedo || e.pointerId !== dedo.id) return; const dy = e.clientY - dedo.y0; if (!dedo.anda && Math.hypot(dy, e.clientX - dedo.x0) > 8) { dedo.anda = true; dedo.y0 += Math.sign(dy) * Math.min(8, Math.abs(dy)); } if (!dedo.anda || modo !== 'procura') return; parado = 0; arrastou = true; const n = performance.now(), v = (e.clientY - dedo.y) / Math.max(1, n - dedo.t) * 1000 * d / Z; dedo.v = dedo.v * .4 + v * .6; dedo.y = e.clientY; dedo.t = n; poeRola(dedo.rola + (e.clientY - dedo.y0) * d / Z); });
addEventListener('pointerup', e => { if (!dedo || e.pointerId !== dedo.id) return; const era = dedo; dedo = null; if (!era.anda) toque(e.clientX, e.clientY); else if (performance.now() - era.t < 80) solto = Math.max(-500, Math.min(500, era.v)); }); addEventListener('pointercancel', () => { dedo = null; });
addEventListener('wheel', e => { if (lupa && modo === 'procura') { parado = 0; arrastou = true; vai = null; poeRola(rola - e.deltaY * d / Z); } }, { passive: true }); const comecou = e => { if (e.pointerId !== quemAbre) return; quemAbre = null; if (e.type === 'pointerup' && modo === 'abre' && !e.target.closest?.('button')) comeca(); }; addEventListener('pointerup', comecou); addEventListener('pointercancel', comecou); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if (lupa && modo === 'procura' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { arrastou = true; parado = 0; vai = prende((vai ?? rola) + (e.key === 'ArrowUp' ? 40 : -40)); return; } if (e.repeat || e.target.closest?.('button') || ![' ', 'Enter'].includes(e.key)) return; if (modo === 'abre') comeca(); else if (modo === 'achou' && tModo > 1.1) segue(); });
 
const B = {}; function faz(k, nome, f) { const b = B[k] = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', nome); b.onclick = f; b.addEventListener('pointerdown', () => window.Toque?.aperta(areas[k])); $('botoes').append(b); }
const proQuarto = () => window.Passagem ? Passagem.vai('../../jogo/') : location.href = '../../jogo/', adiante = () => { if (!(FASE && modo === 'fim' && Fase.vai())) proQuarto(); }; 
faz('volta', 'Voltar ao quarto', proQuarto); faz('som', 'Som', () => { if (!Aparelho.soLiga()) Sons.mudo(!Sons.mudo()); postos = ''; }); faz('novo', 'De novo', () => comeca()); faz('quarto', 'Voltar ao quarto', adiante);
function poeBotoes() {
  const k = [modo, W, H, z, modo === 'fim' && tFim > 320, String(areas.novo), lupa].join(); if (k === postos) return; postos = k;
  for (const n in B) { const a = areas[n], fora = !a || (n === 'novo' || n === 'quarto') && (modo !== 'fim' || tFim < 320); B[n].hidden = fora; if (fora) continue; const min = Math.ceil(44 * d / z), sobra = Math.max(0, min - a[3] - 3), lado = Math.max(0, Math.ceil((min - a[2]) / 2)), cima = Math.min(3, a[1]), base = n === 'novo' || n === 'quarto' ? Math.min(Math.max(1, sobra), H - a[1] - a[3]) : Math.max(3, sobra); Object.assign(B[n].style, { left: (a[0] - lado) * z / d + 'px', top: (a[1] - cima) * z / d + 'px', width: (a[2] + 2 * lado) * z / d + 'px', height: (a[3] + cima + base) * z / d + 'px' }); if (n === 'som') B[n].setAttribute('aria-pressed', !Sons.mudo()); }
}
addEventListener('resize', () => { const era = W; medir(); if (W !== era) { palcos = []; minis = null; if (P) { const p = P; P = palcoDe(n); P.novo = p.novo; P.frase = p.frase; } } mostra(); });
let escondida = false; document.addEventListener('visibilitychange', () => { escondida = document.hidden; if (escondida) calaRonrom(); });
medir(); abre().then(() => {
  Sons.adianta(EFEITOS); mostra(); window.pronto = true; window.Passagem?.abre(); if (GRAVAR) { window.passoDe = (s, ms, cego) => { manual = s; anda(ms); if (!cego) mostra(); }; return; }
  let ant = null; const roda = a => { let ms = Math.min(Sossego.calmo ? 100 : 50, ant === null || escondida ? 0 : a - ant); if (ms > 50) { anda(50); ms -= 50; } anda(ms); ant = a; mostra(); Sossego.pede(roda, modo === 'abre'); }; requestAnimationFrame(roda);
}, deNovo);
