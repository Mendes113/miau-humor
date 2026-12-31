(raiz => {
const AQUI = document.currentScript ? new URL('.', document.currentScript.src).href : '';
const TODOS = { rajado: ['Tigrinho', false], laranja: ['Laranja', false], preto: ['Preto', false], siames: ['Siamês', false], tricolor: ['Tricolor', true], cinza: ['Cinza', false] };
const le = k => { try { return localStorage.getItem(k); } catch { return null; } };
 
function receita(texto) {
  let g = null; try { g = JSON.parse(texto); } catch { }
  return g && g.v === 1 && TODOS[g.desenho] && /^[a-z]+$/.test(g.cor) && [0, 1, 2, 3].includes(g.branco) && ['verde', 'amarelo', 'ambar', 'azul'].includes(g.olhos) && typeof g.idoso === 'boolean' && typeof g.ela === 'boolean' && typeof g.nome === 'string' && /\p{L}/u.test(g.nome) ? g : null;
}
 
function qual() {
  const b = new URLSearchParams(location.search), teste = b.has('meu'), id = teste ? 'meu' : b.get('gato') || le('jogo-gato');
  if (id === 'meu') { const r = receita(le('jogo-gato-meu' + (teste ? '-teste' : ''))); if (r) return { id, nome: r.nome.trim().slice(0, 12), ela: r.ela, r }; }
  return Object.hasOwn(TODOS, id || '') ? { id, nome: TODOS[id][0], ela: TODOS[id][1] } : { id: 'rajado', nome: 'Tigrinho', ela: false };
}
const pega = (src, n = 0) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(Error('nao chegou ' + src)); }; document.head.append(s); }).catch(e => { if (n === 4) throw e; return new Promise(r => setTimeout(r, 300 * 2 ** n)).then(() => pega(src, n + 1)); });
const TIGRINHO = { id: 'rajado', nome: 'Tigrinho', ela: false, idoso: true, voz: 'rajado', pelo: null }; 
 
 
async function pegaAtual({ susto, pulo } = {}) {
  const a = qual(), era = JSON.stringify(a); addEventListener('pageshow', e => { if (e.persisted && JSON.stringify(qual()) !== era) location.reload(); }); 
  const d = a.r ? a.r.desenho : a.id, tigrinho = async () => { if (raiz.GATOS?.rajado) await GatosNovos.pega('rajado', false, pulo).catch(() => {}); const F = typeof DADOS === 'object' && DADOS.rosto, rosto = F && await GatosNovos.doJogo(F).catch(() => null); return rosto ? { ...TIGRINHO, rosto } : TIGRINHO; }; 
  try {
    if (!raiz.GatosNovos) await pega(AQUI + 'gatos-novos.js?v=8'); if (a.id === 'rajado') return tigrinho();
    await GatosNovos.pega(d, !!a.r, pulo); if (a.r) { if (!CORES[d].some(c => c.id === a.r.cor)) return tigrinho(); }
    if (susto) { await pega(`${susto}${d}.js?v=1`); GatosNovos.susto(d); }
  } catch { return raiz.GatosNovos ? tigrinho() : TIGRINHO; } 
  const g = a.r ? monta(a.r, GATOS, MONTE_DADOS) : GATOS[d], voz = d !== 'rajado' ? d : a.r.idoso ? 'rajado-velho' : 'rajado-novo';
  return { id: a.id, nome: a.nome, ela: a.ela, idoso: !!a.r && a.r.idoso, voz, gato: g, rosto: { ...g.rosto, desdem: g.rosto.expressoes.desdem, susto: g.rosto.expressoes.susto }, pelo: pelo(d, g, a.r) };
}
 
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), claro = c => c[0] * .3 + c[1] * .59 + c[2] * .11;
const rampa = (s, m, l, h, w) => [null, s, m, l, h, w].map(c => c && (typeof c === 'string' ? rgb(c) : c)), NEVE = rampa('#cbbfb0', '#e9e0d0', '#f8f1e4', '#fffaee', '#ffffff');
function pelo(d, g, r) {
  if (d === 'rajado' && (!r || r.cor === 'marrom' && r.idoso && !r.branco)) return null; const c = g.cor, k = rgb(c.D || c.k), C = n => rgb(c[n]);
  const p = { base: rampa(c.s, c.m, c.l, mix(C('l'), C('h'), .65), c.h), k, risca: null, ponta: null, manchas: null, neve: !!r && r.branco >= 2, gris: r && r.idoso ? rgb(CORES_GRIS(r.cor)) : null };
  if (claro(p.base[2]) > 215) p.base = NEVE; if (d === 'rajado') p.risca = [C('d'), mix(C('d'), k, .6)]; if (d === 'laranja') p.risca = [C('f'), mix(C('s'), C('d'), .5)];
  if (d === 'siames') { p.base = rampa(c.z, c.m, c.l, c.h, c.h); p.ponta = rampa(c.u, c.v, mix(C('v'), C('f'), .6), c.f, c.x); p.meio = rampa(c.f, c.x, c.z, c.z, c.m); }
  if (d === 'tricolor') { p.base = NEVE; p.manchas = [rampa(k, c.p, c.j, c.j, c.s), rampa(mix(C('f'), k, .25), c.f, c.m, c.l, c.l)]; }
  if (claro(p.base[2]) < 78) { p.fio = mix(p.base[3], C('h'), .75); p.beira = mix(p.base[3], C('h'), .35); } 
  { const m = p.base[2], a = Math.max(...m); p.fria = (a - Math.min(...m)) / a < .22; } return p;
}
const CORES_GRIS = cor => raiz.GRIS && GRIS[cor] || '#c9c2ba';
const conta = (a, b, c) => { let h = (a * 374761393 + b * 668265263 + c * 69069) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
 
const MANCHAS = [[-.55, 62, .75, 24, 0], [.75, 92, .7, 26, 1], [-.35, 132, .8, 25, 1], [.6, 168, .75, 28, 0], [-.7, 205, .7, 26, 0], [.5, 238, .9, 22, 1]];
 
function pata(molde, p, luz, [x, y, w, h] = [0, 0, molde.width, molde.height]) {
  if (luz && luz.meio) { const b = [...p.base]; b[5] = mix(b[3], b[5], .5); b[4] = mix(b[3], b[5], .5); p = { ...p, base: b }; }
  const t = document.createElement('canvas'); t.width = w; t.height = h; const q = t.getContext('2d', { willReadFrequently: true }); q.drawImage(molde, x, y, w, h, 0, 0, w, h); const im = q.getImageData(0, 0, w, h), a = im.data;
  const mul = luz ? luz.mul : [1, 1, 1], som = luz && luz.som || [0, 0, 0], garra = [rgb('#fbf6ea'), rgb('#cfc3ae'), rgb('#96795c')]; 
  for (let i = 0; i < a.length; i += 4) {
    if (!a[i + 3]) continue; const papel = a[i], listra = a[i + 1] & 3, u = a[i + 1] >> 2 & 31, v = u / 15.5 - 1, mao = a[i + 1] >> 7, d = mao ? 0 : a[i + 2], alto = (a[i + 2] - 64) / 40, onda = 5 * Math.sin(u * 1.1) + 3 * Math.sin(u * 2.3 + 1); let R = p.base, risca = p.risca, k = p.k, macio = false;
    if (p.ponta) { const e = d + onda; R = e < 84 ? p.ponta : e < 132 ? p.meio : p.base; }
    if (p.manchas) { for (const [mx, md, rx, rd, n] of MANCHAS) if (((v - mx) / rx) ** 2 + ((d - md + onda * .6) / rd) ** 2 < 1 && !mao) R = p.manchas[n]; if (mao && ((v - .8) / .5) ** 2 + ((alto + .3) / .62) ** 2 < 1) R = p.manchas[1]; if (mao && ((v + .78) / .52) ** 2 + ((alto - .3) / .5) ** 2 < 1) R = p.manchas[0]; }
    if (p.neve && d + onda < 46 && !p.manchas) { R = NEVE; risca = null; }
    const neve = R === NEVE; let c;
    if (papel === 9) c = garra[0]; else if (papel === 10) c = garra[listra ? 2 : 1];
    else if (papel === 6 || papel === 12) c = p.beira && !neve ? p.beira : neve ? [118, 102, 96] : k;
    else if (papel === 8) c = p.fio && !neve ? p.fio : neve ? [118, 102, 96] : mix(R[4], k, .15);
    else if (papel === 7) c = neve ? [150, 132, 122] : mix(R[1], k, .7);
    else if (papel === 11) c = mix(R[2], R[1], .6);
    else if (listra && risca) c = risca[listra - 1];
    else { c = R[papel]; if (p.gris && !neve) { if (mao && papel >= 4) c = mix(c, p.gris, .5); else if (!mao && d < 110 && papel < 4 && conta(u, d >> 2, 1) < .1 * (1 - d / 110)) c = mix(c, p.gris, .45); } }
    const pega_ = p.fria || claro(c) > 190 ? .5 : 1; 
    for (let j = 0; j < 3; j++) a[i + j] = Math.max(0, Math.min(255, c[j] * (1 + (mul[j] - 1) * pega_) + som[j] * pega_));
  }
  q.putImageData(im, 0, 0); return t;
}
raiz.GatoAtual = { qual, pega: pegaAtual, pelo, pata, TIGRINHO };
})(window);
