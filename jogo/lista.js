(function (raiz) {
const DOIS = ['zero', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito'];
 
 
 
const marca = k => c => [c.marcas[k] ? 1 : 0, 1], peca = k => c => [c.pecas.includes(k) ? 1 : 0, 1], soma = o => Object.values(o).reduce((s, n) => s + n, 0), jogou = o => Object.values(o).filter(n => n > 0).length;
 
const semDiario = n => c => c.semDiario && c.diario < n;
const CAPITULOS = [
  { nome: 'Período de experiência', premio: 'plaquinha', diz: 'O pote agora tem dono. Eu.', ganha: 'Uma plaquinha no pote', itens: [
    { id: 'pote', texto: 'Encha o meu pote. Até a borda.', diz: 'Até a borda. Você sabe ler.', paga: 40, conta: marca('pote') },
    { id: 'carinho', texto: 'Carinho até eu mandar parar.', diz: 'Mandei parar e você parou. Raro.', paga: 40, conta: marca('carinho') },
    { id: 'jogo', texto: 'Jogue uma comigo. Até o fim.', diz: 'Eu deixei você jogar.', paga: 40, conta: c => [Math.min(1, soma(c.partidas)), 1], leva: 'jogos', dias: { n: 3, texto: 'Três dias aqui comigo. Ou uma partida.', diz: 'Três dias. Já sei o seu passo.' } },
    { id: 'caixa', texto: 'Uma caixa. Vazia.', diz: 'Vazia, como eu pedi. Obrigado.', ela: 'Vazia, como eu pedi. Obrigada.', paga: 40, conta: peca('caixa'), leva: 'quarto' }] },
  { nome: 'Contrato provisório', premio: 'retrato', diz: 'Pendurei um retrato. Do meu lado bom.', ganha: 'Um retrato na parede', itens: [
    { id: 'presente', texto: 'Aceite um presente meu. Sem careta.', diz: 'Eu que cacei. Estava no chão.', paga: 60, conta: c => [Math.min(1, c.colecao), 1], leva: 'presentes' },
    { id: 'sono', texto: 'Um minuto de silêncio. Vou dormir.', diz: 'Dormi mal. Você respira alto.', paga: 60, conta: marca('sono') },
    { id: 'diario3', texto: 'Três dias no meu diário. Quando der.', diz: 'Três dias. Já dá uma biografia.', paga: 60, conta: c => [Math.min(3, c.diario), 3], dias: { n: 5, texto: 'Cinco dias aqui. Ou três no meu diário.', diz: 'Cinco dias. Eu anotei por você.' }, falta: semDiario(3), reserva: { texto: 'Três partidas comigo. Ganhar é opcional.', diz: 'Três. Você está melhorando.', conta: c => [Math.min(3, soma(c.partidas)), 3], leva: 'jogos', dias: { n: 5, texto: 'Cinco dias aqui. Ou três partidas.', diz: 'Cinco dias. Contei nos dedos. São quatro.' } } },
    { id: 'caminha', texto: 'Uma caminha. Ao lado da caixa.', diz: 'Aprovada. Vou dormir na caixa.', paga: 60, conta: peca('caminha'), leva: 'quarto' }] },
  { nome: 'Morador', premio: 'chave', diz: 'Tenho a chave. Não alcanço a porta.', ganha: 'A chave da casa', itens: [
    { id: 'maleta', texto: 'Confira a minha maleta. Eu espero aqui.', diz: 'Conferiu? Agora fecha.', paga: 80, conta: marca('maleta') },
    { id: 'presentes4', texto: 'Quatro presentes meus. Diferentes.', diz: 'Isso está virando museu.', paga: 80, conta: c => [Math.min(4, c.colecao), 4], leva: 'presentes' },
    { id: 'foto', texto: 'Uma foto minha. Qualquer uma, eu saio bem.', diz: 'Eu avisei que saio bem.', paga: 80, conta: c => [Math.min(1, c.fotos), 1], falta: c => c.fotos === null, reserva: { texto: 'Seis partidas comigo. Revanche conta.', diz: 'Seis. Eu ganhei todas.', conta: c => [Math.min(6, soma(c.partidas)), 6], leva: 'jogos', dias: { n: 8, texto: 'Oito dias aqui. Ou seis partidas.', diz: 'Oito dias. O tapete já reconhece você.' } } },
    { id: 'arranhador', texto: 'Um arranhador. Ou o sofá. Você decide.', diz: 'O sofá mandou agradecer.', paga: 80, conta: peca('arranhador'), leva: 'quarto' }] },
  { nome: 'Dono da casa', ela: 'Dona da casa', premio: 'trofeu', diz: 'Ganhei uma medalha. Fui o único inscrito.', dizEla: 'Ganhei uma medalha. Fui a única inscrita.', ganha: 'Uma medalha na parede', itens: [
    { id: 'jogos', texto: c => `Os ${c.jogos > 1 ? { 2: 'dois', 3: 'três', 4: 'quatro', 5: 'cinco', 6: 'seis', 7: 'sete', 8: 'oito' }[Math.min(8, c.jogos)] + ' jogos' : 'jogos'}. Uma partida de cada.`, diz: 'Gostei de todos. Não conta para eles.', paga: 100, conta: c => { const n = Math.max(1, c.jogos); return [Math.min(n, jogou(c.partidas)), n]; }, leva: 'jogos', dias: { n: 15, texto: 'Quinze dias aqui. Ou uma de cada jogo.', diz: 'Quinze dias. Os jogos nem perceberam.' } },
    { id: 'diario7', texto: 'Sete dias no diário. Na ordem que quiser.', diz: 'Sete capítulos. Todos sobre mim.', paga: 100, conta: c => [Math.min(7, c.diario), 7], dias: { n: 10, texto: 'Dez dias aqui. Ou sete no meu diário.', diz: 'Dez dias. Eu estava em todos.' }, falta: semDiario(7), reserva: { texto: 'Doze partidas ao todo. Eu contei.', diz: 'Doze. Pode conferir.', conta: c => [Math.min(12, soma(c.partidas)), 12], leva: 'jogos', dias: { n: 10, texto: 'Dez dias aqui. Ou doze partidas.', diz: 'Dez dias. Nem precisei chamar.' } } },
    { id: 'colecao', texto: 'Os oito presentes. Não jogue nenhum fora.', diz: 'Oito. Eu sabia onde estava cada um.', paga: 100, conta: c => [Math.min(8, c.colecao), 8], leva: 'presentes' },
    { id: 'novas', texto: 'Mais três coisas para o quarto. Escolha você.', diz: 'Eu teria escolhido igual.', paga: 100, conta: c => [Math.min(3, c.novas), 3], falta: c => c.novas === null, leva: 'quarto', reserva: { texto: 'Duas partidas de cada jogo. Melhor de três.', diz: 'Fica no empate. Eu deixo.', conta: c => { const n = Math.max(1, c.jogos); return [Math.min(n, Object.values(c.partidas).filter(x => x > 1).length), n]; }, leva: 'jogos', dias: { n: 15, texto: 'Quinze dias aqui. Ou duas de cada jogo.', diz: 'Quinze dias. Fica no empate.' } } }] },
  { nome: 'Da família', premio: 'contrato', diz: '', ganha: 'Um papel para assinar', itens: [
    { id: 'cade', texto: 'Dez esconderijos meus. Eram segredo.', diz: 'Dez. Vou ter de mudar todos.', paga: 100, conta: c => [Math.min(10, c.cade), 10], dias: { n: 20, texto: 'Vinte dias aqui. Ou dez esconderijos.', diz: 'Vinte dias. Ainda não me acharam.' }, falta: c => c.cade === null, leva: 'jogos', reserva: { texto: 'Dezoito partidas ao todo. Eu contei.', diz: 'Dezoito. Eu ganhei quase todas.', conta: c => [Math.min(18, soma(c.partidas)), 18], leva: 'jogos', dias: { n: 20, texto: 'Vinte dias aqui. Ou dezoito partidas.', diz: 'Vinte dias. Eu nem pisquei.' } } },
    { id: 'fotos3', texto: 'Três fotos minhas. Diferentes.', diz: 'Três ângulos. Todos bons.', paga: 100, conta: c => [Math.min(3, c.fotos), 3], falta: c => c.fotos === null, reserva: { texto: 'Vinte partidas ao todo. Faltava pouco.', diz: 'Vinte. Agora eu descanso.', conta: c => [Math.min(20, soma(c.partidas)), 20], leva: 'jogos', dias: { n: 20, texto: 'Vinte dias aqui. Ou vinte partidas.', diz: 'Vinte dias. Agora eu descanso.' } } },
    { id: 'rede', texto: 'A rede da janela. Preciso vigiar a rua.', diz: 'A rua estava sem chefe.', paga: 100, conta: peca('rede'), leva: 'quarto' },
    { id: 'ultima', texto: 'Carinho. Desta vez eu não mando parar.', diz: '', paga: 0, segredo: 'A última eu conto no fim.', conta: marca('ultima') }] },
];
const IDS = CAPITULOS.flatMap(c => c.itens.map(i => i.id)), MARCAS = ['pote', 'carinho', 'sono', 'maleta', 'ultima'], AULAS = ['pote', 'carinho', 'jogo', 'caixa', 'presente', 'diario3', 'sono', 'caminha'];
 
function novaLista(g) {
  const o = g && typeof g === 'object' && g.v === 1 ? g : {}, limpa = (x, ok) => Object.fromEntries(Object.entries(x && typeof x === 'object' && !Array.isArray(x) ? x : {}).filter(([k, v]) => ok.includes(k) && v)), f = o.fim;
  const cor = x => typeof x === 'string' && /^#[0-9a-f]{6}$/i.test(x), t = f && f.tinta;
  return { v: 1, feitas: limpa(o.feitas, IDS), marcas: limpa(o.marcas, MARCAS), aulas: limpa(o.aulas, AULAS), deve: Number.isFinite(o.deve) && o.deve > 0 ? Math.floor(o.deve) : 0, sono: Number.isFinite(o.sono) && o.sono > 0 ? Math.min(60, o.sono) : 0,
 
    fim: f && typeof f === 'object' && Number.isFinite(f.quando) ? { quando: f.quando, nome: String(f.nome || 'Tigrinho').slice(0, 12), ela: f.ela === true, pessoa: String(f.pessoa || '').slice(0, 14), viu: f.viu === true, retrato: typeof f.retrato === 'string' && /^data:image\/png;base64,[\w+/=]+$/.test(f.retrato) && f.retrato.length < 9000 ? f.retrato : null, tinta: t && cor(t.cor) && cor(t.beira) ? { cor: t.cor, beira: t.beira, manchas: Array.isArray(t.manchas) && t.manchas.length === 2 && t.manchas.every(cor) ? t.manchas : null } : null } : null };
}
function Lista({ guardado = null } = {}) {
  const e = novaLista(guardado), feita = i => !!e.feitas[i.id], cheio = c => c.itens.every(feita);
  const capitulo = () => { const n = CAPITULOS.findIndex(c => !cheio(c)); return n < 0 ? CAPITULOS.length : n; }; 
 
  const porDias = (i, c) => { if (!i.dias || !(c.visitas > 0)) return i; const v = Math.min(i.dias.n, Math.floor(c.visitas)), [n, de] = i.conta(c); return n < de && (v === i.dias.n || c.visitas > 1 && !n && !soma(c.partidas)) ? { ...i, texto: i.dias.texto, diz: i.dias.diz, ela: null, conta: () => [v, i.dias.n] } : i; };
  const vale = (i, c) => porDias(i.falta && i.falta(c) ? { ...i, ...i.reserva, reserva: null } : i, c);
  const linha = (i0, c, ela) => { const i = vale(i0, c), pronta = feita(i0), [n, de] = pronta ? [1, 1] : i.conta(c), so = i.segredo && !pronta && !soFalta(i0.id); return { id: i.id, texto: so ? i.segredo : typeof i.texto === 'function' ? i.texto(c) : i.texto, diz: ela && i.ela || i.diz, paga: i.paga, n, de, pronta, curto: (typeof i.texto === 'function' ? i.texto(c) : i.texto).split('. ')[0].replace(/\.$/, ''), leva: so || pronta ? null : i.leva || null }; };
  const soFalta = id => { const c = CAPITULOS.find(c => c.itens.some(i => i.id === id)); return CAPITULOS.indexOf(c) === capitulo() && c.itens.every(i => i.id === id || feita(i)); };
  return { e, capitulo, soFalta, feita: id => !!e.feitas[id], acabou: () => capitulo() === CAPITULOS.length,
    linhas: (n, c, ela) => CAPITULOS[n].itens.map(i => linha(i, c, ela)),
    marca(k) { if (e.marcas[k]) return false; return e.marcas[k] = true; },
 
    confere(c, { ela = false, agora = 0 } = {}) {
      const r = []; for (let n = capitulo(); n < CAPITULOS.length; n = capitulo()) {
        let andou = false; for (const i of CAPITULOS[n].itens) { if (feita(i) || i.segredo && !soFalta(i.id)) continue; const l = linha(i, c, ela); if (l.n < l.de) continue; e.feitas[i.id] = agora || 1; r.push({ tipo: 'item', id: i.id, texto: l.texto, diz: l.diz, paga: l.paga }); andou = true; }
        if (!cheio(CAPITULOS[n])) { if (!andou) break; continue; } const k = CAPITULOS[n]; r.push({ tipo: 'capitulo', n, premio: k.premio, diz: ela && k.dizEla || k.diz });
      } return r; },
    premios: () => CAPITULOS.slice(0, capitulo()).map(c => c.premio),
    nome: (n, ela) => ela && CAPITULOS[n].ela || CAPITULOS[n].nome,
  };
}
const api = { Lista, CAPITULOS, novaLista, LISTA_IDS: IDS };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
