/* =====================================================================
   3c. FIXAÇÕES — o contato entre as peças acha o par; a TABELA DE JUNÇÕES (dados/juncoes.json, item 86)
   decide a ferragem, as posições, se a peça atravessada é furada e o que fazer quando a entrada está tapada.
   Contatos: face-topo (a face de A encosta no topo de B: a ferragem atravessa A e entra em B), face-face, topo-topo.
   Cada item: { tipo, p:[x,y,z] entrada, dir:[x,y,z], comp, d, dono, atravessa?, furar?, regra }
   Item 88 (face-visivel.js): face? (situação da face de entrada), cab? (escareado/rebaixo), tampa? (tapa-furo), furos? (das duas peças, no minifix e na cavilha).
   ===================================================================== */
// a regra combina com a peça? (papel, cat, naoCat, id = fim do nome, juncaoLateral)
const juncaoCombina = (filtro, pc) => !filtro || ((!filtro.papel || filtro.papel.includes(pc.papel)) && (!filtro.cat || filtro.cat.includes(pc.cat))
  && (!filtro.naoCat || !filtro.naoCat.includes(pc.cat)) && (!filtro.id || pc.id.endsWith(filtro.id)) && (!filtro.juncaoLateral || !!pc.juncaoLateral));
const regraJuncao = (contato, A, B) => JUNCOES.regras.find(r => r.contato === contato && juncaoCombina(r.a, A) && juncaoCombina(r.b, B) && (!r.umaVez || A.id < B.id)) || null;
// ORDEM DE MONTAGEM: [posição da função na tabela, posição na lista de peças]; função fora da tabela = antes de tudo
function chaveMontagem(pecas) {
  const idx = new Map(pecas.map((q, i) => [q, i]));
  return q => [JUNCOES.ordemMontagem.indexOf(q.papel), idx.get(q) ?? 0];
}
const antesDe = (k1, k2) => k1[0] < k2[0] || (k1[0] === k2[0] && k1[1] < k2[1]);

