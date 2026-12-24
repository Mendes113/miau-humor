(function (raiz) {
 
 
 
const sim = () => 1, soma = o => Object.values(o || {}).reduce((s, n) => s + (n > 0 ? n : 0), 0), num = x => x > 0 ? x : 0, sobe = (d, k) => Math.max(0, num(d.depois && d.depois[k]) - num(d.antes && d.antes[k])), ficha = 'a ficha do jogo, antes e depois da partida', no = (jogo, f = sim) => d => d.jogo === jogo ? f(d) : 0;
const mao = 'R.carinho(regiao, seg) em jogo.js', bom = 'casa.gostou(s) em jogo.js e quarto.js', regiao = r => d => d.regiao === r ? num(d.s) : 0;
const PEDIDOS = [
 
  { id: 'sache', tipo: 'cuidado', texto: 'O sachê de hoje. Eu já ouvi.', diz: 'Combinado é combinado.', pode: p => p.sache, quando: 'se o sachê de hoje ainda não saiu', sinal: 'sache', vale: sim, de: 1, sabe: 'Regras.daSache(t)' },
  { id: 'refeicao', tipo: 'cuidado', texto: 'Uma refeição. Com você olhando.', diz: 'Plateia abre o apetite.', pode: p => p.fome, quando: 'se ele está com fome', sinal: 'refeicao', vale: sim, de: 1, sabe: 'Regras.come(t), quando o pote zera' },
  { id: 'cabeca', tipo: 'cuidado', texto: 'Carinho na cabeça. Oito segundos.', diz: 'Oito. Eu contei dez.', pode: sim, sinal: 'carinho', vale: regiao('cabeca'), de: 8, sabe: mao },
  { id: 'peito', tipo: 'cuidado', texto: 'Carinho no peito. Devagar.', diz: 'Aí também é meu.', pode: sim, sinal: 'carinho', vale: regiao('peito'), de: 4, sabe: mao },
  { id: 'pata', tipo: 'cuidado', texto: 'Um toque na pata. Só um.', diz: 'Só um. Você entendeu.', pode: sim, sinal: 'carinho', vale: d => d.regiao === 'pata' ? 1 : 0, de: 1, sabe: mao },
  { id: 'rabo', tipo: 'cuidado', texto: 'O rabo. Rápido e sem comentário.', diz: 'Não se fala mais nisso.', pode: sim, sinal: 'carinho', vale: d => d.regiao === 'rabo' ? 1 : 0, de: 1, sabe: mao },
  { id: 'orelha', tipo: 'cuidado', texto: 'Pare quando a orelha virar.', diz: 'Você leu a orelha. Raro.', pode: sim, sinal: 'solta', vale: d => d.fim === 'avisa' ? 1 : 0, de: 1, sabe: 'gesto.solta em jogo.js, com o último retorno de R.carinho igual a avisa' },
  { id: 'dobro', tipo: 'cuidado', texto: 'Carinho até eu ronronar mais alto.', diz: 'Ouviu? Isso é por sua conta.', pode: sim, sinal: 'gostou', vale: sim, de: 1, sabe: bom },
 
  { id: 'j-cade', tipo: 'jogo', texto: 'Me ache cinco vezes. Eu mudei.', diz: 'Cinco. Vou mudar de novo.', pode: p => p.jogos.includes('cade'), quando: 'se o jogo existe', sinal: 'partida', vale: no('cade'), de: 1, jogo: 'cade', sabe: ficha + ': partidas' },
  { id: 'j-caixa', tipo: 'jogo', texto: 'Uma pilha de caixas. Eu em cima.', diz: 'A vista é boa. Obrigação sua.', pode: p => p.jogos.includes('caixa-em-caixa'), quando: 'se o jogo existe', sinal: 'partida', vale: no('caixa-em-caixa'), de: 1, jogo: 'caixa-em-caixa', sabe: ficha + ': partidas' },
  { id: 'j-encaixe', tipo: 'jogo', texto: 'Três caixas bem retas. Eu meço.', diz: 'Reto assim, dá para morar.', pode: p => p.jogos.includes('caixa-em-caixa'), quando: 'se o jogo existe', sinal: 'partida', vale: no('caixa-em-caixa', d => sobe(d, 'encaixes')), de: 3, jogo: 'caixa-em-caixa', sabe: ficha + ': encaixes' },
  { id: 'j-pata', tipo: 'jogo', texto: 'Pegue três presas. Inteiras.', diz: 'Três. Eu guardo embaixo do sofá.', pode: p => p.jogos.includes('a-pata'), quando: 'se o jogo existe', sinal: 'partida', vale: no('a-pata', d => Math.max(0, soma(d.depois && d.depois.colecao) - soma(d.antes && d.antes.colecao))), de: 3, jogo: 'a-pata', sabe: ficha + ': colecao' },
  { id: 'j-unha', tipo: 'jogo', texto: 'Uma rodada de unha. No tecido certo.', diz: 'O sofá agradece. Hoje.', pode: p => p.jogos.includes('na-unha'), quando: 'se o jogo existe', sinal: 'partida', vale: no('na-unha'), de: 1, jogo: 'na-unha', sabe: ficha + ': partidas' },
  { id: 'j-novelo', tipo: 'jogo', texto: 'Cinco novelos. Desfiados.', diz: 'Dava um casaco. Dava.', pode: p => p.jogos.includes('na-unha'), quando: 'se o jogo existe', sinal: 'partida', vale: no('na-unha', d => sobe(d, 'novelos')), de: 5, jogo: 'na-unha', sabe: ficha + ': novelos' },
  { id: 'j-quebra', tipo: 'jogo', texto: 'Quebre alguma coisa comigo.', diz: 'Foi você. Eu vi.', pode: p => p.jogos.includes('quebra-tudo'), quando: 'se o jogo existe', sinal: 'partida', vale: no('quebra-tudo'), de: 1, jogo: 'quebra-tudo', sabe: ficha + ': partidas' },
  { id: 'j-dois', tipo: 'jogo', texto: 'Dois jogos diferentes. Eu enjoo.', diz: 'Dois. Agora eu enjoei.', pode: p => p.jogos.length > 1, quando: 'se há dois jogos', sinal: 'partida', vale: d => 'jogo:' + d.jogo, de: 2, sabe: ficha + ': partidas, de jogos diferentes' },
  { id: 'j-peixe', tipo: 'jogo', texto: 'Um peixinho novo. Procura na Trilha.', diz: 'Peixe é peixe. Mesmo desenhado.', pode: p => p.trilha, quando: 'se há peixinho a ganhar numa fase aberta', sinal: 'peixinho', vale: d => num(d.novos), de: 1, sabe: 'Trilha.termina(n, resultado).novos' },
 
  { id: 'r-sono', tipo: 'reparar', texto: 'Me veja dormir. Um minuto.', diz: 'Eu não ronco. Confirma.', pode: sim, sinal: 'sono', vale: d => num(d.s), de: 60, sabe: 'o sono de arco.js (o mesmo da exigência)' },
  { id: 'r-onde', tipo: 'reparar', texto: 'Espere eu deitar. Repare onde.', diz: 'Escolhi com cuidado. Notou?', pode: sim, sinal: 'deita', vale: sim, de: 1, sabe: 'Regras.deita(poses) em jogo.js' },
  { id: 'r-acorda', tipo: 'reparar', texto: 'Me acorde. Com jeito.', diz: 'Eu já estava de saída do sono.', pode: sim, sinal: 'acordou', vale: sim, de: 1, sabe: 'acorda(motivo) em jogo.js' },
  { id: 'r-diario', tipo: 'reparar', texto: 'Me anote no diário. Sem exagero.', diz: 'Leia de novo a parte boa.', pode: p => p.diario, quando: 'se o gato tem diário e hoje não foi anotado', sinal: 'diario', vale: sim, de: 1, sabe: 'Contas.guardaDia(e, dia, r, hoje)' },
  { id: 'r-comi', tipo: 'reparar', texto: 'Anote se eu comi. Eu comi.', diz: 'Comi pouco. Põe aí.', pode: p => p.diario, quando: 'se o gato tem diário e hoje não foi anotado', sinal: 'diario', vale: d => d.r && d.r.comeu ? 1 : 0, de: 1, sabe: 'Contas.guardaDia, campo comeu' },
  { id: 'r-flagra', tipo: 'reparar', texto: 'Estou aprontando. Tire a foto.', diz: 'Você não viu nada. Só a foto.', pode: p => p.flagra, quando: 'se há um flagra na tela', sinal: 'flagra', vale: sim, de: 1, sabe: 'Flagras.fotografou(e, k, dia, h)' },
  { id: 'r-album', tipo: 'reparar', texto: 'Olhe o meu álbum. Todas as páginas.', diz: 'Qual a melhor? Todas. Certo.', pode: p => p.fotos > 0, quando: 'se há foto no álbum', sinal: 'tela', vale: d => d.qual === 'album' ? 1 : 0, de: 1, sabe: 'abreAlbum() em flagras.js' },
  { id: 'r-presentes', tipo: 'reparar', texto: 'Confira os meus presentes. Estão lá?', diz: 'Estão. Eu contei antes.', pode: p => p.presentes > 0, quando: 'se há presente guardado', sinal: 'tela', vale: d => d.qual === 'presentes' ? 1 : 0, de: 1, sabe: 'abreLoja() em quarto.js, aba dos presentes' },
  { id: 'r-maleta', tipo: 'reparar', texto: 'Olhe a minha maleta. Só olhe.', diz: 'Olhou. Guarda no lugar.', pode: sim, sinal: 'tela', vale: d => d.qual === 'maleta' ? 1 : 0, de: 1, sabe: "abreVisita() em maleta.js, marcaLista('maleta')" },
  { id: 'r-comodo', tipo: 'reparar', texto: 'Me visite em outro cômodo.', diz: 'Achou. Aqui eu também mando.', pode: p => p.abertos.length > 1, quando: 'se há outro cômodo aberto', sinal: 'comodo', vale: d => d.id !== 'quarto' ? 1 : 0, de: 1, sabe: 'a troca de cômodo, que a frente 4 liga' },
  { id: 'r-pisca', tipo: 'reparar', texto: 'Espere eu piscar devagar.', diz: 'Era para você. Não espalha.', pode: p => p.tem('jeito:pisca'), quando: 'do nível 7 em diante', sinal: 'pisca', vale: sim, de: 1, sabe: 'o piscar do nível 7, que a frente 4 liga' },
  { id: 'r-nome', tipo: 'reparar', texto: 'Me chame pelo nome. Uma vez.', diz: 'Uma vez basta. Vir é outra conversa.', pode: p => p.tem('jeito:nome'), quando: 'do nível 10 em diante', sinal: 'nome', vale: sim, de: 1, sabe: 'o toque no nome do nível 10, que a frente 4 liga' },
];
 
const UMA = ['j-cade', 'j-caixa', 'j-unha', 'j-quebra'], AFAGO = ['cabeca', 'peito', 'orelha', 'dobro'], DORMIR = ['r-sono', 'r-onde', 'r-acorda'], ANOTAR = ['r-diario', 'r-comi'];
const DA_LISTA = { pote: ['refeicao'], carinho: AFAGO, jogo: UMA, presente: ['r-presentes'], sono: DORMIR, diario3: ANOTAR, maleta: ['r-maleta'], presentes4: ['r-presentes'], foto: ['r-flagra'], jogos: ['j-dois'], diario7: ANOTAR, colecao: ['r-presentes'], cade: ['j-cade'], fotos3: ['r-flagra'], ultima: AFAGO };
 
const daLista = (l, c) => { if (l.acabou()) return { ja: [], logo: [] }; const n = l.capitulo(), falta = k => l.linhas(k, c).filter(x => !x.pronta && x.n < x.de).map(x => x.id), segredo = id => id === 'ultima' && !l.soFalta(id), a = falta(n); let b = []; try { b = falta(n + 1); } catch { } 
  return { ja: a.filter(id => !segredo(id)), logo: a.filter(segredo).concat(b) }; };
const NIVEL_PEDIDOS = 5, comecaPedidos = ({ contrato, nivel }) => !!contrato || nivel >= NIVEL_PEDIDOS;
const TIPOS = ['cuidado', 'jogo', 'reparar'], PAGA = 60, PEIXINHO = { cuidado: 1 }, diaDe = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; };
const nada = { sache: false, fome: false, diario: false, flagra: false, trilha: false, jogos: [], pecas: 0, presentes: 0, fotos: 0, abertos: ['quarto'], soCade: false, tem: () => false, lista: null };
 
function Pedidos({ guardado = null, agora, pode = {}, sorte = Math.random } = {}) {
  const g = guardado && typeof guardado === 'object' && guardado.v === 1 && Array.isArray(guardado.hoje) ? guardado : null, acha = id => PEDIDOS.find(p => p.id === id), e = { v: 1, dia: 0, hoje: [], ontem: [], ...g };
  e.hoje = e.hoje.filter(x => x && acha(x.id)).map(x => ({ id: x.id, n: num(x.n), viu: Array.isArray(x.viu) ? x.viu : [], feito: x.feito === true })); if (!Array.isArray(e.ontem)) e.ontem = [];
 
  function vira(t, p = pode) {
    const d = diaDe(t); if (d <= e.dia && e.hoje.length === 3) { if (d < e.dia - 1) e.dia = d; return; } const o = { ...nada, ...(typeof p === 'function' ? p() : p) }; e.ontem = e.hoje.map(x => x.id); e.dia = d;
 
    const de = k => new Set((o.lista && Array.isArray(o.lista[k]) ? o.lista[k] : []).flatMap(id => DA_LISTA[id] || [])), ja = de('ja'), logo = de('logo'), da = PEDIDOS.filter(x => x.pode(o) && (x.tipo !== 'jogo' || !o.soCade || x.id === 'j-cade'));
    const tira = l => { const novos = l.filter(x => !e.ontem.includes(x.id)), livres = novos.filter(x => !logo.has(x.id)), a = livres.length ? livres : novos.length ? novos : l; return a.length ? a[Math.min(a.length - 1, Math.floor(sorte() * a.length))] : null; };
    const dia = TIPOS.map(tipo => tira(da.filter(x => x.tipo === tipo && !ja.has(x.id))));
 
    TIPOS.forEach((tipo, i) => { dia[i] ||= tira(da.filter(x => x.tipo === 'reparar' && !ja.has(x.id) && !dia.some(y => y && (y === x || y.sinal === x.sinal && x.sinal !== 'tela')))) || tira(da.filter(x => x.tipo === tipo)); });
    e.hoje = dia.filter(Boolean).map(x => ({ id: x.id, n: 0, viu: [], feito: false }));
  }
  const linha = x => { const p = acha(x.id); return { id: p.id, tipo: p.tipo, texto: p.texto, diz: p.diz, n: Math.min(p.de, Math.floor(x.n)), de: p.de, pronta: x.feito, paga: PAGA, peixinho: PEIXINHO[p.tipo] || 0, jogo: p.jogo || null }; };
  if (Number.isFinite(agora)) vira(agora);
  return { e, hoje: (t, p) => { if (Number.isFinite(t)) vira(t, p); return e.hoje.map(linha); }, acabou: () => e.hoje.length > 0 && e.hoje.every(x => x.feito),
 
    cumpre(sinal, dados = {}, t, p) {
      if (Number.isFinite(t)) vira(t, p); const r = [];
      for (const x of e.hoje) { const q = acha(x.id); if (x.feito || q.sinal !== sinal) continue; const v = q.vale(dados || {}); if (typeof v === 'string') { if (!x.viu.includes(v)) x.viu.push(v); x.n = x.viu.length; } else x.n += v; if (x.n >= q.de) { x.feito = true; r.push(linha(x)); } } return r; } };
}
const api = { Pedidos, PEDIDOS, comecaPedidos, NIVEL_PEDIDOS, DA_LISTA, daLista };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
