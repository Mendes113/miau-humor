(raiz => {
const OS_SEIS = ['rajado', 'preto', 'siames', 'cinza', 'laranja', 'tricolor'];
const AQUI = new URL('.', document.currentScript.src).href, NOVO = new URL('../gato-novo/', AQUI).href, V = '?v=1', V_MONTE = '?v=14', V_ANDA = '?v=3', V_VARINHA = '?v=1', V_ROSTO = '?v=1', FICOU = 'gato-antigo', MUDOU = { rabo: '?v=2', 'gatos/monta': '?v=2', 'gatos/olho-fechado': '?v=2', ...Object.fromEntries(['fitas', ...OS_SEIS, ...OS_SEIS.map(d => 'monte/' + d)].map(f => ['gatos/esticado/' + f, '?v=2'])) }; 
const antigo = (() => { const p = new URLSearchParams(location.search).get(FICOU); try { if (p !== null) p === '1' ? sessionStorage.setItem(FICOU, '1') : sessionStorage.removeItem(FICOU); return sessionStorage.getItem(FICOU) === '1'; } catch { return p === '1'; } })();
 
const vindo = {}, um = (src, n = 0) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(Error('nao chegou ' + src)); }; document.head.append(s); }).catch(e => { if (n === 4) throw e; return new Promise(r => setTimeout(r, 300 * 2 ** n)).then(() => um(src, n + 1)); });
const baixa = src => vindo[src] ||= um(src).catch(e => { delete vindo[src]; throw e; }), novos = l => l.map(a => baixa(NOVO + a + '.js' + (MUDOU[a] || V)));
const rostos = () => raiz.rostoNovo ? null : baixa(NOVO + 'rosto-fala/orelhas.js' + V_ROSTO).then(() => baixa(NOVO + 'rosto-fala/rosto.js' + V_ROSTO)).then(() => baixa(NOVO + 'banguelada/boca.js' + V)); 
 
 
 
const CHEGOU = { paozinho: { gatos: OS_SEIS, montados: OS_SEIS }, enrolado: { gatos: OS_SEIS, montados: OS_SEIS }, esticado: { gatos: OS_SEIS, montados: OS_SEIS } };
const DE_ONDE = { paozinho: ['PAOZINHO_NOVO', 'MONTE_PAOZINHO', 'PAOZINHO_FITAS'], enrolado: ['ENROLADO_NOVO', 'MONTE_ENROLADO', 'ENROLADO_FITAS'], esticado: ['ESTICADO_NOVO', 'MONTE_ESTICADO', 'ESTICADO_FITAS'] }, REFEITAS = { paozinho: ['paozinho'], enrolado: ['enrolado', 'escondida'], esticado: ['esticado'] };
const novasDe = (d, m) => Object.keys(CHEGOU).filter(p => CHEGOU[p][m ? 'montados' : 'gatos'].includes(d)), arquivosDe = (d, m) => novasDe(d, m).flatMap(p => [`gatos/${p}/${d}`, `gatos/${p}/fitas`, ...m ? [`gatos/${p}/monte/${d}`] : []]);
 
const pontaDe = (antes, fim) => fim[3] && antes.map(a => [fim[0], fim[1], fim[2], fim[3].map((x, i) => x + a[3][i] - antes[0][3][i]), fim[4], fim[5]]), dormem = {};
 
const risco = l => l.replace(/I/g, 'Z'), olhoFechado = () => novos(['gatos/olho-fechado'])[0].then(() => { for (const { cor } of raiz.CORES.preto) cor.Z = cor.I; });
 
function dormir(d, m = false) {
  const chave = d + (m ? '|m' : ''); if (dormem[chave]) return dormem[chave]; const P = raiz.POSES_NOVAS[d], T = raiz.POSES_NOVAS.rajado, r = { cor: P.cor, quadros: { ...P.quadros }, marcas: m ? { ...raiz.MONTE_POSES[d] } : null, passagens: { ...T.passagens }, pontas: { ...T.pontas } };
  for (const p of novasDe(d, m)) {
    const [N, M, F_] = DE_ONDE[p], S = raiz[N][d], X = m && raiz[M][d], F = raiz[F_].fitas, dela = k => REFEITAS[p].some(q => k.startsWith(q + '-') || k.startsWith(`desce-${q}-`));
    for (const q of REFEITAS[p]) for (const k in P.quadros) if (k.startsWith(q + '-') || k.startsWith(`desce-${q}-`)) { delete r.quadros[k]; if (m) delete r.marcas[k]; } 
    for (const k in S.quadros) if (dela(k)) { r.quadros[k] = S.quadros[k]; if (m) r.marcas[k] = X[k].map(risco); } for (const q of REFEITAS[p]) { r.passagens[q] = F[q]; r.pontas[q] = F.ponta || pontaDe(T.pontas[q], F[q].at(-1)); }
  }
  return dormem[chave] = r;
}
 
