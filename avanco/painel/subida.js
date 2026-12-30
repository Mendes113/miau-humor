(raiz => {
const ENCHE = [300, 1100], CARTAO = 1200, FALA = 1900;
 
const ANTES = { 'jeito:pisca': 1850, 'jeito:nome': 1350, 'jeito:cortina': 1100, 'jeito:dormindo': 2300, 'jeito:ronrona': 1700 };
raiz.SubidaAvanco = P => {
  const { suave, entre, dele } = P;
  function monta({ niveis = [], de = 0, ate = 0, veterano = 0, aberto = () => false, ja = () => false }) {
    if (veterano) { const c = CARGOS.filter(c => c.n <= veterano).at(-1), frase = FALA_VETERANO; return { veterano, ns: [veterano], de: 0, ate, titulo: `Confiança, nível ${veterano}`, linhas: [P.ela && c.ela || c.nome, 'Pelo que vocês já fizeram.', 'Agora tem uma casa. E uma trilha.'], frase, arte: null, da: '', t: tempos(frase, 0) }; }
 
    if (niveis.includes(30)) { const x = NIVEIS.at(-1); return { ns: niveis, de, ate, titulo: 'Nível 30', linhas: [P.ela && x.cartaoEla || x.cartao], frase: '', da: 'fim', arte: null, cena: true, t: { fala: 1e9, cala: 3200, novo: 3300, fim: 3400 } }; }
    const L = niveis.map(n => NIVEIS.find(x => x.n === n)).filter(x => !x.da.every(ja)); if (!L.length) return { ns: niveis, de, ate, titulo: `Nível ${niveis.at(-1)}`, linhas: [], frase: '', da: '', arte: null, calada: true, t: { fala: 1e9, cala: 2600, novo: 1e9, fim: 2700 } };
    const n = niveis.at(-1), dois = niveis.length > 1, u = L.at(-1), nome = x => P.ela && x.cartaoEla || x.cartao, da = u.da[0], [tipo, qual] = da.split(':'), mostraNoLugar = tipo === 'pose' || ['jeito:pisca', 'jeito:nome', 'jeito:ronrona', 'jeito:dormindo', 'jeito:paciencia'].includes(da) || tipo === 'tapete' || tipo === 'parede' || da === 'casa:chuva', noComodo = tipo === 'lugar' && aberto(LugaresCade.LUGARES[qual].comodo);
    const frase = tipo === 'porta' && aberto(qual) ? '' : u.fala, linhas = L.length > 1 ? L.map(nome) : [nome(u)], espera = tipo === 'lugar' && !noComodo ? `Quando ${u.pede === 'banheiro' ? 'o' : 'a'} ${u.pede} abrir.` : tipo === 'porta' ? portaDiz(qual, aberto) : da === 'trilha' ? 'Toque no nível ou em Jogos.' : da === 'gato' ? 'Fica no quadro da parede.' : tipo === 'fundo' || tipo === 'quebra' || tipo === 'caixa' ? 'Está nos Jogos.' : null;
 
    const primeiro = niveis[0] === 2, varios = `íveis ${niveis.slice(0, -1).join(', ')} e ${n}`;
    return { ns: niveis, de, ate, titulo: dois ? primeiro ? 'Confiança' : 'N' + varios : primeiro ? `Confiança, nível ${n}` : `Nível ${n}`, linhas: primeiro && dois ? ['N' + varios, ...linhas] : linhas, trilha: niveis.includes(3), frase, da, tipo: u.tipo, qual, mostraNoLugar, noComodo, espera, arte: mostraNoLugar || noComodo ? null : da, t: tempos(frase, noComodo ? 700 : 0, ANTES[da]) };
  }
 
  const portaDiz = (id, aberto) => { const C = CASA_ABRE.COMODOS, i = C.findIndex(c => c.id === id), a = C[i - 1].id; return aberto(id) ? null : i < 2 || aberto(a) ? 'Já pode abrir.' : `Quando ${a === 'banheiro' ? 'o' : 'a'} ${a} abrir.`; };
  const tempos = (s, mais, antes = 0) => { if (!s) return { fala: 1e9, cala: FALA, novo: FALA, fim: FALA + mais + 2400 }; const l = temposDaFala(s); if (antes) { const fala = FALA + antes, c = fala + 260 + (l.at(-1) || 0) + 1500; return { fala, cala: c, novo: FALA, fim: c + 700 }; } const f = FALA + 260 + (l.at(-1) || 0) + 1500; return { fala: FALA, cala: f, novo: f + 300, fim: f + 300 + mais + 2400 }; };
  function em(m, ms, quieto) {
    const T = m.t, t = quieto ? ms < T.cala ? Math.max(ms, T.cala - 1400) : T.fim : ms, subiu = t >= CARTAO, n0 = m.veterano || m.ns[0] - 1, n = subiu ? m.ns.at(-1) : n0, u = m.veterano ? m.ate : subiu ? m.ate * suave(entre(t, CARTAO, CARTAO + 300)) : m.de + (1 - m.de) * suave(entre(t, ...ENCHE));
    const alt = !m.frase ? 0 : suave(entre(t, T.fala, T.fala + 260)) * (1 - suave(entre(t, T.cala, T.cala + 260))), letras = (m.letras ||= temposDaFala(m.frase)).filter(s => s <= t - T.fala - 260).length, fala = alt > 0 ? { frase: m.frase, alt, letras: quieto ? 999 : t < T.fala + 260 ? 0 : letras, boca: !quieto && t > T.fala + 260 && letras < m.frase.length && !'.?!,;:'.includes(m.frase[letras - 1]) ? [1, 2, 1, 0][Math.floor(t / 90) % 4] : 0, cara: 'normal' } : null;
    const k = t - T.novo, pisca = !quieto && t % 4100 > 3950 ? 3 : !quieto && t % 4100 > 3870 ? 2 : 1, q_ = { quadro: `sentado-1${pisca}1` }; let comodo = null, escuro = 0;
    if (k >= 0 && !m.veterano) {
      if (m.da === 'pose:esticado' || m.da === 'pose:escondida') { const p = m.qual, i = quieto ? 9 : Math.floor(k / 170) + 1; q_.quadro = i < 5 ? `desce-${p}-${i}` : `${p}-${quieto ? 1 : [1, 2, 3, 2][Math.floor(t / 900) % 4]}`; const d = i < 5 ? i * 2 : 8; q_.lugar = { dx: d >> 2, dy: d, frente: [] }; }
      else if (m.da === 'jeito:pisca') q_.quadro = quieto ? 'sentado-131' : k < 1800 ? `sentado-1${k < 300 ? 2 : k < 1500 ? 3 : 2}1` : q_.quadro;
      else if (m.da === 'jeito:nome') q_.quadro = quieto ? 'orelha-3' : k > 1300 ? q_.quadro : `orelha-${Math.min(3, Math.floor(k / 120) + 1)}`;
      else if (m.da === 'jeito:ronrona') { q_.quadro = `sentado-${quieto ? 1 : [1, 2, 3, 2][Math.floor(t / 420) % 4]}31`; q_.ronrona = k; }
      else if (m.da === 'jeito:paciencia') { q_.quadro = `sentado-${quieto ? 1 : [1, 2, 3, 2][Math.floor(t / 420) % 4]}21`; q_.coracoes = k; }
      else if (m.da === 'jeito:dormindo') { const i = quieto ? 9 : Math.floor(k / 150) + 1; q_.quadro = i < 5 ? `desce-paozinho-${i}` : `paozinho-${quieto ? 1 : [1, 2, 3, 2][Math.floor(t / 900) % 4]}`; const d = Math.min(4, i) * 2; q_.lugar = { dx: d >> 2, dy: d, frente: [] }; if (i > 6) q_.coracoes = k - 900; }
      else if (m.da.startsWith('tapete:') || m.da.startsWith('parede:')) { const [o] = m.da.split(':'), l = NIVEIS.find(x => x.da.includes(m.da)).da.map(d => d.split(':')[1]); q_.cores = { [o]: quieto ? l[0] : l[Math.floor(k / 1300) % 2] }; }
      else if (m.da === 'casa:chuva') q_.chuva = true;
      else if (m.noComodo) { const s = quieto ? 1 : k / 350; escuro = s < 1 ? s : s < 2 ? 2 - s : 0; if (s >= 1) comodo = { id: LugaresCade.LUGARES[m.qual].comodo, canto: m.qual, jeito: !quieto && k > 1500 && k < 1750 ? 'pisca' : !quieto && k > 2000 && k < 2200 ? 'mexe' : 'parado' }; }
    }
    return { m, ms: t, hud: { n, u, brilha: !quieto && subiu && t < CARTAO + 1500 && Math.floor(t / 180) % 2 === 0 }, quarto: q_, comodo, escuro, fala, subiu, entra: quieto ? 1 : suave(entre(t, CARTAO, CARTAO + 240)), abre: m.arte ? quieto ? 1 : suave(entre(t, T.novo - 200, T.novo + 220)) : 0, espera: t >= T.fala, trilha: k >= 0 && !!m.trilha, chama: m.veterano ? subiu : k >= -200 && !!m.arte && /Jogos/.test(m.espera), jogos: k >= 0 && !!m.arte && (m.da === 'trilha' || m.espera === 'Está nos Jogos.') && (quieto || Math.floor(t / 300) % 2 === 0), fim: t >= T.fim };
  }
 
  function medidas(m, w) { const ls = m.linhas.flatMap((s, i) => quebra(s, w - 14).map(r => [r, i === 1 && m.veterano ? FRACA : ESC])), ex = m.espera && m.arte ? quebra(m.espera, w - 14) : []; return { ls, ex, base: 21 + ls.length * 10, fig: Math.round((w - 12) * .56), cheio: 21 + ls.length * 10 + (m.arte ? Math.round((w - 12) * .56) + 4 + ex.length * 10 + 2 : 0) }; }
  function cartao(e, { x, y, w }) {
    if (!e.subiu || e.m.calada) return 0; const m = e.m, M = medidas(m, w), h = Math.round(M.base + (M.cheio - M.base) * e.abre), Y = y - Math.round((1 - e.entra) * 10); q.globalAlpha = Math.max(.01, Math.ceil(e.entra * 4) / 4); R('#0d0c18', x + 2, Y + 3, w, h); redondo(ESC, x - 1, Y - 1, w + 2, h + 2); redondo(OSSO, x, Y, w, h); redondo(ESC, x + 3, Y + 3, w - 6, 13);
    const lw = mede(m.titulo) + P.LACO + 5, a = Math.round(x + (w - lw) / 2); P.laco(a, Y + 6); escreveEm(m.titulo, a + P.LACO + 5, Y + 6, OURO); M.ls.forEach(([s, cor], i) => noMeio(s, x + w / 2, Y + 20 + i * 10, cor));
    if (m.arte && e.abre > .05) recorta(x + 1, Y + M.base, w - 2, h - M.base - 1, () => { R(AZUL, x + 5, Y + M.base, w - 10, M.fig + 2); P.arte(m.arte, x + 6, Y + M.base + 1, w - 12, M.fig); M.ex.forEach((s, i) => noMeio(s, x + w / 2, Y + M.base + M.fig + 5 + i * 10, FRACA)); }); q.globalAlpha = 1; return h;
  }
 
  function foge(m, L, g, { W, H, topo }) {
    const bate = c => c.x < g[2] + 4 && c.x + c.w > g[0] - 4 && c.y < g[3] + 4 && c.y + c.h > g[1] - 4, em_ = (x, y, w) => { const h = medidas(m, w).cheio; return { x, y: y === null ? H - h - 7 : y, w, h }; };
    const l = [em_(L.x, L.y, L.w), em_(L.x, null, L.w)]; for (const w of [L.w, 100, 86, 74]) l.push(em_(5, topo, w), em_(W - w - 5, topo, w), em_(5, null, w), em_(W - w - 5, null, w)); return l.find(c => !bate(c) && c.y >= Math.min(topo, L.y) && c.x >= 2 && c.x + c.w <= W - 2) || null;
  }
  return { monta, em, cartao, medidas, foge, toque: (m, ms) => m.calada ? null : m.cena ? ms < CARTAO + 400 ? CARTAO + 400 : null : !m.frase ? ms < m.t.novo + 900 ? m.t.novo + 900 : null : ms < m.t.cala - 1500 ? m.t.cala - 1500 : ms < m.t.cala ? m.t.cala : ms < m.t.novo + 900 ? m.t.novo + 900 : null };
};
})(window);
