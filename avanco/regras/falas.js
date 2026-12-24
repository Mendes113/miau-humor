(function (raiz) {
 
const LEVAS = [
  { dias: 8, nome: 'Já te conhece', todos: {
    abriu: ['Ah, é você. Pode entrar.', 'Já sei o seu cheiro. Passa.'], voltou: ['Guardei o seu lugar. Sentei nele.'], comeu: ['Você acertou o pote. Evoluiu.'], carinho_bom: ['Você aprendeu onde é. Que susto.'],
    sono: ['Pode ficar. Eu durmo igual.'], acordou: ['Sonhei com atum. Você aparecia.'], chuva: ['Chuva e você. Podia ser pior.'], sache_fim: ['Bom. Anota a marca.'], noite: ['Vigiei a casa. Com o olho fechado.'] },
    rajado: { abriu: ['Com treze anos, eu escolho a visita.'], sono: ['Nessa idade, cochilo é compromisso.'], comeu: ['Já comi pior. Já comi melhor também.'], carinho_bom: ['Treze anos de carinho. Sou exigente.'] } },
  { dias: 22, nome: 'Já é costume', todos: {
    abriu: ['Senta no de sempre.', 'Eu nem estava olhando a porta.'], voltou: ['Ouvi você chegar. Fingi que não.'], comeu: ['Deixei um grão para você.'], carinho_bom: ['Esse carinho já tem dono. Eu.'], carinho_chega: ['Chega. Mas fica por perto.'],
    sono: ['Vigia aí. Dez minutinhos.'], acordou: ['Ainda é você. Ótimo. Vou dormir.'], sache_fim: ['Você tem futuro nesta casa.'], nao_veio: ['Hoje vem você até aqui.'] },
    rajado: { abriu: ['Eu já vi de tudo. Você é novidade.'], sono: ['Antigamente eu corria. Hoje eu mando.'], acordou: ['Dormi bem. São treze anos de treino.'], carinho_bom: ['Idoso tem preferência. No colo também.'] } },
  { dias: 40, nome: 'Já é de casa', todos: {
    abriu: ['Oi. Hoje é só oi.', 'Eu ia te chamar. Mentira. Ia sim.'], voltou: ['Agora a casa está completa. Tem ração.'], comeu: ['Você cozinha bem. Abrir pacote conta.'], carinho_bom: ['Pode parar quando quiser. Não para.', 'Hoje eu não conto os minutos.'],
    sono: ['Dormir com você olhando. Quem diria.'], acordou: ['Você ficou. Eu vi, de olho fechado.'], chuva: ['Chove lá fora. Aqui tem nós dois.'], sache_fim: ['Hoje eu dividiria. Acabou. Que pena.'], pote_vazio: ['O pote esvaziou. Sei que você resolve.'] },
    rajado: { abriu: ['O seu copo continua em pé. Repare.'], carinho_bom: ['Testei muito colo. Esse passou.'], sono: ['Não pulo mais alto. Pulo mais perto.'], voltou: ['Velho, não. De confiança.'] } },
];
 
const falasDoTempo = (dias, gato, momento) => LEVAS.filter(l => dias >= l.dias).flatMap(l => [...(l.todos[momento] || []), ...(gato === 'rajado' && l.rajado[momento] || [])]);
const api = { LEVAS, falasDoTempo };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