function gestos(d, m = false) {
  const G0 = raiz.GESTOS_DA_BASE[d], R = raiz.ROLA_NOVO?.[d] && (!m || raiz.MONTE_ROLA?.[d]) ? raiz.ROLA_NOVO[d].quadros : {}, G = { ...G0, quadros: { ...G0.quadros, ...R } }, M = m ? { ...raiz.MONTE_GESTOS[d], ...Object.fromEntries(Object.keys(R).map(k => [k, raiz.MONTE_ROLA[d][k].map(risco)])) } : null; if (!novasDe(d, m).includes('paozinho')) return { ...G, marcas: M };
  const r = { ...G, quadros: { ...G.quadros }, iguais: { ...G.iguais }, marcas: M && { ...M } }, S = raiz.PAOZINHO_NOVO[d].quadros, X = m && raiz.MONTE_PAOZINHO[d]; for (const k in S) if (k.startsWith('passaro-')) { r.quadros[k] = S[k]; delete r.iguais[k]; if (m) r.marcas[k] = X[k]; }
  if (G.fitas) { r.fitas = { ...G.fitas, passaro: raiz.PAOZINHO_FITAS.fitas.passaro }; r.rabos = { ...G.rabos, ...raiz.PAOZINHO_FITAS.rabos }; } return r;
}
 
const semDente = (d, F) => d === 'rajado' ? raiz.BocaBanguela.rosto(F) : F;
const velhos = {}; 
const PULOS = d => [d === 'rajado' ? 'varinha/pulo' : `gatos/pulo/${d}`], comPulo = {}, pulos = d => comPulo[d] ? raiz.PULO_NOVO[d].quadros : {};
async function pega(d, montado = false, pulo = false) {
  const G = raiz.GATOS?.[d] ? null : baixa(`${AQUI}gatos/${d}.js${V_MONTE}`), M = montado ? [baixa(`${AQUI}monte/cores.js${V_MONTE}`), baixa(`${AQUI}monte/${d}.js${V_MONTE}`)] : [], raj = d === 'rajado';
  await Promise.all([G, ...M, ...antigo ? [] : [rostos()], ...antigo ? [] : novos(['rabo', 'gatos/rabo-cor', 'poses/poses', raj ? 'base' : `gatos/${d}`, ...raj ? [] : [`gatos/poses/${d}`], `gatos/diario/${d}`, ...arquivosDe(d, false), ...montado ? arquivosDe(d, true) : [], ...montado ? [`gatos/monte/${d}`, `gatos/poses/monte/${d}`, `gatos/diario/monte/${d}`] : [], ...pulo ? [...PULOS(d), ...montado ? [`gatos/pulo/monte/${d}`] : []] : []])]);
  if (!antigo && montado && d === 'preto') await olhoFechado(); 
  if (!antigo) { comPulo[d] ||= pulo; veste(d); }
}
 
const RESP = [1, 2, 3], CARAS = ['c1', 'b0', 'b1', 'p2', 'mia'], CAMAS = ['paozinho', 'enrolado', 'esticado', 'escondida'], CAIXA = { x: 52, y: 186, w: 39, h: 49 }, CAIXA_E = { ...CAIXA, x: 62 }; 
const PARADO = [0, -5, -60, -150, -180, -182], PONTA = [0, -5, -60, -150, -203, -240], sentado = u => [null, 0, [65, 227], PARADO.map((a, i) => a + (PONTA[i] - a) * u), 246, 233], RABOS = { 1: sentado(0), 2: sentado(.5), 3: sentado(1) }, virado = ([n, dx, b, A, ...o]) => [n, dx, [152 - b[0], b[1]], A.map(a => 180 - a), ...o]; 
const nomes = (d, m) => {
  const { quadros: P, passagens: F } = dormir(d, m), n = {}, fim = p => F[p].at(-1), da = it => [it[0], it];
  for (const r of RESP) { for (const b of RESP) { for (const o of RESP) n[`sentado-${r}${o}${b}`] = [`sentado-${r}${o}1`, RABOS[b]]; for (const k of CARAS) n[`sentado-pidao-${r}${k}${b}`] = [`sentado-pidao-${r}${k}1`, RABOS[b]]; } n['orelha-' + r] = ['orelha-' + r, RABOS[1]]; }
  if (comPulo[d]) for (const r of RESP) for (const o of RESP) for (const b of RESP) n[`sentado-${r}${o}${b}-e`] = [`sentado-${r}${o}1-e`, virado(RABOS[b])];
  for (const k in P) if (/^(lambe|repara|mira|bocejo|cochilo)-/.test(k)) n[k] = [k, RABOS[1]];
  for (const p of CAMAS) { const f = F[p].filter(a => a[0].startsWith('desce-')); for (const i of RESP) n[`${p}-${i}`] = [`${p}-${i}`, fim(p)]; for (const i of [1, 2, 3, 4]) n[`desce-${p}-${i}`] = da(f[Math.round(i * f.length / 5)]); n[`assenta-${p}-1`] = da(f.at(-1)); n[`assenta-${p}-2`] = n[p + '-1']; }
 
  for (const i of [0, 1, 2, 3]) n['comer-' + i] = ['comer-' + i, fim('comer')];
  for (const i of [1, 2, 3, 4]) n['desce-comer-' + i] = n['comer-1']; for (const i of [1, 2]) n['assenta-comer-' + i] = n['comer-1'];
  return n;
};
const CARINHAS = ['contente', 'desdem', 'sono', 'susto', 'costas'].map(k => 'diario-' + k);
const nus = (d, m) => { const a = raiz.GATOS_NOVOS[d].quadros, b = dormir(d, m).quadros, c = raiz.DIARIO_NOVO[d].quadros; return n => b[n] || a[n] || c[n]; };
 
