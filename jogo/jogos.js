const nivelDe = p => NUMEROS_JOGOS.niveis.filter((n, i) => !i || p >= n).length, serve = f => f && f.v === 1, conta = x => x > 0 ? Math.floor(x) : 0; 
const capaNova = faz => { const c = document.createElement('canvas'); c.width = 134; c.height = 70; faz(c.getContext('2d')); return c; };
const JOGOS = [
  { id: 'cade', nome: 'Cadê?', onde: '../minigames/cade/', guardado: 'cade:rajado', progresso: f => CapaCade.progresso(f), capa: g => CapaCade.pronta.then(() => capaNova(q => CapaCade.pinta(q, 0, 0, g))) },
  { id: 'caixa-em-caixa', nome: 'Caixa em caixa', onde: '../minigames/caixa-em-caixa/', guardado: 'caixa-em-caixa:rajado', progresso: f => !serve(f) || !conta(f.partidas) && !conta(f.recorde) ? 'Ainda não jogou' : `Recorde: ${conta(f.recorde)} ${conta(f.recorde) === 1 ? 'caixa' : 'caixas'}`,
    capa: g => figuraPronta(CAPAS['caixa-em-caixa']).then(i => i && capaNova(q => { const k = g.quadros['sentado-111']; q.drawImage(i, 0, 0); q.drawImage(pinta(k.linhas, g.cor, k.linhas[0].length), k.x - 18, k.y - 178); })) },
  { id: 'a-pata', nome: 'A Pata', onde: '../minigames/a-pata/', guardado: 'a-pata:rajado', progresso: f => !serve(f) ? 'Ainda não jogou'
    : `Reflexo ${nivelDe(conta(f.pontos))} · ${Object.values(f.colecao || {}).filter(Boolean).length} de ${NUMEROS_JOGOS.presas} presas` },
  { id: 'na-unha', nome: 'Na Unha', onde: '../minigames/na-unha/', guardado: 'na-unha:rajado', progresso: f => !serve(f) ? 'Ainda não jogou' : `Garra ${nivelDe(conta(f.pontos))} · recorde ${conta(f.melhor) || conta(f.recorde) + ' de uma vez'}`,
    capa: () => { let u; try { u = JSON.parse(localStorage.getItem('na-unha:rajado')).unha; } catch { } return figuraPronta(CAPAS_UNHA[u] || CAPAS['na-unha']); } }, 
  { id: 'quebra-tudo', nome: 'Quebra-tudo', onde: '../minigames/quebra-tudo/', guardado: 'quebra-tudo:rajado', progresso: f => !serve(f) ? 'Ainda não jogou'
    : `Ritmo ${nivelDe(conta(f.pontos))} · recorde ${conta(f.recorde)} ${conta(f.recorde) === 1 ? 'seguida' : 'seguidas'}` },
];
