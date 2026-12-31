(raiz => {
const BRANCO = { A: '#8f8078', C: '#cdc2b2', W: '#f3ecdc', H: '#fffaee' }; 
const c = (id, nome, s) => { const cor = {}; if (s) for (const p of s.trim().split(/\s+/)) cor[p[0]] = '#' + p.slice(1); return { id, nome, cor }; };
const CORES = {
  rajado: [
    c('marrom', 'Marrom', 'k2e2320 D2e2320 d53422f s6e5844 m957853 lbd9a65 he4c890 cd6c4a4 wf5eedd nb8604f ba9784a e8f6a58 o9a735a q7b6349 pbba98a'),
    c('cinza', 'Cinza', 'k25252b D33343c d494c56 s656974 m8d929c lb2b6bd hdfe2e1 ccfd1d1 wf4f2ea nb9776e b84817f e8d7072 o9a7c7c q727781 pdadcd9'),
    c('laranja', 'Laranja', 'k3a2019 D8a4a22 da35c2a sa8632f mcf8743 le2a764 hf3cf92 cdcbf96 wf8eed8 nc26d5a bbf7838 ea5685a oaf735f qb56f36 pe6d3b4'),
    c('creme', 'Creme', 'k3a2a24 D9c7050 dae8059 sba9068 mddbd90 lecd3ab hf9ebcd ce0cdb0 wfcf6e8 ncc8574 bcfa274 ebb8875 oc6957f qc69f75 pf4ead8'),
    c('chocolate', 'Chocolate', 'k21151a D2b1a1a d452b22 s5b3b2d m7d543c l9f7352 hcba47d cc7af92 wf0e5d2 na25c4d b8b5c3e e7d5348 o895d4d q664332 pc2ae98'),
    c('fumaca', 'Fumaça', 'k141217 D17151b d232128 s302d35 m49464f l615d66 h958c8c c8b8587 wcfc9c2 n6f4d4d b52494c e5b4a52 o68555a q38353e pa39d9b'),
  ],
  laranja: [
    c('laranja', 'Laranja'),
    c('creme', 'Creme', 'k3f2d26 Da07452 db78a5f sbd926a fcba172 me5c79b lf0d9b4 hfbeed3 bd8b283 ce3cfb2 wfdf8ec ncf8a79 ebf8e7b oca9b85 qd3aa7c'),
    c('mel', 'Mel', 'k33201a D7c5227 d8f622e s9c7038 fad7d3e md0a35c le2be7c hf5e0ab bc0914c cdcc79c wf8f0da nb9685a ea06c58 oab785f qb98a45'),
    c('cinza', 'Cinza', 'k25252b D494c56 d585c66 s666a75 f6d717c m9499a2 lb4b9bf hdcdfde b878b94 cced0cf wf3f1e9 nb8786f e8e7174 o9b7d7e q9ca0a8'),
    c('marrom', 'Marrom', 'k271a18 D49301f d543827 s654631 f694731 m8f6848 lad8660 hd6b78c b815b3e cc7b192 wf2e8d5 na45f50 e7f584b o8c6351 qa07246'),
    c('fumaca', 'Fumaça', 'k141217 D1d1b21 d25232a s2f2c34 f312e37 m4b4851 l625e67 h918989 b433f47 c8f898a wd0cac3 n6f4d4d e5b4a52 o68555a q776d6e'),
  ],
  preto: [
    c('preto', 'Preto'),
    c('chocolate', 'Chocolate', 'k1f1316 D2b1a19 d3a241f s49301f m62422f b6e4c37 l7c5841 hb58f6c c78563f wa07c5f n3a211f e74493f o805345 q9a7450 Oc7a27c'),
    c('cinza', 'Cinza', 'k23222a D41444f d4b4f5b s5d6270 m767c8a b838996 l8f95a2 hc4cad0 c8b919d wb4bac3 n4d434f e7f6970 o8b757a q989eaa O2b2a33'),
    c('laranja', 'Laranja', 'k3a2019 D7d4423 d8f4f27 sb5682f mcf8743 bd89250 le2a764 hf6d59c cd9b182 wf3dfc0 nbd6655 ea5685a oaf735f qcf8a45 O4a281c'),
    c('creme', 'Creme', 'k3f2d26 D9b7354 da98460 sd3ae80 me4c79d becd4ae lf0dab8 hfdf2da cdcc6a8 wfaf1e0 ncf8a79 ec4937f ocfa18a qdab58b O5b4338'),
    c('branco', 'Branco', 'k2f272a Da3958b db3a69a se6ddce mf1eadc bf8f2e5 lddd2c2 hfffdf5 cd8ccbc wfffaf0 ndb8f87 edca89d oe6b6a8 qe2d2bf O6d5c57'),
  ],
  siames: [
    c('claro', 'Clássico'),
    c('escuro', 'Escuro', 'k1d1315 u2a1a1a v3e2925 f5d4138 x6d4c3e z97755a d6d4c3e s97755a mba9a76 lcfb390 he9d5b2 n1f1416 e614440 o6e4d45 q573a30'),
    c('azul', 'Azul', 'k23222a u464b59 v5e6473 f848a97 x8b92a0 zb5bac0 d8b92a0 sb5bac0 md9dad5 le8e8e1 hfaf9f1 n4b4753 e7e6e76 o8c7a80 q747b8a'),
    c('ruivo', 'Ruivo', 'k3a241c ua35f33 vc07c48 fdca273 xdba577 ze9c8a0 ddba577 se9c8a0 mf3e3c8 lf9efda hfffaec nc87767 eb87868 oc38572 qb9773f'),
    c('lilas', 'Bem claro', 'k2e2327 u7f6c69 v9b8680 fbba69c xc2aea2 zdccdbd dc2aea2 sdccdbd mefe5d5 lf6efe2 hfffbf2 n8a6967 ea98983 ob6968e q99847b'),
  ],
  tricolor: [
    c('classica', 'Preto e laranja'),
    c('diluida', 'Cinza e creme', 'k2a262b D585c68 p737884 j8f949f fc79c70 mdfbd94 lf0dab9 e9a7c7c oecc4ab'),
    c('chocolate', 'Chocolate e ruivo', 'k251819 D3a231d p5b3b2e j7d5745 fa55a2b mcb8147 le3aa72 e8d6259 odda284'),
    c('mel', 'Preto e mel', 'k241c20 D241c20 p3f3538 j615454 fb58743 md9b06b lecce93 e8f6a68 oe6bd99'),
  ],
  cinza: [
    c('cinza', 'Cinza'),
    c('preto', 'Preto', 'k131117 D131117 d201d25 s2b2831 m3e3a44 l524d57 h847a78 c575259 w7a7275 n221c23 b3a353e e51424a o5c4c50 q6c6266'),
    c('marrom', 'Marrom', 'k241719 D3b2620 d4a3126 s604233 m81604a la07e61 hd1b591 ca38467 wc9ae8c n4f322d b6d4b3a e805a4e o8d6556 q94714f'),
    c('laranja', 'Laranja', 'k3a2019 D7d4423 d96552a sb06a34 md08b4a le3ad70 hf8dcab cdcab76 wf6e2c2 nb8604f bb8713a ea5685a oaf7461 qc98644'),
    c('creme', 'Creme', 'k3f2d26 D9b7354 db08c69 sc9a681 mdfc4a0 leedabb hfdf3df ce4cfb0 wfbf3e3 nc98472 bcda983 ebf8e7b oc99b86 qd3b18b'),
    c('branco', 'Branco', 'k2f272a Da3958b dac9f94 scbc0b1 mece4d6 lf8f2e6 hfffdf6 cd8ccbc wfffaf0 nd98d85 bddcfc0 ed9a69b oe3b4a7 qe3d5c4'),
  ],
};
const GRIS = { preto: '#8f8788', chocolate: '#c0ab98', cinza: '#c9cdd0', laranja: '#ecd6b6', creme: '#f8efdf', branco: '#e3dace', mel: '#efe2c4', marrom: '#cbb9a2', fumaca: '#a39d9b', claro: '#d9cbb6', escuro: '#a99685', azul: '#d3d5d5', ruivo: '#f6e6d2', lilas: '#ded4cd', classica: '#b7aba4', diluida: '#d8d5d0' };
const OLHOS = [['verde', 'Verde', '#bcd277', '#7f9a48'], ['amarelo', 'Amarelo', '#ecd04a', '#b08e2a'], ['ambar', 'Âmbar', '#e09a40', '#a8652a'], ['azul', 'Azul', '#93c7e6', '#4f88c2']];
const BRANCOS = ['Nenhum', 'Queixo e peito', 'Com as patas', 'Frajola'], DESENHOS = ['rajado', 'laranja', 'preto', 'siames', 'tricolor', 'cinza'];
 
const poe = (linhas, s) => { if (!s) return linhas; const r = linhas.slice(); for (const p of s.split(';')) { const a = p.indexOf(','), b = p.indexOf(',', a + 1), y = +p.slice(0, a), x = +p.slice(a + 1, b), t = p.slice(b + 1); r[y] = r[y].slice(0, x) + t + r[y].slice(x + t.length); } return r; };
 
function monta(E, GATOS, DADOS, so) { return raiz.GATOS === GATOS && GATOS[E.desenho].novo ? raiz.GatosNovos.monta(E, so, montaCom) : montaCom(E, GATOS, DADOS, so); } 
function montaCom(E, GATOS, DADOS, so) {
  const G = GATOS[E.desenho], D = DADOS[E.desenho], q = CORES[E.desenho].find(c => c.id === E.cor), o = OLHOS.find(x => x[0] === E.olhos), base = { ...G.cor, ...G.rosto.cor };
  const cor = { ...base, D: base.k, O: base.h, ...q.cor, ...BRANCO, G: GRIS[E.cor], ...(o ? { y: o[2], g: o[3] } : {}) };
  if (E.idoso && E.desenho === 'rajado' && E.cor === 'marrom') Object.assign(cor, G.cor, o ? { y: o[2], g: o[3] } : {}); 
  if (E.desenho === 'siames' && E.branco === 3) cor.n = '#a5625a'; 
  const faz = (l, v) => { l = poe(l, v[0]); if (E.idoso) l = poe(l, v[4]); for (let i = 1; i <= E.branco; i++) l = poe(l, v[i]); return l; };
 
  const quadros = {}, camadas = {}, expressoes = {}; for (const k of so === 'rosto' ? [] : so ? [so] : Object.keys(G.quadros).filter(k => D.quadros[k])) quadros[k] = { ...G.quadros[k], linhas: faz(G.quadros[k].linhas, D.quadros[k]) };
  if (so && so !== 'rosto') return { id: G.id, cor, quadros };
  for (const k in G.rosto.camadas) camadas[k] = faz(G.rosto.camadas[k], D.rosto['c|' + k]); for (const e in G.rosto.expressoes) { expressoes[e] = {}; for (const k in G.rosto.expressoes[e]) expressoes[e][k] = faz(G.rosto.expressoes[e][k], D.rosto[e + '|' + k]); }
  return { ...G, id: G.id, nome: E.nome, cor, quadros, rosto: { ...G.rosto, cor, camadas, expressoes } };
}
const OLHOS_DE = { rajado: 'verde', laranja: 'ambar', preto: 'amarelo', siames: 'azul', tricolor: 'verde', cinza: 'ambar' }; 
Object.assign(raiz, { CORES, GRIS, OLHOS, OLHOS_DE, BRANCOS, DESENHOS, monta });
})(typeof window === 'undefined' ? globalThis : window);
