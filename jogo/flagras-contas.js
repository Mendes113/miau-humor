(function (raiz) {
const ORDEM = ['passaro', 'sol', 'saco', 'parede', 'caixa', 'lingua'];
 
const HORAS = { passaro: [5.5, 11.5], sol: [12, 17.5], saco: [0, 24], parede: [0, 5.5], caixa: [18.5, 29], lingua: [0, 24] };
const N = { cada: [2, 3], visita_ms: 30 * 60e3, lingua: .006, tenta: 2, visitas: 3, comeco: 3 }; 
const naHora = (k, h) => { const [a, b] = HORAS[k]; return h >= a && h < b || h + 24 < b; };
const novo = () => ({ v: 1, fotos: {}, ultima: null, dias: 0, dia: 0, visita: 0, proximo: null, semNovo: 0, semLingua: 0, semVer: 0, visto: 0, antes: null, aberto: null });
function le(texto) { 
  let g = null; try { g = JSON.parse(texto); } catch { } if (g && typeof g === 'object' && g.v > 1) return null; const e = novo(); if (!g || g.v !== 1) return e; const n = v => Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
  for (const k of ['dias', 'dia', 'visita', 'semNovo', 'semLingua', 'semVer', 'visto']) e[k] = n(g[k]); if (Number.isFinite(g.proximo)) e.proximo = Math.floor(g.proximo); for (const k of ['antes', 'aberto']) if (ORDEM.includes(g[k])) e[k] = g[k];
  if (g.fotos && typeof g.fotos === 'object') for (const k of ORDEM) { const f = g.fotos[k]; if (f && Number.isFinite(f.dia) && Number.isFinite(f.h)) e.fotos[k] = { dia: Math.floor(f.dia), h: Math.max(0, Math.min(23.99, f.h)) }; } e.ultima = e.fotos[g.ultima] ? g.ultima : Object.keys(e.fotos).at(-1) || null; return e;
}
 
function visita(e, { dia, hora, agora, chuva = false, espera = false, sorte = Math.random }) {
  if (e.visita && agora >= e.visita && agora - e.visita < N.visita_ms) { e.visita = agora; return espera || chuva && e.aberto === 'sol' ? null : e.aberto; } e.visita = agora; e.semVer++; e.aberto = null; 
  if (dia !== e.dia) { e.dia = dia; e.dias++; e.semLingua++; if (e.proximo !== null && e.proximo > dia + N.cada[1]) e.proximo = dia; } 
  if (e.dias < 2 || espera) return null; 
  const logo = quantas(e) < N.comeco && e.semVer >= N.visitas && e.visto !== dia;
  if (e.proximo === null && e.dias === 2 && !e.semNovo && sorte() < .5) { e.proximo = dia + 1; } 
  if (!logo && e.proximo !== null && dia < e.proximo) return null;
  const pode = ORDEM.filter(k => !(chuva && k === 'sol')), falta = k => !e.fotos[k], um = l => l[Math.min(l.length - 1, Math.floor(sorte() * l.length))], outros = pode.filter(k => k !== 'lingua'), novos = outros.filter(k => falta(k) && naHora(k, hora));
  if (sorte() < Math.min(1, e.semLingua * N.lingua)) return 'lingua'; if (novos.length) return um(novos);
  const fora = outros.filter(falta); if (fora.length && ++e.semNovo > N.tenta) return um(fora); 
  const velhos = outros.filter(k => !falta(k) && naHora(k, hora)), v = velhos.filter(k => k !== e.antes); return v.length ? um(v) : velhos.length ? um(velhos) : um(outros.filter(k => naHora(k, hora)));
}
 
function apareceu(e, k, dia, sorte = Math.random) { e.proximo = dia + N.cada[0] + (sorte() < .5 ? 0 : N.cada[1] - N.cada[0]); e.antes = e.aberto = k; e.semVer = 0; e.visto = dia; if (k === 'lingua') e.semLingua = 0; if (!e.fotos[k] && k !== 'lingua') e.semNovo = 0; }
function fotografou(e, k, dia, h) { const nova = !e.fotos[k]; e.fotos[k] = { dia, h: Math.round(h * 100) / 100 }; e.ultima = k; e.aberto = null; return nova; }
const acabou = e => { e.aberto = null; }; 
const quantas = e => Object.keys(e.fotos).length;
const api = { ORDEM, HORAS, N, naHora, novo, le, visita, apareceu, fotografou, acabou, quantas };
if (typeof module !== 'undefined') module.exports = api; else raiz.Flagras = api;
})(this);
