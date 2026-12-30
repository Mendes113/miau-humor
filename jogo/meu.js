const MEU = 'jogo-gato-meu', LETRAS_NOME = 12, VERSAO_MONTE = '?v=13';
 
const EXEMPLOS_MEU = {
  frajola: { v: 1, desenho: 'preto', cor: 'preto', branco: 3, olhos: 'amarelo', idoso: true, ela: true, nome: 'Dona Frajola' },
  branco: { v: 1, desenho: 'preto', cor: 'branco', branco: 0, olhos: 'azul', idoso: false, ela: false, nome: 'Algodão' },
  rajado: { v: 1, desenho: 'rajado', cor: 'cinza', branco: 2, olhos: 'verde', idoso: false, ela: true, nome: 'Cecília' },
};
let meu = null, testeMeu = null, chegouAgora = false, monte = null;
const chaveMeu = () => MEU + (testeMeu ? '-teste' : ''), chaveDe = n => CHAVE + n + (n === 'meu' && testeMeu ? '-teste' : ''), lembra = n => { if (n !== 'meu' || !testeMeu) poeEm(ULTIMO, n); };
 
const temLetra = c => { const [b, ...ac] = c.normalize('NFD'); return /[\p{L}\d .'-]/u.test(b) && (b === ' ' || !!SALA.fonte[b]) && ac.every(a => a === '\u0327' ? /[cC]/.test(b) : !!ACENTO[a]); };
const nomeLimpo = s => [...String(s).normalize('NFC').replace(/’/g, "'")].filter(temLetra).join('').replace(/^ +/, '').replace(/ {2,}/g, ' ').slice(0, LETRAS_NOME), nomeVale = s => /\p{L}/u.test(s);
 
function leMeu(texto) {
  let g = null; try { g = JSON.parse(texto); } catch { } if (!g || g.v !== 1 || !TODOS.includes(g.desenho) || typeof g.cor !== 'string' || !/^[a-z]+$/.test(g.cor) || ![0, 1, 2, 3].includes(g.branco) || !['verde', 'amarelo', 'ambar', 'azul'].includes(g.olhos) || typeof g.idoso !== 'boolean' || typeof g.ela !== 'boolean' || typeof g.nome !== 'string') return null;
  const nome = nomeLimpo(g.nome).trim(); return nomeVale(nome) ? { v: 1, desenho: g.desenho, cor: g.cor, branco: g.branco, olhos: g.olhos, idoso: g.idoso, ela: g.ela, nome, ...(g.de ? { de: g.de } : {}) } : null;
}
function usaMeu(r) { meu = r; if (r) { NOMES.meu = r.nome; ELA.meu = r.ela; SO_DELE.meu = falasDoMeu(r); } else { delete NOMES.meu; delete ELA.meu; delete SO_DELE.meu; } delete retratos.meu; if (window.GATOS) delete GATOS.meu; }
 
const vozDaReceita = r => r.desenho !== 'rajado' ? r.desenho : r.idoso ? 'rajado-velho' : 'rajado-novo', vozDe = n => n === 'meu' && meu ? vozDaReceita(meu) : n;
 
const pegando = {}, pega = src => pegando[src] ||= new Promise((ok, no) => { let n = 0; const tenta = () => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); if (++n < 3) return setTimeout(tenta, 500 * 2 ** n); delete pegando[src]; no(Error('nao chegou ' + src)); }; document.head.append(s); }; tenta(); });
const pegaDesenho = n => Promise.all([pega('monte/cores.js' + VERSAO_MONTE), window.GATOS && GATOS[n] ? null : pega(`gatos/${n}.js` + VERSAO_MONTE), pega(`monte/${n}.js` + VERSAO_MONTE)]);
async function fazMeu() { const r = meu; await pegaDesenho(r.desenho); if (meu !== r) return false; if (!CORES[r.desenho].some(c => c.id === r.cor)) { usaMeu(null); return false; } if (!GATOS.meu) GATOS.meu = monta(r, GATOS, MONTE_DADOS); return true; } 
function carregaMeu() { if (!meu) return Avanco.podeTrocar() ? abreEscolha() : carrega('rajado'); fazMeu().then(foi => { if (foi) abre('meu'); else if (escolha) { escolha.qual = null; escolha.indo = false; sujo = true; } else abreEscolha(); }, deNovo); }
async function abreMontagem(modo) {
  if (!escolha || escolha.indo || escolha.abrindo || monte) return; const E = escolha; E.abrindo = true;
  try { await Promise.all([pega('monte/monte.js' + VERSAO_MONTE), pega('monte/vitrine.js' + VERSAO_MONTE), pegaDesenho(modo === 'B' ? meu.desenho : 'rajado')]); if (escolha === E && !monte) abreMonte(modo); }
  catch (e) { console.error(e); if (monte) { const entrou = history.state && 'monte' in history.state; acabaMonte(); if (entrou) history.back(); } } 
  E.abrindo = false; sujo = true;
}
 
function popMonte(estado) {
  const n = estado && estado.monte; if (!monte) { if (n === undefined || n === null) return false; history.back(); return true; } 
  if (monte.fim) { if (n === undefined || n === null) { monte.fim.historico = true; sujo = true; } return true; } if (monte.modo === 'A' && typeof n === 'number') { poePasso(n); return true; } saiMonte(); return true;
}
