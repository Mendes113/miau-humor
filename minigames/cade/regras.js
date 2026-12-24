(raiz => {
const NUMEROS = { comodos: 5, hora: 3, medios: 1, dificeis: 3, dificeisAchados: 10, mexe: 8, ronrona: 18, rastro: 24, clarao: 40, alvo: 44, folga: 3, memoria: 10 }; 
const FALAS = ['Eu estava descansando.', 'Demorou.', 'Aqui é o meu escritório.', 'Finge que não viu.', 'Eu deixei você ganhar.', 'Fecha. Está entrando luz.', 'Você respira alto, sabia?', 'Isso não era esconderijo. Era endereço.', 'Agora perdeu a graça.', 'Ninguém me chamou para jantar?', 'Volta em dez minutos.', 'Já ia sair mesmo.'];
const FALAS_NOVO = ['Esse era bom. Vou ter que mudar.', 'Agora todo mundo sabe.', 'Risca esse da lista.'];
const FALAS_FIM = ['Amanhã eu escolho melhor.', 'Cinco vezes. Que falta do que fazer.', 'Agora é a sua vez de se esconder.', 'Eu ganhei. Você que não entendeu.'], FALA_TODOS = 'Trinta de trinta. Vou me mudar.';
const MUDEI = ['Errou. Mudei de lugar.', 'Eu estava ali. Estava.', 'Troquei de lugar. De nada.', 'Quase. Agora é outro.', 'Você piscou. Eu andei.'];
const LONGE = { frio: ['Frio.', 'Gelado.', 'Frio. Leva casaco.'], morno: ['Morno.', 'Morno. Só isso.'], quente: ['Quente.', 'Quente. Disfarça.'] };
const serve = f => !!f && f.v === 1 && typeof f === 'object';
 
function novaFicha(g, LUGARES) { const f = { v: 1, achados: {}, partidas: 0, ultimos: [] }; if (!serve(g)) return f; for (const k in LUGARES) { const n = g.achados && g.achados[k]; if (n > 0 && Number.isFinite(n)) f.achados[k] = Math.floor(n); } if (g.partidas > 0 && Number.isFinite(g.partidas)) f.partidas = Math.floor(g.partidas); if (Array.isArray(g.ultimos)) f.ultimos = g.ultimos.filter(k => Object.hasOwn(LUGARES, k)).slice(-NUMEROS.memoria); return f; }
const quantos = f => Object.keys(f.achados).length;
const graus = f => ['facil', ...(f.partidas >= NUMEROS.medios ? ['medio'] : []), ...(f.partidas >= NUMEROS.dificeis || quantos(f) >= NUMEROS.dificeisAchados ? ['dificil'] : [])];
const horaDe = f => Math.floor(f.partidas / NUMEROS.hora) % 3;
 
function sorteia(f, LUGARES, sorte = Math.random) {
  const pode = graus(f), comodos = [...new Set(Object.values(LUGARES).map(l => l.comodo))]; for (let i = comodos.length - 1; i > 0; i--) { const j = Math.floor(sorte() * (i + 1)); [comodos[i], comodos[j]] = [comodos[j], comodos[i]]; }
  return comodos.slice(0, NUMEROS.comodos).map(c => { const todos = Object.keys(LUGARES).filter(k => LUGARES[k].comodo === c && pode.includes(LUGARES[k].grau)), novos = todos.filter(k => !f.ultimos.includes(k)), l = novos.length ? novos : todos, p = l.map(k => f.achados[k] ? 1 : 4); let s = sorte() * p.reduce((a, b) => a + b, 0); for (let i = 0; i < l.length; i++) if ((s -= p[i]) < 0) return l[i]; return l.at(-1); });
}
 
const TAPA = ['moita', 'potes', 'cesto'], mostra = { rabo: l => l.pedaco === 'rabo', olhos: (l, k) => (l.pedaco === 'cabeca' || l.pedaco === 'corpo') && !l.espelho && !TAPA.includes(k) };
function sorteiaFase({ graus: g = ['facil'], so = null, comodo = null }, LUGARES, sorte = Math.random) {
  const mistura = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(sorte() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }, de = c => mistura(Object.keys(LUGARES).filter(k => LUGARES[k].comodo === c && (comodo || (so ? mostra[so](LUGARES[k], k) : g.includes(LUGARES[k].grau))))), comodos = mistura(new Set(Object.values(LUGARES).map(l => l.comodo)));
  return (comodo ? de(comodo) : comodos.map(c => de(c)[0])).slice(0, NUMEROS.comodos);
}
 
function outroLugar(id, LUGARES, iscas, sorte = Math.random) { const l = Object.keys(LUGARES).filter(k => k !== id && LUGARES[k].comodo === LUGARES[id].comodo && !iscas.some(i => i[1] === k)); return l.length ? l[Math.floor(sorte() * l.length)] : id; }
 
const espiando = (t, ajuda) => ajuda.ronrona || (t + 2) % 3.6 < 1.5;
 
function iscas(lista, id, sorte = Math.random) { const l = lista.filter(i => i[1] !== id).map(i => [sorte(), i]).sort((a, b) => a[0] - b[0]).map(i => i[1]); return l.slice(0, 2 + (sorte() < .6 ? 1 : 0)); }
 
function alvo(q, ponto) { const min = NUMEROS.alvo / ponto, cx = (q[0] + q[2] + 1) / 2, cy = (q[1] + q[3] + 1) / 2, w = Math.max(min, q[2] - q[0] + 1 + 2 * NUMEROS.folga) / 2, h = Math.max(min, q[3] - q[1] + 1 + 2 * NUMEROS.folga) / 2; return [cx - w, cy - h, cx + w, cy + h]; }
const acertou = (a, x, y) => x >= a[0] && x <= a[2] && y >= a[1] && y <= a[3];
const temperatura = (q, x, y) => { const d = Math.hypot(Math.max(q[0] - x, 0, x - q[2]), Math.max(q[1] - y, 0, y - q[3])); return d < 34 ? 'quente' : d < 84 ? 'morno' : 'frio'; };
 
const ajuda = (t, parado) => ({ mexe: parado >= NUMEROS.mexe || t >= NUMEROS.rastro, ronrona: t >= NUMEROS.ronrona, rastro: Math.max(0, Math.min(1, (t - NUMEROS.rastro) / 8)), clarao: t >= NUMEROS.clarao });
const api = { NUMEROS, FALAS, FALAS_NOVO, FALAS_FIM, FALA_TODOS, LONGE, MUDEI, outroLugar, espiando, novaFicha, quantos, graus, horaDe, sorteia, sorteiaFase, iscas, alvo, acertou, temperatura, ajuda };
if (typeof module !== 'undefined') module.exports = api; else raiz.Regras = api;
})(typeof window === 'undefined' ? globalThis : window);
