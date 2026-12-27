const Detalhes = (() => {
  const l = []; let dono = null, prova = false; const cada = n => l.filter(d => d[n]);
  return {
    liga(d) { l.push(d); }, get prova() { return prova; }, prepara() { prova = l.some(d => d.endereco && busca.has(d.endereco)); for (const d of cada('prepara')) d.prepara(); }, passo(t) { for (const d of cada('passo')) d.passo(t); }, zera() { for (const d of cada('zera')) d.zera(); },
    camadas: (larga = false) => deProva ? [] : cada('camada').map(d => d.camada(larga)).filter(Boolean),
    segura: () => cada('segura').some(d => d.segura()), quadro(v) { for (const d of cada('quadro')) d.quadro(v); return v; },
    aperta(ev, p) { dono = cada('aperta').find(d => d.aperta(ev, p)) || null; return !!dono; }, arrasta: ev => !!dono && dono.arrasta(ev), larga(ev) { if (!dono || !dono.larga(ev)) return false; dono = null; return true; },
  };
})();
