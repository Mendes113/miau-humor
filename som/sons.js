const VozDoGato = (() => {
  const base = typeof document === 'object' && document.currentScript ? new URL('arquivos/', document.currentScript.src).href : '';
  const V = {
    rajado: { arq: 'do-tigrinho', tom: 1, longa: 1.3, canto: .7, corte: 3600, pressa: .15 },
    laranja: { arq: 'fala-laranja', tom: 1, longa: 1.5, canto: .5, corte: 3000, pressa: .17 },
    preto: { arq: 'fala-preto', tom: 1, longa: 1.05, canto: .4, corte: 3000, pressa: .15 },
    siames: { arq: 'fala-siames', tom: 1, longa: 1.25, canto: .75, corte: 3900, pressa: .11 },
    tricolor: { arq: 'fala-tricolor', tom: 1, longa: .95, canto: .6, corte: 4000, pressa: .13 },
    cinza: { arq: 'fala-cinza', tom: 1, longa: 1.4, canto: .5, corte: 2700, pressa: .16 },
    'rajado-novo': { arq: 'fala-montado', tom: 1, longa: 1.15, canto: .7, corte: 3800, pressa: .14 },
    'rajado-velho': { arq: 'fala-montado', tom: .64, longa: .92, canto: .5, corte: 2800, pressa: .16 } };
  return { V, base, de: gato => V[gato] || V.rajado, arquivos: [...new Set(Object.values(V).map(v => v.arq))],
    daPagina: () => typeof window === 'object' && window.ATUAL ? [(V[window.ATUAL.voz] || V.rajado).arq] : [] };
})();
const Sons = (() => {
  const BASE = new URL('arquivos/', document.currentScript.src).href, CHAVE = 'pet-mudo'; 
  const SO_UM = [...VozDoGato.arquivos, 'voz', 'voz-tigrinho', 'musica', 'bocejo', 'respiracao', 'bote', 'acerto', 'erro', 'poeira', 'cadarco', 'mariposa', 'petisco', 'nivel', 'miado-curto-2', 'miado-forte-2', 'ronronar-mimo-2'], FOLGA = .25, CASA = .4;
  const VOLTA = { ronronar: [5.6, 6.6], 'ronronar-tigrinho': [6.4, 5.93], respiracao: [8, 8], manha: [14, 14], tarde: [10, 10], noite: [10, 10], musica: [160 / 3, 160 / 3] }; 
  const GRUPO = { get fala() { return VozDoGato.daPagina(); }, outros: ['ronronar-tigrinho', 'ronronar', 'miado', 'resmungo', 'bocejo', 'saco', 'racao', 'mastigar', 'respiracao', 'manha', 'tarde', 'noite', 'brisa', 'lampada', 'musica'] };
  const LETRA = .052, PONTO = .42, VIRGULA = .24, INICIO = .06; 
 
  const TOM = { rajado: [.87, 3900], laranja: [.84, 3600], preto: [.76, 2700], siames: [1.3, 7000], tricolor: [1.14, 5200], cinza: [.91, 3000],
    'rajado-novo': [1, 4300], 'rajado-velho': [.8, 3300] }; 
 
  const CARA = {
    normal: { casa: 0, dura: .125, cada: 1, passo: [0, 2, -1, 1, 3, 0, -2], fim: [0, -1, -3] },
    sono: { casa: 6, dura: .27, cada: 2, passo: [0, -1, 0, -2], fim: [0, -1, -3] },
    desdem: { casa: 12, dura: .085, cada: 1, passo: [0, 0, -1, 0, 1], fim: [0, 0, -4] },
    susto: { casa: 18, dura: .105, cada: 1, passo: [3, 0, 4, -1, 2, 5], fim: [1, 2, 3] },
    contente: { casa: 24, dura: .14, cada: 1, passo: [0, 1, 0, 2, 1], fim: [2, 4, 7] },
  };
  const PRESSA = { rajado: .15 }; 
  const do_ = (nome, gato) => gato === 'rajado' ? nome + '-tigrinho' : nome, corpo = gato => gato ? Math.sqrt((TOM[gato] || TOM.rajado)[0]) : 1;
  const dorme = ms => new Promise(r => setTimeout(r, ms)), guardados = {};
  const arquivo = (nome, jeito) => SO_UM.includes(nome) ? nome : nome + '-' + jeito;
  let vagas = 4; const vez = []; 
  async function busca(n) { if (vagas) vagas--; else await new Promise(r => vez.push(r)); try { return await tenta(n); } finally { if (vez.length) vez.shift()(); else vagas++; } }
  async function tenta(n) { for (let i = 0; ; i++) try { const r = await fetch((VozDoGato.arquivos.includes(n) ? VozDoGato.base : BASE) + n + '.m4a'); if (!r.ok) throw Error(n + ' ' + r.status); return await r.arrayBuffer(); } catch (e) { if (i === 2) throw e; await dorme(600 * 2 ** i); } }
  const baixa = n => guardados[n] ||= busca(n).catch(e => { delete guardados[n]; throw e; });

 
  function temposDe(frase) { const r = []; let s = INICIO; for (const c of frase) { r.push(s); s += '.?!'.includes(c) ? PONTO : ',;:'.includes(c) ? VIRGULA : LETRA; } return r; }
 
  function silabas(frase, tempos = temposDe(frase), minimo = .085) {
    const v = [...frase.normalize('NFC')], eh = c => !!c && /[aeiou]/i.test(c.normalize('NFD')[0]), letra = c => /\p{L}/u.test(c || ''), r = [];
    for (let i = 0; i < v.length; i++) {
      if (!eh(v[i]) || eh(v[i - 1])) continue; let a = i; if (letra(v[a - 1])) a--;
      let p = v.findIndex((c, k) => k > i && '.?!,;:'.includes(c)); if (p < 0) p = v.length - 1;
      const u = r.at(-1); if (u && tempos[a] - u.t < minimo && p === u.pausa) continue; r.push({ t: tempos[a], fecha: tempos[p], pausa: p, sobe: v[p] === '?' });
    }
    return r;
  }
 
  function partitura(frase, { gato = 'rajado', cara = 'normal', tempos } = {}) {
    const C = CARA[cara] || CARA.normal, { tom, longa, canto, pressa } = VozDoGato.de(gato), s = silabas(frase, tempos, pressa), r = []; let h = 7, antes = -1; for (const c of frase) h = h * 31 + c.charCodeAt(0) >>> 0;
    for (let i = 0, n = 0; i < s.length; n++) {
      let j = i + 1; while (j < i + C.cada && s[j]?.pausa === s[i].pausa) j++; 
      const resto = s.slice(j).filter(x => x.pausa === s[i].pausa).length / C.cada, fim = resto < 3 ? s[i].sobe ? [1, 2, 5][2 - Math.ceil(resto)] : C.fim[2 - Math.ceil(resto)] : 0, semi = (C.passo[(n + h) % C.passo.length] * (resto < 1 ? .4 : 1) + (fim || 0)) * canto;
      h = h * 1103515245 + 12345 >>> 0; let boca = (h >>> 16) % 6; if (boca === antes) boca = (boca + 1 + (h >>> 24) % 5) % 6; antes = boca; const rate = tom * 2 ** (semi / 12), prox = s[j]?.pausa === s[i].pausa ? s[j].t : s[i].fecha + .03;
      r.push({ t: s[i].t, casa: C.casa + boca, rate, dura: Math.max(.05, Math.min(C.dura * longa / rate, prox - s[i].t + .01)), forte: n && resto >= 1 ? .85 + .15 * ((h >>> 20) % 2) : 1 }); i = j;
    }
    return r;
  }

 
  function novo(ctx, jeito = 'b') {
    const prontos = {}, usa = n => prontos[n] ||= baixa(n).then(b => ctx.decodeAudioData(b.slice(0))).catch(e => { delete prontos[n]; throw e; });
    const saida = ctx.createGain(), fundo = ctx.createGain(); fundo.connect(saida); saida.connect(ctx.destination);
 
    const torneira = para => { const g = ctx.createGain(); g.connect(para); return g; }, cSons = torneira(saida), cVoz = torneira(saida), cMusica = torneira(fundo), cCorpo = torneira(fundo), pista = torneira(saida), DE = { sons: [cSons, cCorpo], voz: [cVoz], musica: [cMusica, pista] }, BOCA = ['miado', 'resmungo', 'bocejo', 'miado-curto-2', 'miado-forte-2'];
    const curtos = new Set(), voltas = {}, avisa = e => console.warn('som:', e.message); let falando = null;
 
    const inicio = b => { if (b.inicio === undefined) { const d = b.getChannelData(0); let i = 0; while (i < d.length && Math.abs(d[i]) < .002) i++; b.inicio = i === d.length ? 0 : Math.max(0, i / b.sampleRate - .003); } return b.inicio; };
    function solta(b, quando, { de = 0, dura, rate = 1, volume = 1, para = cSons } = {}) {
      const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = rate; s.connect(g).connect(para); g.gain.setValueAtTime(volume, quando);
      if (dura) { g.gain.setValueAtTime(volume, quando + Math.max(0, dura - .03)); g.gain.linearRampToValueAtTime(0, quando + dura); s.start(quando, de); s.stop(quando + dura + .01); } else s.start(quando, de);
      const eu = { para(t = ctx.currentTime) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .012); try { s.stop(t + .08); } catch {} } }; curtos.add(eu); s.onended = () => { curtos.delete(eu); g.disconnect(); }; return eu;
    }
    const eu = {
      ctx, get jeito() { return jeito; },
      set jeito(j) { if (j === jeito) return; jeito = j; for (const n in voltas) if (voltas[n].ligada && !SO_UM.includes(n)) { eu.volta(n, false); eu.volta(n, true, { volume: voltas[n].volume, gato: voltas[n].gato }); } },
      canal(nome, sim, ja) { for (const g of DE[nome] || []) if (ja) g.gain.value = sim ? 1 : 0; else g.gain.setTargetAtTime(sim ? 1 : 0, ctx.currentTime, .03); },
      saida, pista, carrega: (nomes = [...GRUPO.fala, ...GRUPO.outros], j = jeito) => Promise.all(nomes.map(n => usa(arquivo(n, j)))),
      toca(nome, { em = ctx.currentTime, volume = 1, atraso = .4, gato = 'rajado' } = {}) { 
        let tocando = null, desistiu = false;
        const feito = usa(arquivo(nome, jeito)).then(b => { const t = Math.max(em, ctx.currentTime); if (!desistiu && t - em < atraso) tocando = solta(b, t, { de: inicio(b), volume, para: BOCA.includes(nome) ? cVoz : cSons, rate: ['miado', 'resmungo', 'bocejo'].includes(nome) ? corpo(gato) : 1 }); }).catch(avisa);
        return { feito, para(t) { desistiu = true; tocando?.para(t); } };
      },
 
      fala(frase, { gato = 'rajado', cara = 'normal', tempos, entra = 0, em = ctx.currentTime, volume = 1 } = {}) {
        falando?.para(em); let fila = [], corte = Infinity; const t0 = em + entra, notas = partitura(frase, { gato, cara, tempos }), fim = t0 + (notas.length ? notas.at(-1).t + notas.at(-1).dura : 0), f = ctx.createBiquadFilter();
        f.type = 'lowpass'; f.Q.value = .4; f.frequency.value = VozDoGato.de(gato).corte; f.connect(cVoz);
        const esta = { fim, feito: usa(VozDoGato.de(gato).arq).then(b => {
          const zero = inicio(b), ate = Math.min(fim, corte);
          for (const n of notas) { const t = t0 + n.t; if (t >= ctx.currentTime - .02 && t < corte) fila.push([t + n.dura, solta(b, Math.max(t, ctx.currentTime), { de: zero + n.casa * CASA, dura: n.dura, rate: n.rate, volume: n.forte * volume, para: f })]); }
          if (fila.length) { const a = Math.max(t0, ctx.currentTime); fundo.gain.cancelScheduledValues(a); fundo.gain.setTargetAtTime(.5, a, .1); fundo.gain.setTargetAtTime(1, Math.max(a, ate + .25), .45); } 
        }).catch(avisa), para(t = ctx.currentTime) { corte = t; for (const [f, s] of fila) if (f > t) s.para(t); if (falando === esta) falando = null; if (fila.length && fim > t) { fundo.gain.cancelScheduledValues(t); fundo.gain.setTargetAtTime(1, t, .3); } } };
        return falando = esta;
      },
      volta(nome, sim, { em = ctx.currentTime, gato = 'rajado', volume = 1, entra = .5, sai = .5, arq, dura, antes } = {}) { 
 
        const v = voltas[nome] ||= { ligada: false }; if (v.ligada === sim) return; v.ligada = sim; if (sim) { v.volume = volume; v.gato = gato; }
        if (!sim) { v.apaga?.(em, sai); v.apaga = null; return; }
        const j = jeito, qual = nome === 'ronronar' ? do_(nome, gato) : nome, vez = v.vez = {}; let s, g, abre = null, fimEm = null;
        v.apaga = (t, d) => { fimEm = [t, d]; if (g) { t = Math.max(t, ctx.currentTime); for (const [f, h] of abre ? [[s, g], abre] : [[s, g]]) { h.gain.cancelScheduledValues(t); h.gain.setTargetAtTime(0, t, d / 4); f.stop(t + d * 1.8); } } };
        const apaga = v.apaga;
        return Promise.all([usa(arq || arquivo(qual, j)), antes && Promise.race([usa(antes.nome), dorme(300)]).catch(() => null)]).then(([b, c]) => {
          if (fimEm && fimEm[0] <= ctx.currentTime) return; const t = Math.max(em, ctx.currentTime); s = ctx.createBufferSource(); g = ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = FOLGA; s.loopEnd = FOLGA + (dura || VOLTA[qual][+(j === 'b')]);
          const para = nome === 'musica' ? cMusica : nome === 'ronronar' || nome === 'respiracao' ? cCorpo : cSons, t1 = t + (c ? antes.ate : 0); g.gain.setValueAtTime(0, t); g.gain.setTargetAtTime(volume, t1, (c && antes.entra || entra) / 4); s.connect(g).connect(para); s.start(t1, FOLGA);
          if (c) { const f = ctx.createBufferSource(), h = ctx.createGain(); f.buffer = c; h.gain.setValueAtTime(antes.volume, t); f.connect(h).connect(para); f.start(t); f.onended = () => h.disconnect(); abre = [f, h]; }
          s.onended = () => g.disconnect(); if (fimEm) apaga(...fimEm);
        }).catch(e => { avisa(e); if (v.vez === vez) v.ligada = false; });
      },
      ronrona(sim, o) { return eu.volta('ronronar', sim, { entra: .7, sai: .7, ...o }); },
      respira(sim, o) { return eu.volta('respiracao', sim, { entra: 1.5, sai: 1, ...o }); },
      musica(sim, o) { return eu.volta('musica', sim, { entra: 2, sai: 1.5, ...o }); },
      quarto(hora, o) { 
        const h = hora === null ? null : (hora % 24 + 24) % 24, qual = h === null ? null : h >= 5.5 && h < 11.5 ? 'manha' : h >= 11.5 && h < 18.8 ? 'tarde' : 'noite'; const r = [];
        for (const n of ['manha', 'tarde', 'noite']) if (!!voltas[n]?.ligada !== (n === qual)) r.push(eu.volta(n, n === qual, { entra: 4, sai: 4, ...o })); return Promise.all(r);
      },
      cala({ voltas: tambem = false } = {}) { falando?.para(); for (const s of [...curtos]) s.para(); if (tambem) for (const n in voltas) eu.volta(n, false, { sai: .15 }); },
    };
    return eu;
  }

 
  let motor = null, jeito = 'b', calado = false; const quer = {}; 
  try { calado = localStorage.getItem(CHAVE) === '1'; } catch {}
  const canais = { musica: true, sons: true, voz: true }, CANAIS = 'pet-som'; try { const g = JSON.parse(localStorage.getItem(CANAIS)); for (const k in canais) if (g && g[k] === false) canais[k] = false; } catch {}
  const AVISOS = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
  function liga() {
    const A = window.AudioContext || window.webkitAudioContext; if (!A || document.hidden) return;
    if (!motor) { motor = novo(new A({ latencyHint: 'interactive' }), jeito); motor.saida.gain.value = calado ? 0 : 1; for (const k in canais) motor.canal(k, canais[k], true); motor.carrega().catch(() => {}); if (extras.size) motor.carrega([...extras]).catch(() => {}); for (const k in quer) motor[k.split(' ')[0]](...quer[k]); }
    if (motor.ctx.state !== 'running') motor.ctx.resume().catch(() => {});
  }
  for (const a of AVISOS) addEventListener(a, liga, { capture: true, passive: true }); 
  const adianta = () => { for (const n of [...GRUPO.fala, ...GRUPO.outros]) baixa(arquivo(n, jeito)).catch(() => {}); }; 
  const extras = new Set(); 
  if (document.readyState === 'complete') adianta(); else addEventListener('load', adianta);
  const some = () => { if (motor) { motor.cala(); motor.ctx.suspend().catch(() => {}); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) some(); else motor?.ctx.resume().catch(() => {}); }); addEventListener('pagehide', some);
  const NADA = { para() {}, feito: Promise.resolve() }, volta = k => (...a) => { if (motor) return motor[k](...a); quer[k] = a; };
  return {
    get jeito() { return jeito; }, set jeito(j) { jeito = j === 'a' ? 'a' : 'b'; if (motor) { motor.jeito = jeito; motor.carrega().catch(() => {}); } },
    get ligado() { return motor?.ctx.state === 'running'; }, get motor() { return motor; }, liga, novo, silabas, partitura, temposDe,
    toca: (...a) => motor && !document.hidden ? motor.toca(...a) : NADA, fala: (...a) => motor && !document.hidden ? motor.fala(...a) : NADA,
    adianta(nomes) { for (const n of nomes) { extras.add(n); baixa(arquivo(n, jeito)).catch(() => {}); } motor?.carrega(nomes).catch(() => {}); },
    ronrona: volta('ronrona'), respira: volta('respira'), musica: volta('musica'), volta: (n, ...a) => { if (motor) return motor.volta(n, ...a); quer['volta ' + n] = [n, ...a]; }, quarto: volta('quarto'), cala: o => motor?.cala(o),
 
    canal(nome, sim) { if (sim !== undefined && nome in canais) { canais[nome] = !!sim; try { localStorage.setItem(CANAIS, JSON.stringify(canais)); } catch {} motor?.canal(nome, !!sim); } return canais[nome]; },
    mudo(sim) { if (sim === false && !Object.values(canais).some(Boolean)) for (const k in canais) this.canal(k, true); if (sim !== undefined) { calado = !!sim; try { localStorage.setItem(CHAVE, calado ? '1' : '0'); } catch {} if (motor) motor.saida.gain.setTargetAtTime(calado ? 0 : 1, motor.ctx.currentTime, .03); } return calado; },
  };
})();