const feitos = {}; 
function rabo([, , base, A, chao, frente], d, op) { if (!A) return { tras: [], frente: [] }; const p = [base, A, chao, frente].join(), k = [p, d, op && op.branco, op && op.montado].join(); return feitos[k] ||= raiz.corRabo(d, feitos[p] ||= raiz.RABO.pinta(raiz.RABO.linha(base, A, chao), frente), base, op); }
function junta(q, it, d, op) {
  const [, dx, base] = it, K = rabo(it, d, op), C = { 65: CAIXA, 87: CAIXA_E }[base?.[0]] || CAIXA, noAlto = it[4] === 246 && !dx && !!base && (base[0] === 65 || C === CAIXA_E);
  let x0 = C.x, y0 = C.y, x1 = x0 + C.w - 1, y1 = y0 + C.h - 1; if (!noAlto) { const P = [...K.tras, ...K.frente], X = P.map(p => p[0]), Y = P.map(p => p[1]); x0 = Math.min(q.x, ...X); x1 = Math.max(q.x + q.linhas[0].length - 1, ...X); y0 = Math.min(q.y, ...Y); y1 = Math.max(q.y + q.linhas.length - 1, 234, ...Y); }
  const a = Array.from({ length: y1 - y0 + 1 }, () => Array(x1 - x0 + 1).fill('.')), poe = (x, y, c) => { if (a[y - y0] && x >= x0 && x <= x1) a[y - y0][x - x0] = c; };
  for (const [x, y, c] of K.tras) poe(x, y, c); q.linhas.forEach((l, j) => { for (let i = 0; i < l.length; i++) if (l[i] !== '.') poe(q.x + i, q.y + j, l[i]); }); for (const [x, y, c] of K.frente) poe(x, y, c); return { x: x0 + dx, y: y0, linhas: a.map(l => l.join('')) };
}
const prontos = (d, pega, so, op) => { const n = nomes(d, !!op?.montado), Q = {}; for (const k of so || Object.keys(n)) Q[k] = junta(pega(n[k][0]), n[k][1], d, op); if (!so) for (const k of CARINHAS) Q[k] = pega(k); return Q; };
const mistura = (a, b, f) => '#' + [1, 3, 5].map(i => { const x = parseInt(a.slice(i, i + 2), 16), y = parseInt(b.slice(i, i + 2), 16); return Math.round(x + (y - x) * f).toString(16).padStart(2, '0'); }).join('');
const brilho = cor => Object.assign(cor, { I: mistura(cor.k, cor.g, .5), J: mistura(cor.y, '#fdf8ec', .35), B: '#fdf8ec' }); 
function veste(d) {
  const G = raiz.GATOS[d]; if (G.novo) return; velhos[d] = { ...G }; Object.assign(G.cor, raiz.POSES_NOVAS[d].cor, raiz.DIARIO_NOVO[d].cor); brilho(G.cor); G.quadros = { ...prontos(d, nus(d)), ...pulos(d) }; G.rosto = semDente(d, raiz.rostoNovo(velhos[d])); G.novo = true;
}
 
