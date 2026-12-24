(function () {
const TINTAS = { o: ['sacO', '#5b2412'], a: ['sacA', '#ef7f34'], l: ['sacL', '#ffab5c'], d: ['sacD', '#bf5520'], c: ['sacC', '#ffd69a'], e: ['sacE', '#d9823c'], w: ['sacW', '#fff1cf'], r: ['sacR', '#c4442c'], m: ['polpa', '#a04c2c'], M: ['polpaL', '#d27a47'], n: ['polpaE', '#6b2f20'], v: ['polpaB', '#f0b184'] };
const PE = ['olaawwwaado', 'olawwwwwado', 'olwwrrwrwdo', 'olwrwrrrwdo', 'olwwrrwrwdo', 'olawwwwwado', 'olaawwwaado', 'olaaaaaaado', 'oceccecceco', '.ooooooooo.'];
const FECHADO = ['.ooooooooo.', 'oceccecceco', 'oceccecceco', 'olaaaaaaado', 'olaaaaaaado', ...PE];
const MEIO = ['.....ooo...', '..ooocceco.', '.oceccecoo.', 'oceoooooo..', 'oomnaaaaado', ...PE], ABERTO = ['...........', '...........', '...o...o...', '.oomoomomo.', 'olnmmnmnmdo', ...PE];
const VAZIO = ['.o...o..o..', 'onoonoonno.', 'olnnnnnnndo', 'olaawwwado.', '.olwwrrwrdo', '.olwrwrrrdo', '.olawwwwado', 'olaaaaaaado', 'oceccecceco', '.ooooooooo.'];
 
const deita = l => Array.from({ length: l[0].length }, (_, x) => l.map(r => r[l[0].length - 1 - x]).join('')), vira = l => [...l].reverse().map(r => [...r].reverse().join('')), aperta = l => l.map((r, y) => y < 3 || y > 8 ? r : '.' + r.slice(0, 5) + r.slice(6) + '.').map(r => r.slice(0, 11));
const CAI = vira(ABERTO), D = { cheio: FECHADO, meio: MEIO, aberto: ABERTO, lado: deita(ABERTO), cai: CAI, aperta: aperta(CAI), vazio: VAZIO, tira: ['oceccecceco', '.ooooooooo.'],
 
  molho1: ['..nmmMmmnmmmMmn....', 'nmMmmnmmMmmnmmmMmmn', '..nmmmnmmmmnmmn....'], molho2: ['......mMmmMm.......', '...mMvMmmnmMvMm....', '..mmmMmnmMvMmmmmn..', '.nmMmmmMmmmnmmMmmn.', 'nmmmnmmmmMmmmnmmmmn', '..nmmmnmmmmnmmn....'] };
RONROM.sache = {}; for (const k in D) RONROM.sache[k] = { x: k.startsWith('molho') ? 88 : 0, y: k === 'molho1' ? 238 : k === 'molho2' ? 235 : 0, linhas: D[k].map(l => [...l].map(c => c === '.' ? '.' : TINTAS[c][0])) };
for (const [n, cor] of Object.values(TINTAS)) RONROM.base[n] = cor;

 
window.poeCarasDoSache = G => {
  const Q = G.quadros; if (Q['repara-1']) return; if (!G.cor.t) G.cor.t = '#c9705f';
  const muda = (de, faz) => { const q = Q[de], l = q.linhas.map(r => [...r]); faz(l); return { ...q, linhas: l.map(r => Array.isArray(q.linhas[0]) ? r : r.join('')) }; };
 
  const abre = l => { for (let y = 0; y < 24; y++) { const r = l[y], era = [...r], eh = c => c === 'y' || c === 'g'; for (let x = 1; x < r.length - 1; x++) if (era[x] === 'k') { let a = x, b = x; while (era[a - 1] === 'k') a--; while (era[b + 1] === 'k') b++; if (b - a < 2 && eh(era[a - 1]) && eh(era[b + 1])) { if (eh(era[a - 2])) r[a - 1] = 'k'; if (eh(era[b + 2])) r[b + 1] = 'k'; } } } };
  Q['repara-1'] = muda('sentado-111', abre); Q['repara-2'] = muda('sentado-211', abre);
 
  const olhos = (l, lado) => { const eh = c => c === 'y' || c === 'g', L = l.map(r => [...r]), ache = []; for (let y = 0; y < 24; y++) for (let x = 1; x < L[y].length - 1; x++) if (L[y][x] === 'k' && L[y][x - 1] !== 'k') { let b = x; while (L[y][b + 1] === 'k') b++; if (b - x < 2 && eh(L[y][x - 1]) && eh(L[y][b + 1])) ache.push([y, x, b]); }
    if (lado === 'e') for (const [y, a, b] of ache) { l[y][a - 1] = 'k'; l[y][b] = L[y][b + 1]; }
    else for (const [y, a, b] of ache) { if (!ache.some(([j, c]) => j === y + 1 && Math.abs(c - a) < 3)) for (let x = a; x <= b; x++) l[y][x] = L[y][a - 1]; if (!ache.some(([j, c]) => j === y - 1 && Math.abs(c - a) < 3)) for (let x = a; x <= b; x++) if (eh(L[y - 1][x])) l[y - 1][x] = 'k'; } };
  const queixo = (() => { const l = Q['sentado-111'].linhas; let y = 0; for (let j = 0; j < 27; j++) { const n = [...l[j]].filter(c => c === 'n').length; if (n && n < 9) y = j; } return y + 6; })();
  for (const [n, de] of [[1, 'sentado-111'], [2, 'sentado-211']]) for (const lado of ['e', 'c']) { const k = muda(de, l => olhos(l, lado)), l = k.linhas, junta = (a, b) => Array.isArray(a) ? [...a, ...b] : a + b, P = Array.isArray(l[0]) ? ['.'] : '.'; Q[`mira-${lado}-${n}`] = lado === 'e' ? { ...k, x: k.x - 1, linhas: l.map((r, y) => y <= queixo ? junta(r, P) : junta(P, r)) } : { ...k, y: k.y - 1, linhas: [...l.slice(0, queixo + 1), l[queixo], ...l.slice(queixo + 1)] }; }
 
  const nariz = (() => { const l = Q['sentado-131'].linhas; let y = 0, xs = []; for (let j = 0; j < 27; j++) { const v = [...l[j]].flatMap((c, x) => c === 'n' ? [x] : []); if (v.length && v.length < 9) { y = j; xs = v; } } return [Math.round(xs.reduce((a, b) => a + b, 0) / xs.length), y]; })(), [cx, cy] = nariz;
  [[[-1, 2], [0, 2], [1, 2], [-1, 3], [0, 3], [1, 3]], [[-3, 1], [-2, 1], [-3, 2], [-2, 2], [-1, 2]], [[3, 1], [2, 1], [3, 2], [2, 2], [1, 2]]].forEach((p, i) => Q['lambe-' + (i + 1)] = muda('sentado-131', l => { for (const [x, y] of p) l[cy + y][cx + x] = 't'; }));
};
})();
 
