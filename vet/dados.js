const PATACASA = hoje => { 
  const anda = s => { const [d, m, a] = s.split('/').map(Number), n = new Date(Date.UTC(a, m - 1, d) + (hoje * 864e5 - Date.UTC(2026, 11, 22))), p = x => String(x).padStart(2, '0'); return `${p(n.getUTCDate())}/${p(n.getUTCMonth() + 1)}/${n.getUTCFullYear()}`; };
  const at = (id, tipo, data, peso, mais = {}) => ({ id: 'atd-exemplo-' + id, tipo, data: anda(data), peso, resumo: 'enviado', ...mais }), v = (nome, reforco) => ({ nome, reforco: anda(reforco) }), volta = data => ({ data: anda(data).slice(0, 5), marcado: true }); 
  const VET = { nome: 'Dra. Clara Nogueira' }, pets = [
    { id: 'rajado', nome: 'Tigrinho', especie: 'Gato', atendimentos: [
      at('r4', 'Vacina', '10/08/2026', '4,6 kg', { vacinas: [v('V4 felina', '10/08/2027')] }), at('r3', 'Vacina', '12/03/2026', '4,7 kg', { vacinas: [v('Antirrábica', '12/03/2027')] }), at('r2', 'Consulta', '15/09/2025', '4,6 kg'), at('r1', 'Consulta', '20/03/2025', '4,5 kg')] },
    { id: 'laranja', nome: 'Laranja', especie: 'Gato', atendimentos: [
      at('l4', 'Consulta', '03/11/2026', '6,2 kg'), at('l3', 'Vacina', '18/05/2026', '6,1 kg', { vacinas: [v('Antirrábica', '18/05/2027'), v('V4 felina', '18/05/2027')] }), at('l2', 'Consulta', '10/12/2025', '6,3 kg'), at('l1', 'Vacina', '16/05/2025', '6,0 kg', { vacinas: [v('Antirrábica', '16/05/2026')] })] },
    { id: 'preto', nome: 'Preto', especie: 'Gato', atendimentos: [
      at('p4', 'Vacina', '27/09/2026', '4,2 kg', { vacinas: [v('Antirrábica', '27/09/2027')] }), at('p3', 'Vacina', '05/02/2026', '4,2 kg', { vacinas: [v('V4 felina', '05/02/2027')] }), at('p2', 'Consulta', '22/07/2025', '4,1 kg'), at('p1', 'Vacina', '04/02/2025', '4,0 kg', { vacinas: [v('V4 felina', '04/02/2026')] })] },
    { id: 'siames', nome: 'Siamês', especie: 'Gato', atendimentos: [
      at('s4', 'Consulta', '30/11/2026', '3,9 kg', { retorno: volta('20/01/2027') }), at('s3', 'Vacina', '14/06/2026', '4,0 kg', { vacinas: [v('V5 felina', '14/06/2027')] }), at('s2', 'Vacina', '02/04/2026', '3,9 kg', { vacinas: [v('Antirrábica', '02/04/2027')] }), at('s1', 'Consulta', '19/10/2025', '3,8 kg')] },
    { id: 'tricolor', nome: 'Tricolor', especie: 'Gato', atendimentos: [
      at('t4', 'Vacina', '21/10/2026', '3,5 kg', { vacinas: [v('V4 felina', '21/10/2027')] }), at('t3', 'Vacina', '28/02/2026', '3,4 kg', { vacinas: [v('Antirrábica', '28/02/2027')] }), at('t2', 'Consulta', '09/09/2025', '3,4 kg'), at('t1', 'Consulta', '11/01/2025', '3,2 kg')] },
    { id: 'cinza', nome: 'Cinza', especie: 'Gato', atendimentos: [
      at('c4', 'Vacina', '06/12/2026', '5,4 kg', { vacinas: [v('FeLV', '06/12/2027')] }), at('c3', 'Vacina', '17/07/2026', '5,3 kg', { vacinas: [v('Antirrábica', '17/07/2027'), v('V4 felina', '17/07/2027')] }), at('c2', 'Consulta', '25/03/2026', '5,5 kg'), at('c1', 'Consulta', '08/08/2025', '5,2 kg')] },
  ];
  return { VET, pets };
};
if (typeof module !== 'undefined') module.exports = PATACASA;
