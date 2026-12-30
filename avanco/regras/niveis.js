(function (raiz) {
 
 
 
 
 
 
const Q = 'minigames/quebra-tudo/', G = 'jogo/gatos/*.js', K = 'minigames/cade/';
const CARGOS = [{ n: 1, nome: 'Visita' }, { n: 5, nome: 'Estágio' }, { n: 10, nome: 'Abre-lata' }, { n: 15, nome: 'Almofada' }, { n: 20, nome: 'Travesseiro oficial' }, { n: 25, nome: 'Gerência do sofá' }, { n: 30, nome: 'Gente dele', ela: 'Gente dela' }];
const NIVEIS = [
  { n: 2, tipo: 'dele', cartao: 'Estica no tapete', da: ['pose:esticado'], oque: 'Ele volta a dormir esticado, no tapete, mesmo com a caixa no quarto.', arte: `${G}, quadros esticado-1 a 3 e desce-esticado-1 a 4`, fala: 'Vou me esticar. Finge que não viu.' },
  { n: 3, tipo: 'marco', cartao: 'A Trilha aparece', da: ['trilha'], oque: 'A Trilha entra na biblioteca de jogos e na terceira aba.', arte: 'avanco/, a tela C2 já aprovada', fala: 'Fiz um caminho. Você vai na frente.' },
  { n: 4, tipo: 'marco', cartao: 'A porta da cozinha', da: ['porta:cozinha'], oque: 'A cozinha já pode abrir.', arte: 'avanco/, a tela B2; casa/comodos/', fala: 'Atrás daquela porta mora o cheiro bom.' },
  { n: 5, tipo: 'marco', cartao: 'O seu gato pode vir', da: ['gato'], antes: { gato: [1, 1, 1] }, era: true, oque: 'Abre a escolha inteira: montar o seu gato, ou ficar com um dos outros cinco. O convite vem logo depois do cartão, e depois fica no quadro da parede.', arte: `${G}, quadro sentado-111, em sombra`, fala: 'Traz o seu gato. O sofá continua meu.' },
  { n: 6, tipo: 'casa', cartao: 'Duas cores de tapete', da: ['tapete:noite', 'tapete:musgo'], antes: 5, era: true, oque: 'Duas cores de tapete na aba do quarto.', arte: 'jogo/cena.js, TAPETES noite e musgo', fala: 'Escolhe a cor. Eu escolho o meio.' },
  { n: 7, tipo: 'jogo', cartao: 'Quebrar até no telhado', da: ['fundo:janela', 'fundo:cozinha', 'fundo:telhado', 'fundo:quintal'], antes: { 'fundo:janela': [4, 4, 5], 'fundo:cozinha': [4, 4, 5] }, era: true, oque: 'Quebra-tudo em mais quatro lugares: cozinha, janela, telhado e quintal.', arte: `${Q}fundo-cozinha.png, fundo-janela.png, fundo-telhado.png e fundo-quintal.png`, fala: 'No telhado, o barulho é do vizinho.' },
  { n: 8, tipo: 'casa', cartao: 'Duas cores de parede', da: ['parede:salvia', 'parede:pessego'], era: true, oque: 'Duas cores de parede na aba do quarto.', arte: 'jogo/cena.js, PAREDES salvia e pessego', fala: 'Pinta. Eu fiscalizo daqui.' },
  { n: 9, tipo: 'marco', cartao: 'A porta da varanda', da: ['porta:varanda'], oque: 'A varanda já pode abrir.', arte: 'avanco/, a tela B2; casa/comodos/', fala: 'Tem uma rede lá fora. Eu soube.' },
  { n: 10, tipo: 'dele', cartao: 'Pisca devagar', da: ['jeito:pisca'], antes: [6, 7], oque: 'Parado, ele fecha os olhos devagar e abre. É como gato diz que confia.', arte: `${G}, quadros sentado-111, 121 e 131, com mais tempo em cada um`, fala: 'Pisquei. Não se acostuma.' },
  { n: 11, tipo: 'casa', cartao: 'Fica em cima da geladeira', da: ['lugar:geladeira'], pede: 'cozinha', oque: 'Às vezes ele está em cima da geladeira, só com a cabeça de fora.', arte: `${K}lugares.js, geladeira; ${K}comodos/cozinha.png`, fala: 'De cima da geladeira eu vejo tudo.' },
  { n: 12, tipo: 'dele', cartao: 'Atende pelo nome', da: ['jeito:nome'], antes: [9, 10], oque: 'Um toque no nome dele, no alto, e a orelha vira para você.', arte: `${G}, quadros orelha-1 a 3`, fala: 'Ouvi meu nome. A orelha foi sozinha.' },
  { n: 13, tipo: 'jogo', cartao: 'Quebrar de manhã', da: ['fundo:manha'], antes: [12, 14], oque: 'Um lugar que nunca entrou no Quebra-tudo.', arte: `${Q}desenhar.py, LUGARES manha (python desenhar.py PASTA grava)`, fala: 'De manhã cai igual. Eu testei.' },
  { n: 14, tipo: 'dele', cartao: 'Esconde o rosto', da: ['pose:escondida'], antes: [11, 13], oque: 'Ele dorme com a pata no rosto, no tapete.', arte: `${G}, quadros escondida-1 a 3 e desce-escondida-1 a 4`, fala: 'Se eu não te vejo, você não me vê.' },
  { n: 15, tipo: 'marco', cartao: 'A porta do banheiro', da: ['porta:banheiro'], oque: 'O banheiro já pode abrir.', arte: 'avanco/, a tela B2; casa/comodos/', fala: 'O banheiro. Só para olhar.' },
  { n: 16, tipo: 'dele', cartao: 'Aguenta mais carinho', da: ['jeito:paciencia'], antes: [14, 15], oque: 'A paciência dele dura metade a mais antes do aviso da orelha.', arte: 'nenhuma: o número paciencia_s de jogo/regras.js, visto nos corações', fala: 'Pode continuar. Eu aviso.' },
  { n: 17, tipo: 'jogo', cartao: 'Caixa de dia ou de noite', da: ['caixa:hora'], antes: 16, oque: 'Dia, tarde ou noite, à escolha. Hoje a hora é sorteada.', arte: 'minigames/caixa-em-caixa/fundo-dia.png, fundo-tarde.png e fundo-noite.png', fala: 'De noite a caixa é mais caixa.' },
  { n: 18, tipo: 'dele', cartao: 'Some atrás da cortina', da: ['jeito:cortina'], antes: 17, oque: 'De vez em quando, ao abrir o quarto, só o rabo aparece. Um toque e ele sai.', arte: `${K}lugares.js, cortina (o pedaço rabo); a cortina de jogo/sala.js`, falta: 'O ponto certo do rabo no quarto do jogo. Posição, sem desenho novo.', fala: 'Eu não estava ali. Isso é um rabo.' },
  { n: 19, tipo: 'jogo', cartao: 'Quebrar só peixinhos', da: ['quebra:peixe'], oque: 'No Quebra-tudo, a escolha de cair só peixinho de brinquedo.', arte: `${Q}figuras.js, o peixe; o ajuste so: 'peixe' já existe na fase 16 da Trilha`, fala: 'Hoje só cai peixinho. Eu separei.' },
  { n: 20, tipo: 'casa', cartao: 'Fica na rede da varanda', da: ['lugar:rede'], antes: 18, pede: 'varanda', oque: 'Às vezes ele está na rede da varanda.', arte: `${K}lugares.js, rede (camada redeCheia); ${K}comodos/varanda.png`, fala: 'A rede balança. Não foi minha ideia.' },
  { n: 21, tipo: 'marco', cartao: 'A porta da lavanderia', da: ['porta:lavanderia'], oque: 'A lavanderia já pode abrir.', arte: 'avanco/, a tela B2; casa/comodos/', fala: 'A roupa quente fica ali. Anda.' },
  { n: 22, tipo: 'dele', cartao: 'Carinho sem acordar', da: ['jeito:dormindo'], antes: 21, oque: 'Um carinho leve enquanto ele dorme e ele continua dormindo.', arte: `${G}, quadros de dormir -2 e -3, a respiração`, fala: 'Mexeu em mim dormindo. Eu deixei.' },
  { n: 23, tipo: 'jogo', cartao: 'Escolher a mesa', da: ['fundo:escolhe'], antes: 22, oque: 'O lugar do Quebra-tudo à escolha. Hoje é sorteado.', arte: `${Q}fundo-*.png, em miniatura`, fala: 'Escolhe a mesa. A culpa é nossa.' },
  { n: 24, tipo: 'dele', cartao: 'Vai junto pela casa', da: ['jeito:junto'], oque: 'Você troca de cômodo e ele chega lá logo depois.', arte: `${G}, quadro sentado-111; casa/comodos/`, fala: 'Eu já ia para lá. Coincidência.' },
  { n: 25, tipo: 'casa', cartao: 'Fica dentro da banheira', da: ['lugar:banheira'], antes: 23, pede: 'banheiro', oque: 'Às vezes ele está na banheira. Vazia.', arte: `${K}lugares.js, banheira; ${K}comodos/banheiro.png`, fala: 'Banheira vazia. Do jeito certo.' },
  { n: 26, tipo: 'jogo', cartao: 'Quebrar no sofá', da: ['fundo:sofa'], oque: 'O outro lugar que nunca entrou no Quebra-tudo.', arte: `${Q}desenhar.py, LUGARES sofa (python desenhar.py PASTA grava)`, fala: 'No sofá cai mais macio. Que pena.' },
  { n: 27, tipo: 'casa', cartao: 'Chuva à vontade', da: ['casa:chuva'], oque: 'Um toque na janela liga e desliga a chuva.', arte: 'jogo/cena.js, o céu de chuva; jogo/chuva-b.m4a', fala: 'Liga a chuva. Eu ligo o sono.' },
  { n: 28, tipo: 'dele', cartao: 'Ronrona na chegada', da: ['jeito:ronrona'], oque: 'Ao abrir o quarto, ele fecha os olhos e ronrona antes do carinho.', arte: `${G}, quadros sentado-131, 231 e 331; o ronrom de jogo/som.js`, fala: 'Esse barulho é meu. Me deixa.' },
  { n: 29, tipo: 'casa', cartao: 'Fica no cesto de roupa', da: ['lugar:cesto'], pede: 'lavanderia', oque: 'Às vezes ele está no cesto de roupa.', arte: `${K}lugares.js, cesto; ${K}comodos/lavanderia.png`, fala: 'Achei um cesto. Já veio forrado.' },
  { n: 30, tipo: 'marco', cartao: 'Você é gente dele', cartaoEla: 'Você é gente dela', da: ['fim'], oque: 'Ele te aceita de vez: cena própria, e o jogo continua.', arte: `${G}, esticado-1 a 3 e sentado-131; o contrato de jogo/arco.js`, falta: 'Ligar a cena no jogo. Ela está pronta em painel/cena30.js.', fala: 'Pronto. Agora você é minha gente.' },
];
const FALA_VETERANO = 'Fiz as contas. Você já é de casa.';
const api = { NIVEIS, CARGOS, FALA_VETERANO };
if (typeof module !== 'undefined') module.exports = api; else Object.assign(raiz, api);
})(this);
