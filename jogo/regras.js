(function (raiz) {
const HORA = 3600e3;
const NUMEROS = { fome_por_hora: 14, fome_max: 80, com_fome: 30, paciencia_s: 14, recupera_por_s: .8, pausa_recupera_s: 2, avisa: .5, volta: .4, sono_dia_s: 20, sono_noite_s: 10, pede_min: 3 };
const RAPIDO = { fome_por_hora: 14 * 400, sono_dia_s: 6, sono_noite_s: 4 }; 
const CUSTO = { cabeca: 1, peito: 1.8, pata: 2.4, rabo: 2.6 };
const POSES = ['enrolado', 'paozinho', 'esticado', 'escondida', 'cochilo'];
 
const FRASES = {
  pote_vazio: ['Dá pra ver o fundo do pote. Socorro.', 'Não como desde a última vez que comi.', 'Ninguém me deu comida hoje. Confia.', 'O pote fez eco.', 'Contei os grãos. Zero. Contei de novo.', 'Sonhei com ração. Acordei pior.'],
  abriu: ['Você de novo. Que bom. Digo, oi.', 'Senta. Eu deixo.', 'Trouxe comida ou só a cara?', 'Chegou bem na hora de nada.', 'Pode entrar. Limpa o pé.', 'Olhei a porta. Ela não fez nada.'],
  voltou: ['Eu já ia alugar o seu quarto.', 'Senti sua falta. Esquece que eu falei.', 'Isso são horas?'],
  comeu: ['Tava ruim. Quero mais.', 'Comi tudo. Foi por educação.', 'Faltou sal. Repete.', 'Já acabou? Que porção é essa?', 'Comi olhando pra parede. Recomendo.', 'Nota três. De cinco. Ou de dez.'],
  sem_fome: ['Ontem eu gostava. Hoje não.', 'Cheirei. Come você.', 'Hoje não. Guarda pra daqui a pouco.', 'Dieta. Até alguém abrir a geladeira.', 'Só vim olhar o cardápio.', 'Deixa aí. Eu como quando você sair.'],
  carinho_bom: ['Aí. Aí. Não para.', 'Estou odiando. Continua.', 'Se contar pra alguém, eu nego.', 'Mais pra esquerda. A minha.', 'Isso não muda nada entre nós.', 'Tá. Só porque eu já estava aqui.'],
  carinho_aviso: ['Olha a minha orelha. Olha bem.', 'Tá bom. Tá bom. Tá quase ruim.', 'Tá ficando bom demais. Desconfia.', 'A orelha já sabe. Eu ainda não.', 'Mais um pouco. Pouco mesmo.'],
  carinho_chega: ['Eu gostava até dois segundos atrás.', 'Chega. Vai trabalhar, a ração tá cara.', 'Pronto. Agora vou me lamber inteiro.', 'Acabou. Pode guardar a mão.', 'Foi bom. Não vamos falar disso.', 'O balcão de carinho fechou.'],
  carinho_parou: ['Parou na hora. Desconfio.'], 
  nao_veio: ['Ouvi. Só não vou.', 'Lavou essa mão?'],
  sono: ['Hoje eu já dormi 16 horas. Exausto.', 'Só vou descansar o olho.', 'Tenho uma reunião. No tapete. De costas.', 'Cinco minutos. Ou quatro horas.', 'Se tocar a campainha, eu não moro aqui.', 'Vou fechar os olhos. Continua aí.'],
  quadro: ['Enjoou de mim? Os outros estão no quadro.'], quadro_cedo: ['Seu gato pode vir. No nível 5. Eu aviso.'],
  acordou: ['Eu não tava dormindo. Tava pensando.', 'Que dia é hoje? Eu já comi?'],
 
  noite: ['Trabalhei a noite toda. Dormindo.'],
  caixa: ['Gostei da caixa. O resto pode devolver.'],
  maleta: ['Tem uma maleta ali. Não mexe.'], 
 
  chuva: ['Choveu. Eu não fiz nada.', 'Liguei a chuva. Combina comigo.', 'Lá fora tá molhado. Que pena deles.', 'Hoje ninguém sai. Eu já não ia.'],
  peca_comedouro: ['Botaram uma televisão na janela.'], peca_manta: ['Crochê. Pode deixar que eu desfio.'], peca_casinha: ['Tem orelha. Copiaram de mim.'], peca_fonte: ['Água corrente. Prefiro a do seu copo.'], peca_prateleira: ['Tirei os livros. Estavam no meu lugar.'],
  peca_pote: ['Botaram um pote lá fora. Não é pra mim.'], 
  acordou_pote: ['Dormindo, eu? Ouvi ração.', 'Esse barulho eu conheço.'],
 
  sache_ouviu: ['Esse barulho eu conheço.', 'Eu nunca te critiquei. Nunca.', 'Larga tudo. É agora.', 'Eu estava longe. Não estou mais.', 'Retiro o que eu disse da ração.', 'Rasga. Devagar não. Rasga.'],
  sache_fim: ['Agora sim estamos conversando.', 'Amanhã, mesmo horário?', 'Lambi o prato. O prato agradece.', 'Foi pouco. Foi lindo.', 'Por isso eu fico nesta casa.', 'Não conta pra ração.'],
  sache_ja: ['Acabou? Confere de novo.'], racao_depois: ['Ração? Depois de tudo que a gente viveu?'],
  pronto: ['Sob medida. De nada.'], 
};
const EM_VEZ = ['sem_fome', 'sache_ouviu', 'sache_fim']; 
 
const SO_DELE = {
  rajado: { pote_vazio: ['Na minha época o pote vinha cheio.', 'Treze anos aqui e ainda tenho que pedir.'], abriu: ['Já derrubei muito copo. Hoje eu só olho.'], sono: ['Não é preguiça. É experiência.'] },
  laranja: { abriu: ['Esqueci o que eu vim fazer.'] }, preto: { abriu: ['Eu tava aqui o tempo todo.'] }, siames: { abriu: ['Senta que a história é longa.'] },
  tricolor: { abriu: ['Quem deixou você sentar aí?'] }, cinza: { abriu: ['Posso ir no seu colo? Já tô nele.'] },
}, ELA = { tricolor: true };
 
const DE_IDADE = { pote_vazio: ['Na minha época o pote vinha cheio.'], abriu: ['Já derrubei muito copo. Hoje eu só olho.'], sono: ['Não é preguiça. É experiência.'] };
function falasDoMeu({ desenho, idoso }) { const r = {}, soma = de => { for (const k in de) r[k] = [...(r[k] || []), ...de[k]]; }; if (desenho !== 'rajado') soma(SO_DELE[desenho]); if (idoso) soma(DE_IDADE); return r; }
 
const diaDe = t => { const d = new Date(t); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); };
const falasDe = (gato, k) => [...FRASES[k].map(f => ELA[gato] ? f.replace('Exausto', 'Exausta').replace('lamber inteiro', 'lamber inteira') : f), ...(SO_DELE[gato] && SO_DELE[gato][k] || [])];
 
const naEscolha = gato => gato === 'meu' ? ['pronto', FRASES.pronto[0]] : gato === 'rajado' ? ['sono', SO_DELE.rajado.sono[0]] : ['abriu', SO_DELE[gato].abriu[0]];
function Regras({ guardado, agora, rapido, sorte = Math.random, gato = 'rajado', mais = () => [] }) { 
  const n = { ...NUMEROS, ...(rapido ? RAPIDO : {}) }, g = guardado && guardado.v === 1 ? guardado : null;
 
  const e = { v: 1, refeicao: agora - 3 * HORA * NUMEROS.fome_por_hora / n.fome_por_hora, pote: 0, gasto: 0, gastoEm: agora, fora: false, ultimaPose: null, visto: 0, ditas: {}, avisou: false, ...g };
  for (const k of ['refeicao', 'gastoEm', 'visto']) if (!(e[k] <= agora)) e[k] = agora; 
  const fome = t => Math.min(n.fome_max, Math.max(0, (t - e.refeicao) / HORA * n.fome_por_hora)), comFome = t => fome(t) >= n.com_fome;
  const sorteia = (lista, fora) => { const l = lista.length > 1 ? lista.filter(x => x !== fora) : lista; return l[Math.min(l.length - 1, sorte() * l.length | 0)]; };
  function gasto(t) { const parado = Math.max(0, (t - e.gastoEm) / 1000 - n.pausa_recupera_s), v = Math.max(0, e.gasto - parado * n.recupera_por_s); if (e.fora && v <= n.volta * n.paciencia_s) e.fora = false; return v; }
  return { e, n, fome, comFome, gasto,
 
    emVez(k, l) { const antes = [].concat(e.ditas[k] || []).filter(x => l.includes(x)), novas = l.filter(x => !antes.includes(x)), f = novas.length ? sorteia(novas) : antes[0]; e.ditas[k] = [...antes.filter(x => x !== f), f]; return f; },
 
    frase(k) {
      if (EM_VEZ.includes(k)) return this.emVez(k, [...falasDe(gato, k), ...mais(k)]);
      const l = [...falasDe(gato, k), ...mais(k)], antes = [].concat(e.ditas[k] || []).slice(l.length > 2 ? -2 : -1), ensina = k === 'carinho_aviso' && !e.avisou, nova = ensina ? l[0] : sorteia(l.length > 1 ? l.filter(x => !antes.includes(x)) : l); 
      if (ensina) e.avisou = true; e.ditas[k] = [...antes, nova].slice(-2); return nova;
    },
    jaDisse(k, fala) { e.ditas[k] = [...[].concat(e.ditas[k] || []).filter(x => x !== fala), fala].slice(-2); },
 
    carinho(regiao, s, t) {
      if (this.semFim) { e.fora = 0; return 'bom'; }
      const v = gasto(t), P = n.paciencia_s; if (e.fora) { e.gasto = v; e.gastoEm = t; return 'fora'; }
      e.gasto = Math.min(P, v + s * CUSTO[regiao]); e.gastoEm = t; if (e.gasto >= P) { e.fora = true; return 'chega'; } return e.gasto >= n.avisa * P ? 'avisa' : 'bom';
    },
    enche() { if (e.pote === 2) return false; e.pote = 2; return true; },
    come(t) { if (!e.pote) return; e.pote--; if (!e.pote) e.refeicao = t; },
 
    diaDe, temSache(t) { return e.sache !== diaDe(t); },
    daSache(t) { if (!this.temSache(t)) return false; e.sache = diaDe(t); e.refeicao = t; e.gasto = 0; e.gastoEm = t; e.fora = false; return true; },
    racaoDepois(t) { const h = diaDe(t); if (e.sache !== h || e.racao === h) return false; e.racao = h; return true; },
 
    podePedir(t) { return this.quer(t) && Math.abs(t - (e.pediu || 0)) >= n.pede_min * 60e3; }, quer(t) { return comFome(t) && !e.pote && this.temSache(t); }, pediu(t) { e.pediu = t; },
    deita(poses = POSES) { return e.ultimaPose = sorteia(poses, e.ultimaPose); },
    esperaSono(noite) { return (noite ? n.sono_noite_s : n.sono_dia_s) * 1000; },
  };
}
const api = { Regras, FRASES, EM_VEZ, SO_DELE, ELA, falasDe, falasDoMeu, naEscolha, diaDe, POSES, CUSTO, HORA };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
