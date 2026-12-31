(() => {
  const MARCA = 'jogo-abriu-de-novo', raiz = new URL('.', document.currentScript.src).href; let foi = false;
  const outraVez = () => {
    if (window.pronto || foi || navigator.onLine === false && !(navigator.serviceWorker && navigator.serviceWorker.controller)) return;
    try { if (sessionStorage.getItem(MARCA)) return; sessionStorage.setItem(MARCA, '1'); if (sessionStorage.getItem(MARCA) !== '1') return; } catch { return; } foi = true; location.reload();
  };
  addEventListener('error', e => { if (e.message && (e.filename || '').startsWith(raiz)) outraVez(); }); if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('controllerchange', outraVez);
  const olha = setInterval(() => { if (!window.pronto) return; clearInterval(olha); try { sessionStorage.removeItem(MARCA); } catch { } }, 500);
})();
(() => {
  if (!('serviceWorker' in navigator)) return; const S = navigator.serviceWorker, raiz = new URL('.', document.currentScript.src).href, noQuarto = location.href.split(/[?#]/)[0].replace(raiz, '').startsWith('jogo/');
  let mexeu = false, pediu = false, procurou = 0; const veio = (() => { try { return !!sessionStorage.getItem('jogo-passagem'); } catch { return false; } })();
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { mexeu = true; }, { capture: true, once: true });
 
  const troca = r => { if (noQuarto && !veio && !mexeu && !pediu && r && r.waiting && r.active) { pediu = true; r.waiting.postMessage('entra'); } };
  S.addEventListener('controllerchange', () => { if (pediu) location.reload(); });
  S.getRegistration(raiz).then(troca).catch(() => { });
  const procura = () => { if (Date.now() - procurou < 36e5) return; procurou = Date.now(); S.register(raiz + 'sw.js', { scope: raiz, updateViaCache: 'none' }).then(r => r.active && S.controller && r.update()).catch(() => { }); };
  addEventListener('load', () => setTimeout(procura, 1500)); document.addEventListener('visibilitychange', () => { if (!document.hidden) procura(); });
 
  if (matchMedia('(display-mode: standalone)').matches && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
})();