function monta(E, so, antes) {
  const d = E.desenho, G = velhos[d], D = raiz.MONTE_DADOS[d], rosto = so === 'rosto'; if (rosto) return comRosto(antes(E, { [d]: G }, { [d]: D }, so));
  const nu = nus(d, true), n = nomes(d, true), quer = so ? [n[so][0]] : [...new Set([...Object.values(n).map(a => a[0]), ...CARINHAS])], marcas = { ...raiz.MONTE_NOVO[d].quadros, ...dormir(d, true).marcas, ...raiz.MONTE_DIARIO[d] }, resto = {}, pedaco = {};
  for (const k of quer) { if (!marcas[k]) throw Error(`sem as marcas do montado: ${d} ${k}`); pedaco[k] = marcas[k]; }
  const salto = so ? {} : pulos(d); for (const k in salto) { resto[k] = salto[k]; pedaco[k] = raiz.MONTE_PULO[d][k]; }
  const g = antes(E, { [d]: { ...G, quadros: { ...resto, ...Object.fromEntries(quer.map(k => [k, nu(k)])) } } }, { [d]: { ...D, quadros: pedaco } }, so && quer[0]), Q = g.quadros; brilho(g.cor);
  g.quadros = { ...Object.fromEntries(Object.keys(resto).map(k => [k, Q[k]])), ...prontos(d, k => Q[k], so && [so], { branco: E.branco, montado: true }) }; g.novo = true; return so ? g : comRosto(g);
}
const comRosto = g => { g.rosto = raiz.rostoNovo(g); return g; };
function susto(d) {
  const S = raiz.SUSTOS[d], G = raiz.GATOS[d], F = antigo ? G.rosto : velhos[d].rosto, M = raiz.MONTE_DADOS?.[d]; F.expressoes.susto = S.susto; if (M) for (const k in S.marcas) M.rosto['susto|' + k] = S.marcas[k]; if (!antigo) G.rosto = semDente(d, raiz.rostoNovo(velhos[d]));
}
 
if (!antigo && raiz.CABECAS && raiz.rostoNovo) for (const n of Object.keys(raiz.CABECAS)) { const F = raiz.CABECAS[n]; let feita = null; Object.defineProperty(raiz.CABECAS, n, { enumerable: true, get: () => feita ||= semDente(n, raiz.rostoNovo({ id: n, rosto: F })) }); }
 
const doJogo = async F => { if (antigo) return null; await rostos(); return semDente('rajado', raiz.rostoDoJogo(F, 'rajado')); };
 
const flagras = d => antigo ? null : ['../gato-novo/' + (d === 'rajado' ? 'poses' : 'gatos') + `/flagras/${d}.js?v=2`, '../gato-novo/poses/flagras/recortes.js?v=3'];
 
 
 
function quarto(parado) {
  if (antigo || matchMedia('(prefers-reduced-motion: reduce)').matches) return parado;
  let dentro = parado, desistiu = false; const abre = raiz.abre, DE = ['gestos', 'varinha'], comuns = () => Promise.all(novos(['rabo', 'gatos/rabo-cor', 'poses/poses', 'poses/gestos', 'varinha/varinha', 'gatos/monta', 'gatos/rola/fitas'])).then(() => Promise.all([...['veste', 'anda'].map(a => baixa(NOVO + a + '.js' + V_ANDA)), baixa(AQUI + 'varinha.js' + V_VARINHA)]));
  const deste = (d, montado) => Promise.all(novos([`gatos/rola/${d}`, ...d === 'rajado' ? [] : DE.map(p => `gatos/${p}/${d}`), ...montado ? [...DE, 'rola'].map(p => `gatos/${p}/monte/${d}`) : []])), tem = (d, montado) => !!raiz.GatoAnda && !!raiz.Varinha_ && !!raiz.GESTOS_DA_BASE?.[d] && !!raiz.VARINHA_NOVA?.[d] && !!raiz.ROLA_NOVO?.[d] && (!montado || !!raiz.MONTE_ROLA?.[d] && !!raiz.MONTE_GESTOS?.[d] && !!raiz.MONTE_VARINHA?.[d]);
  const desiste = x => { console.error('o gato nao vai andar:', x); desistiu = true; dentro = parado; }, liga = n => { if (!desistiu) try { GatoNovo.veste(n, n === 'meu' ? meu : null); if (dentro === parado) dentro = GatoAnda(raiz.Varinha_()); } catch (x) { desiste(x); } abre(n); };
  comuns().catch(() => {}); 
  raiz.abre = n => { const montado = n === 'meu', d = montado ? meu.desenho : n; if (desistiu || tem(d, montado)) return liga(n); Promise.all([comuns(), deste(d, montado)]).catch(desiste).then(() => liga(n)); };
  return { passo: (...a) => dentro.passo(...a), luz: e => dentro.luz(e), chave: () => dentro.chave(), pinta: () => dentro.pinta(), botoes: () => dentro.botoes(), aperta: (...a) => dentro.aperta(...a), vivo: () => dentro.vivo() };
}
raiz.GatosNovos = { antigo, dormir, gestos, flagras, pega, monta, susto, doJogo, quarto, CAIXA, pronto: d => !!raiz.GATOS?.[d] && (antigo || !!raiz.GATOS[d].novo) };
})(window);
