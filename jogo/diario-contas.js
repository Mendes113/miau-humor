(function (raiz) {
const DIARIO = { por_item: 20, cheio: 100, presente: 7, idas_max: 40 };
const RESPOSTAS = { jeito: ['nadele', 'grudento', 'eletrico', 'demal', 'preguica', 'sumido'], comeu: ['menos', 'igual', 'mais', 'não vi'], brincou: ['menos', 'igual', 'mais', 'não vi'], areia: ['menos', 'igual', 'mais', 'não vi', 'nada'], aprontou: ['derrubou', 'miou', 'vomitou', 'teclado', 'nadinha', 'roubou', 'santo'] }, CAMPOS = Object.keys(RESPOSTAS);
const diaDe = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; }, minutoDe = ms => { const d = new Date(ms); return d.getHours() * 60 + d.getMinutes(); }, dataDe = n => { const t = new Date(n * 864e5); return { d: t.getUTCDate(), m: t.getUTCMonth(), a: t.getUTCFullYear(), s: t.getUTCDay() }; };
const semana = n => Math.floor((n + 4) / 7), domingo = n => semana(n) * 7 - 4; 
 
const conta = (v, tipo) => v && v.idas ? v.idas.filter(i => i[0] === tipo).length : 0, temIda = v => conta(v, 'x') + conta(v, 'c') > 0;
const itensDe = v => v ? CAMPOS.filter(k => k !== 'areia' && v[k]).length + (v.areia || temIda(v) ? 1 : 0) : 0, vale = v => Math.min(DIARIO.cheio, DIARIO.por_item * itensDe(v));
 
const limpaRespostas = x => { const r = {}; for (const k of CAMPOS) if (x && RESPOSTAS[k].includes(x[k])) r[k] = x[k]; return r; };
function limpaDia(x) {
  if (!x || typeof x !== 'object') return null; const v = limpaRespostas(x); if (Array.isArray(x.idas)) { const i = x.idas.filter(p => Array.isArray(p) && ['x', 'c', 't'].includes(p[0]) && Number.isInteger(p[1]) && p[1] >= 0 && p[1] < 1440).slice(0, DIARIO.idas_max); if (i.length) v.idas = i; }
  if (x.guardou === true && itensDe(v)) v.guardou = true; v.pago = Number.isFinite(x.pago) ? Math.max(0, Math.min(DIARIO.cheio, Math.round(x.pago))) : vale(v); 
  return itensDe(v) || v.idas || v.pago ? v : null;
}
const vazio = () => ({ v: 1, dias: {}, premios: [], rascunho: {}, visto: 0 });
 
function leDiario(texto) {
  if (texto === null || texto === undefined || texto === '') return { e: vazio(), como: 'novo' }; let g = null; try { g = JSON.parse(texto); } catch { }
  if (g && typeof g === 'object' && Number.isFinite(g.v) && g.v > 1) return { e: vazio(), como: 'futuro' }; if (!g || g.v !== 1 || !g.dias || typeof g.dias !== 'object' || Array.isArray(g.dias)) return { e: vazio(), como: 'estragado' };
  const e = vazio(), dia = k => /^\d{1,6}$/.test(k); for (const k in g.dias) if (dia(k)) { const v = limpaDia(g.dias[k]); if (v) e.dias[k] = v; } if (Array.isArray(g.premios)) e.premios = [...new Set(g.premios.filter(Number.isInteger))]; if (Number.isInteger(g.visto)) e.visto = g.visto;
  if (g.rascunho && typeof g.rascunho === 'object') for (const k in g.rascunho) if (dia(k)) { const r = limpaRespostas(g.rascunho[k]); if (Object.keys(r).length) e.rascunho[k] = r; } return { e, como: 'ok' };
}
 
const hojeDe = (e, ms) => { const n = diaDe(ms); return e.visto === n + 1 && itensDe(e.dias[e.visto]) ? e.visto : n; };
 
function sequencia(dias, fim) { let n = 0, inicio = null, espera = []; const folgas = [], usadas = new Set(); for (let k = fim; ; k--) { if (itensDe(dias[k])) { n++; inicio = k; folgas.push(...espera); espera = []; continue; } const s = semana(k); if (usadas.has(s)) break; usadas.add(s); espera.push(k); } return { n, inicio, folgas }; }
function resumo(e, hoje) {
  const lista = Object.keys(e.dias).map(Number).filter(k => itensDe(e.dias[k])).sort((a, b) => a - b), ate = lista.filter(k => k <= hoje), s = sequencia(e.dias, itensDe(e.dias[hoje]) ? hoje : hoje - 1); let maior = 0; const folgas = new Set();
 
  for (let i = ate.length - 1; i >= 0;) { const q = sequencia(e.dias, ate[i]); maior = Math.max(maior, q.n); q.folgas.forEach(f => folgas.add(f)); let j = i; while (j >= 0 && ate[j] >= q.inicio) j--; i = j; }
  for (const f of s.folgas) folgas.add(f); return { ...s, maior: Math.max(maior, s.n), folgas, total: lista.length, primeiro: ate.length ? ate[0] : null };
}
const podeMudar = (dia, hoje) => dia === hoje || dia === hoje - 1;
 
function paga(v) { const n = Math.max(0, vale(v) - v.pago); v.pago += n; return n; }
 
function guardaDia(e, dia, r, hoje) {
  if (!podeMudar(dia, hoje)) return null; const era = e.dias[dia] || { pago: 0 }, v = { ...limpaRespostas(r), ...(era.idas ? { idas: era.idas } : {}), pago: era.pago }; if (temIda(v) && v.areia === 'nada') delete v.areia; if (!itensDe(v)) return null; v.guardou = true; e.dias[dia] = v; delete e.rascunho[dia]; e.visto = Math.max(e.visto > hoje + 1 ? 0 : e.visto, dia); return paga(v);
}
function marca(e, tipo, dia, minuto) { const v = e.dias[dia] ||= { pago: 0 }; if ((v.idas ||= []).length >= DIARIO.idas_max) return 0; v.idas.push([tipo, minuto]); if (tipo !== 't' && v.areia === 'nada') delete v.areia; if (tipo !== 't') e.visto = Math.max(e.visto > dia + 1 ? 0 : e.visto, dia); return paga(v); }
function desfaz(e, dia) { const v = e.dias[dia]; if (!v || !v.idas || !v.idas.length) return null; const i = v.idas.pop(); if (!v.idas.length) delete v.idas; if (!itensDe(v)) delete v.guardou; if (!itensDe(v) && !v.idas && !v.pago) delete e.dias[dia]; return i; }
 
function deve(e, hoje) { const s = resumo(e, hoje); return s.n ? Math.max(0, Math.floor(s.n / DIARIO.presente) - e.premios.filter(p => p >= s.inicio && p <= hoje + 1).length) : 0; }
function premia(e, hoje) { const n = deve(e, hoje), fim = itensDe(e.dias[hoje]) ? hoje : hoje - 1; for (let i = 0; i < n; i++) { let k = fim; while (e.premios.includes(k)) k--; e.premios.push(k); } return n; }
 
 
function nomesDosMeses({ dom, cols, comeco, esq, x, passo, ate, nomes, mede }) {
  const l = []; for (let c = 0; c < cols; c++) { const m = dataDe(c ? dom + c * 7 + 6 : Math.max(dom, Math.min(dom + 6, comeco))).m; if (!l.length || m !== l.at(-1).m) l.push({ m, X0: x + c * passo }); }
  const s = []; let livre = -Infinity; l.forEach(({ m, X0 }, i) => { const w = mede(nomes[m]), fim = i + 1 < l.length ? l[i + 1].X0 : ate, passou = livre - (fim - Math.ceil(w / 2)); if (i === 1 && passou > 0) { const X1 = Math.max(esq, s[0].X - passou); livre -= s[0].X - X1; s[0].X = X1; } const X = Math.min(Math.max(X0, livre), ate - w); if (X < livre || X >= fim || X0 - X > w / 2) return; s.push({ m, s: nomes[m], X }); livre = X + w + 3; });
  return s;
}
 
function trincas(nomes, x, w, lado) {
  const linhas = [0, 3].map(i => nomes.slice(i, i + 3)), pede = l => l.map((n, c) => c === 1 ? n + 4 : Math.max(lado, n + 4)), sai = Math.max(0, ...linhas.map(l => Math.ceil((pede(l).reduce((s, n) => s + n, 0) - 2 - w) / 2))), tudo = w + 2 * sai, x0 = x - sai;
  return linhas.flatMap(l => { const [a, , b] = pede(l); return [[x0, a], [x0 + a - 1, tudo - a - b + 2], [x0 + tudo - b, b]].map(([X, cw], c) => [X, cw, X + (cw - l[c] >> 1)]); });
}
const luz = cor => { const [r, g, b] = [1, 3, 5].map(i => parseInt(cor.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }, contraste = (a, b) => { const [m, n] = [luz(a), luz(b)].sort((p, q) => q - p); return (m + .05) / (n + .05); };
const letraSobre = (fundo, letras) => letras.reduce((a, b) => contraste(b, fundo) > contraste(a, fundo) ? b : a); 
const api = { trincas, contraste, letraSobre, nomesDosMeses, DIARIO, RESPOSTAS, CAMPOS, diaDe, minutoDe, dataDe, semana, domingo, conta, temIda, itensDe, vale, leDiario, limpaRespostas, hojeDe, sequencia, resumo, podeMudar, guardaDia, marca, desfaz, deve, premia, vazio };
if (typeof module !== 'undefined') module.exports = api; else raiz.Contas = api;
})(this);
