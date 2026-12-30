(raiz => {
raiz.HudAvanco = P => {
  const larg = (n, curta, porta) => (porta ? 22 : curta ? 10 : 24) + P.LACO + mede(String(n)); 
  return { larg, pinta(x, y, { n, u, brilha, curta, porta, acesa }) { const w = larg(n, curta, porta); if (brilha) redondo(OURO, x - 1, y - 1, w + 2, 15); if (brilha) redondo(ESC, x, y, w, 13); else placa(x, y, w, 13); P.laco(x + 3, y + 3); const a = x + 6 + P.LACO, X = a + 4 + mede(String(n)); escreveEm(String(n), a, y + 3, OURO); if (porta) { R(acesa ? OURO : '#a5762c', X - 1, y + 1, 9, 11); R(ESC, X, y + 2, 7, 10); R(acesa ? '#ffe3a0' : '#f2c66a', X + 4, y + 3, 3, 9); if (porta === 'varanda') { R('#eceade', X, y + 3, 4, 9); R('#6f8791', X + 1, y + 4, 2, 6); R('#a9c4cc', X + 1, y + 4, 1, 3); R('#4b4149', X + 3, y + 7, 1, 2); return; } R('#a8683f', X, y + 3, 4, 9); R('#6d4029', X + 1, y + 4, 2, 3); R('#6d4029', X + 1, y + 8, 2, 3); R(CLARO, X + 3, y + 7, 1, 1); return; } if (curta) return; R('#6d5f5c', X, y + 4, 9, 5); R(OURO, X, y + 4, Math.round(9 * Math.max(0, Math.min(1, u))), 5); } };
};
 
raiz.FaixaAvanco = P => faixa(P, P.pincel || { R, escreveEm, mede, icone, ronrom, AZUL, ESC, OURO, CLARO });
const faixa = (P, { R, escreveEm, mede, icone, ronrom, AZUL, ESC, OURO, CLARO }) => {
  const ALTURA = f => 18 + (f.fase ? 13 : 0);
  return { ALTURA, pinta(x, y, w, f, ms = 1e9, quieto = false) {
    R(AZUL, x, y, w, ALTURA(f)); const t = quieto ? 1e9 : ms; let Y = y;
    if (f.fase) { const { peixinhos, novos, falta, diz } = f.fase, acesos = peixinhos - novos + Math.min(novos, Math.max(0, Math.floor((t - 700) / 260))); for (let k = 0; k < 3; k++) icone(P.PEIXE, x + 5 + k * 10, Y + 5, k < acesos ? { o: '#ee8f45', k: ESC } : { o: '#6d8390', k: AZUL }); if (t > 700 + 260 * novos) P.dir(falta ? diz || 'Falta: ' + falta : 'Três peixinhos!', x + w - 5, Y + 4, CLARO); Y += 13; R('#4c6675', x + 5, Y, w - 10, 1); }
 
    const desde = f.fase ? 1000 : 500, k = P.suave(P.entre(t, desde, desde + 900)), sobe = f.ate.n > f.de.n, total = sobe ? 1 - f.de.u + f.ate.u : f.ate.u - f.de.u, a = f.de.u + total * k, n = a >= 1 && sobe ? f.ate.n : f.de.n, u = a >= 1 && sobe ? a - 1 : a; const subiu = sobe && a >= 1, g = '+' + f.ganhou, r = f.ronrom ? '+' + P.mil(f.ronrom) : '', nome = subiu ? 'Confiança ' + n + '!' : 'Confiança'; let X = x + w - 5; if (r) { P.dir(r, X, Y + 4, OURO); X -= mede(r) + 12; ronrom(X, Y + 3); X -= 5; } const nomeEm = 8 + P.LACO, comLaco = X - x - nomeEm >= mede(nome) + (subiu ? 0 : 4 + mede(g)); if (comLaco) P.laco(x + 5, Y + 4); const c = x + (comLaco ? nomeEm : 5); escreveEm(nome, c, Y + 4, subiu ? OURO : CLARO); if (!subiu) escreveEm(g, c + mede(nome) + 4, Y + 4, OURO); R('#2b3e4a', x + 5, Y + 14, w - 10, 2); R(OURO, x + 5, Y + 14, Math.round((w - 10) * Math.min(1, u)), 2); 
  } };
};
})(window);
