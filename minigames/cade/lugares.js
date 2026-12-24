(raiz => {
const COMODOS_DE = {
  quarto: { nome: 'Quarto', ordem: ['fundo', 'bibelo', 'caneca', 'cortinaE', 'borla', 'cortinaD', 'varao', 'cordao', 'prateleira', 'pendente', 'ursinho', 'areca', 'poltrona', 'manta', 'bau', 'mantinha', 'movel', 'livros', 'toca', 'abajur', 'espanador', 'bola', 'ratinho', 'caixaTras', 'caixa', 'fichas', 'novelosTras', 'noveloRiscado', 'novelos', 'pantufas'],
    iscas: [['borla', 'cortina', '', 'Isso é a cortina.'], ['mantinhaCheia', 'manta', 'mantinha', 'É a almofada. Parecida, né?'], ['ursinho', 'poltrona', '', 'Esse é o urso. Ele não paga aluguel.'], ['bibelo', 'parapeito', '', 'Um vaso. Já pensei em derrubar.'], ['noveloRiscado', 'novelos', '', 'Novelo. Meu, mas novelo.'], ['fichas', 'caixa', '', 'Duas moedas. Fui eu que guardei.']] },
  cozinha: { nome: 'Cozinha', ordem: ['fundo', 'luminaria', 'armarioTras', 'panoAlto', 'armario', 'prateleira', 'poteOlhudo', 'potes', 'geladeiraTras', 'bule', 'geladeira', 'cestaAlto', 'utensilios', 'chaleira', 'paesTras', 'paes', 'paoMeio', 'paoEscuro', 'mesaTras', 'sapato', 'mesa', 'fruteira', 'sacolaTras', 'alhoporo', 'sacola', 'pantufas'],
    iscas: [['bule', 'geladeira', '', 'É o bule. Está de gorro.'], ['sapato', 'mesa', '', 'Um sapato. Fedido.'], ['panoAlto', 'armario', '', 'Pano de prato. Que ofensa.'], ['alhoporo', 'sacola', '', 'Alho-poró. Não me misture.'], ['paoEscuro', 'paes', 'paoMeio', 'Isso é pão. Eu sou mais macio.'], ['poteOlhudo', 'potes', '', 'É um pote. Ele encara todo mundo.']] },
  banheiro: { nome: 'Banheiro', ordem: ['fundo', 'chuveiro', 'prateleira', 'roloMeio', 'roloMarrom', 'espelho', 'ganchos', 'brilho', 'gabineteTras', 'fio', 'gabinete', 'pia', 'banheiraTras', 'touca', 'banheira', 'patinho', 'cortinaBox', 'tapete', 'hamperTras', 'manga', 'hamper', 'tampa', 'pantufas'],
    iscas: [['touca', 'banheira', '', 'Touca de banho. Eu, banho?'], ['tapeteCheio', 'tapete', 'tapete', 'É só o tapete. Eu que dobrei.'], ['fio', 'gabinete', '', 'Fio do secador. Inimigo.'], ['manga', 'hamper', '', 'Uma manga de camisa.'], ['roloMarrom', 'rolos', 'roloMeio', 'Toalha. Eu enrolo melhor.'], ['ganchos', 'espelho', '', 'É a sua touca, no espelho.']] },
  lavanderia: { nome: 'Lavanderia', ordem: ['fundo', 'luminaria', 'varal', 'prateleira', 'toalha', 'meias', 'toalhas', 'toalhaMeio', 'toalhaMarrom', 'armarioTras', 'botoes', 'armario', 'torneira', 'tapetinho', 'tanque', 'chinelo', 'cortininha', 'luva', 'tabua', 'maquina', 'ferro', 'areia', 'cestoTras', 'capuz', 'cesto', 'pantufas', 'meiaChao'],
    iscas: [['capuz', 'cesto', '', 'Um capuz. Ainda morno.'], ['toalhaCheia', 'toalha', 'toalha', 'É o vento. Ou quase.'], ['chinelo', 'tanque', '', 'Chinelo. O outro eu escondi.'], ['luva', 'tabua', '', 'Uma luva. Nem miou.'], ['toalhaMarrom', 'toalhas', 'toalhaMeio', 'Toalha. Boa cor, aliás.'], ['botoes', 'armarioAlto', '', 'Dois potes. Eles não piscam.']] },
  varanda: { nome: 'Varanda', ordem: ['fundo', 'luzinhas', 'prateleira', 'cachoMarrom', 'cachos', 'estanteTras', 'sapo', 'estante', 'almofadaRede', 'rede', 'moitaTras', 'botoesFlor', 'moita', 'caixoteTras', 'luvaJardim', 'caixote', 'fofos', 'fofoMeio', 'fofoMarrom', 'fofoAlto'],
    iscas: [['almofadaRede', 'rede', '', 'Almofada. Está no meu lugar.'], ['botoesFlor', 'moita', '', 'São flores. Têm mais visita que eu.'], ['sapo', 'estante', '', 'É o sapo. Ele nunca responde.'], ['luvaJardim', 'caixote', '', 'Luva de jardim.'], ['cachoMarrom', 'cachos', '', 'O nome da planta é rabo-de-gato. Juro.'], ['fofoMarrom', 'fofos', 'fofoMeio', 'Almofada. Ainda vou deitar aí.']] },
};
const F = 'facil', M = 'medio', D = 'dificil';
const LUGARES = {
  cortina: { nome: 'O rabo embaixo da cortina', comodo: 'quarto', grau: F, antes: 'cortinaD', pedaco: 'rabo', sombra: [-2, 1], pts: [[98, 131], [100, 138], [106, 138], [110, 132], [111, 124], [112, 112]] },
  manta: { nome: 'Debaixo da manta do baú', comodo: 'quarto', grau: F, antes: 'mantinha', troca: { mantinha: 'mantinhaCheia' }, pedaco: 'rabo', sombra: [-1, 2], pts: [[72, 196], [66, 198], [60, 196], [57, 190], [57, 180]] },
  poltrona: { nome: 'Atrás da poltrona', comodo: 'quarto', grau: M, antes: 'areca', pedaco: 'cabeca', x: 34, y: 156, sombra: [-2, 1] },
  parapeito: { nome: 'No parapeito, atrás da cortina', comodo: 'quarto', grau: M, antes: 'cortinaE', pedaco: 'corpo', x: 70, y: 105, recorte: ['ret', 60, 0, 130, 120] },
  novelos: { nome: 'No cesto de novelos', comodo: 'quarto', grau: D, antes: 'novelos', pedaco: 'bola', x: 107, y: 241, rx: 9, ry: 8 },
  caixa: { nome: 'No furo da caixa', comodo: 'quarto', grau: D, antes: 'fichas', pedaco: 'cabeca', ate: 'toda', x: 21, olho: 261, escuro: 0, perto: .5, recorte: ['ret', 9, 253, 33, 265] },
  geladeira: { nome: 'Em cima da geladeira', comodo: 'cozinha', grau: F, antes: 'geladeira', pedaco: 'cabeca', x: 111, y: 105 },
  mesa: { nome: 'Embaixo da mesa', comodo: 'cozinha', grau: F, antes: 'mesa', pedaco: 'patas', x: 16, x2: 30, y: 267, de: 248, perto: .5, sombra: [-1, 2] },
  armario: { nome: 'No armário da cozinha', comodo: 'cozinha', grau: M, antes: 'armario', pedaco: 'rabo', sombra: [-2, 1], pts: [[13, 97], [15, 103], [21, 103], [23, 96], [23, 84], [23, 70]] },
  sacola: { nome: 'Na sacola da feira', comodo: 'cozinha', grau: M, antes: 'sacola', pedaco: 'cabeca', x: 99, y: 248, perto: .5 },
  paes: { nome: 'Entre os pães', comodo: 'cozinha', grau: D, antes: 'paoMeio', some: 'paoMeio', pedaco: 'bola', x: 25, y: 151, rx: 12, ry: 7, perto: .5, sombra: [-1, 1] },
  potes: { nome: 'Atrás dos potes', comodo: 'cozinha', grau: D, antes: 'potes', pedaco: 'cabeca', ate: 'toda', x: 105, olho: 58, recorte: ['ret', 80, 30, 128, 63], sombra: [-1, 1] },
  banheira: { nome: 'Na banheira vazia', comodo: 'banheiro', grau: F, antes: 'banheira', pedaco: 'cabeca', x: 43, y: 164 },
  tapete: { nome: 'Embaixo do tapete', comodo: 'banheiro', grau: F, antes: 'tapete', troca: { tapete: 'tapeteCheio' }, pedaco: 'rabo', sombra: [-1, 2], pts: [[83, 252], [84, 259], [78, 262], [70, 260], [58, 260]] },
  gabinete: { nome: 'No gabinete da pia', comodo: 'banheiro', grau: M, antes: 'gabinete', pedaco: 'rabo', perto: .6, sombra: [-1, 2], pts: [[73, 212], [74, 219], [81, 222], [89, 217], [90, 206], [90, 190]] },
  hamper: { nome: 'No cesto com tampa', comodo: 'banheiro', grau: M, antes: 'hamper', pedaco: 'cabeca', ate: 'toda', x: 111, olho: 247, escuro: .3, perto: .5, recorte: ['ret', 95, 238, 127, 252] },
  rolos: { nome: 'Entre as toalhas enroladas', comodo: 'banheiro', grau: D, antes: 'roloMeio', some: 'roloMeio', pedaco: 'bola', x: 64, y: 86, rx: 8, ry: 8 },
  espelho: { nome: 'No reflexo do espelho', comodo: 'banheiro', grau: D, antes: 'brilho', pedaco: 'cabeca', ate: 'toda', x: 109, olho: 109, recorte: ['ret', 91, 61, 125, 115], espelho: 1 },
  cesto: { nome: 'No cesto de roupa', comodo: 'lavanderia', grau: F, antes: 'cesto', pedaco: 'cabeca', x: 97, y: 245, perto: .5 },
  toalha: { nome: 'Atrás da toalha pendurada', comodo: 'lavanderia', grau: F, antes: 'toalha', troca: { toalha: 'toalhaCheia' }, pedaco: 'rabo', sombra: [-2, 1], pts: [[8, 127], [10, 134], [17, 134], [19, 126], [19, 114], [18, 100]] },
  tanque: { nome: 'Embaixo do tanque', comodo: 'lavanderia', grau: M, antes: 'cortininha', pedaco: 'pata', de: [22, 202], x: 26, y: 220, perto: .45, sombra: [-1, 2] },
  tabua: { nome: 'Atrás da tábua de passar', comodo: 'lavanderia', grau: M, antes: 'tabua', pedaco: 'corpo', x: 116, beira: 128, y: 216, perto: .3 },
  toalhas: { nome: 'Dobrado entre as toalhas', comodo: 'lavanderia', grau: D, antes: 'toalhaMeio', some: 'toalhaMeio', pedaco: 'bola', x: 57.5, y: 94, rx: 14, ry: 4.2, quina: 4 },
  armarioAlto: { nome: 'No armário do alto', comodo: 'lavanderia', grau: D, antes: 'armario', pedaco: 'cabeca', ate: 'toda', x: 110, olho: 58, escuro: .2, perto: .4, recorte: ['ret', 101, 32, 119, 72] },
  rede: { nome: 'Na rede', comodo: 'varanda', grau: F, antes: 'rede', troca: { rede: 'redeCheia' }, pedaco: 'cabeca', x: 97, y: 129 },
  moita: { nome: 'No vaso grande', comodo: 'varanda', grau: F, antes: 'moita', pedaco: 'cabeca', x: 109, y: 236, perto: .5 },
  estante: { nome: 'Na estante das plantas', comodo: 'varanda', grau: M, antes: 'estante', pedaco: 'cabeca', ate: 'toda', x: 22, olho: 152, escuro: .2 },
  caixote: { nome: 'No caixote de feira', comodo: 'varanda', grau: M, antes: 'caixote', pedaco: 'cabeca', ate: 'toda', x: 23, olho: 255, escuro: .2, perto: .5, recorte: ['ret', 5, 241, 41, 264] },
  cachos: { nome: 'No meio do rabo-de-gato', comodo: 'varanda', grau: D, antes: 'cachos', pedaco: 'rabo', sombra: [-2, 1], pts: [[17, 101], [18, 94], [21, 86], [21, 76], [20, 60]] },
  fofos: { nome: 'Na pilha de almofadas', comodo: 'varanda', grau: D, antes: 'fofoMeio', some: 'fofoMeio', pedaco: 'bola', x: 70, y: 262, rx: 18, ry: 5, perto: .4 },
};
 
const JEITO = {
  balanca: 'cortinaE cortinaD borla cordao pendente luminaria varal toalha toalhaCheia meias cortininha panoAlto cortinaBox luzinhas cachos cachoMarrom rede redeCheia utensilios torneira:pinga chuveiro:pinga', folhas: 'areca moitaTras moita botoesFlor ursinho alhoporo sacolaTras',
  vira: 'pantufas meiaChao chinelo sapato', pula: 'bola ratinho caneca fruteira patinho chaleira ferro espanador fichas bibelo bule paesTras paes paoMeio paoEscuro novelosTras noveloRiscado novelos toalhas toalhaMeio toalhaMarrom roloMeio roloMarrom fofos fofoMeio fofoMarrom fofoAlto caixa cesto cestoTras capuz sacola tampa luva luvaJardim sapo potes poteOlhudo cestaAlto manga touca livros abajur:luz mantinha mantinhaCheia tapete tapeteCheio',
};
const SOM = { pano: 'cortinaE cortinaD borla toalha toalhaCheia meias cortininha panoAlto cortinaBox rede redeCheia mantinha mantinhaCheia tapete tapeteCheio pantufas meiaChao chinelo toalhas toalhaMeio toalhaMarrom roloMeio roloMarrom fofos fofoMeio fofoMarrom fofoAlto cesto cestoTras capuz sacola luva luvaJardim manga touca ursinho novelosTras noveloRiscado novelos poltrona manta almofadaRede tapetinho', folha: 'areca moitaTras moita botoesFlor pendente cachos cachoMarrom estante alhoporo sacolaTras espanador', louca: 'caneca bibelo bule potes poteOlhudo chaleira utensilios ferro pia espelho sapo fichas brilho ganchos luminaria abajur geladeira maquina luzinhas cordao', gota: 'torneira chuveiro', pato: 'patinho ratinho bola' };
const jeitoDe = {}, somDe = {}; for (const j in JEITO) for (const c of JEITO[j].split(' ')) { const [n, mais] = c.split(':'); jeitoDe[n] = [j, mais]; } for (const s in SOM) for (const c of SOM[s].split(' ')) somDe[c] = s;
const api = { COMODOS_DE, LUGARES, jeitoDe, somDe, GRAUS: [F, M, D] };
if (typeof module !== 'undefined') module.exports = api; else raiz.LugaresCade = api;
})(typeof window === 'undefined' ? globalThis : window);
