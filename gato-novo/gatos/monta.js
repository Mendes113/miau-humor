(raiz => {
const RABO = 'rabo:', com = (o, p) => Object.fromEntries(Object.entries(o).map(([k, v]) => [p + k, v])), CAB = 'cabeca:';
const mistura = (a, b, f) => '#' + [1, 3, 5].map(i => { const x = parseInt(a.slice(i, i + 2), 16), y = parseInt(b.slice(i, i + 2), 16); return Math.round(x + (y - x) * f).toString(16).padStart(2, '0'); }).join('');
function montaNovo(E) {
  const d = E.desenho, N = raiz.GATOS_NOVOS[d], M = raiz.MONTE_NOVO[d], V = raiz.GATOS?.[d], W = raiz.MONTE_DADOS?.[d], temRosto = !!(V?.rosto && W?.rosto), cabecas = Object.fromEntries(Object.entries(N.cabecas).map(([k, linhas]) => [k, { linhas }]));
  const G = { ...(V || {}), ...N, rosto: temRosto ? V.rosto.antes || V.rosto : { cor: {}, camadas: {}, expressoes: {} }, quadros: { ...N.quadros, ...com(N.rabos, RABO), ...com(cabecas, CAB) } };
  const D = { quadros: { ...M.quadros, ...com(M.rabos, RABO), ...com(M.cabecas, CAB) }, rosto: temRosto ? W.rosto : {} };
  const V_ = raiz.GatosNovos, dorme = V_?.dormir && raiz.POSES_NOVAS?.[d] && raiz.MONTE_POSES?.[d] ? V_.dormir(d, true) : null, P = dorme || raiz.POSES_NOVAS?.[d], Q = dorme ? dorme.marcas : raiz.MONTE_POSES?.[d]; 
  if (P && Q) { Object.assign(G.quadros, P.quadros); Object.assign(D.quadros, Q); }
  const gesto = dorme && raiz.GESTOS_DA_BASE?.[d] && raiz.MONTE_GESTOS?.[d] ? V_.gestos(d, true) : null, S = gesto || raiz.GESTOS_DA_BASE?.[d], X = gesto ? gesto.marcas : raiz.MONTE_GESTOS?.[d]; 
  if (S && X) { const { iguais } = S; Object.assign(G.quadros, S.quadros); Object.assign(D.quadros, X); for (const n in iguais) D.quadros[n] = X[iguais[n]]; }
  const L = raiz.DIARIO_NOVO?.[d], Y = raiz.MONTE_DIARIO?.[d]; 
  if (L && Y) { Object.assign(G.quadros, L.quadros); Object.assign(D.quadros, Y); }
  const U = raiz.PULO_NOVO?.[d], Z = raiz.MONTE_PULO?.[d]; 
  if (U && Z) { Object.assign(G.quadros, U.quadros); Object.assign(D.quadros, Z); }
  const VQ = raiz.VARINHA_NOVA?.[d]?.quadros, VM = raiz.MONTE_VARINHA?.[d]; 
  if (VQ && VM) { for (const n in VQ) { const { x, y, linhas, frente } = VQ[n]; G.quadros[n] = { x, y, linhas }; if (frente) G.quadros['frente:' + n] = frente; } Object.assign(D.quadros, VM); }
  const m = raiz.monta(E, { [d]: G }, { [d]: D }), quadros = {}, rabos = {}, cabs = {};
  for (const k in m.quadros) k.startsWith(RABO) ? rabos[k.slice(RABO.length)] = m.quadros[k] : k.startsWith(CAB) ? cabs[k.slice(CAB.length)] = m.quadros[k].linhas : quadros[k] = m.quadros[k];
  if (VQ && VM) for (const n in VQ) { const { toca } = VQ[n], frente = quadros['frente:' + n]; if (toca) quadros[n].toca = toca; if (frente) { quadros[n].frente = frente; delete quadros['frente:' + n]; } }
  const cor = { ...m.cor, J: mistura(m.cor.y, '#fdf8ec', .35), B: '#fdf8ec', ...(P && Q ? { r: P.cor.r, t: P.cor.t } : S && X ? S.cor : VQ && VM ? raiz.VARINHA_NOVA[d].cor : L && Y ? L.cor : {}) }, r = { ...m, cor, quadros, rabos, cabecas: cabs }; if (!temRosto) delete r.rosto; return r;
}
raiz.montaNovo = montaNovo;
})(typeof window === 'undefined' ? globalThis : window);
