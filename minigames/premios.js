(() => {
const LIVRE = ['fundo:janela', 'fundo:cozinha', 'fundo:telhado', 'fundo:quintal'], PRAZO = 4000, ESC = '#2e2320', OSSO = '#eaeadb', LUZ = '#f7d08a'; let conf = null;
const pega = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + '?v=2'; s.onload = ok; s.onerror = no; document.head.append(s); });
const QUADROS = ['noite', 'janela', 'manha', 'cozinha', 'telhado', 'quintal', 'sofa', 'caixa-dia', 'caixa-tarde', 'caixa-noite'], folha = new Image(); 
window.Premios = {
  async abre() {
    let g = null; try { g = JSON.parse(localStorage.getItem('jogo-confianca')); } catch { } if (!g || typeof g !== 'object' || g.v !== 1) return;
    try { await Promise.race([(async () => { for (const a of ['niveis', 'confianca']) await pega(`../../avanco/regras/${a}.js`); })(), new Promise((_, no) => setTimeout(no, PRAZO))]); conf = window.Confianca({ guardado: g }); } catch { conf = null; }
  },
 
  folha: () => new Promise(ok => { folha.onload = folha.onerror = ok; folha.src = '../miniaturas.png?v=1'; setTimeout(ok, PRAZO); }),
  lugar: n => (q, x, y, w, h) => { const i = QUADROS.indexOf(n); if (folha.naturalWidth) q.drawImage(folha, 32 - w >> 1, i * 18 + (18 - h >> 1), w, h, x, y, w, h); },
  sorteada: l => (q, x, y, w, h) => { l.slice(0, 4).forEach((n, i, m) => { const a = Math.round(w * i / m.length), b = Math.round(w * (i + 1) / m.length), k = QUADROS.indexOf(n); if (folha.naturalWidth) q.drawImage(folha, 16 - (b - a >> 1), k * 18 + (18 - h >> 1), b - a, h, x + a, y, b - a, h); }); }, 
  tem: id => conf ? conf.tem(id) : LIVRE.includes(id),
  le(chave, ids) { try { const s = localStorage.getItem(chave); return ids.includes(s) ? s : ''; } catch { return ''; } }, poe(chave, id) { try { localStorage.setItem(chave, id); } catch { } },
  fila(t, { x, w, y, ops, atual, dedo }) {
    const cabe = n => Math.floor(w / n) >= Math.max(dedo, 24), colunas = cabe(ops.length) ? ops.length : Math.ceil(ops.length / 2), passo = Math.min(34, Math.floor(w / colunas)), h = Math.max(18, Math.ceil(dedo) + 1), x0 = Math.round(x + (w - passo * colunas) / 2), areas = {}, linhas = Math.ceil(ops.length / colunas), nome = ops.find(o => o.id === atual).nome, L = t.mede(nome) + 10;
    ops.forEach((o, i) => { const a = x0 + i % colunas * passo, b = y + (i / colunas | 0) * h, sel = o.id === atual, m = sel ? 2 : 1; t.RR(sel ? LUZ : ESC, a, b, passo - 1, h - 1); o.pinta(t.q(), a + m, b + m, passo - 1 - 2 * m, h - 1 - 2 * m); areas[o.id] = [a, b, passo, h]; });
    const c = Math.round(x + w / 2), Y = y + linhas * h + 1; t.transparente(.82); t.RR(ESC, Math.round(c - L / 2), Y, L, 12); t.transparente(1); t.escreve(nome, Math.round(c - t.mede(nome) / 2), Y + 3, OSSO); return { y: Y + 12, areas };
  },
};
})();
