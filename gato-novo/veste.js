(() => {
const CENTRO = /^(lambe|repara|mira|bocejo|cochilo)-/, F = POSES_NOVAS.rajado, CAIXA = [52, 90, 186]; 
const meio = CAIXA[0] + 19; 
const SO_O_TIGRINHO = typeof EXEMPLOS_MEU === 'undefined'; 
 
const S = window.GatoNovo = { AQUI: document.currentScript.src.replace(/[^/]*$/, ''), nus: null, poses: null, base: null, fitas: null, pontas: F.pontas, CAMA: null, G: null, desenho: null, varinha: null, serie: 0, onde: { dx: 0, dy: 0, v: 0 }, raboDe: Rabo, meio, junta, cor: null, veste };
 
function junta(q, p, dx = 0, dy = 0, corta = null, minimo = null) {
  const l = [p.tras, p.frente].flat(), X = l.map(a => a[0]), Y = l.map(a => a[1]); let x0 = Math.min(q.x, ...X), x1 = Math.max(q.x + q.linhas[0].length - 1, ...X), y0 = Math.min(q.y, ...Y), y1 = Math.max(q.y + q.linhas.length - 1, 234, ...Y); if (minimo) { x0 = Math.min(x0, minimo[0]); x1 = Math.max(x1, minimo[1]); y0 = Math.min(y0, minimo[2]); }
  if (corta) { x0 = Math.max(x0, corta[0] - dx); x1 = Math.min(x1, corta[1] - dx); if (x1 < x0) return null; } const w = x1 - x0 + 1, a = Array.from({ length: y1 - y0 + 1 }, () => Array(w).fill('.')), poe = (x, y, c) => { if (x >= x0 && x <= x1) a[y - y0][x - x0] = c; };
  for (const [x, y, c] of p.tras) poe(x, y, c); q.linhas.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') poe(q.x + i, q.y + j, r[i]); }); for (const [x, y, c] of p.frente) poe(x, y, c); return { x: x0 + dx, y: y0 + dy, linhas: a.map(r => r.join('')) };
}
 
function veste(n, receita = null) {
  const d = receita ? receita.desenho : n, G = GATOS[n], de = GATOS_NOVOS[d], dp = SO_O_TIGRINHO ? POSES_NOVAS[d] : GatosNovos.dormir(d, !!receita), dg = SO_O_TIGRINHO ? { quadros: {}, cor: {} } : GESTOS_DA_BASE[d] && GatosNovos.gestos(d, !!receita); if (!G || !de || !dp || !dg) throw Error('falta o desenho novo: ' + d); if (S.G === G) return S;
  const M = receita ? montaNovo(receita) : null, pega = l => M ? Object.fromEntries(Object.keys(l).map(k => [k, M.quadros[k]])) : l, base = pega(de.quadros), P = { ...pega(dp.quadros), ...pega(dg.quadros) }, cor = M ? M.cor : { ...de.cor, ...dp.cor, ...dg.cor }, Q = G.quadros;
  const dv = SO_O_TIGRINHO ? { quadros: {} } : VARINHA_NOVA[d]; if (!dv) throw Error('falta a varinha: ' + d); for (const c in dv.cor || {}) cor[c] ??= dv.cor[c];
  poeCarasDoSache(G); poeCaraDePidao(G, n === 'meu'); 
  for (const c in cor) if (!G.cor[c]) G.cor[c] = cor[c];
 
  S.cor = (p, b, chao) => SO_O_TIGRINHO ? p : corRabo(d, p, b, { ...(receita ? { branco: receita.branco, montado: true } : {}), chao });
 
  const nus = [{}, {}];
  for (const v of [0, 1]) {
    const e = v ? '-e' : '', a = nus[v]; for (const r of [1, 2, 3]) { for (const o of [1, 2, 3]) for (const b of [1, 2, 3]) a[`sentado-${r}${o}${b}`] = base[`sentado-${r}${o}1${e}`]; for (const k of ['c1', 'b0', 'b1', 'p2', 'mia']) for (const b of [1, 2, 3]) a[`sentado-pidao-${r}${k}${b}`] = base[`sentado-pidao-${r}${k}1${e}`]; a['orelha-' + r] = base[`orelha-${r}${e}`]; }
    poeCarasDoSache({ cor: G.cor, quadros: a }); for (const k in v ? a : P) if (CENTRO.test(k)) { if (v) delete a[k]; else a[k] = P[k]; } 
  }
  const poses = {}; for (const k in P) if (P[k] && !CENTRO.test(k) && !/^(sentado|orelha)-/.test(k)) poses[k] = P[k];
 
  const temTudo = p => dp.passagens[p].every(a => poses[a[0]] || base[a[0]]) && [1, 2, 3].every(i => poses[`${p}-${i}`]), CAMA = { paozinho: 'paozinho', enrolado: 'enrolado', esticado: 'esticado', escondida: temTudo('escondida') ? 'escondida' : 'enrolado' }; for (const p of ['paozinho', 'enrolado', 'esticado', 'comer']) if (!temTudo(p)) throw Error(`falta um quadro de ${p} no ${d}`);
 
  const parado = Rabo(0), rabo = k => { const b = RABO.baseDe(k); parado.enrola(0); return S.cor(parado.pontos(0, b.base, b.chao, b.frente), b.base, b.chao); };
  const A = dp.passagens; if (!G.novo) {
  for (const k in nus[0]) { const x = Q[k] = junta(nus[0][k], rabo('sentado-111'), 0, 0, null, CAIXA); x.linhas = x.linhas.slice(0, 235 - x.y); }
  const pinta = (k, it) => junta(poses[k] || base[k], it[3] ? S.cor(RABO.pinta(RABO.linha(it[2], it[3], it[4]), it[5]), it[2], it[4]) : { tras: [], frente: [] }, it[1]), fim = p => A[p].at(-1);
  for (const de_ in CAMA) { const p = CAMA[de_]; for (const i of [1, 2, 3]) Q[`${de_}-${i}`] = pinta(`${p}-${i}`, fim(p)); const l = A[p].filter(a => a[0].startsWith('desce-')); for (let i = 1; i < 8; i++) Q[`desce-${de_}-${i}`] = pinta(...(a => [a[0], a])(l[Math.min(l.length - 1, Math.round(i * l.length / 5))])); for (const i of [1, 2]) Q[`assenta-${de_}-${i}`] = Q[`${de_}-1`]; }
  for (const i of [0, 1, 2, 3]) Q['comer-' + i] = pinta('comer-' + i, fim('comer')); { const l = A.comer.filter(a => a[0].startsWith('abaixa-')); for (const i of [1, 2, 3, 4]) Q['desce-comer-' + i] = pinta(...(a => [a[0], a])(l[3 * i - 1])); }
  }
 
  const senta_ = q => [q, 0, [65, 227], null, 246, 233], fitas = { ...A, cochilo: ['sentado-121', 'sentado-121', 'sentado-131', 'sentado-131', 'sentado-131', 'cochilo-1'].map(senta_) };
  return Object.assign(S, { nus, poses, base, varinha: pega(dv.quadros), serie: S.serie + 1, fitas, pontas: dp.pontas, CAMA: { ...CAMA, cochilo: 'cochilo', comer: 'comer' }, G, desenho: d });
}
if (SO_O_TIGRINHO) veste('rajado');
})();
