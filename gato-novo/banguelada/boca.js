(raiz => {
const semPresas = l => l.map(r => { const a = [...r], p = a.flatMap((c, x) => c === 'r' ? [x] : []); for (let x = p[0]; x <= p.at(-1); x++) if (a[x] === 'w') a[x] = 'r'; return Array.isArray(r) ? a : a.join(''); }); 
const rosto = F => { const S = F.expressoes?.sono, l = S?.['boca-bocejo']; return l ? { ...F, expressoes: { ...F.expressoes, sono: { ...S, 'boca-bocejo': semPresas(l) } } } : F; };
const temDente = l => l.some(r => /rw+r/.test(Array.isArray(r) ? r.join('') : r)); 
raiz.BocaBanguela = { rosto, temDente };
})(typeof window === 'undefined' ? globalThis : window);
