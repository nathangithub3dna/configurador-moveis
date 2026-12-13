// 13/12/2026: frente sobreposta com perfil G. A parede de trás do U fica atrás da frente; se a frente encostasse na caixa,
// essa parede entraria nas laterais e no topo. Na peça real a frente fecha afastada da caixa pela espessura dessa parede:
// a frente, o perfil e tudo o que anda com ela (caixa da gaveta) vão para a frente por paredePerfil (regras.js).
function afastarFrentesComPerfil(ctx) {
  const { pecas, zFr, A } = ctx; let afastou = false;
  for (const pf of pecas.filter(q => q.forma?.modelo === 'perfil' && q.expPai)) {
    const frente = pecas.find(q => q.id === pf.expPai);
    if (!frente || Math.abs(frente.box[4] - zFr) > 0.01) continue;   // só frente encostada na caixa (correr, embutida e gaveta interna não encostam)
    const px = Object.values(PUXADORES).find(p => p.ref === pf.ref), dz = paredePerfil(px, frente.box[5] - frente.box[4]);
    for (const q of pecas) if (q.id === frente.id || q.expPai === frente.id) { q.box[4] += dz; q.box[5] += dz; }
    afastou = true;
  }
  if (afastou) A.push('Perfil G: a parede de trás do perfil fica entre a frente e a caixa, então a frente fecha afastada da caixa por essa parede (≈1,25 mm; regular na corrediça ou dobradiça). [Suposição: largura externa 20,5 do Rometal RM-086]');
}
