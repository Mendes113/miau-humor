const Avanco = (() => {
let A = null, mao = {}, dormiu = 0; const relogioDe = () => agoraMesmo();
function abre({ zerou = false } = {}) { A = AvancoGuardado({ le, poe: busca.get('pidao') === '1' ? () => {} : poeEm, agora: relogioDe, jogos: JOGOS, zerou }); jaEscolhia(); confere(); }
 
function jaEscolhia() { if (A.conf.tem('gato')) return; const u = le(ULTIMO); if (!leMeu(le(MEU)) && !(u && u !== 'rajado') && !TODOS.some(n => n !== 'rajado' && le(CHAVE + n)) && !(A.como === 'novo' && (u || le(CHAVE + 'rajado')))) return; A.conf.livraGato(); A.guarda('conf'); }
const NIVEL_DO_GATO = NIVEIS.find(x => x.da.includes('gato')).n, podeTrocar = () => !A || A.conf.tem('gato'), convida = () => !!A && A.conf.convida(), convidou = () => { if (A) { A.conf.convidou(); A.guarda('conf'); } };
 
function confere() { if (!A) return; const r = A.contaJogos(); A.exigencias(listaDe().e.feitas); for (const x of r) if (x.peixinhos) cumpre('peixinho', { novos: x.peixinhos }); else for (let i = 0; i < x.vezes; i++) cumpre('partida', { jogo: x.jogo, antes: i ? x.depois : x.antes, depois: x.depois }); }
const SOMA = { sache: () => ['cuidado', { oque: 'sache' }], refeicao: () => ['cuidado', { oque: 'refeicao' }], gostou: () => ['cuidado', { oque: 'carinho', semDiario: !temDiario() }], diario: () => ['diario'], flagra: d => ['flagra', d] };
let fila = [], cumpre = (...x) => { fila.push(x); if (fila.length > 60) fila.shift(); }; 
function aviso(sinal, dados = {}) { if (!A) return; if (sinal === 'deita') { A.conf.dormiu(dados.onde); A.guarda('conf'); } const s = SOMA[sinal]; if (s) A.soma(...s(dados)); if (sinal === 'carinho') { const k = dados.regiao; mao[k] = (mao[k] || 0) + dados.s; return; } if (sinal === 'solta') larga(); cumpre(sinal, dados); }
 
function larga() { const m = mao; mao = {}; for (const k in m) cumpre('carinho', { regiao: k, s: m[k] }); }
let juntou = 0; function passo(t, dt, J) { if (!A) return; if (t - juntou > 500) { juntou = t; larga(); } if (J && J.dormindo) { dormiu += dt / 1000; if (dormiu >= 1) { cumpre('sono', { s: dormiu }); dormiu = 0; } } }
addEventListener('pageshow', e => { if (e.persisted) confere(); });
 
const JA = { jogos: () => Object.values(partidasDe()).some(n => n > 0), areia: () => { try { return Object.keys(JSON.parse(le('jogo-gato-diario:' + id)).dias).length > 0; } catch { return false; } } }; let sabe = {};
 
const diaDe = () => { const h = new Date(agoraMesmo()); return Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) / 864e5; }, primeira = u => !A.conf.e.visto || u.dia === diaDe();
const usou = k => { if (!A) return true; const u = A.conf.e.usou || {}; if (u[k]) return true; if (primeira(u)) return false; return sabe[k + id] ??= JA[k](); };
function usa(k) { if (!A || (A.conf.e.usou || {})[k]) return; A.conf.e.usou = { ...A.conf.e.usou, [k]: 1 }; A.guarda('conf'); }
 
const mostraPeca = () => { A.conf.e.usou = { ...A.conf.e.usou, dia: diaDe(), peca: 0 }; A.guarda('conf'); }, faltaPeca = () => !!A && (A.conf.e.usou || {}).peca === 0;
return { NIVEL_DO_GATO, podeTrocar, convida, convidou, usou, usa, mostraPeca, faltaPeca, abre, aviso, passo, confere, tem: id => !A || A.conf.tem(id), get A() { return A; }, comPedidos(f) { cumpre = f; for (const x of fila.splice(0)) f(...x); }, exigencias(feitas) { if (A) A.exigencias(feitas); }, zera() { for (const k of Object.values(CHAVES_AVANCO)) for (const f of ['', '-v1', '-estragado']) tira(k + f); } };
})();
