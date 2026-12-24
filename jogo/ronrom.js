(function (raiz) {
const HORA = 3600e3, MINUTO = 60e3;
const CASA = { por_hora: 30, dormindo: 1.5, junta_h: 8, dobro_min: 30, carinho_s: 2, placa_min: 30, fora_ms: 60e3, noite_h: 5, voltou_h: 4, presente_h: [4, 8], repetido: 20, repetido_semana: 100, pesa: { novo: 3, tem: 1 }, partidas_pagam: true }; 
 
const PECAS = [{ id: 'caixa', nome: 'Caixa de papelão', preco: 120, rende: 10, lugar: true }, { id: 'caminha', nome: 'Caminha', preco: 600, rende: 20, lugar: true }, { id: 'comedouro', nome: 'Comedouro na janela', preco: 900, rende: 20, nova: true }, { id: 'manta', nome: 'Manta de crochê', preco: 1300, rende: 30, lugar: true, nova: true }, { id: 'arranhador', nome: 'Arranhador', preco: 2000, rende: 40, lugar: true },
  { id: 'casinha', nome: 'Casinha de feltro', preco: 2400, rende: 60, lugar: true, nova: true }, { id: 'fonte', nome: 'Fonte de água', preco: 3200, rende: 60, nova: true }, { id: 'prateleira', nome: 'Prateleira dele', preco: 4200, rende: 80, lugar: true, nova: true }, { id: 'rede', nome: 'Rede na janela', preco: 6000, rende: 80, lugar: true }], LUGAR = new Set(PECAS.filter(p => p.lugar).map(p => p.id));
const PRESENTES = ['meia', 'tampinha', 'pena', 'lapis', 'folha', 'pregador', 'recibo', 'chinelo'];
 
function madrugada(hora, horas) { let s = 0; for (let d = 0; 24 * d - 24 < horas; d++) { const a = hora - horas, x = -24 * d; s += Math.max(0, Math.min(hora, x + 6) - Math.max(a, x)); } return s >= 2; }
 
const CHUVA = 1 / 4;
function choveEm(ms) { const D = new Date(ms); let h = D.getFullYear() * 372 + D.getMonth() * 31 + D.getDate(); h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); h = Math.imul(h ^ h >>> 12, 0x297a2d39); return ((h ^ h >>> 15) >>> 0) / 4294967296 < CHUVA; }
function Casa({ guardado, agora, sorte = Math.random, partidas = {} }) {
  const g = guardado && guardado.v === 1 ? guardado : null;
 
  const e = { v: 1, visto: agora, total: 0, resto: 0, placa: 0, pecas: [], colecao: [], chao: [], dobro: 0, partidas: { ...partidas }, gostou: false, ...g }; if (!Array.isArray(e.daSemana)) e.daSemana = []; if (!Array.isArray(e.guardadas)) e.guardadas = []; if (!e.cores || typeof e.cores !== 'object' || Array.isArray(e.cores)) e.cores = {}; 
 
  const taxa = () => CASA.por_hora + PECAS.reduce((s, p) => s + (e.pecas.includes(p.id) ? p.rende : 0), 0);
  function soma(v) { e.resto += v; const n = Math.floor(e.resto + 1e-9); e.resto = Math.max(0, e.resto - n); return n; }
 
  function sorteia() {
    const tem = new Set([...e.colecao, ...e.chao.filter(Boolean)]), faltam = PRESENTES.filter(p => !tem.has(p)), l = tem.size < 2 || e.seca >= 2 && faltam.length ? faltam : PRESENTES, peso = p => tem.has(p) ? CASA.pesa.tem : CASA.pesa.novo;
    let r = sorte() * l.reduce((s, p) => s + peso(p), 0); const saiu = l.find(p => (r -= peso(p)) < 0) || l.at(-1); e.seca = tem.has(saiu) ? (e.seca || 0) + 1 : 0; return saiu;
  }
  return { e, taxa,
    dobrado: () => e.dobro > 0,
 
 
    passo(agora, { aberto = true, dormindo = false } = {}) {
      const dt = agora - e.visto; e.visto = agora; if (!(dt > 0)) return { ganhou: 0 }; 
      if (dt > CASA.fora_ms) {
        const n = soma(taxa() * Math.min(dt, CASA.junta_h * HORA) / HORA), placa = dt >= CASA.placa_min * MINUTO, novos = CASA.presente_h.filter(h => dt >= h * HORA).map(() => { const p = sorteia(), i = e.chao.indexOf(null); if (i < 0) e.chao.push(p); else e.chao[i] = p; return p; });
        if (placa) e.placa += n; else e.total += n; return { ganhou: n, fora: dt / HORA, placa, presentes: novos };
      }
      let v = taxa() * dt / HORA * (aberto && dormindo ? CASA.dormindo : 1); if (aberto && e.dobro > 0) { v *= 1 + Math.min(dt, e.dobro) / dt; e.dobro = Math.max(0, e.dobro - dt); }
      const n = soma(v); e.total += n; return { ganhou: n };
    },
    dobra() { e.dobro = CASA.dobro_min * MINUTO; },
 
    carinho(s) { if (s < CASA.carinho_s) return false; this.dobra(); return true; },
 
    jogou(agora, vale = () => 0) { let entrou = 0; for (const k in agora) { if (e.partidas[k] !== undefined) for (let n = Math.max(e.partidas[k], agora[k] - 60) + 1; n <= agora[k]; n++) entrou += vale(k, n); e.partidas[k] = agora[k]; } e.total += entrou; return entrou; },
    pega() { const n = e.placa; e.total += n; e.placa = 0; return n; },
    pegaPresente(i) { const id = e.chao[i]; if (!id) return null; e.chao[i] = e.chao.length > 2 ? e.chao.splice(2, 1)[0] : null; while (e.chao.length && !e.chao.at(-1)) e.chao.pop(); const novo = !e.colecao.includes(id); const s = e.daSemana.indexOf(id), vale = novo ? 0 : s < 0 ? CASA.repetido : CASA.repetido_semana, conta = l => l.filter(x => x === id).length; if (novo) e.colecao.push(id); e.total += vale;
      if (s >= 0 && (!novo || conta(e.daSemana) > conta(e.chao))) e.daSemana.splice(s, 1); return { id, novo, ...(vale === CASA.repetido_semana ? { semana: true } : {}) }; }, 
 
    traz() { const p = sorteia(); let i = [0, 1].find(k => !e.chao[k]); if (i === undefined) { i = 1; e.chao.splice(2, 0, e.chao[1]); } e.chao[i] = p; e.daSemana.push(p); return i; },
    compra(id) { const p = PECAS.find(x => x.id === id); if (!p || e.pecas.includes(id) || e.total < p.preco) return false; e.total -= p.preco; e.pecas.push(id); return true; },
 
    postas: () => e.pecas.filter(p => !e.guardadas.includes(p)),
    guarda(id) { if (!e.pecas.includes(id)) return null; const i = e.guardadas.indexOf(id); if (i < 0) e.guardadas.push(id); else e.guardadas.splice(i, 1); return i < 0; },
    novas: () => PECAS.filter(p => p.nova && e.pecas.includes(p.id)).length,
 
    deita() { const la = this.postas().filter(p => LUGAR.has(p)), o = la.filter(p => p !== 'caixa'); if (!la.length) return null; if (la.includes('caixa') && (!o.length || sorte() < .5)) return 'caixa'; return o[Math.min(o.length - 1, sorte() * o.length | 0)]; },
 
    fala: (horas, hora) => horas >= CASA.noite_h && madrugada(hora, horas) ? 'noite' : horas >= CASA.voltou_h ? 'voltou' : null,
  };
}
const api = { Casa, CASA, PECAS, PRESENTES, madrugada, choveEm };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
