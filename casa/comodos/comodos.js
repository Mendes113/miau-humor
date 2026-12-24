(raiz => {
 
const FILA = ['varanda', 'cozinha', 'quarto', 'banheiro', 'lavanderia'];
const COMODOS = {
  cozinha: { rua: { mancha: [[[16, 84], [29, 84], [23, 99], [10, 99]], [[31.5, 84], [44.5, 84], [38.5, 99], [25.5, 99]], [[9, 101.5], [22, 101.5], [15, 120], [2, 120]], [[24.5, 101.5], [37.5, 101.5], [30.5, 120], [17.5, 120]], [[90, 240], [105, 240], [99, 260], [82, 260]], [[108, 240], [123, 240], [119, 260], [102, 260]], [[81, 262], [99, 262], [91, 282], [71, 282]], [[102, 262], [120, 262], [114, 282], [94, 282]]] }, nome: 'Cozinha', onde: 'na bancada da cozinha',
    ordem: ['fundo', 'caneca', 'luminaria', 'armarioTras', 'armario', 'prateleira', 'potes', 'geladeiraTras', 'geladeira', 'fruteira', 'utensilios', 'chaleira', 'paesTras', 'paes', 'paoMeio', 'sacolaTras', 'sacola', 'mesaTras', 'mesa', 'flores'],
    lugares: {
      sentado: { cx: 61, pe: 164, antes: 'sacolaTras', perto: .7, parede: 1 }, prato: { cx: 36, pe: 164, antes: 'sacolaTras', perto: .7, parede: 1 },
      bancada: { cx: 36, pe: 164, antes: 'sacolaTras', perto: .7, parede: 1, poses: ['paozinho'] }, mesa: { cx: 31, pe: 231, perto: .5, poses: ['enrolado', 'paozinho'] },
    },
    come: { dx: -34, dy: -80 }, pocas: [[58, 160, 62, 46]], fundo: { tipo: 'vapor', x: 84, y: 106, antes: 'luminaria' },
    coisas: { utensilios: [['utensilios'], 'Isso é de servir. Pode começar.'], chaleira: [['chaleira'], 'Ela apita, todo mundo corre. Eu mio, nada.'], paes: [['paesTras', 'paes', 'paoMeio'], 'Esse pão fui eu que amassei.'], fruteira: [['fruteira'], 'Fruta não corre. Perde a graça.'], sacola: [['sacolaTras', 'sacola'], 'Revistei a sacola. Nenhum sachê.'] },
    nomes: { utensilios: 'as conchas', chaleira: 'a chaleira', paes: 'os pães', fruteira: 'a fruteira', sacola: 'a sacola da feira' },
    falas: ['Já era minha. Faltava a luz.', 'A bancada é minha. Cozinhem no quarto.', 'Contei os pães. Todos no lugar.', 'Vim ver se guardaram a comida. Guardaram.', 'Aqui cheira a jantar. O meu, espero.', 'Não subi na mesa. Eu nasci nela.'] },
  varanda: { rua: { mancha: [] }, nome: 'Varanda', onde: 'na varanda, com a rede de proteção atrás', aberto: true,
    ordem: ['fundo', 'prateleira', 'cachos', 'luzinhas', 'redeTras', 'rede', 'moitaTras', 'moita', 'bau', 'fofos', 'fofoMeio'],
    lugares: {
      sentado: { cx: 38, pe: 207, antes: 'fofos', perto: .75 }, prato: { cx: 46, pe: 252, antes: 'fofos', perto: .6 },
      rede: { cx: 78, pe: 132, antes: 'rede', perto: .9, leva: 'rede', poses: ['paozinho', 'enrolado'] }, bau: { cx: 38, pe: 207, antes: 'fofos', perto: .75, poses: ['paozinho', 'enrolado'] },
    },
    come: { dx: -24, dy: 10 }, pocas: [[78, 120, 66, 50], [40, 206, 60, 40]], fundo: { tipo: 'balanco', camadas: { cachos: 2.4 } }, jeitos: { redeTras: 'embala', rede: 'embala' },
    coisas: { luzinhas: [['luzinhas'], 'Luzinhas. Caço todas amanhã.'], cachos: [['cachos'], 'Tem rabo no nome. Cobro direitos.'], rede: [['redeTras', 'rede'], 'Balança. Eu finjo que é o mar.'], moita: [['moitaTras', 'moita'], 'É mato. Falta o tigre. Achei.'], fofos: [['fofos', 'fofoMeio'], 'Duas almofadas. Uso as duas.'] },
    nomes: { luzinhas: 'as luzinhas', cachos: 'a planta rabo-de-gato', rede: 'a rede de descanso', moita: 'o vaso grande', fofos: 'as almofadas' },
    falas: ['Daqui eu vigio a rua. Ela se comporta.', 'O vento trouxe um cheiro. Não era sachê.', 'Passou um pombo. Fingimos que não vimos.', 'A rede é minha. Você balança.', 'Tem céu demais aqui. Fico com a rede.', 'Vento e ninguém falando. Até agora.'] },
  banheiro: { rua: { mancha: [[[32, 28], [48.6, 28], [54.6, 44.8], [38, 44.8]], [[38.6, 46.5], [55.2, 46.5], [68.6, 84], [52, 84]], [[51.4, 28], [68, 28], [74, 44.8], [57.4, 44.8]], [[58, 46.5], [74.6, 46.5], [88, 84], [71.4, 84]], [[62, 236], [82, 236], [89, 251], [66, 251]], [[85, 236], [105, 236], [115, 251], [92, 251]], [[67, 253], [90, 253], [102, 282], [75, 282]], [[93, 253], [116, 253], [132, 282], [105, 282]]] }, nome: 'Banheiro', onde: 'no banheiro, em silêncio', baixa: .8, tom: [.96, 1, 1.05],
    larga: { armarioBranco: null, toalhaParede: -20 }, ordem: ['fundo', 'toalhaParede', 'armarioBranco', 'chuveiro', 'prateleira', 'roloMeio', 'espelho', 'banheiraTras', 'banheira', 'patinho', 'cortinaBox', 'gabinete', 'bancada', 'torneira', 'cubaTras', 'cuba', 'bauVime', 'pantufas', 'tapete'],
    lugares: {
      sentado: { cx: 37, pe: 205, antes: 'pantufas', perto: .7 }, prato: { cx: 38, pe: 252, perto: .6 },
      pia: { cx: 94, pe: 150, antes: 'cuba', perto: .9, parede: 1, poses: ['enrolado'] }, tapete: { cx: 47, pe: 255, perto: .6, poses: ['paozinho', 'enrolado'] },
    },
    come: { dx: -32, dy: 10 }, pocas: [[94, 136, 50, 40], [40, 204, 58, 40]], fundo: { tipo: 'balanco', camadas: { cortinaBox: 1.5 } }, jeitos: { prateleira: 'treme', roloMeio: 'treme', torneira: 'pinga' }, pinga: [79, 128, 144],
    coisas: { patinho: [['patinho'], 'Ele boia. Eu não pretendo.'], cortina: [['cortinaBox'], 'Atrás da cortina não tem ninguém. Olhei.'], toalhas: [['prateleira', 'roloMeio'], 'Toalha limpa. Faltava o meu pelo.'], torneira: [['torneira'], 'Uma gota. Esperei o dia todo.'], pantufas: [['pantufas'], 'Têm orelha e não escutam. Conheço gente assim.'] },
    nomes: { patinho: 'o patinho', cortina: 'a cortina do box', toalhas: 'as toalhas enroladas', torneira: 'a torneira', pantufas: 'as pantufas' },
    falas: ['Aqui ninguém fala alto. Gosto.', 'Você fecha a porta. Eu mio. É assim.', 'Banheira bonita. De longe, mais ainda.', 'Pode tomar banho. Eu só assisto.', 'A pia me serve. Não foi sorte.', 'Vim beber da torneira. Sem pressa.'] },
  lavanderia: { rua: { mancha: [[[50, 60], [65, 60], [58, 80], [42, 80]], [[68, 60], [83, 60], [76, 80], [61, 80]], [[41, 83], [57, 83], [47, 111], [31, 111]], [[60, 83], [75, 83], [66, 111], [50, 111]], [[84, 240], [100, 240], [94, 258], [77, 258]], [[103, 240], [119, 240], [114, 258], [97, 258]], [[76, 261], [93, 261], [85, 282], [67, 282]], [[96, 261], [113, 261], [106, 282], [88, 282]]] }, nome: 'Lavanderia', onde: 'na bancada da lavanderia', tom: [.98, 1, 1.02],
    ordem: ['fundo', 'luminaria', 'varal', 'prateleira', 'toalha', 'meias', 'toalhas', 'toalhaMeio', 'armarioTras', 'armario', 'torneira', 'tapetinho', 'tanque', 'cortininha', 'tabua', 'bancada', 'pano', 'pantufas', 'cestoTras', 'cesto', 'meiaChao'],
    lugares: {
      sentado: { cx: 94, pe: 164, antes: 'pantufas', perto: .8, parede: 1 }, prato: { cx: 79, pe: 164, antes: 'pantufas', perto: .8, parede: 1 },
      bancada: { cx: 90, pe: 164, antes: 'pantufas', perto: .8, parede: 1, poses: ['paozinho', 'enrolado'] }, cesto: { cx: 43, pe: 252, antes: 'cesto', perto: .6, poses: ['paozinho', 'enrolado'] },
    },
    come: { dx: 8, dy: -80 }, pocas: [[88, 150, 60, 46], [42, 244, 60, 44]], fundo: { tipo: 'balanco', camadas: { toalha: 1.6, meias: 1.4 } }, jeitos: { torneira: 'pinga' }, pinga: [15, 142, 148],
    coisas: { toalha: [['toalha'], 'Ela balança, eu observo. Dia cheio.'], meias: [['meias'], 'Três meias, nenhum par. Fui eu.'], toalhas: [['toalhas', 'toalhaMeio'], 'Dobraram tudo. Que desafio.'], torneira: [['torneira'], 'Pinga. Eu conto. Durmo no sete.'], pantufas: [['pantufas'], 'Pantufa de coelho. De gato ninguém fez.'] },
    nomes: { toalha: 'a toalha do varal', meias: 'as meias', toalhas: 'as toalhas dobradas', torneira: 'a torneira', pantufas: 'as pantufas' },
    falas: ['Roupa quente. Cheguei na hora.', 'Lavaram o meu cheiro. Vou pôr de novo.', 'Esse cesto é individual.', 'Passei a roupa. Passei por cima.', 'Aqui é quente. Avisa que eu moro aqui.', 'Falta uma meia. Não olha para mim.'] },
};
const api = { FILA, COMODOS }; if (typeof module !== 'undefined') module.exports = api; else raiz.ComodosDaCasa = api;
})(this);
