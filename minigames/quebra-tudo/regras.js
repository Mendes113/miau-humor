const Regras = (() => {
  const TRECHOS = [[4, 88], [24, 88], [24, 102], [24, 118], [32, 134], [4, 134]]; 
  const FAIXAS = [1, 1.08, 1.16], JANELAS = [.15, .135, .12], FURA = .1; 
  const ULTIMA = 108, FIM = 112, VISTA = 3, DEGRAUS = [28, 52, 76], VIDAS = 3; 
  const CONJUNTOS = {
    brinquedos: { ratinho: 'Ratinho', novelo: 'Novelo de lã', guizo: 'Guizo', peixe: 'Peixinho', penas: 'Penas', mola: 'Mola' },
    casa: { copo: 'Copo', caneca: 'Caneca', vaso: 'Vaso', retrato: 'Porta-retrato', controle: 'Controle remoto', rolo: 'Rolo de papel' } };
  let COISAS = CONJUNTOS.brinquedos, faixa = 0; const faixaDe = nivel => nivel > 6 ? 2 : nivel > 3 ? 1 : 0;
  const PROIBIDOS = { cacto: 'Ai!', borrifador: 'Água!', pepino: 'Pepino!' }; 
  const FALAS = ['Já estava assim.', 'Foi o vento.'], FALAS_SUSTO = ['Eu nem queria.', 'Isso não valeu.'];
  function quando(b) { let s = 0; for (const [n, v] of TRECHOS) { if (b <= n) return (s + b * 60 / v) / FAIXAS[faixa]; s += n * 60 / v; b -= n; } return (s + b * 60 / TRECHOS.at(-1)[1]) / FAIXAS[faixa]; }
  function batida(t) { t *= FAIXAS[faixa]; let b = 0; for (const [n, v] of TRECHOS) { const d = n * 60 / v; if (t <= d) return b + t * v / 60; t -= d; b += n; } return b + t * TRECHOS.at(-1)[1] / 60; }

 
  const NUMEROS = { niveis: [0, 30, 90, 170, 270, 390, 530, 690, 870, 1070], ponto: 1, bonus: 5, cada: 10, mosca: .045, 
    contratempos: [6, 2], duplas: [4, 1], proibidos: [7, 1.5], 
    aperto: .38, fila: 5, placa: 4 }; 
  const nivelDe = p => { let n = 1; while (n < NUMEROS.niveis.length && p >= NUMEROS.niveis[n]) n++; return n; };
 
  function novaFicha(g) { const o = g && g.v === 1 ? g : {}, n = v => Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0; return { v: 1, pontos: n(o.pontos), recorde: n(o.recorde), partidas: n(o.partidas), ensinou: o.ensinou === true, viu: o.viu === true }; }

 
  const folgado = l => { const t = l.map(n => quando(n.b)).sort((x, y) => x - y); for (let i = 2; i < t.length; i++) if (t[i] - t[i - 2] < NUMEROS.aperto - 1e-6) return false; return true; };
 
  function carta({ nivel = 1, ensina = false, mostra = false, so = null, alvo = null, cactos = 0 } = {}, sorte = Math.random) { 
    faixa = faixaDe(nivel); const um = l => l[sorte() * l.length | 0], mistura = l => { for (let i = l.length - 1; i > 0; i--) { const j = sorte() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
    const B = [[0, 1, 2], [0, 2, 3], [0, 1, 3], [0, 1, 2, 3]], C = [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2], [0, 2, 3]], tempos = mostra ? [20, 22, 26] : [20, 22, 24, 26], ULT = ULTIMA, k = Math.max(1, Math.min(nivel, NUMEROS.niveis.length)) - 1;
    for (let c = 28; c < ULT; c += 4) for (const x of c === 48 ? [0, 1, 2] : um(c < 52 ? B : C)) tempos.push(c + x);
    let l = [], lado = 1, seguidos = 0; const outro = p => { const troca = sorte() < p || seguidos >= 2; seguidos = troca ? 0 : seguidos + 1; if (troca) lado = 1 - lado; };
    if (ensina) [6, 10, 14, 18].forEach((b, i) => l.push({ b, lado: i % 2, ensina: i + 1 })); else tempos.unshift(6, 8, 10, 12, 14, 16, 18);
    for (const b of tempos) { outro(.6); l.push({ b, lado }); } l.push({ b: ULT, lado: 0 }, { b: ULT, lado: 1 });

    const em = b => l.filter(n => n.b === b), cabe = n => { const o = [...l, n].sort((x, y) => x.b - y.b); if (!folgado(o)) return false; let c = 1; for (let i = 1; i < o.length; i++) { c = o[i].b - o[i - 1].b === .5 ? c + 1 : 1; if (c > NUMEROS.fila) return false; } return true; };
    const quantos = ([a, mais]) => Math.round(a + mais * k), comeco = k < 3 ? 52 : 28; 
    let faltaD = quantos(NUMEROS.duplas) - 1, faltaC = quantos(NUMEROS.contratempos), faltaN = cactos || quantos(NUMEROS.proibidos); const inteiras = mistura([...new Set(l.map(n => n.b))].filter(b => b >= comeco && b < ULT));
    for (const b of inteiras) if (faltaD && em(b).length === 1) { const n = { b, lado: 1 - em(b)[0].lado }; if (cabe(n)) { l.push(n); faltaD--; } }
    for (const facil of [true, false]) for (const b of inteiras) { 
      const a = em(b), d = em(b + 1); if (!faltaC || a.length !== 1 || d.length !== 1 || em(b + .5).length || b + 1 === ULT || facil !== (a[0].lado === d[0].lado)) continue; const n = { b: b + .5, lado: 1 - a[0].lado }; if (cabe(n)) { l.push(n); faltaC--; } }
 
    const N = []; if (mostra) N.push({ b: 24, lado: 1 - em(22)[0].lado, nao: true, ensina: 5 });
    const vagas = []; for (let b = mostra ? 28 : 22; b < ULT - 1; b++) for (const lado of [0, 1]) vagas.push([sorte() * (b < 52 ? 1 : 1.7) * (em(b).length ? 1.3 : 1), b, lado]); vagas.sort((x, y) => y[0] - x[0]);
    const cedo = vagas.filter(v => v[1] < 52), poucos = N.length + 2; for (const [lista, ate] of [[cedo, poucos], [vagas, faltaN]]) for (const [, b, lado] of lista) { if (N.length >= ate) break; 
      if ([...l, ...N].some(n => n.lado === lado && Math.abs(n.b - b) < 1) || N.some(n => Math.abs(n.b - b) < (k < 6 ? 2 : 1))) continue; N.push({ b, lado, nao: true }); }
    const veste = (lista, nomes) => { let saco = [], ultimo = ''; for (const n of lista) { if (!saco.length) saco = mistura([...nomes]); let i = saco.findIndex(x => x !== ultimo); if (i < 0) i = 0; n.tipo = ultimo = saco.splice(i, 1)[0]; n.t = quando(n.b); } }, ordem = (x, y) => x.b - y.b;
    l.sort(ordem); if (alvo) { 
      for (let i = 0; i < l.length; i += 4) { const g = l.slice(i, i + 4), certos = mistura(g.map((_, j) => j < 2)); g.forEach((n, j) => { if (!certos[j] && !n.ensina) n.livre = true; }); } veste(l.filter(n => !n.livre), [alvo]); veste(l.filter(n => n.livre), Object.keys(COISAS).filter(k => k !== alvo)); }
    else veste(l, so ? [so] : Object.keys(COISAS)); veste(N.sort(ordem), cactos ? ['cacto'] : Object.keys(PROIBIDOS)); return [...l, ...N].sort(ordem);
  }

  function Partida(notas, pontos = 0) { 
    const ev = [], conta = {}, de = notas.filter(n => !n.nao && !n.livre).length, folga = JANELAS[faixa]; let outros = 0, seguidas = 0, maior = 0, bons = 0, ganho = 0, sustos = 0, moscas = 0; for (const k in COISAS) conta[k] = 0; for (const n of notas) n.fim = null;
    const quebra = (n, t) => { n.fim = 'quebrou'; conta[n.tipo]++; if (n.livre) { outros++; seguidas = 0; ev.push({ tipo: 'quebra', nota: n, dif: t - n.t, errado: true }); return; } bons++; seguidas++; maior = Math.max(maior, seguidas); ganho += NUMEROS.ponto + (seguidas % NUMEROS.cada ? 0 : NUMEROS.bonus); ev.push({ tipo: 'quebra', nota: n, dif: t - n.t }); if (Math.abs(t - n.t) <= NUMEROS.mosca) { moscas++; ev.push({ tipo: 'mosca', nota: n }); } }; 
    const acabou = () => sustos >= VIDAS;
    return {
      notas, eventos: () => ev.splice(0), estado: () => ({ seguidas, maior, conta, total: bons, de, outros, sustos, moscas, acabou: acabou(), ganho, pontos: pontos + ganho, nivel0: nivelDe(pontos), nivel: nivelDe(pontos + ganho) }),
      toca(l, t) { 
        if (acabou()) return; let melhor = null; for (const n of notas) if (!n.fim && n.lado === l && Math.abs(n.t - t) < .4 && (!melhor || Math.abs(n.t - t) < Math.abs(melhor.t - t))) melhor = n;
        const perto = melhor ? Math.abs(melhor.t - t) : 9;
        if (melhor?.nao) { if (perto <= FURA) { melhor.fim = 'susto'; sustos++; seguidas = 0; ev.push({ tipo: 'susto', nota: melhor, sustos }); } else ev.push({ tipo: 'vazio', lado: l, nota: null, dica: '' }); }
        else if (perto <= folga) quebra(melhor, t); else { if (melhor) seguidas = 0; ev.push({ tipo: 'vazio', lado: l, nota: melhor, dica: melhor && !melhor.livre ? melhor.t > t ? 'Cedo' : 'Tarde' : '' }); }
      },
      passo(t) { if (acabou()) return; for (const n of notas) { if (n.fim) continue; if (n.t > t) break; if (t > n.t + (n.nao ? FURA : folga)) { n.fim = 'passou'; if (!n.nao && !n.livre) { seguidas = 0; ev.push({ tipo: 'passou', nota: n }); } } } },
    };
  }
  return { TRECHOS, FAIXAS, JANELAS, FURA, ULTIMA, FIM, VISTA, DEGRAUS, VIDAS, PROIBIDOS, FALAS_SUSTO, faixaDe, get faixa() { return faixa; }, usaFaixa(f) { faixa = f; }, CONJUNTOS, get COISAS() { return COISAS; }, usa(nome) { COISAS = CONJUNTOS[nome] || CONJUNTOS.brinquedos; }, FALAS, NUMEROS, nivelDe, novaFicha, folgado, quando, batida, carta, Partida };
})();
if (typeof module !== 'undefined') module.exports = Regras;
