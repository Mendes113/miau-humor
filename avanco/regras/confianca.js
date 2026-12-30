(function (raiz) {
const { NIVEIS, CARGOS } = typeof require === 'function' ? require('./niveis.js') : raiz;
const SOMA = {
  cuidado: { sache: 5, refeicao: 3, carinho: 4, teto: 12 }, 
  partida: [5, 3, 2, 2, 2, 2, 2, 1], 
 
  veterano: 1, 
  peixinho: 1, 
  diario: 3, 
  sem_diario: 1, 
  flagra: [12, 3], 
  pedido: 2, exigencia: 6,
};
 
const SOBE = [0, 10, 12, 38, 12, 52, 54, 54, 54, 52, 54, 54, 54, 54, 54, 56, 56, 56, 56, 56, 58, 58, 58, 58, 58, 62, 62, 62, 62, 62], MAX = 30;
 
const VOLTA = 75, VOLTAS = 12;
const PEDE = SOBE.reduce((l, n) => [...l, l.at(-1) + n], [0]); 
const TETO_VETERANO = 9;
const nivelDe = xp => { let n = 1; while (n < MAX && xp >= PEDE[n + 1]) n++; return n; };
const diaDe = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; }; 
const inteiro = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
 
function comecoDe(v) {
  const dias = Math.max(inteiro(v.dias), inteiro(v.diario)), bruto = inteiro(v.exigencias) * SOMA.exigencia + inteiro(v.partidas) * SOMA.veterano + Math.min(inteiro(v.partidas), dias) * (SOMA.partida[0] - SOMA.veterano) + inteiro(v.diario) * SOMA.diario + inteiro(v.flagras) * SOMA.flagra[0] + dias * (SOMA.cuidado.sache + SOMA.cuidado.carinho);
  return { bruto, xp: Math.min(bruto, PEDE[TETO_VETERANO]) };
}
 
const certo = d => Number.isFinite(d) && d > 15000 && d < 60000;
function primeiroDia(lista, diario, flagras) { const o = x => x && typeof x === 'object' ? x : {}, l = [...Object.values(o(o(lista).feitas)).filter(t => t > 1e12).map(diaDe), ...Object.keys(o(o(diario).dias)).map(Number), ...Object.values(o(o(flagras).fotos)).map(f => o(f).dia)].filter(certo); return l.length ? Math.min(...l) : 0; }
function primeiraFoto(flagras) { const f = flagras && typeof flagras === 'object' && flagras.fotos && typeof flagras.fotos === 'object' ? Object.entries(flagras.fotos).filter(([, v]) => v && Number.isFinite(v.dia)) : []; return f.length ? f.reduce((a, b) => b[1].dia < a[1].dia ? b : a)[0] : null; }
 
function veteranoDe({ lista, diario, flagras, jogos } = {}) {
  const obj = x => x && typeof x === 'object' ? x : {}, n = x => Object.keys(obj(x)).length;
  return { exigencias: Object.values(obj(obj(lista).feitas)).filter(Boolean).length, partidas: Object.values(obj(jogos)).reduce((s, f) => s + inteiro(obj(f).cacadas || obj(f).partidas), 0), diario: Object.values(obj(obj(diario).dias)).filter(d => obj(d).guardou).length, flagras: n(obj(flagras).fotos), dias: inteiro(obj(flagras).dias), desde: primeiroDia(lista, diario, flagras), foto: primeiraFoto(flagras) };
}
const GRADE = 4; 
function Confianca({ guardado = null, agora, veterano = null } = {}) {
  const g = guardado && typeof guardado === 'object' && guardado.v === 1 ? guardado : null, limpo = () => ({ cuidado: 0, partidas: 0, diario: 0, feitos: {}, veio: {} });
  const e = { v: 1, xp: 0, dia: 0, dias: 0, hoje: limpo(), exigencias: {}, flagras: {}, veterano: 0, desde: 0, foto: null, saches: 0, dorme: {}, ja: {}, ...g };
  e.xp = Number.isFinite(e.xp) && e.xp > 0 ? e.xp : 0; for (const k of ['dia', 'dias', 'veterano', 'desde', 'saches']) e[k] = inteiro(e[k]); if (!e.hoje || typeof e.hoje !== 'object') e.hoje = limpo(); e.hoje = { ...limpo(), ...e.hoje }; if (!e.hoje.veio || typeof e.hoje.veio !== 'object') e.hoje.veio = {}; for (const k of ['exigencias', 'flagras', 'dorme', 'ja']) if (!e[k] || typeof e[k] !== 'object') e[k] = {};
 
  const antes = (x, id) => { const o = inteiro(g.grade) || 1, a = x.antes && !Array.isArray(x.antes) && typeof x.antes === 'object' ? x.antes[id] : x.antes; return Array.isArray(a) ? a[o - 1] : o < 3 ? a : undefined; }; if (g && !(g.grade >= GRADE)) { for (const x of NIVEIS) for (const id of x.da) if (antes(x, id) <= nivelDe(e.xp) && x.n > nivelDe(e.xp)) e.ja[id] = 1; e.convite = 1; } if (!(e.grade > GRADE)) e.grade = GRADE;
 
  if (!g && veterano) { const c = comecoDe(veterano); if (c.bruto > 0) { e.xp = c.xp; e.veterano = nivelDe(c.xp); e.dias = Math.max(inteiro(veterano.dias), inteiro(veterano.diario)); e.desde = inteiro(veterano.desde); e.foto = veterano.foto || null; e.convite = 1; } }
 
  function chega(t) { const d = diaDe(t); if (d > e.dia) { if (e.dia || !e.veterano) e.dias++; e.dia = d; e.desde ||= d; e.hoje = limpo(); } else if (d < e.dia - 1) e.dia = d; return e.dias; }
  if (Number.isFinite(agora)) chega(agora);
  const nivel = () => nivelDe(e.xp), voltas = () => Math.max(0, Math.min(VOLTAS, Math.floor((e.xp - PEDE[MAX]) / VOLTA))), abertos = () => NIVEIS.filter(x => x.n <= nivel());
  const vale = {
    cuidado({ oque, semDiario }) {
      let v = Math.min(SOMA.cuidado[oque] || 0, SOMA.cuidado.teto - e.hoje.cuidado); if (oque === 'teto' || v < 0) v = 0; if (oque === 'sache') { if (e.hoje.feitos.sache) v = 0; else e.saches++; } e.hoje.cuidado += v; e.hoje.feitos[oque] = 1;
      if (oque === 'carinho' && semDiario && !e.hoje.diario) { e.hoje.diario = 1; v += SOMA.sem_diario; } return v; },
    partida() { return SOMA.partida[Math.min(e.hoje.partidas++, SOMA.partida.length - 1)]; },
    peixinho: ({ novos = 1 }) => inteiro(novos) * SOMA.peixinho, 
    diario() { if (e.hoje.diario) return 0; e.hoje.diario = 1; return SOMA.diario; },
    flagra({ qual, nova }) { const n = nova !== undefined ? nova && !e.flagras[qual] : !e.flagras[qual]; e.flagras[qual] = 1; e.foto ||= qual || null; return SOMA.flagra[n ? 0 : 1]; },
    pedido: () => SOMA.pedido, 
    exigencia({ id }) { if (!id || e.exigencias[id]) return 0; e.exigencias[id] = 1; return SOMA.exigencia; },
  };
  return { e, nivel, chega, voltas,
 
    convida() { return !e.convite && this.tem('gato'); }, convidou() { e.convite = 1; }, livraGato() { e.ja.gato = 1; e.convite = 1; },
 
    dormiu(onde) { if (typeof onde === 'string' && onde) e.dorme[onde] = inteiro(e.dorme[onde]) + 1; },
 
    vida(agora) { const d = Number.isFinite(agora) ? diaDe(agora) : e.dia, l = Object.entries(e.dorme).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]); return { dias: e.desde && d > e.desde ? d - e.desde : null, saches: e.saches || null, foto: e.foto, dorme: l.length ? l[0][0] : null, veterano: e.veterano > 0 }; },
 
    soma(tipo, dados, agora) { if (Number.isFinite(agora)) chega(agora); const faz = Object.hasOwn(vale, tipo) && vale[tipo]; if (!faz) return { ganhou: 0, subiu: [], volta: 0 }; const era = nivel(), voltaEra = voltas(), ganhou = faz(dados || {}); e.xp += ganhou; if (ganhou) e.hoje.veio[tipo] = inteiro(e.hoje.veio[tipo]) + ganhou; const subiu = []; for (let n = era + 1; n <= nivel(); n++) subiu.push(n); return { ganhou, subiu, volta: voltas() > voltaEra ? voltas() : 0 }; },
 
    falta() { const n = nivel(); if (n === MAX && voltas() === VOLTAS) return { tem: 1, de: 1, falta: 0, u: 1 }; const de = n === MAX ? VOLTA : SOBE[n], tem = e.xp - PEDE[n] - (n === MAX ? voltas() * VOLTA : 0); return { tem, de, falta: de - tem, u: tem / de }; },
    cargo: ela => { const c = CARGOS.filter(c => c.n <= nivel()).at(-1); return ela && c.ela || c.nome; },
    hoje: () => ({ dias: e.dias, cuidado: e.hoje.cuidado, teto: SOMA.cuidado.teto, partidas: e.hoje.partidas, proxima: SOMA.partida[Math.min(e.hoje.partidas, SOMA.partida.length - 1)], diario: !!e.hoje.diario, veio: { ...e.hoje.veio } }), 
 
    proximos: (quantos = 3) => NIVEIS.filter(x => x.n > nivel() && !x.da.every(id => e.ja[id])).slice(0, quantos),
 
    tem(id) { const x = NIVEIS.find(x => x.da.includes(id)); return !x || x.n <= nivel() || !!e.ja[id] || !!e.veterano && !!x.era; },
    premios: () => [...new Set([...abertos().flatMap(x => x.da), ...Object.keys(e.ja)])] };
}
const api = { Confianca, SOMA, SOBE, PEDE, MAX, VOLTA, VOLTAS, TETO_VETERANO, nivelDe, comecoDe, veteranoDe };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, { Confianca, CONFIANCA: api });
})(this);
