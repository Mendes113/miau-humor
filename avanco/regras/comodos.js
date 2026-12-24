(function (raiz) {
 
const COMODOS = [
  { id: 'quarto', nome: 'Quarto' },
  { id: 'cozinha', nome: 'Cozinha', nivel: 6, peixinhos: 6, ronrom: 1500 },
  { id: 'varanda', nome: 'Varanda', nivel: 12, peixinhos: 12, ronrom: 12000 },
  { id: 'banheiro', nome: 'Banheiro', nivel: 20, peixinhos: 18, ronrom: 24000 },
  { id: 'lavanderia', nome: 'Lavanderia', nivel: 25, peixinhos: 24, ronrom: 28000 },
];
 
 
const CANTOS = [
  { id: 'mesa', comodo: 'cozinha', nome: 'Embaixo da mesa', ronrom: 10000 }, { id: 'sacola', comodo: 'cozinha', nome: 'Na sacola da feira', ronrom: 11000 },
  { id: 'moita', comodo: 'varanda', nome: 'No vaso grande', ronrom: 12000 }, { id: 'caixote', comodo: 'varanda', nome: 'No caixote de feira', ronrom: 13000 },
  { id: 'hamper', comodo: 'banheiro', nome: 'No cesto com tampa', ronrom: 14000 }, { id: 'tapete', comodo: 'banheiro', nome: 'Embaixo do tapete', ronrom: 15000 },
  { id: 'toalha', comodo: 'lavanderia', nome: 'Atrás da toalha', ronrom: 16000 }, { id: 'tabua', comodo: 'lavanderia', nome: 'Atrás da tábua', ronrom: 16000 },
  ...[['paes', 'cozinha', 'Entre os pães'], ['estante', 'varanda', 'Na estante das plantas'], ['gabinete', 'banheiro', 'No gabinete da pia'], ['tanque', 'lavanderia', 'Embaixo do tanque'], ['armario', 'cozinha', 'No armário da cozinha'], ['fofos', 'varanda', 'Na pilha de almofadas'], ['rolos', 'banheiro', 'Entre as toalhas'], ['toalhas', 'lavanderia', 'Dobrado nas toalhas'], ['potes', 'cozinha', 'Atrás dos potes'], ['cachos', 'varanda', 'No rabo-de-gato'], ['espelho', 'banheiro', 'No reflexo do espelho'], ['armarioAlto', 'lavanderia', 'No armário do alto']].map(([id, comodo, nome], i) => ({ id, comodo, nome, ronrom: 15000, volta: i + 1 })),
];
function Comodos({ guardado = null } = {}) {
  const g = guardado && typeof guardado === 'object' && guardado.v === 1 ? guardado : {}, limpa = (x, de) => Object.fromEntries(Object.entries(x && typeof x === 'object' ? x : {}).filter(([k, v]) => de.some(c => c.id === k) && Number.isFinite(v)));
  const c = g.cuidado && typeof g.cuidado === 'object' ? g.cuidado : {}, inteiro = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  const e = { ...g, v: 1, abertos: limpa(g.abertos, COMODOS.slice(1)), cantos: limpa(g.cantos, CANTOS), cuidado: { n: inteiro(c.n), dia: inteiro(c.dia) } }; 
  const aberto = id => id === 'quarto' || id in e.abertos, abertos = () => COMODOS.filter(c => aberto(c.id)).map(c => c.id);
  const peixinhos = (daTrilha = 0) => inteiro(daTrilha) + e.cuidado.n;
 
  function falta(id, tem0) { const c = COMODOS.find(c => c.id === id); if (!c || aberto(id)) return null; const tem = { ...tem0, peixinhos: peixinhos(tem0 && tem0.peixinhos) }, l = k => ({ tem: Math.min(tem[k] || 0, c[k]), pede: c[k], ok: (tem[k] || 0) >= c[k] }), r = { nivel: l('nivel'), peixinhos: l('peixinhos'), ronrom: l('ronrom') }, vez = proxima() === id; return { ...r, vez, pode: vez && r.nivel.ok && r.peixinhos.ok && r.ronrom.ok }; }
  const proxima = () => { const c = COMODOS.find(c => !aberto(c.id)); return c ? c.id : null; };
  return { e, aberto, abertos, proxima, falta, peixinhos,
 
    ganha(dia) { if (!dia || e.cuidado.dia === dia) return 0; e.cuidado = { n: e.cuidado.n + 1, dia }; return 1; },
 
    abre(id, tem, agora = 1) { const f = falta(id, tem || {}); if (!f || !f.pode) return null; e.abertos[id] = agora || 1; return { custa: f.ronrom.pede }; },
    cantos: id => CANTOS.filter(c => c.comodo === id).map(c => ({ ...c, tem: c.id in e.cantos })),
 
    arruma(id, tem, agora = 1) { const c = CANTOS.find(c => c.id === id); if (!c || id in e.cantos || !aberto(c.comodo) || (c.volta || 0) > (tem && tem.voltas || 0) || !((tem && tem.ronrom || 0) >= c.ronrom)) return null; e.cantos[id] = agora || 1; return { custa: c.ronrom }; } };
}
const api = { Comodos, COMODOS, CANTOS };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, { Comodos, CANTOS, CASA_ABRE: api }); 
})(this);
