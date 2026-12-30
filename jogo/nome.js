const NOME_DO_JOGO = 'Tigrinho', COMPLEMENTO = 'o gato da casa', QUEM_FEZ = 'André Mendes';
if (typeof module !== 'undefined') module.exports = { NOME_DO_JOGO, COMPLEMENTO, QUEM_FEZ }; else { document.title = NOME_DO_JOGO + (COMPLEMENTO && ', ' + COMPLEMENTO); const m = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if (m) m.content = NOME_DO_JOGO; }
