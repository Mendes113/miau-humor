const NOME_DO_JOGO = 'Miau Humor', QUEM_FEZ = 'André Mendes';
if (typeof module !== 'undefined') module.exports = { NOME_DO_JOGO, QUEM_FEZ }; else { document.title = NOME_DO_JOGO; const m = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if (m) m.content = NOME_DO_JOGO; }
