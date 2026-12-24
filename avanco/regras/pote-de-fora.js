(function (raiz) {
 
const POTE = { preco: 8000, nivel: 10, fica: 16000 };
const FALAS = ['Comeu e foi embora. Nem agradeceu.', 'Já veio antes. Eu anotei.']; 
const inteiro = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
function PoteDeFora({ guardado = null } = {}) {
  const g = guardado && typeof guardado === 'object' && guardado.v === 1 ? guardado : {}, vis = g.visitas && typeof g.visitas === 'object' && !Array.isArray(g.visitas) ? g.visitas : {};
  const e = { ...g, v: 1, dia: inteiro(g.dia), ultimo: typeof g.ultimo === 'string' ? g.ultimo : null, espera: typeof g.espera === 'string' ? g.espera : null, conta: typeof g.conta === 'string' ? g.conta : null, avisou: inteiro(g.avisou) ? 1 : 0, visitas: Object.fromEntries(Object.entries(vis).filter(([, n]) => inteiro(n)).map(([k, n]) => [k, inteiro(n)])) }; 
 
  const pode = (tem, dia) => !!tem && !!dia && e.dia !== dia && tem.completo === true && inteiro(tem.nivel) >= POTE.nivel && inteiro(tem.ronrom) >= POTE.preco + Math.max(POTE.fica, inteiro(tem.proxima));
  const menosVeio = (gatos, sorte) => { const outros = gatos.filter(k => k !== e.ultimo), l = outros.length ? outros : gatos, n = k => e.visitas[k] || 0, menos = Math.min(...l.map(n)), de = l.filter(k => n(k) === menos); return de[Math.min(de.length - 1, Math.floor(sorte() * de.length))]; }, vem = k => { e.visitas[k] = (e.visitas[k] || 0) + 1; e.ultimo = e.espera = k; };
  return { e, pode, vezes: () => Object.values(e.visitas).reduce((a, b) => a + b, 0),
 
    enche(tem, { dia, gatos = [], sorte = Math.random } = {}) { if (!gatos.length || !pode(tem, dia)) return null; const veio = menosVeio(gatos, sorte), primeira = !e.visitas[veio]; vem(veio); e.dia = dia; return { custa: POTE.preco, veio, primeira }; },
 
    falta: tem => !e.avisou && !!tem && tem.completo === true && inteiro(tem.nivel) >= POTE.nivel && !Object.keys(e.visitas).length, avisou() { e.avisou = 1; },
    viu() { e.conta = e.espera; e.espera = null; }, contou() { e.conta = null; }, frase: () => FALAS[e.visitas[e.conta] > 1 ? 1 : 0], 
 
    confere(gatos, sorte = Math.random) { const k = e.espera, c = e.conta; if (c && gatos.length && !gatos.includes(c)) { e.conta = null; if (!k || gatos.includes(k)) return true; } if (!k || !gatos.length || gatos.includes(k)) return false; if (!(e.visitas[k] = (e.visitas[k] || 1) - 1)) delete e.visitas[k]; vem(menosVeio(gatos, sorte)); return true; } };
}
const api = { PoteDeFora, POTE, FALAS_POTE: FALAS };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
