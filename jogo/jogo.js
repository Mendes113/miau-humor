(function (raiz) {
const CARAS = {
  normal: { pisca: [70, 110, 80], cada: [2400, 2200], entra: 0 }, sono: { pisca: [180, 320, 220], cada: [1900, 1500], entra: 1150 },
  desdem: { pisca: [90, 150, 110], cada: [3000, 2200], entra: 0 }, contente: { pisca: [170, 380, 230], cada: [2300, 1800], entra: 0 },
};
const LETRA = 52, PONTO = 420, VIRGULA = 240, SOBE = 420, TROCA = 280, MORDIDA = 1900, MASTIGA = 950; 
const VIRA = { x: -2, y: -24 }; 
function Jogo({ regras, agora, quieto = false, noite = () => false, salva = () => {}, sorte = Math.random, ensina = null, maleta = null, casa = null, volta: demorou = null, avisa = () => {} }) { 
  const R = regras, e = R.e; let t = 0, base = agora; const real = () => base + t; 
  const guarda = () => { e.visto = real(); salva(e); };
 
  const fita = p => p === 'cochilo' ? [['sentado-121', 90], ['sentado-131', 140], ['cochilo-1', 0]] : quieto ? [['sentado-131', 160], [`desce-${p}-3`, 160], [`${p}-1`, 0]]
    : [['sentado-121', 80], ['sentado-131', 90], ...[1, 2, 3, 4].map(i => [`desce-${p}-${i}`, i === 4 ? 110 : 90]), [`assenta-${p}-1`, 120], [`assenta-${p}-2`, 160], [`${p}-1`, 0]]; 
  const corpo = { pose: null, k: 0, desde: 0 }; let quer = null;
 
  let lar = casa && demorou !== 'pronto' ? casa.lar() : null, cama = null, mudando = -1;
  const deitado = () => corpo.pose && !fita(corpo.pose)[corpo.k][0].startsWith('sentado');
  function andaLugar() { if (!casa) return; const novo = casa.lar(); if (cama && casa.tem && !casa.tem(cama)) { cama = novo; if (dormindo()) acorda(null); } if (mudando >= 0) { if (t - mudando >= 140) lar = novo; if (t - mudando >= 280) mudando = -1; } else if (novo !== lar) { if (deitado()) lar = novo; else if (!corpo.pose) mudando = t; } }
  const lugar = () => { const d = deitado(), nome = !d ? lar : corpo.pose === 'comer' ? null : cama; return nome && { nome, pose: d ? corpo.pose : 'sentado', peso: d && nome === 'rede' ? chegou() ? 2 : 1 : 0 }; };
  const sentado = () => !corpo.pose && !quer, chegou = () => corpo.pose && corpo.pose === quer && corpo.k === fita(corpo.pose).length - 1, dormindo = () => quer && quer !== 'comer';
  function andaCorpo() {
    if (!corpo.pose) { if (quer) { corpo.pose = quer; corpo.k = 0; corpo.desde = t; } return; }
    const f = fita(corpo.pose), fim = f.length - 1, vai = corpo.pose === quer; if (vai && corpo.k === fim) return;
    if (t - corpo.desde < f[corpo.k][1]) return; corpo.desde = t; if (vai) corpo.k++; else if (corpo.k) do corpo.k--; while (f[corpo.k][0].startsWith('assenta')); else corpo.pose = null;
  }
  const respiro = (c, s) => { const u = s % c; return u < .35 ? 2 : u < 1.35 ? 3 : u < 1.85 ? 2 : 1; };
  let piscaG = 2600, lenta = false, sonhou = -1e9, ronrona = casa && casa.ronrona && casa.ronrona() ? 6500 : 0, raboG = 3400, mao = -1e9, maoDesde = -1e9, orelha = null, olha = -1e9, mira = null, parou = false;
  function quadro() {
    const s = t / 1000;
    if (S && !corpo.pose) { if (S.fase === 'lambe' && S.lambe) return ['lambe-1', 'lambe-2', 'lambe-1', 'lambe-3'][Math.floor((t - S.lambe) / 150) % 4]; if (S.ouviu && S.fase !== 'lambe') return `repara-${respiro(4.2, s) === 2 ? 2 : 1}`; }
    if (corpo.pose) {
      const f = fita(corpo.pose); if (corpo.k < f.length - 1) return f[corpo.k][0]; const d = (t - corpo.desde) / 1000;
      if (corpo.pose === 'comer') { if (ato === 'comer' && mastiga ) return 'comer-0'; return t - olha < 420 ? 'comer-3' : ato === 'comer' || S && S.comeu ? ['comer-1', 'comer-2', 'comer-1', 'comer-3'][Math.floor(d / .21) % 4] : ato === 'cheirar' && d > .5 && d < .75 ? 'comer-2' : 'comer-1'; }
      return `${corpo.pose}-${d < .4 ? 1 : respiro(4, d - .4)}`;
    }
    const pidao = olhoDePidao(); if (pidao === 'c1' && !(raiz.GatosNovos && GatosNovos.antigo)) return `sentado-${respiro(4.2, s)}1${rabo()}`; 
    if (pidao) return `sentado-pidao-${respiro(4.2, s)}${miando() ? 'mia' : { c2: 'b0', p0: 'b0' }[pidao] || pidao}${rabo()}`;
    if (mudando >= 0) { const d = t - mudando; return d < 70 || d >= 210 ? 'sentado-121' : 'sentado-131'; }
    if (mira) { const d = t - mira.desde; if (d < 1700 && !orelha && t - mao > 700) return `mira-${mira.lado}-${respiro(4.2, s) === 2 ? 2 : 1}`; mira = null; piscaG = Math.min(piscaG, t); } 
    if (orelha) { const d = t - orelha.desde; if (d < 80) return 'orelha-1'; if (d < orelha.ate) return orelha.brava ? 'orelha-3' : 'orelha-2'; if (d < orelha.ate + 90) return 'orelha-1'; orelha = null; }
    let o = 1; const m = t - maoDesde, solta = t - mao;
    if (solta < 700) o = m < 80 ? 2 : 3; else if (solta < 820) o = 2; else if (e.fora && t < brabo) o = 2;
    else if (t < ronrona) o = t < 420 || t > ronrona - 160 ? 2 : 3; 
    else { const p = t - piscaG, [a, b, c] = lenta ? [260, 1250, 1560] : [70, 170, 240]; if (p > 0) o = p < a ? 2 : p < b ? 3 : p < c ? 2 : 1; if (p > c) { if (lenta) avisa('pisca'); piscaG = t + 2200 + sorte() * 3600; lenta = !!(casa && casa.pisca && casa.pisca()) && sorte() < .5; } } 
    if (f.fase !== 'nada' && !(solta < 820) && !(t < ronrona)) { o = rosto().olhos; if (o === 1 && f.cara !== 'normal') o = 2; piscaG = Math.max(piscaG, t + 900); } 
    return `sentado-${respiro(4.2, s)}${o}${rabo()}`;
  }
  function rabo() { const w = t - raboG; let r = 1; if (w > 0) r = w < 170 ? 2 : w < 760 ? 3 : w < 940 ? 2 : 1; if (w > 940) raboG = t + 2600 + sorte() * 4200; return r; }
 
 
  const PEDE = { meio: 130, abre: 260, calado: 5000, mia: 1100, boca: 340, pisca: 2700, fim: 4700, falouMia: 450, falouPisca: 1350 }; let P = null;
  function pede(falando) { P = { desde: t, falando, sai: null }; piscaG = 1e12; R.pediu(real()); guarda(); }
  const pedindo = () => P && P.sai === null, momento = (calado, falou) => P.falando ? f.fase === 'espera' ? t - f.desde - falou : -1 : t - P.desde - calado;
  const miando = () => !quieto && pedindo() && (u => u >= 0 && u < PEDE.boca)(momento(PEDE.mia, PEDE.falouMia));
  function olhoDePidao() {
    if (!P) return null; if (quieto) return pedindo() ? 'b0' : null; const u = t - P.desde; if (P.sai !== null) return t - P.sai < PEDE.meio ? 'c2' : 'c1'; if (u < PEDE.abre) return u < PEDE.meio ? 'c1' : 'c2';
    const v = momento(PEDE.pisca, PEDE.falouPisca); if (v >= 0 && v < 720) return v < 90 || v >= 600 ? 'p0' : 'p2'; const b = (u - PEDE.abre) % 1700; return b >= 760 && b < 900 ? 'b1' : 'b0';
  }
  function andaPede() {
    if (P && P.sai !== null && (quieto || t - P.sai >= PEDE.abre)) { P = null; piscaG = t + 1800 + sorte() * 2000; }
    if (!P && f.fase === 'fala' && f.chave === 'pote_vazio' && t - f.desde < 200 && !quer && !corpo.pose && !orelha && s.fase === 'chao' && R.podePedir(real())) pede(true);
    if (!pedindo()) return; const falaDele = f.chave === 'pote_vazio' && (f.fase === 'fala' || f.fase === 'espera');
 
    if (ato || quer || corpo.pose || orelha || mudando >= 0 || t - mao < 700 || s.fase === 'vai' || s.fase === 'cai' || !R.quer(real()) || (P.falando ? !falaDele : f.fase !== 'nada' || t - P.desde > PEDE.fim)) P.sai = t - P.desde < PEDE.meio ? t - PEDE.meio : t;
  }
 
  const f = { fase: 'nada', cara: 'normal', velha: 'normal', frase: '', desde: 0, alt: 0, fila: null, depois: null, boca: 0 }; let tempos = [], fimFala = 0, trocaBoca = 0, antes = [0, 0, 0], piscar = 0, mexer = 1e12;
  function diz(k, cara, depois = null) {
    const novo = { chave: k.frase ? 'lista' : k, frase: k.frase || R.frase(k), cara, depois }; guarda();
    if (f.fase === 'nada' || f.fase === 'desce') { f.alt = 1 - Math.sqrt(1 - f.alt ** 2); veste(novo); f.fase = 'sobe'; f.desde = t; } 
    else if (f.fase === 'sobe' || f.fase === 'troca') f.fila = novo; else troca(novo);
  }
  function veste(n) { f.velha = f.cara; f.cara = n.cara; f.chave = n.chave; f.frase = n.frase; f.depois = n.depois; f.boca = 0; f.fila = null; tempos = []; }
  function troca(n) { veste(n); f.fase = 'troca'; f.desde = t; }
  function entra() { if (CARAS[f.cara].entra && !quieto) { f.fase = 'entra'; f.desde = t; } else comeca(); }
  function comeca() {
    f.fase = 'fala'; f.desde = t; tempos = []; let s = 60; for (const c of f.frase) { tempos.push(s); s += quieto ? 0 : '.?!'.includes(c) ? PONTO : ',;:'.includes(c) ? VIRGULA : LETRA; } fimFala = tempos.at(-1); f.boca = 0; trocaBoca = 0; antes = [0, 0, 0];
  }
  function espera() { f.fase = 'espera'; f.desde = t; f.boca = 0; piscar = t + 450; mexer = f.cara === 'normal' || sorte() < .5 ? t + 500 : 1e12; }
  const some = () => { if (f.fase === 'desce') return; f.alt = Math.sqrt(1 - (1 - f.alt) ** 2); f.fase = 'desce'; f.desde = t; };
  const mostradas = () => f.fase === 'espera' || f.fase === 'desce' ? 1e9 : f.fase === 'fala' ? tempos.filter(s => s <= t - f.desde).length : 0;
  function mexeBoca() {
    const k = mostradas(), c = f.frase[k - 1]; if (quieto || !k || '.?!,;:'.includes(c)) { f.boca = 0; trocaBoca = 0; return; } if (t < trocaBoca) return;
    const pausa = [...f.frase].findIndex((v, i) => i >= k && '.?!,;:'.includes(v)); if (pausa >= 0 && tempos[pausa] - (t - f.desde) < 80) { f.boca = 0; return; }
    let b = [1, 2, 2, 1, 0, 2, 1][sorte() * 7 | 0]; if (b === f.boca) b = f.boca === 2 ? 1 : 2; if (antes[2] === f.boca && antes[1] === b && antes[0] === f.boca) b = 3 - f.boca - b;
    antes = [antes[1], antes[2], b]; f.boca = b; trocaBoca = t + 80 + sorte() * 50;
  }
  function andaFala(dt) {
    const d = quieto ? 0 : SOBE; if (f.fase === 'desce') f.alt = Math.max(0, d ? f.alt - dt / d : 0); else if (f.fase !== 'nada') f.alt = Math.min(1, d ? f.alt + dt / d : 1);
    if (f.fase === 'sobe' && f.alt === 1) { if (f.fila) veste(f.fila); entra(); }
    else if (f.fase === 'troca' && t - f.desde >= TROCA) { if (f.fila) troca(f.fila); else entra(); }
    else if (f.fase === 'entra' && t - f.desde >= CARAS[f.cara].entra) comeca();
    else if (f.fase === 'fala') { if (t - f.desde >= fimFala) espera(); else mexeBoca(); }
    else if (f.fase === 'espera' && t - f.desde > 1700 + f.frase.length * 28) some();
    if (f.fase === 'desce' && f.alt === 0) fimDaFala();
  }
  function fimDaFala() { f.fase = 'nada'; parado = t; const d2 = f.depois; f.depois = null; if (d2) d2(); }
 
  function rosto() {
    let olhos = 1, or = 1; const x = t - f.desde;
    if (f.fase === 'espera') {
      const p = t - piscar, { pisca: [a, b, c], cada } = CARAS[f.cara]; if (p >= 0) { if (p < a) olhos = 2; else if (p < a + b) olhos = 3; else if (p < a + b + c) olhos = 2; else piscar = t + cada[0] + sorte() * cada[1]; }
      const m = t - mexer; if (m >= 0) { if (m < 90) or = 2; else if (m < 230) or = 3; else if (m < 320) or = 2; else mexer = t + 3500 + sorte() * 4000; }
    }
    const r = { cara: f.cara, olhos, esq: 1, dir: or, boca: f.boca }, pidao = f.cara === 'normal' && ['fala', 'espera', 'desce'].includes(f.fase) && olhoDePidao(); if (pidao) return { ...r, olhos: 1, pidao, boca: miando() ? 1 : f.boca };
    if (f.fase === 'troca') return x < 70 ? { ...r, cara: f.velha, olhos: 2, esq: 'meio', dir: 'meio' } : x < 140 ? { ...r, cara: f.velha, olhos: 3, esq: 'reta', dir: 'reta' } : x < 210 ? { ...r, olhos: 3, esq: 'reta', dir: 'reta' } : { ...r, olhos: 2, esq: 'meio', dir: 'meio' };
    if (f.fase === 'entra') { const [b, o, d] = x < 130 ? [1, 2, 1] : x < 270 ? [2, 3, 2] : x < 760 ? [3, 3, 3] : x < 880 ? [2, 3, 2] : x < 1000 ? [1, 2, 1] : [0, 1, 1]; return { ...r, boca: b, olhos: o, esq: d, dir: d }; }
    return r;
  }
 
  const s = { fase: 'chao', x: 0, y: 0, de: [0, 0], desde: 0 }; let potinho = e.pote;
  function vaiVirar() { s.fase = 'vai'; s.de = [s.x, s.y]; s.desde = t; }
  function volta() { s.fase = 'volta'; s.de = [s.x, s.y]; s.desde = t; }
  function andaSaco() {
    const u = t - s.desde, leva = (para, d) => { const p = d ? Math.min(1, u / d) : 1, q = p * p * (3 - 2 * p); s.x = Math.round(s.de[0] + (para.x - s.de[0]) * q); s.y = Math.round(s.de[1] + (para.y - s.de[1]) * q - Math.sin(p * Math.PI) * 5); return p === 1; };
    if (s.fase === 'vai' && leva(VIRA, quieto ? 0 : 460)) { s.fase = 'cai'; s.desde = t; potinho = e.pote; R.enche(); guarda(); }
    if (s.fase === 'cai') { const v = t - s.desde; potinho = Math.max(potinho, v > 750 ? 2 : v > 380 ? 1 : 0); if (v > 1050) { volta(); encheu(); } }
    else if (s.fase === 'volta' && leva({ x: 0, y: 0 }, quieto ? 0 : 420)) s.fase = 'chao'; else if (s.fase !== 'cai') potinho = e.pote;
  }
  const qualSaco = () => { const u = t - s.desde; return s.fase === 'cai' ? 'saco2' : s.fase === 'vai' && u > 380 || s.fase === 'volta' && u < 70 && s.virado !== false ? (s.fase === 'vai' ? 'saco1' : 'saco2') : s.fase === 'vai' && u > 250 || s.fase === 'volta' && u < 170 && s.virado !== false ? 'saco1' : 'saco'; };
  function graos() { if (s.fase !== 'cai') return []; const v = t - s.desde, l = []; for (let i = 0; i < 18; i++) { const a = v - i * 45; if (a < 0) continue; const p = a / 230; if (p < 1 && !quieto) l.push([98 + i * 5 % 6 - Math.round(p * 5), Math.round(220 + 17 * p * p), 1 + i % 2]); } return l; }
 
  const SACHE = { sobe: 420, rasga: 560, fala: 600, tomba: 1150, cai: 1450, vaza: 850, solta: 2450, volta: 2800, come: 1300, lambe: 750 }; let S = null, molho = 0;
  function sache() {
    if (ato === 'sache' || s.fase !== 'chao' && s.fase !== 'volta') return; const h = real();
    if (!R.temSache(h)) { if (sentado() && (!ato || ato === 'sono')) { if (ato) { ato = null; f.depois = null; f.fila = null; } diz('sache_ja', 'normal'); } return; } 
    S = { desde: t, fome: Math.round(R.fome(h)), gasto: +R.gasto(h).toFixed(1), fora: e.fora, fase: 'sobe' }; R.daSache(h); guarda(); avisa('sache'); 
    ato = 'sache'; f.depois = null; f.fila = null; levanta = null; reclamou = false; chega = 0; brabo = mao = maoDesde = -1e9; orelha = null; mordida = 0; mastiga = false; bocado = 0;
  }
 
  function andaSache() {
    const u = t - S.desde; if (S.fase === 'come') { const v = t - S.comeu; if (!S.comeu) { if (chegou()) { S.comeu = t; bocado = 1; } return; } molho = v > SACHE.come * .85 ? 0 : v > SACHE.come * .45 ? 1 : 2; if (v > SACHE.come) { bocado = 0; molho = 0; S.fase = 'lambe'; S.comeu = 0; quer = null; } return; }
    if (S.fase === 'lambe') { if (!sentado()) return; S.lambe ||= t; if (t - S.lambe > SACHE.lambe) fimDoSache(); return; }
    S.fase = u < SACHE.rasga ? 'sobe' : u < SACHE.cai ? 'rasga' : u < SACHE.cai + SACHE.vaza ? 'cai' : 'pronto'; if (u >= SACHE.rasga) { if (dormindo()) quer = null; if (corpo.pose === 'comer' && !S.ouviu) olha = t + 300; S.ouviu = true; }
    molho = Math.max(molho, u > SACHE.cai + 800 ? 2 : u > SACHE.cai + 380 ? 1 : 0); const naHora = sentado() || corpo.pose === 'comer' && chegou();
    if (u >= SACHE.fala && !S.falou && naHora) { S.falou = true; diz('sache_ouviu', 'normal'); }
    if (S.falou && u > SACHE.volta && naHora && (f.fase === 'nada' || f.fase === 'desce' || f.fase === 'espera' && t - f.desde > 260)) { if (f.fase === 'espera') some(); S.fase = 'come'; S.comeu = 0; quer = 'comer'; }
  }
 
  function fimDoSache() { S = null; molho = 0; bocado = 0; ato = 'terminando'; quer = null; levanta = () => diz('sache_fim', 'contente'); }
 
  function verSache(chao) {
    const u = t - S.desde, p = (a, b) => quieto ? u >= a ? 1 : 0 : Math.max(0, Math.min(1, (u - a) / (b - a))), suave = v => v * v * (3 - 2 * v), X = 92, Y = 205, a = suave(quieto ? 1 : p(0, SACHE.sobe)), b = suave(p(SACHE.solta, SACHE.volta));
    if (b === 1 || S.fase === 'come' || S.fase === 'lambe') return { qual: 'vazio', x: chao.x + 1, y: chao.y - 5 };
    const r = { qual: u < SACHE.rasga ? 'cheio' : u < SACHE.rasga + 130 ? 'meio' : u < SACHE.tomba ? 'aberto' : u < SACHE.tomba + 110 ? 'lado' : u < SACHE.solta ? 'cai' : 'aberto', x: Math.round(chao.x + (X - chao.x) * a), y: Math.round(chao.y + (Y - chao.y) * a - Math.sin(a * Math.PI) * 6) };
    if (b) { r.qual = 'vazio'; r.x = Math.round(X + (chao.x + 1 - X) * b); r.y = Math.round(Y + (chao.y - 5 - Y) * b - Math.sin(b * Math.PI) * 6); return r; }
    if (r.qual === 'lado') { r.x -= 2; r.y += 2; } if (r.qual === 'cai') { r.y += 2; if (!quieto && u > SACHE.cai && u < SACHE.cai + SACHE.vaza) { const v = (u - SACHE.cai) % 280; r.qual = v < 140 ? 'aperta' : 'cai'; r.y += v < 140 ? 1 : 0; } }
    if (!quieto && u >= SACHE.rasga - 90 && u < SACHE.rasga) r.x += Math.floor(u / 30) % 2 ? 1 : -1; 
    if (!quieto && u >= SACHE.rasga + 130 && u < SACHE.rasga + 560) { const v = (u - SACHE.rasga - 130) / 430; r.tira = [Math.round(X + 4 + v * 14), Math.round(Y - 2 - 10 * v + 40 * v * v)]; }
    if (!quieto && u > SACHE.cai) { r.cai = []; for (let i = 0; i < 15; i++) { const v = (u - SACHE.cai - i * 50) / 240; if (v > 0 && v < 1) r.cai.push([X + 1 + i * 5 % 8, Math.round(221 + 15 * v * v), i % 2]); } }
    return r;
  }
 
  let ato = 'abrindo', parado = 0, reclamou = false, disse = {}, brabo = -1e9, mordida = 0, mastiga = false, levanta = null, bocado = 0, gosta = false, pulou = false, chega = 0;
 
  const mostraQuadro = () => { if (ensina && ensina.falta() && sentado() && !ato) { ensina.feito(); diz(ensina.fala || 'quadro', 'normal'); } };
  const nada = () => { ato = null; parado = t; };
  function serve(come) { levanta = null; reclamou = false; if (!e.pote) return nada(); if (casa && casa.aoPote && casa.aoPote()) muda(); ato = come === true || R.comFome(real()) ? 'comer' : 'cheirar'; quer = 'comer'; mordida = 0; mastiga = false; bocado = 0; }
 
  const serveRacao = () => { if (sentado() && R.racaoDepois(real())) { ato = 'olhando'; return diz('racao_depois', 'desdem', () => { if (ato === 'olhando') serve(true); }); } serve(); };
  function acorda(depois) { ato = 'acordando'; quer = null; levanta = depois; reclamou = false; }
  const acordouPote = () => e.sache === R.diaDe(real()) && e.racao !== e.sache ? serveRacao() : diz('acordou_pote', 'normal', serve);
  function encheu() {
    parado = t; if (ato === 'comer' || ato === 'cheirar' && !chegou()) return;
    if (dormindo()) acorda(acordouPote); else if (ato === 'acordando') levanta = acordouPote; else if (ato !== 'terminando') { if (f.fase !== 'nada') { f.depois = null; f.fila = null; some(); } serveRacao(); } else levanta = serveRacao;
  }
  function pensa() {
    if (ato === 'sache') return andaSache(); if ((!ato || ato === 'abrindo') && casa && casa.espera && casa.espera()) { parado = t; return; } 
    if (ato === 'olhando' && f.fase === 'nada') return serve(true); 
    if (chega && t >= chega) { chega = 0; if (sentado() && !ato) diz('carinho_chega', 'desdem'); } 
    if (ato === 'abrindo') { if (t < 900) return; const longe = e.visto && real() - e.visto > 20 * 3600e3; nada(); if (demorou === 'calado') { demorou = null; return; } if (demorou) { const k = demorou; demorou = null; return diz(k, k === 'noite' || k === 'pronto' ? 'contente' : 'normal'); } 
      if (e.pote && R.comFome(real())) return serve(); if (R.comFome(real())) { reclamou = true; return diz('pote_vazio', 'normal'); } return diz(longe ? 'voltou' : casa && casa.chove && casa.chove() ? 'chuva' : 'abriu', 'normal'); }
    if (ato === 'acordando' || ato === 'terminando') { if (sentado()) { const d = levanta; levanta = null; nada(); if (d) d(); } return; }
    if (ato === 'comer' && chegou()) {
      if (!mordida) { mordida = t; bocado++; } if (!mastiga && t - mordida > MORDIDA) { mastiga = true; mordida = t; R.come(real()); guarda(); if (!e.pote) avisa('refeicao'); }
      else if (mastiga && t - mordida > MASTIGA) { mastiga = false; mordida = t; if (e.pote) bocado++; else { bocado = 0; ato = 'terminando'; quer = null; levanta = () => diz('comeu', 'contente', mostraQuadro); } } return;
    }
    if (ato === 'cheirar' && chegou()) { mordida ||= t; if (t - mordida > 1000) { ato = 'terminando'; quer = null; levanta = () => diz('sem_fome', 'desdem'); } return; }
    if (ato || !sentado()) return;
    if (f.fase !== 'nada' || s.fase !== 'chao' || gesto) { if (aparte && aparte.ja && f.fase === 'espera' && t - f.desde > 700) some(); parado = t; return; } 
    if (!P && t - parado > PEDE.calado && t < piscaG && t > brabo && !orelha && !e.fora && mudando < 0 && R.podePedir(real())) pede(false);
    if (aparte && casa && casa.segura && casa.segura(aparte)) { aparte.em = t; parado = t; return; } 
    if (aparte) { const a = aparte; aparte = null; if (t - a.em < 15000) return diz(a, a.cara); }
    if (casa && casa.comVisita && casa.comVisita()) { parado = t; return; } 
    if (casa && casa.recado() && t - parado > 700) { const k = casa.recado(); casa.disse(); return diz(k, k === 'caixa' ? 'sono' : 'normal'); }
    if (R.comFome(real()) && t - parado > 2500) { if (e.pote) return serve(); if (!reclamou) { reclamou = true; return diz('pote_vazio', 'normal'); } }
    if (P) return; 
    if (maleta && maleta.falta() && !(ensina && ensina.falta()) && t - parado > 4000) { maleta.feito(); return diz('maleta', 'normal'); }
    if (t - parado > R.esperaSono(noite())) { ato = 'sono'; diz('sono', 'sono', () => { if (ato !== 'sono') return; ato = null; cama = casa ? casa.cama() : null; quer = cama ? R.deita(casa.poses(cama)) : R.deita(casa && casa.noTapete ? casa.noTapete() : undefined); guarda(); avisa('deita', { onde: casa && casa.onde ? casa.onde(cama) : cama || 'tapete', pose: quer }); }); }
  }
 
  function muda() { lar = casa.lar(); cama = null; mudando = -1; corpo.pose = null; corpo.k = 0; corpo.desde = t; quer = null; if (ato !== 'olhando') ato = null; levanta = null; orelha = mira = null; mordida = 0; mastiga = false; bocado = 0; parado = t; if (f.chave === 'sono') { f.depois = null; some(); } }
 
  function largaOPote() {
    const poe = s.fase === 'vai' || s.fase === 'cai'; if (s.fase === 'vai') R.enche(); if (s.fase !== 'chao') { s.fase = 'chao'; s.x = s.y = 0; gesto = null; }
    const come = ato === 'comer' || ato === 'olhando' || (poe || ato === 'acordando' && levanta === acordouPote || ato === 'terminando' && levanta === serveRacao || f.depois === serve) && (R.comFome(real()) || R.racaoDepois(real()));
    if (S) { S = null; molho = 0; } if (come && e.pote) { while (e.pote) R.come(real()); guarda(); avisa('refeicao'); } else guarda();
    if (['comer', 'cheirar', 'olhando', 'terminando', 'sache', 'acordando'].includes(ato)) ato = null; if (quer === 'comer') quer = null; levanta = null; f.depois = f.fila = null; mordida = 0; mastiga = false; bocado = 0; potinho = e.pote; parado = t;
  }
 
  let gesto = null, aparte = null;
  function afaga(regiao, seg, esfregou = false) {
    parado = t; ronrona = 0; if (dormindo() && chegou() && gesto && casa && casa.leve && casa.leve() && (gesto.leve = (gesto.leve || 0) + seg) < 3) { sonhou = t; avisa('carinho', { regiao, s: seg }); return; } 
    if (dormindo()) { acorda(() => diz('acordou', 'sono')); avisa('acordou'); return; } 
    if (corpo.pose === 'comer') { if (t - olha > 900) olha = t; return; } if (!sentado()) return;
    if (ato === 'sono') { ato = null; f.depois = null; }
    if (t - mao > 8000) disse = {}; const r = R.carinho(regiao, seg, real()); if (t - mao > 700) maoDesde = t; mao = t; if (gesto) gesto.fim = r; if (r === 'bom' || r === 'avisa') avisa('carinho', { regiao, s: seg });
    const fala = (k, cara) => { if (disse[k] || k === 'carinho_bom' && f.chave === 'acordou' && f.fase !== 'nada') return; disse[k] = true; diz(k, cara); };
    gosta = r === 'bom'; if (r === 'bom') { if (gesto) gesto.bom = true; if (gesto && t - gesto.desde > 1300) { fala('carinho_bom', 'contente'); } if (gesto && esfregou && casa && !gesto.dobrou) { gesto.dobrou = casa.gostou(gesto.gostou = (gesto.gostou || 0) + seg); if (gesto.dobrou) avisa('gostou'); } } 
    else if (r === 'avisa') { if (gesto) gesto.avisou = true; if (!orelha && !(t < brabo)) { orelha = { desde: t, ate: 900 }; brabo = t + 1500; } fala('carinho_aviso', 'normal'); }
    else { if (r === 'chega') { chega = t + 800; brabo = t + 4000; guarda(); orelha = { desde: t, ate: 1100 }; } else { mao = -1e9; if (!orelha) orelha = { desde: t, ate: 420, brava: true }; if (t > brabo) { brabo = t + 6000; diz('nao_veio', 'desdem'); } } maoDesde = -1e9; }
  }
  const api = {
 
    fechaFala(dt) { if (f.fase === 'nada') return; if (f.chave === 'sono' && f.depois) { f.depois = null; if (ato === 'sono') ato = null; } f.fila = null; some(); f.alt = quieto ? 0 : Math.max(0, f.alt - dt / SOBE); if (f.alt === 0) fimDaFala(); },
    assenta() { if (!casa) return; lar = casa.lar(); mudando = -1; },
    muda, largaOPote, baixa() { if (f.fase !== 'nada') some(); }, 
 
    cala() { if (ato === 'abrindo') { nada(); demorou = null; } ronrona = 0; piscaG = Math.max(piscaG, t + 900); }, chama() { if (!sentado() || ato || orelha || e.fora || t < ronrona) return false; orelha = { desde: t, ate: 900 }; parado = t; return true; },
    desperta() { if (ato === 'sono') { ato = null; f.depois = null; } if (dormindo()) acorda(null); return ato === 'acordando'; }, 
 
    deitaAqui() { if (!sentado() || ato) return false; f.depois = null; cama = lar; quer = cama ? R.deita(casa.poses(cama)) : R.deita(['paozinho']); parado = t; guarda(); avisa('deita', { onde: casa && casa.onde ? casa.onde(cama) : cama || 'tapete', pose: quer }); return true; },
    dorme(p) { ato = null; cama = null; quer = corpo.pose = p; corpo.k = fita(p).length - 1; corpo.desde = t; parado = t; },
    olhaPara(lado) { if (!sentado() || ato || orelha || P || mudando >= 0) return false; mira = { lado, desde: t }; ronrona = 0; parado = t; return true; }, 
    comenta(frase, cara = 'normal', ja = false) { aparte = { frase, cara, em: t, ja }; },
    sache,
    aperta(alvo, regiao) { if (ato === 'sache') { gesto = null; return fimDoSache(); } gesto = { alvo, desde: t, regiao }; parado = t; if (alvo === 'gato') afaga(regiao, .5); else if (alvo === 'fala') { if (f.fase === 'fala') { pulou = true; espera(); } else if (f.fase === 'espera') some(); } else if (alvo === 'pote') pote(); },
 
    arrasta(x, y) { if (!gesto || gesto.alvo !== 'saco' || !['chao', 'volta', 'mao'].includes(s.fase)) return; s.fase = 'mao'; s.x = Math.max(-108, Math.min(16, Math.round(x))); s.y = Math.max(-180, Math.min(14, Math.round(y))); s.virado = false; parado = t; if (s.x < -9 && s.x > -50 && s.y > -50 && s.y < 10) { gesto = null; largou(); } },
    esfrega(regiao, seg) { if (gesto && gesto.alvo === 'gato') afaga(regiao, seg, true); },
    solta() { const g = gesto; gesto = null; if (!g) return; parado = t; if (g.alvo === 'gato') avisa('solta', { fim: g.fim }); if (g.alvo === 'sache') sache(); if (g.alvo === 'saco') { if (s.fase === 'mao') volta(); else if (s.fase === 'chao') pote(); } if (g.bom && g.avisou && !parou && !e.fora && !chega && sentado() && !ato) { parou = true; diz('carinho_parou', 'desdem'); } else if (g.bom && !disse.carinho_bom && sentado() && !e.fora) { disse.carinho_bom = true; diz('carinho_bom', 'contente'); } guarda(); },
    passo(agoraT, relogio, chao = { x: 116, y: 246 }) {
      const dt = Math.min(100, Math.max(0, agoraT - t)); t = agoraT; if (relogio) base = relogio - t;
      andaCorpo(); andaLugar(); andaSaco(); andaFala(dt); pensa(); andaPede(); R.gasto(real());
      if (f.fase !== 'espera') pulou = false;
      return { quadro: quadro(), lugar: lugar(), pote: potinho, saco: { qual: qualSaco(), x: s.x, y: s.y }, graos: graos(), ...(S ? { sache: verSache(chao), molho } : {}), fala: f.fase === 'nada' ? null : { alt: f.fase === 'desce' ? f.alt ** 2 : 1 - (1 - f.alt) ** 2, chave: f.chave, frase: f.frase, fase: f.fase, letras: mostradas(), rosto: rosto() } };
    },
 
    chegou(peca) { parado = t; if (ato === 'sache') return; if (ato === 'sono') { ato = null; f.depois = null; } if (dormindo() && (casa.recado() || !cama && (peca === 'caixa' || peca === 'caminha'))) acorda(casa.recado() ? null : () => diz('acordou', 'sono')); },
    estado: () => ({ lugar: lugar(), cama: dormindo() ? cama : null, porDizer: !!aparte, ato, quer, pose: corpo.pose, k: corpo.k, fala: f.fase, cara: f.cara, frase: f.frase, saco: s.fase, pote: e.pote, sache: S ? S.fase : null, fome: S && !S.lambe && S.fase !== 'lambe' ? S.fome : Math.round(R.fome(real())), gasto: S && S.fase !== 'lambe' ? S.gasto : +R.gasto(real()).toFixed(1), fora: S && S.fase !== 'lambe' ? S.fora : e.fora, dormindo: !!dormindo() && !!chegou(), t,
 
      sonho: t - sonhou < 900, gosta: t < ronrona && t > 420 && !corpo.pose || gosta && !orelha && !e.fora && t - mao < (gesto && gesto.alvo === 'gato' ? 1500 : 350), mao: t - mao < 1500, orelha: !!orelha, bocado: corpo.pose === 'comer' ? bocado : 0, pulou, mia: !!miando(), pidao: olhoDePidao(), comFome: R.comFome(real()), inspira: !!corpo.pose && (t - corpo.desde) / 1000 >= .4 && ((t - corpo.desde) / 1000 - .4) % 4 < .12 }),
  };
  function largou() { s.virado = true; if (e.pote === 2) { volta(); s.virado = false; jaCheio(); } else vaiVirar(); }
  function jaCheio() { if (dormindo()) acorda(acordouPote); else if (sentado() && !ato) { if (f.fase !== 'nada') some(); serveRacao(); } }
  function pote() { if (s.fase !== 'chao' && s.fase !== 'volta') return; if (e.pote === 2) jaCheio(); else { s.virado = true; vaiVirar(); } }
  return api;
}
if (typeof module !== 'undefined') module.exports = { Jogo }; else raiz.Jogo = Jogo;
})(this);