function calcularFixacoes(pecas) {
  const F = [], ext = pc => [0,1,2].map(i => pc.box[2*i+1] - pc.box[2*i]);
  const fino = pc => { const e = ext(pc); return e.indexOf(Math.min(...e)); };
  const P = pecas.filter(pc => pc.lista && ['caixa','gaveta','enchimento','fundo','frente'].includes(pc.cat) && pc.box);
  const linha = (a, b, margem, passo) => { const L = b - a, m = Math.min(margem, L*0.25); if (L < 60) return [(a+b)/2];
    const n = Math.max(2, Math.ceil((L - 2*m)/(passo || 1e9)) + 1); return Array.from({ length:n }, (_, i) => a + m + (L - 2*m)*i/(n-1)); };
  const add = (tipo, p, dir, comp, d, dono, extra) => F.push({ tipo, p, dir, comp, d, dono, ...extra });
  const chave = chaveMontagem(pecas), solidas = pecas.filter(q => q.lista && q.box);
  // ENTRADA TAPADA: a face por onde a ferragem entra está coberta por uma peça montada antes da ligação
  const tapada = (p, dir, A, B) => { const fora = p.map((v, i) => v - dir[i] * 0.5), kJ = antesDe(chave(A), chave(B)) ? chave(B) : chave(A);
    return solidas.find(C => C !== A && C !== B && [0,1,2].every(i => fora[i] > C.box[2*i] - 0.01 && fora[i] < C.box[2*i+1] + 0.01) && antesDe(chave(C), kJ)) || null; };
  for (const A of P) for (const B of P) {
    if (A === B) continue;
    for (let ax = 0; ax < 3; ax++) {
      const lado = Math.abs(A.box[2*ax+1] - B.box[2*ax]) < 0.6 ? 1 : Math.abs(A.box[2*ax] - B.box[2*ax+1]) < 0.6 ? -1 : 0;
      if (!lado) continue;
      const o = [0,1,2].filter(i => i !== ax), ov = {};
      o.forEach(i => ov[i] = [Math.max(A.box[2*i], B.box[2*i]), Math.min(A.box[2*i+1], B.box[2*i+1])]);
      if (o.some(i => ov[i][1] - ov[i][0] < 1)) continue;
      const fA = fino(A), fB = fino(B), dir = [0,0,0]; dir[ax] = lado;
      const contato = fA === ax && fB !== ax ? 'face-topo' : fA === ax && fB === ax ? 'face-face' : fA !== ax && fB !== ax ? 'topo-topo' : null;
      const rg = contato && regraJuncao(contato, A, B); if (!rg || !rg.ferragem) continue;
      const xEntrada = lado === 1 ? A.box[2*ax] : A.box[2*ax+1], xContato = lado === 1 ? A.box[2*ax+1] : A.box[2*ax];
      const pt = (vAx, vals) => { const q = [0,0,0]; q[ax] = vAx; o.forEach(i => q[i] = vals[i]); return q; };
      const { ref, comp, d } = rg.ferragem, xPonto = rg.ponto === 'contato' ? xContato - lado*15 : xEntrada;
      if (rg.grade) {   // face com face: grade nas duas direções da face
        const [i, j] = o;
        for (const u of linha(ov[i][0], ov[i][1], rg.grade.u.margem, rg.grade.u.passo)) for (const v of linha(ov[j][0], ov[j][1], rg.grade.v.margem, rg.grade.v.passo))
          add(ref, pt(xPonto, { [i]:u, [j]:v }), dir, comp, d, B.id, { regra:rg.nome });
        continue;
      }
      // uma linha ao longo da direção que não é a espessura (de B no face-topo, de A no topo-topo), no meio da espessura
      const fE = contato === 'topo-topo' ? fA : fB, q = o.find(i => i !== fE), meio = (ov[fE][0] + ov[fE][1]) / 2;
      // dois parafusos atravessando a mesma peça no mesmo ponto (ex.: base furada para a divisória em cima e para o rodapé embaixo)
      // se cruzariam dentro dela: o segundo anda 30 mm para dentro da sua linha (item 92)
      const ocupado = v => F.some(f => f.atravessa === A.id && Math.abs(f.p[q] - v) < 10 && Math.abs(f.p[fE] - meio) < 10);
      const trocar = [];   // face aparente com minifix ou cavilha: a linha toda é refeita depois (item 88)
      const livre = v => !ocupado(v) && !(rg.ponto === 'entrada' && tapada(pt(xPonto, { [q]:v, [fE]:meio }), dir, A, B));
      for (const v0 of linha(ov[q][0], ov[q][1], rg.linha.margem, rg.linha.passo)) {
        let v = v0;
        if (rg.furar && ocupado(v)) { const p2 = v0 + (v0 < (ov[q][0] + ov[q][1]) / 2 ? 30 : -30); if (p2 > ov[q][0] + 10 && p2 < ov[q][1] - 10 && !ocupado(p2)) v = p2; }
        if (rg.ponto === 'entrada' && tapada(pt(xPonto, { [q]:v, [fE]:meio }), dir, A, B)) {
          // entrada tapada (item 86): anda pela linha, de 10 em 10 mm, até um ponto livre; se não houver, a ferragem da regra para esse caso
          const cand = []; for (let k = 10; k < ov[q][1] - ov[q][0]; k += 10) cand.push(v - k, v + k);
          const v2 = cand.find(c => c > ov[q][0] + 10 && c < ov[q][1] - 10 && livre(c));
          if (v2 !== undefined) v = v2;
          else if (rg.seCoberta) { const s = rg.seCoberta; add(s.ref, pt(xContato - lado*15, { [q]:v, [fE]:meio }), dir, s.comp, s.d, B.id, { regra:rg.nome, noLugarDe:ref, atravessa:A.id }); continue; }
        }
        const p = pt(xPonto, { [q]:v, [fE]:meio });
        if (!rg.furar) { add(ref, p, dir, comp, d, B.id, { regra:rg.nome }); continue; }
        // FACE VISÍVEL (item 88): parafuso que entra por face aparente segue a opção do móvel
        const face = situacaoDaFace(A, p, dir, pecas), trat = tratamentoDaCabeca(A, face), extra = { regra:rg.nome, atravessa:A.id, furar:true, ...(face ? { face } : {}) };
        if (trat?.troca) { trocar.push({ v, p, extra, tipo:trat.troca }); continue; }
        if (!trat?.cab) { add(ref, p, dir, comp, d, B.id, extra); continue; }
        const prof = fundoDaCabeca(trat.cab, A), rebaixo = trat.cab.tipo === 'rebaixo' ? prof : 0;   // no rebaixo a cabeça desce; no escareado fica rente
        add(ref, p.map((x, i) => x + dir[i]*rebaixo), dir, comp, d, B.id, { ...extra, cab:{ tipo:trat.cab.tipo, d:trat.cab.d, prof } });
        add(trat.tampa.ref, p, dir.map(x => -x), trat.tampa.esp, trat.tampa.d, A.id, { tampa:true, regra:rg.nome });
      }
      if (trocar.length) {
        const r = juncaoEscondida(trocar[0].tipo, { A, B, dir, ax, fE, q, meio, lim:ov[q], vs:trocar.map(x => x.v), xContato, regra:rg.nome, face:'aparente' }, F, solidas);
        F.push(...r.novas);
        trocar.filter(x => r.semLugar.includes(x.v)).forEach(x => add(ref, x.p, dir, comp, d, B.id, { ...x.extra, semLugar:true }));
      }
    }
  }
  // parafusos de parede nas travessas
  for (const pc of pecas.filter(pc => pc.papel === 'travessa-fixacao')) for (const f of (pc.des?.furos || []).filter(f => f.tipo === 'parede'))
    add(f.ref || 'paraf-50x60-bucha', [pc.box[0] + f.x, pc.box[2] + f.y, pc.box[5]], [0,0,-1], 60 + pc.box[5] - pc.box[4], 5, pc.id);
  // pinos das prateleiras soltas (4 por prateleira, nas paredes do vão); o modelo do suporte vem do tipo da prateleira (item 19)
  for (const pc of pecas.filter(pc => pc.papel === 'prateleira')) {
    const [x0,x1,y0,,z0,z1] = pc.box, f = pc.folga ?? R.folgaPrat, tipo = MODELOS_PRAT[pc.apoio]?.suporte || 'pino-5';
    for (const [x, dx] of [[x0 - f, 1], [x1 + f, -1]]) for (const z of [z0 + 40, z1 - 40]) add(tipo, [x - dx*8, y0 - 3, z], [dx,0,0], 18, 5, pc.id);
  }
  return F;
}
