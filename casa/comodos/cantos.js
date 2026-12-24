(raiz => {
 
const ESQUERDA = { pts: [[65, 138], [61.5, 141], [57.5, 140], [55.5, 134.5], [55.5, 126], [56, 112]], fino: { laranja: .85, cinza: .62 }, toque: [50, 124, 70, 147] };
const CANTOS = {
  cortina: { comodo: 'quarto', nivel: 17, pedaco: 'rabo', sombra: [-2, 1], pts: [[98, 131], [100, 138], [106, 138], [110, 132], [111, 124], [112, 112]], fala: 'Cortina boa. Só é curta.', com: { arco_trofeu: ESQUERDA, arco_contrato: ESQUERDA } },
 
  geladeira: { comodo: 'cozinha', nivel: 13, antes: 'geladeira', troca: { fruteira: ['cestaAlto'] }, pedaco: 'cabeca', x: 111, y: 105, fala: 'Aqui em cima é mais quente.' },
  mesa: { comodo: 'cozinha', antes: 'mesa', pedaco: 'patas', x: 24, x2: 38, y: 267, de: 248, perto: .5, sombra: [-1, 2], fala: 'Eu estava vigiando as migalhas.' },
  sacola: { comodo: 'cozinha', antes: 'sacola', pedaco: 'cabeca', x: 91, y: 232, perto: .6, fala: 'Vim com a feira. Sem nota.' },
  paes: { comodo: 'cozinha', antes: 'paoMeio', some: 'paoMeio', pedaco: 'bola', x: 16, y: 151, rx: 12, ry: 7, perto: .9, sombra: [-1, 1], fala: 'Eu era o pão mais macio.' },
  armario: { comodo: 'cozinha', antes: 'armario', pedaco: 'rabo', sombra: [-2, 1], pts: [[13, 97], [15, 103], [21, 103], [23, 96], [23, 84], [23, 70]], fala: 'Esqueci o rabo do lado de fora.' },
  potes: { comodo: 'cozinha', antes: 'potes', pedaco: 'cabeca', ate: 'toda', x: 105, olho: 58, recorte: [80, 30, 128, 63], sombra: [-1, 1], fala: 'Aqui atrás ninguém me serve. Estranho.' },
 
  rede: { comodo: 'varanda', nivel: 18, antes: 'rede', leva: 'rede', pedaco: 'cabeca', x: 78, y: 126, fala: 'Estava reservada. Por mim.' },
  moita: { comodo: 'varanda', antes: 'moita', pedaco: 'cabeca', x: 107, y: 203, perto: .6, fala: 'Virei planta por dez minutos.' },
  caixote: { comodo: 'varanda', fica: true, antes: 'caixote', troca: { fofos: ['caixoteTras', 'caixote', 'fofosLado'], fofoMeio: ['fofoMeioLado'] }, pedaco: 'cabeca', ate: 'toda', x: 24, olho: 260, escuro: .15, perto: .6, recorte: [8, 249, 39, 267], fala: 'Fruta da estação. Sou eu.' },
  estante: { comodo: 'varanda', fica: true, antes: 'vasosVagos', troca: { prateleira: ['prateleiraVaga', 'vasosVagos'] }, pedaco: 'cabeca', ate: 'toda', x: 20, olho: 53, recorte: [-20, 0, 60, 59], fala: 'Os vasos não reclamam da visita.' },
  fofos: { comodo: 'varanda', antes: 'fofoMeio', some: 'fofoMeio', pedaco: 'bola', x: 26, y: 262, rx: 18, ry: 5, perto: .6, fala: 'Eu era a almofada de cima.', com: { caixote: { antes: 'fofoMeioLado', some: 'fofoMeioLado', x: 70 } } },
  cachos: { comodo: 'varanda', antes: 'cachos', pedaco: 'rabo', sombra: [-2, 1], pts: [[12, 101], [13, 94], [16, 86], [16, 76], [14, 60]], fala: 'Quatro rabos de gato. Um era meu.' },
 
  banheira: { comodo: 'banheiro', nivel: 23, antes: 'banheira', pedaco: 'cabeca', x: 39, y: 164, fala: 'Sem água, é uma cama funda.' },
  hamper: { comodo: 'banheiro', antes: 'bauAberto', troca: { bauVime: ['bauTras', 'bauAberto'] }, pedaco: 'cabeca', ate: 'toda', x: 38, olho: 203, escuro: .2, perto: .7, recorte: [7, 190, 68, 207], fala: 'Abri só para conferir. E fiquei.' },
  tapete: { comodo: 'banheiro', antes: 'tapeteCheio', troca: { tapete: ['tapeteCheio'] }, pedaco: 'rabo', sombra: [-1, 2], pts: [[98, 250], [99, 257], [93, 260], [85, 258], [73, 256]], fala: 'O calombo era eu.' },
  gabinete: { comodo: 'banheiro', antes: 'gabinetePorta', troca: { bancada: ['gabineteVao', 'gabinetePorta', 'bancada'] }, pedaco: 'rabo', perto: .8, sombra: [-1, 2], pts: [[89, 205], [89, 212], [95, 216], [102, 213], [105, 203], [105, 188]], fala: 'Vistoria nos canos. Tudo certo.' },
  rolos: { comodo: 'banheiro', antes: 'roloMeio', some: 'roloMeio', pedaco: 'bola', x: 52, y: 86, rx: 8, ry: 8, fala: 'Eu me enrolo melhor que elas.' },
  espelho: { comodo: 'banheiro', antes: 'brilho', troca: { gabinete: ['brilho', 'gabinete'] }, pedaco: 'cabeca', ate: 'toda', x: 98, olho: 75, escuro: .08, recorte: [85, 51, 111, 85], fala: 'Que elegância. Quem será?' },
 
  cesto: { comodo: 'lavanderia', nivel: 29, antes: 'cesto', pedaco: 'cabeca', x: 43, y: 247, perto: .6, fala: 'Roupa limpa. Agora com pelo.' },
  toalha: { comodo: 'lavanderia', antes: 'toalhaCheia', troca: { toalha: ['toalhaCheia'] }, pedaco: 'rabo', sombra: [-2, 1], pts: [[9, 127], [11, 134], [18, 134], [20, 126], [20, 114], [19, 100]], fala: 'A toalha tinha rabo. Acontece.' },
  tabua: { comodo: 'lavanderia', antes: 'tabuaPerto', troca: { tabua: [], pantufas: ['tabuaPerto', 'pantufas'] }, pedaco: 'corpo', x: 101, y: 163, perto: .8, recorte: [87, 90, 140, 163], sombra: [-1, 1], fala: 'Vi tudo. Só faltou me esconder.' },
  tanque: { comodo: 'lavanderia', antes: 'cortininha', pedaco: 'pata', de: [22, 202], x: 26, y: 220, perto: .45, sombra: [-1, 2], fala: 'Era só uma pata. Sem compromisso.' },
  toalhas: { comodo: 'lavanderia', antes: 'toalhaMeio', some: 'toalhaMeio', pedaco: 'bola', x: 57.5, y: 94, rx: 14, ry: 4.2, quina: 4, fala: 'Eu me dobrei sem ajuda.' },
  armarioAlto: { comodo: 'lavanderia', antes: 'armario', pedaco: 'cabeca', ate: 'toda', x: 110, olho: 58, escuro: .2, perto: .4, recorte: [101, 32, 119, 72], fala: 'Lugar alto, pouca visita. Perfeito.' },
};
 
const COMO = { fofosLado: 'fofos', fofoMeioLado: 'fofoMeio', bauAberto: 'cesto', cestaAlto: 'cestaAlto', tapeteCheio: 'tapeteCheio', toalhaCheia: 'toalhaCheia', vasosVagos: 'estante', tabuaPerto: 'tabua', gabinetePorta: 'gabinete' };
const doComodo = n => Object.keys(CANTOS).filter(k => CANTOS[k].comodo === n);
 
const CHANCE = 1 / 3;
function sorteia(comodo, { tem = [], ultimo = null, sorte = Math.random } = {}) { const l = doComodo(comodo).filter(k => tem.includes(k)); if (!l.length || sorte() >= CHANCE) return null; const o = l.filter(k => k !== ultimo), de = o.length ? o : l; return de[Math.min(de.length - 1, Math.floor(sorte() * de.length))]; }
 
const canto = (id, arrumados = []) => { const c = CANTOS[id], r = { ...c, id }; for (const k in c.com || {}) if (arrumados.includes(k)) Object.assign(r, c.com[k]); return r; };
const api = { CANTOS, COMO, CHANCE, doComodo, sorteia, canto };
if (typeof module !== 'undefined') module.exports = api; else raiz.CantosDaCasa = api;
})(typeof window === 'undefined' ? globalThis : window);
