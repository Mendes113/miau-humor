(function (raiz) {
const PERTO = 7, SEMANA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
 
const lerVet = (gato, hoje) => { const D = typeof PATACASA !== 'undefined' ? PATACASA : typeof require === 'function' ? require('../vet/dados.js') : null, P = D && D(hoje), pet = P && P.pets.find(p => p.id === gato); return pet ? { vet: P.VET, pet } : null; };
const num = (a, m, d) => Date.UTC(a, m - 1, d) / 864e5, hojeDe = ms => { const d = new Date(ms); return num(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
 
function dia(s, desde) { const [d, m, a] = s.split('/').map(Number); if (a) return num(a, m, d); const ano = new Date(desde * 864e5).getUTCFullYear(), v = num(ano, m, d); return v >= desde ? v : num(ano + 1, m, d); }
const escrito = n => { const d = new Date(n * 864e5), p = v => String(v).padStart(2, '0'); return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`; };
 
function ficha(dados, hoje) {
  if (!dados) return null; const ats = dados.pet.atendimentos.map(a => ({ ...a, dia: dia(a.data) })).filter(a => a.dia <= hoje).sort((a, b) => b.dia - a.dia), doses = {};
  for (const a of ats) for (const v of a.vacinas || []) if (v.reforco && !doses[v.nome]) doses[v.nome] = { nome: v.nome, vacina: true, dia: dia(v.reforco) };
  const vacinas = Object.values(doses).sort((a, b) => a.dia - b.dia), r = ats[0] && ats[0].retorno, cuidados = [...vacinas, ...(r && r.marcado ? [{ nome: 'Retorno', vacina: false, dia: dia(r.data, ats[0].dia) }] : [])].sort((a, b) => a.dia - b.dia);
  const p = cuidados[0] ? { ...cuidados[0], faltam: cuidados[0].dia - hoje } : null;
  return { vet: dados.vet.nome, vacinas, proximo: p, perto: !!p && p.faltam <= PERTO, pesos: ats.filter(a => a.peso).slice(0, 4).map(a => a.peso).reverse(), ultima: ats[0] ? ats[0].dia : null };
}
 
const prazo = n => n === 0 ? ['é hoje'] : n > 0 ? [n === 1 ? 'falta' : 'faltam', n === 1 ? '1 dia' : n + ' dias'] : ['há', n === -1 ? '1 dia' : -n + ' dias'];
const FALAS = { dia: 'Eu vi a maleta. Não estou em casa.', visita: 'Tem visita marcada.', sem: 'Sem veterinária? Que pena. Que pena mesmo.', vacina: q => `${q} tem vacina. Já escolhi o esconderijo.` };
 
function falaDaVisita(f) { if (!f) return FALAS.sem; const p = f.proximo; if (!p || p.faltam < 0 || p.faltam > PERTO) return FALAS.dia; if (!p.vacina) return FALAS.visita; return FALAS.vacina(p.faltam === 0 ? 'Hoje' : p.faltam === 1 ? 'Amanhã' : SEMANA[new Date(p.dia * 864e5).getUTCDay()]); }
 
function comModo(dados, hoje, modo) { if (modo === 'sem') return null; const f = ficha(dados, hoje), p = f && f.proximo; return p && modo === 'perto' ? ficha(dados, p.dia - 3) : p && modo === 'passou' ? ficha(dados, p.dia + 5) : f; }
const api = { lerVet, hojeDe, dia, escrito, ficha, prazo, falaDaVisita, comModo, PERTO };
if (typeof module !== 'undefined') module.exports = api; else raiz.Vet = api;
})(this);
