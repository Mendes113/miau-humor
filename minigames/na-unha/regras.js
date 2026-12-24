const Regras = (() => {
  const ROLO = 45, DURA = 50; 
  const COISAS = { novelo: 'Novelo de lã', ratinho: 'Ratinho', peixe: 'Peixinho', penas: 'Penas', meia: 'Meia', mola: 'Mola', guizo: 'Guizo', abelha: 'Abelhinha' }, BONS = Object.keys(COISAS), DESDE = { guizo: 2, abelha: 3 };
  const bonsDe = nivel => BONS.filter(k => nivel >= (DESDE[k] || 1)), ESPECIAIS = ['erva', 'caixa', 'sache', 'laser'];
 
  const FALAS = { comeco: ['Passa o dedo. Eu passo a unha.', 'Passa o dedo. O sofá aguenta.', 'Hoje eu começo pela almofada.', 'Unha afiada. Dedo pronto?'], bexiga: 'ÁGUA.', fim: ['O sofá já estava assim.', 'Foi o vento. Vento com unha.'], molhado: 'Eu não estou molhado. Estou furioso.', molhada: 'Eu não estou molhada. Estou furiosa.',
    caixa: 'A caixa é minha. O resto também.', laser: 'Peguei. Ninguém vai acreditar.', rolo: 'Isso eu sei fazer.' };
 
  const NUMEROS = { niveis: [0, 30, 90, 170, 270, 390, 530, 690, 870, 1070], ponto: 1,
    extra: n => n < 3 ? 0 : 2 * n - 3, 
    lenta: 4, freio: .35, 
    agua: 1.5, unha: 5, rapido: 80, parou: .12, volta: 2.1, dura: 1, risco: 14,
    embalo: 5, segura: nivel => 5 - .14 * (nivel - 1), 
    dobro: 6, laser: 30, rente: 12, 
    metro: nivel => 80 - 3.4 * (nivel - 1), rolo: 30 }; 
 
  const NOMES = { trinca: { nome: 'Trinca', vale: 5, raro: 1 }, triz: { nome: 'Por um triz', vale: 8, raro: 3 }, ninhada: { nome: 'Ninhada', vale: 6, raro: 2 } };
 
  const nivelDe = p => { let n = 1; while (n < NUMEROS.niveis.length && p >= NUMEROS.niveis[n]) n++; return n; };
 
  const UNHAS = [
    { id: 'casa', nome: 'De casa', pede: '', conta: () => [1, 1] },
    { id: 'esmalte', nome: 'Esmalte', pede: 'Chegue à Garra 3', conta: f => [Math.min(3, nivelDe(f.pontos)), 3], falta: () => 'só na Garra 3' },
    { id: 'la', nome: 'Fio de lã', pede: 'Rasgue 60 novelos', conta: f => [Math.min(60, f.novelos), 60], falta: n => n === 1 ? 'falta 1 novelo' : `faltam ${n} novelos` },
    { id: 'barro', nome: 'Pata suja', pede: 'Faça x5 em 4 partidas', conta: f => [Math.min(4, f.cincos), 4], falta: n => n === 1 ? 'falta um x5' : `faltam ${n} x5` },
    { id: 'laser', nome: 'Laser', pede: 'Pegue o laser 3 vezes', conta: f => [Math.min(3, f.lasers), 3], falta: n => n === 1 ? 'falta 1 laser' : `faltam ${n} lasers` },
    { id: 'madrugada', nome: 'Madrugada', pede: 'Desenrole o rolo inteiro', conta: f => [Math.min(1, f.rolos), 1], falta: () => 'o rolo inteiro' },
  ];
  const pronta = (u, f) => { const [a, b] = u.conta(f); return a >= b; };
 
  function novaFicha(g) {
    const o = g && g.v === 1 ? g : {}, n = v => Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0, f = { v: 1, pontos: n(o.pontos), recorde: n(o.recorde), partidas: n(o.partidas), ensinou: o.ensinou === true, melhor: n(o.melhor), unha: 'casa', ganhas: [], novelos: n(o.novelos), cincos: n(o.cincos), lasers: n(o.lasers), rolos: n(o.rolos), embalou: o.embalou === true };
    if (o.novelos === undefined) f.novelos = Math.floor(f.pontos * .12); 
    f.ganhas = UNHAS.filter(u => pronta(u, f) || Array.isArray(o.ganhas) && o.ganhas.includes(u.id)).map(u => u.id); if (f.ganhas.includes(o.unha)) f.unha = o.unha; return f;
  }
 
  function somaFicha(antes, e, fim = false) {
    const f = { ...antes, pontos: e.pontos, recorde: Math.max(antes.recorde, e.maior), melhor: Math.max(antes.melhor, e.placar), novelos: antes.novelos + e.conta.novelo, cincos: antes.cincos + (e.maiorEmbalo >= NUMEROS.embalo ? 1 : 0), lasers: antes.lasers + e.lasers, rolos: antes.rolos + (e.inteiro ? 1 : 0), embalou: antes.embalou || e.maiorEmbalo > 1 };
    if (fim) { f.partidas++; f.ensinou = true; } f.ganhas = UNHAS.filter(u => antes.ganhas.includes(u.id) || pronta(u, f)).map(u => u.id); return f;
  }
 
  const proxima = f => UNHAS.filter(u => !f.ganhas.includes(u.id)).map(u => { const [a, b] = u.conta(f); return { u, tem: a, de: b, perto: a / b }; }).sort((a, b) => b.perto - a.perto)[0] || null;

 
  const CORPO = { novelo: [[0, 0, 13]], ratinho: [[3, 0, 9.5], [9, 0, 7], [-5, 1, 8.5], [-13, 2, 5], [-2, -9, 5.5], [18, -4, 3], [17, -10, 3.5], [14, -14, 3.5]], peixe: [[-3, 0, 10], [-10, 0, 7], [4, 0, 8.5], [12, -5, 4.5], [12, 5, 4.5]],
    penas: [[0, 13, 4], [0, 5, 5.5], [-8, -7, 6], [0, -8, 7], [8, -7, 6]], erva: [[0, 0, 11], [-8, -8, 4], [8, -8, 4], [-8, 8, 4], [8, 8, 4]], bexiga: [[0, 2, 13], [0, -11, 5]],
    meia: [[-5, -9, 6.5], [-5, -2, 7], [-4, 6, 8], [4, 8, 6.5], [10, 9, 5]], mola: [[-2, -8, 9], [2, -7, 9], [0, 0, 10.5], [-2, 7, 9], [2, 8, 9]], guizo: [[0, 0, 12]], abelha: [[0, 2, 9], [-7, 2, 7], [7, 2, 7], [-3, -9, 5], [5, -9, 5]],
    caixa: [[-8, 3, 11], [8, 3, 11], [0, 3, 12], [-13, -8, 5], [13, -8, 5], [-12, 9, 6], [12, 9, 6]], sache: [[-4, -8.5, 6.8], [4, -8.5, 6.8], [0, 0, 10.4], [-4, 8.5, 6.8], [4, 8.5, 6.8]], laser: [[0, 0, 5]] };
  const RAIO = 17; 

 
  const ritmoDe = nivel => { const u = (nivel - 1) / 9; return { espera: 2.75 - .75 * u, sobe: 1.02 - .27 * u, de: 2 + Math.round(u * 2), ate: 3 + Math.round(u * 3), bexigas: 2 + Math.round(u * 7), solto: .15 + .5 * u }; };
  function figura(n, larg, alt, sorte) { 
    const m = RAIO + 3, w = Math.min(larg - 2 * m, 27 * (n - 1) + 8), cx = larg / 2 + (sorte() - .5) * (larg - 2 * m - w), topo = 32, chao = alt * .62, tipo = ['reta', 'subida', 'arco', 'taca', 'zigue'][sorte() * (n < 3 ? 2 : 5) | 0], lado = sorte() < .5 ? -1 : 1, k = [...Array(n)].map((_, i) => n < 2 ? 0 : i / (n - 1) * 2 - 1);
    const f = { reta: () => 0, subida: u => -u * lado * Math.min(34, 13 * (n - 1)), arco: u => 26 * u * u - 13, taca: u => 13 - 26 * u * u, zigue: (u, i) => i % 2 ? 6 : -6 }[tipo], ys = k.map(f), a = Math.min(...ys), b = Math.max(...ys), cy = topo - a + sorte() * (chao - topo - (b - a));
    return k.map((u, i) => [cx + u * w / 2, cy + ys[i]]);
  }
  function foge(lugares, larg, alt, sorte, rente = false) {
    const a = [...lugares].sort((a, b) => a[0] - b[0]), pontos = [[a[0][0] - 22, a[0][1] + 4], ...a, [a.at(-1)[0] + 22, a.at(-1)[1] + 4]]; 
 
    const longe = p => { let d = 1e9; for (let i = 0; i < pontos.length; i++) d = Math.min(d, distancia(pontos[Math.max(0, i - 1)], pontos[i], p)); return d; }; let bom = null, nota = -1e9;
    for (let i = 0; i < (rente ? 60 : 24); i++) { const p = [RAIO + 3 + sorte() * (larg - 2 * RAIO - 6), 30 + sorte() * (alt * .72 - 30)], d = longe(p), n = d < (rente ? 27 : 36) ? d - 100 : -Math.abs(d - (rente ? 29 : 46)); if (n > nota) { nota = n; bom = p; } } return nota > -50 ? bom : null;
  }
  function voo(tipo, auge, [x, y], sobe, larg, alt, sorte) { 
    const h = alt + RAIO - y, g = 2 * h / (sobe * sobe), folga = Math.min(x - RAIO, larg - RAIO - x), vx = (sorte() - .5) * Math.min(26, Math.max(0, folga) * 1.2), giro = tipo === 'bexiga' ? 0 : (sorte() < .5 ? -1 : 1) * (1.4 + sorte() * 2);
    if (tipo === 'abelha') { const zig = Math.max(0, Math.min(11, folga)); return { tipo, auge, sobe, t: auge - sobe, cai: auge + sobe, x, y, vx: 0, g, a0: 0, giro: 0, zig }; } 
    const deitado = tipo === 'caixa'; return { tipo, auge, sobe, t: auge - sobe, cai: auge + sobe, x, y, vx, g, a0: tipo === 'bexiga' ? 0 : deitado ? (sorte() - .5) * .8 : sorte() * 6.28, giro: deitado ? giro * .2 : giro };
  }
 
  function cartaDaFase(o, sorte = Math.random) { let l; for (let i = 0; i < 60; i++) { l = carta(o, sorte); if (o.tem) veste(l, o, sorte); const d = daParaFazer(l), t = o.tem || {}; if (Object.keys(t).every(k => d[k] >= t[k])) break; } return l; }
  function veste(l, { tem, nivel }, sorte) { 
    const levas = {}; for (const x of l) if (x.tipo in COISAS && x.tipo !== 'abelha' && !x.ensina) (levas[x.leva] ||= []).push(x); const ordem = Object.values(levas).map(v => [sorte(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]), nomes = bonsDe(nivel).filter(k => k !== 'abelha');
    for (const [k, n] of [['trinca', 3], ['ninhada', 4]]) for (const v of ordem) { if (!tem[k] || daParaFazer(l)[k] >= tem[k]) break; if (v.length < n || daParaFazer(v)[k]) continue; const de = sorte() * nomes.length | 0; for (let i = 0; i < n; i++) v[i].tipo = k === 'trinca' ? nomes[de] : nomes[(de + i) % nomes.length]; }
  }
  function daParaFazer(l) { const g = {}, d = { trinca: 0, ninhada: 0, caixa: 0, laser: 0, sache: 0, bexiga: 0 }; for (const o of l) (g[o.leva] ||= []).push(o.tipo); for (const v of Object.values(g)) { const c = {}; for (const k of v) if (k in COISAS) c[k] = (c[k] || 0) + 1; d.trinca += Object.values(c).some(n => n > 2); d.ninhada += Object.keys(c).length > 3; for (const k of ['caixa', 'laser', 'sache', 'bexiga']) d[k] += v.includes(k); } return d; }
  function carta({ nivel = 1, ensina = false, larg = 130, alt = 216, so = null } = {}, sorte = Math.random) {
    const c = ritmoDe(nivel), l = [], saco = [], bons = so ? [so] : bonsDe(nivel); let id = 0, leva = 0;
    const embaralha = v => { for (let i = v.length - 1; i > 0; i--) { const j = sorte() * (i + 1) | 0; [v[i], v[j]] = [v[j], v[i]]; } return v; }, tira = () => { if (!saco.length) saco.push(...embaralha([...bons, ...bons])); return saco.pop(); };
    const solta = (tipo, auge, p, sobe, extra) => l.push({ id: id++, leva, ...voo(tipo, auge, p, sobe, larg, alt, sorte), ...extra });
    let t = 1.5;
    if (ensina) { 
      solta('novelo', 2.2, [larg / 2, alt * .42], 1.45, { ensina: 1 }); leva++;
      ['peixe', 'ratinho', 'novelo'].forEach((n, i) => solta(n, 5.8, [larg / 2 + (i - 1) * 32, alt * .42], 1.45, { ensina: 2 })); leva++;
      solta('bexiga', 9.4, [larg / 2 + 30, alt * .36], 1.45, { ensina: 3 }); solta('penas', 9.4, [larg / 2 - 32, alt * .5], 1.45, { ensina: 3 }); leva++; t = 12.2;
    }
    const auges = []; for (; t + c.sobe < ROLO - .1; t += c.espera * (.9 + sorte() * .2)) auges.push(t + .35);
    const com = new Set(embaralha(auges.map((_, i) => i).slice(ensina ? 1 : 2)).slice(0, c.bexigas));
 
    const quer = ensina ? ['erva', 'caixa'] : ['erva', ...embaralha(['caixa', 'sache', 'laser']).slice(0, 2), ...(nivel >= 6 ? ['erva'] : [])], esp = new Map(); { const livres = auges.map((_, i) => i).filter(i => auges[i] > (ensina ? 17 : 9) && auges[i] < ROLO - 5 && !com.has(i)); let melhor = [];
      for (let k = 0; k < 40 && melhor.length < quer.length; k++) { const v = []; for (const i of embaralha([...livres])) if (v.length < quer.length && v.every(j => Math.abs(auges[i] - auges[j]) > 6.2)) v.push(i); if (v.length > melhor.length) melhor = v; } melhor.forEach((i, k) => esp.set(i, quer[k])); }
    const cabe = Math.floor((larg - 2 * RAIO - 6) / 20) + 1, quatro = nivel < 3 ? embaralha(auges.map((_, i) => i).filter(i => i > 2 && !esp.has(i) && !com.has(i)))[0] : -1; 
    auges.forEach((auge, i) => {
      const e = esp.get(i), nova = () => c.sobe * (.97 + sorte() * .06); if (e === 'caixa') { solta('caixa', auge, [larg / 2 + (sorte() - .5) * larg * .3, alt * (.4 + sorte() * .12)], c.sobe * 1.1); leva++; return; }
      let n = c.de + (sorte() * (c.ate - c.de + 1) | 0); if (i % 3 === 1) n = Math.max(3, n); if (i === quatro) n = 4; n = Math.min(n, cabe); const p = figura(n, larg, alt, sorte), tipos = [], s = sorte(); { const v = [...new Set([tira(), tira(), tira()])]; for (let j = 0; j < n; j++) tipos.push(v[j % v.length]); embaralha(tipos); } 
      if (n >= 4 && (i === quatro || s < .24)) { const v = embaralha([...bons]); for (let j = 0; j < 4; j++) tipos[j] = v[j % v.length]; embaralha(tipos); } 
      else if (n >= 3 && s > .72) { tipos[1] = tipos[2] = tipos[0]; embaralha(tipos); } 
      if (e === 'erva' || e === 'sache') tipos[n >> 1] = e; p.forEach((q, j) => solta(tipos[j], auge, q, nova()));
      if (com.has(i)) { const rente = sorte() < .5, q = foge(p, larg, alt, sorte, rente) || foge(p, larg, alt, sorte); if (q) solta('bexiga', auge, q, c.sobe * (1 + sorte() * .1)); }
      leva++; if (e === 'laser') { l.push({ id: id++, leva, ...corre(auge + .35, nivel, larg, alt, sorte) }); leva++; }
      else if (sorte() < c.solto && auge + c.espera * .5 + c.sobe < ROLO) { solta(tira(), auge + c.espera * .5, figura(1, larg, alt, sorte)[0], c.sobe); leva++; } 
    });
    return l.sort((a, b) => a.t - b.t);
  }
 
  function corre(t, nivel, larg, alt, sorte) {
    const paradas = []; let s = t, a = null; for (let i = 0; i < 7; i++) { let x, y, k = 0; do { x = 14 + sorte() * (larg - 28); y = 34 + sorte() * (alt * .78 - 34); } while (a && Math.hypot(x - a[0], y - a[1]) < 45 && k++ < 20); if (a) s += .15; const fica = .27 - .004 * nivel + sorte() * .13; paradas.push([s, s + fica, x, y]); s += fica; a = [x, y]; }
    return { tipo: 'laser', t, cai: s, auge: (paradas[4][0] + paradas[4][1]) / 2 + .05, sobe: 1, x: a[0], y: a[1], vx: 0, g: 0, a0: 0, giro: 0, paradas };
  }
 
  function salta(tipo, i, n, [x0, y0], agora, larg, alt, sorte) {
    const g = 250, h = Math.max(14, Math.min(58, y0 - 24)) * (.8 + sorte() * .2), sobe = Math.sqrt(2 * h / g), y = y0 - h, alvo = RAIO + 3 + (larg - 2 * RAIO - 6) * (n < 2 ? .5 : i / (n - 1)), dx = (alvo - x0) * .85;
    return { tipo, t: agora, auge: agora + sobe, sobe, cai: agora + sobe + Math.sqrt(2 * (alt + RAIO - y) / g), x: x0, y, vx: 0, g, a0: sorte() * 6.28, giro: (sorte() < .5 ? -1 : 1) * 3, livre: agora + .22, abre: dx };
  }
  const suave = u => { u = Math.max(0, Math.min(1, u)); return 1 - (1 - u) ** 2; };
 
  function onde(o, t) {
    if (o.paradas) { const P = o.paradas; let i = 0; while (i < P.length - 1 && t >= P[i + 1][0]) i++; const [, sai, x, y] = P[i], n = P[i + 1]; if (t <= sai || !n) return { x, y, a: 0 }; const u = (t - sai) / (n[0] - sai); return { x: x + (n[2] - x) * u, y: y + (n[3] - y) * u, a: 0 }; }
    const s = t - o.auge; return { x: o.x + o.vx * s + (o.zig ? o.zig * (Math.abs(((s * 1.7 + .25) % 1 + 1) % 1 * 4 - 2) - 1) : 0) + (o.abre ? o.abre * suave((t - o.t) / .8) : 0), y: o.y + o.g * s * s / 2, a: o.a0 + o.giro * (t - o.t) };
  }

 
  function distancia(a, b, p) { const dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy, u = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q)) : 0; return Math.hypot(a[0] + dx * u - p[0], a[1] + dy * u - p[1]); }
  function encosta(o, a, ta, b, tb) { 
    const A = onde(o, ta), B = onde(o, tb), p = [a[0] - A.x, a[1] - A.y], q = [b[0] - B.x, b[1] - B.y], c = Math.cos(B.a), s = Math.sin(B.a), k = o.tipo === 'bexiga' ? NUMEROS.unha - 3 : NUMEROS.unha; 
    return CORPO[o.tipo].some(([x, y, r]) => distancia(p, q, [x * c - y * s, x * s + y * c]) <= r + k);
  }
  const folgaDe = (o, a, b, t) => { const w = onde(o, t); return Math.min(...CORPO[o.tipo].map(([x, y, r]) => distancia(a, b, [w.x + x, w.y + y]) - r)); }; 

  function Partida(notas, { pontos = 0, nivel = nivelDe(pontos), larg = 130, alt = 216, sorte = Math.random, so = null } = {}) { 
    const ev = [], conta = {}; for (const k of BONS) conta[k] = 0; for (const o of notas) o.fim = null;
    let maior = 0, rasgou = 0, extras = 0, riscos = 0, molhou = 0, ervas = 0, perdeuExtras = 0, lentaAte = -1, passada = null, agora = 0, tMundo = 0; const de = () => notas.filter(o => o.tipo in COISAS && o.fim !== 'bateu').length;
 
    let placar = 0, embalo = 1, embaloAte = 0, maiorEmbalo = 1, dobroAte = -1, caixas = 0, saches = 0, lasers = 0, nomes = { trinca: 0, triz: 0, ninhada: 0 }, papel = 0, inteiroEm = null, chegouRolo = false, ultimo = null; const bons = so ? [so] : bonsDe(nivel), METRO = NUMEROS.metro(nivel), LARGO = METRO * NUMEROS.rolo, SEGURA = NUMEROS.segura(nivel);
    const vezes = () => embalo * (agora < dobroAte ? 2 : 1), soma = n => { const v = n * vezes(); placar += v; return v; };
    function nomeia(p, k, lugar) { if (p.nomes[k]) return; p.nomes[k] = true; nomes[k]++; ev.push({ tipo: 'nome', k, ...NOMES[k], vale: soma(NOMES[k].vale), n: p.cortes, lugar, passada: p }); }
    function fecha() { const p = passada; if (!p) return; passada = null; if (p.cortes && p.rente && !p.molhou) nomeia(p, 'triz', p.rente); if (p.marcou) ev.push({ tipo: 'solta', passada: p }); }
    const abre = (p, real) => passada = { x: p[0], y: p[1], p: [...p], real, t: tMundo, comp: 0, cortes: 0, extra: 0, marcou: false, rumo: null, visto: real, trechos: [], tipos: {}, nomes: {}, rente: null };
    function chuva() { 
      const n = larg > 160 ? 5 : 4; for (const [i, d] of [.7, 1.15].entries()) figura(n, larg, alt, sorte).forEach((q, j) => notas.push({ id: 900 + ervas * 20 + i * 10 + j, leva: 900 + ervas * 2 + i, fim: null, ...voo(bons[(sorte() * bons.length | 0)], tMundo + d, q, .62, larg, alt, sorte) })); notas.sort((a, b) => a.t - b.t);
    }
    function abreCaixa(o, lugar) { const n = larg > 160 || sorte() < .5 ? 5 : 4, v = [...bons]; for (let i = v.length - 1; i > 0; i--) { const j = sorte() * (i + 1) | 0; [v[i], v[j]] = [v[j], v[i]]; } for (let i = 0; i < n; i++) notas.push({ id: 700 + caixas * 10 + i, leva: 700 + caixas, fim: null, ...salta(v[i % v.length], i, n, [lugar.x, lugar.y], tMundo, larg, alt, sorte) }); caixas++; notas.sort((a, b) => a.t - b.t); }
 
    function rebate(o, lugar) { const g = 250, h = Math.max(16, Math.min(72, lugar.y - 26)), sobe = Math.sqrt(2 * h / g), y = lugar.y - h, x = lugar.x; notas.push({ id: 5000 + o.id, leva: 5000 + o.id, fim: null, tipo: 'guizo', rachou: true, t: tMundo, auge: tMundo + sobe, sobe, cai: tMundo + sobe + Math.sqrt(2 * (alt + RAIO - y) / g), x, y, vx: 0, g, a0: lugar.a, giro: 9, livre: tMundo + .2 }); notas.sort((a, b) => a.t - b.t); }
    function corta(o, p) {
      o.fim = 'cortou'; const lugar = onde(o, tMundo), rumo = p.rumo ?? 0, bom = o.tipo in COISAS;
      if (o.tipo === 'bexiga') { const tinha = embalo; perdeuExtras += extras; extras = 0; embalo = 1; molhou++; p.cortes = 0; p.extra = 0; p.tipos = {}; p.subiu = false; p.molhou = true; ev.push({ tipo: 'molha', coisa: o, lugar, rumo, tinha }); return; }
      const rebateu = o.tipo === 'guizo' && !o.rachou; let vale = 0;
      if (o.tipo === 'erva') { chuva(); ervas++; lentaAte = agora + NUMEROS.lenta; ev.push({ tipo: 'erva', coisa: o, lugar, rumo }); }
      else if (o.tipo === 'caixa') { abreCaixa(o, lugar); ev.push({ tipo: 'caixa', coisa: o, lugar, rumo }); }
      else if (o.tipo === 'sache') { saches++; dobroAte = agora + NUMEROS.dobro; ev.push({ tipo: 'sache', coisa: o, lugar, rumo }); }
      else if (o.tipo === 'laser') { lasers++; vale = soma(NUMEROS.laser); ev.push({ tipo: 'laser', coisa: o, lugar, rumo, vale }); }
      else if (rebateu) { o.fim = 'bateu'; rebate(o, lugar); ev.push({ tipo: 'bate', coisa: o, lugar, rumo }); }
      else { conta[o.tipo]++; rasgou++; vale = soma(NUMEROS.ponto); ev.push({ tipo: 'rasga', coisa: o, lugar, rumo, vale }); }
      p.cortes++; maior = Math.max(maior, p.cortes);
      if (p.cortes >= 3 && !p.subiu) { p.subiu = true; const era = embalo; embalo = Math.min(NUMEROS.embalo, embalo + 1); embaloAte = tMundo + SEGURA; maiorEmbalo = Math.max(maiorEmbalo, embalo); ev.push({ tipo: 'embalo', n: embalo, era, lugar }); }
      const x = NUMEROS.extra(p.cortes); if (x > p.extra) { extras += x - p.extra; p.vale = (p.vale || 0) + soma(x - p.extra); p.extra = x; ev.push({ tipo: 'extra', n: p.cortes, vale: p.vale, lugar, passada: p }); } 
      if (bom) { p.tipos[o.tipo] = (p.tipos[o.tipo] || 0) + 1; if (p.tipos[o.tipo] === 3) nomeia(p, 'trinca', lugar); if (Object.keys(p.tipos).length === 4) nomeia(p, 'ninhada', lugar); }
    }
 
    function puxa(x, y, atraso) {
      const a = ultimo || { p: [x, y], q: agora }, q = Math.max(a.q, agora + atraso), d = Math.hypot(x - a.p[0], y - a.p[1]), dt = Math.max(.004, q - a.q); if (ultimo && d < 1.5) return null; ultimo = { p: [x, y], q }; if (!ultimo || d / dt < NUMEROS.rapido || inteiroEm !== null || !d) return null;
      const antes = Math.floor(papel / METRO); papel = Math.min(LARGO, papel + Math.min(d, 220)); const m = Math.floor(papel / METRO); let vale = 0; if (m > antes) vale = soma(m - antes); ev.push({ tipo: 'papel', d, metros: m, novos: m - antes, vale, de: a.p, ate: [x, y] }); if (papel >= LARGO) { inteiroEm = tMundo; ev.push({ tipo: 'inteiro' }); } return { papel: d };
    }
    return {
      notas, eventos: () => ev.splice(0), estado: () => { const ganho = rasgou * NUMEROS.ponto + extras; return { conta, rasgou, de: de(), extras, maior, riscos, molhou, ervas, ganho, pontos: pontos + ganho, nivel0: nivelDe(pontos), nivel: nivelDe(pontos + ganho), cortes: passada ? passada.cortes : 0,
        placar, embalo, vezes: vezes(), maiorEmbalo, resta: embalo > 1 ? Math.max(0, Math.min(1, chegouRolo ? 1 : (embaloAte - tMundo) / SEGURA)) : 0, dobro: Math.max(0, dobroAte - agora), caixas, saches, lasers, nomes: { ...nomes }, metros: Math.floor(papel / METRO), papel: papel / LARGO, inteiro: inteiroEm !== null }; },
      get rolo() { return chegouRolo; },
      lenta: () => Math.max(0, lentaAte - agora), 
      get t() { return tMundo; },
 
      passo(dt) {
        const lento = Math.min(dt, Math.max(0, lentaAte - agora)); agora += dt; tMundo += lento * NUMEROS.freio + dt - lento;
        for (const o of notas) { if (o.fim) continue; if (o.t > tMundo) break; if (tMundo > o.cai + .05) { o.fim = 'caiu'; ev.push({ tipo: 'caiu', coisa: o }); } }
        if (!chegouRolo && tMundo >= ROLO) { fecha(); chegouRolo = true; ev.push({ tipo: 'rolo' }); } 
        if (embalo > 1 && !chegouRolo && tMundo > embaloAte) { embalo--; embaloAte = tMundo + SEGURA; ev.push({ tipo: 'desce', n: embalo }); }
        if (passada && agora - passada.visto > NUMEROS.parou) { const p = passada.p; fecha(); abre(p, agora); } return tMundo;
      },
      aperta(x, y) { if (chegouRolo) { ultimo = { p: [x, y], q: agora }; return; } fecha(); abre([x, y], agora); },
 
      move(x, y, atraso = 0) {
        if (chegouRolo) return puxa(x, y, atraso); if (!passada) return null; let p = passada; const b = [x, y], a = p.p, d = Math.hypot(x - a[0], y - a[1]); if (d < 1.5) return null; const quando = Math.max(p.visto, agora + atraso), dt = Math.max(.004, quando - p.visto), rumo = Math.atan2(y - a[1], x - a[0]);
        if (p.rumo !== null && p.comp > NUMEROS.risco && d > 3) { const v = Math.abs(Math.atan2(Math.sin(rumo - p.rumo), Math.cos(rumo - p.rumo))); if (v > NUMEROS.volta) { fecha(); p = abre(a, p.visto); } } 
        if (p.marcou && quando - p.real > NUMEROS.dura) { fecha(); p = abre(a, p.visto); }
        const vale = d / dt >= NUMEROS.rapido; p.visto = quando; p.p = b;
        if (!vale) { if (!p.marcou) { p.comp = 0; p.rumo = null; p.x = x; p.y = y; p.trechos = []; } return null; }
        p.rumo = p.rumo === null ? rumo : Math.atan2(Math.sin(p.rumo) * .5 + Math.sin(rumo) * .5, Math.cos(p.rumo) * .5 + Math.cos(rumo) * .5); p.comp += d; p.trechos.push([a, b]);
        const novos = [], cobra = p.marcou ? [[a, b]] : p.comp >= NUMEROS.risco ? p.trechos : []; if (!p.marcou && cobra.length) { p.marcou = true; riscos++; ev.push({ tipo: 'risca', passada: p }); }
        for (const [c, e] of cobra) { novos.push([c, e]); const no = notas.filter(o => !o.fim && o.t <= tMundo && !(o.livre > tMundo) && encosta(o, c, tMundo, e, tMundo)); for (const o of notas) if (o.tipo === 'bexiga' && !o.fim && o.t <= tMundo && !no.includes(o) && folgaDe(o, c, e, tMundo) <= NUMEROS.rente) { const w = onde(o, tMundo); p.rente = w; } no.sort((m, n) => { const f = o => { const w = onde(o, tMundo); return (w.x - c[0]) * (e[0] - c[0]) + (w.y - c[1]) * (e[1] - c[1]); }; return f(m) - f(n); }); for (const o of no) corta(o, p); }
        p.trechos = p.marcou ? [] : p.trechos; return novos.length ? { trechos: novos, passada: p } : null;
      },
      solta() { fecha(); ultimo = null; },
      acabou: () => (tMundo >= DURA || inteiroEm !== null && tMundo > inteiroEm + 1.1) && notas.every(o => o.fim || o.t > tMundo),
    };
  }
  return { DURA, ROLO, COISAS, BONS, ESPECIAIS, NOMES, UNHAS, FALAS, NUMEROS, CORPO, RAIO, nivelDe, bonsDe, novaFicha, somaFicha, proxima, ritmoDe, carta, cartaDaFase, daParaFazer, corre, onde, distancia, encosta, Partida };
})();
if (typeof module !== 'undefined') module.exports = Regras;