const sacheAoLado = () => W - ox - M >= 158, sacheNoChao = () => sacheAoLado() ? { x: 134, y: 244 } : { x: 116, y: 246 }, temSache = () => !regras || regras.temSache(agoraMesmo());
const sacheParado = () => { const { x, y } = sacheNoChao(), tem = temSache(); return { qual: tem ? 'cheio' : 'vazio', x: tem ? x : x + 1, y: tem ? y : y - 5 }; };
const ALVO_SACHE = () => sacheAoLado() ? { x0: 131, y0: 238, x1: 155, y1: 262 } : { x0: 109, y0: 243, x1: 131, y1: Math.max(262, 243 + Math.ceil(44 * d / z)) };
 
let pulinho = -1e9;
function pintaSache() {
  if (temSache() || ['sobe', 'rasga', 'cai', 'pronto'].includes(jogo.estado().sache)) return; const w = mede('Amanhã') + 8, [px, py] = emCena(0, 0), a = sacheAoLado(), x = px + (a ? 133 : 130 - w), u = relogio - pulinho, y = py + 250 - (quieto || u > 260 ? 0 : Math.round(3 * Math.sin(u / 260 * Math.PI)));
  R('#8a6a3c', x, y, w, 12); R('#fbf3df', x + 1, y + 1, w - 2, 10); escreveEm('Amanhã', x + 4, y + 3, ESC); if (escuro) { q.globalAlpha = .3 * escuro; R('#2b2440', x, y, w, 12); q.globalAlpha = 1; }
}
const chaveSache = () => [temSache(), relogio - pulinho < 300 && Math.round(relogio)].join();
function botaoSache() { const b = $('bsache'), tem = temSache(); b.hidden = false; const r = ALVO_SACHE(), [x, y] = emCena(0, 0); poeEmCima(b, { x0: r.x0 + x, x1: r.x1 + x, y0: r.y0 + y, y1: r.y1 + y }); const s = tem ? 'Dar o sachê de hoje' : 'Sachê de hoje já dado. Amanhã tem outro'; if (b.getAttribute('aria-label') !== s) b.setAttribute('aria-label', s); }
