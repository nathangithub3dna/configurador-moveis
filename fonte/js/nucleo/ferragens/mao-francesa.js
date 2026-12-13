/* MÃO-FRANCESA (pedido do Nathan 13/12) — móvel suspenso: 2 metálicas, uma em cada ponta, presas na parede embaixo do móvel,
   com o braço de cima indo até o meio da profundidade e o reforço a 50° (dados em dados/fixacao-parede.json, maoFrancesa).
   É ferragem comprada: vai para a compra e para o 3D (forma 'mao-francesa'), não para a lista de corte. */
function fazerMaoFrancesa(ctx) {
  const { c, pecas, ferr, A, P, xa, xb } = ctx, M = FIXACAO_PAREDE.maoFrancesa;
  if (!moduloSuspenso(c) || (c.fixacaoParede || {}).maoFrancesa !== 'metalica' || ctx.contrato.finalizar === false) return;
  const alcance = P / 2, queda = alcance * Math.tan(M.angulo * Math.PI / 180), b = M.barra;
  const y0 = Math.min(...pecas.filter(q => q.lista && q.box && q.cat !== 'ferragem').map(q => q.box[2]));
  [['esq', xa + M.recuoPonta], ['dir', xb - M.recuoPonta]].forEach(([lado, x], i) =>
    ferr({ id:`mao-francesa-${i + 1}`, nome:`Mão-francesa ${lado === 'esq' ? 'esquerda' : 'direita'}`, ref:'mao-francesa-metalica',
      box:[x - b/2, x + b/2, y0 - queda, y0, 0, alcance], forma:{ tipo:'mao-francesa', barra:b } }));
  ctx.maoFrancesa = { queda, alcance, angulo:M.angulo };
  A.push(`Mão-francesa: 2 metálicas, braço de ${fmt(alcance)} mm (meio da profundidade), reforço a ${M.angulo}° da horizontal [Suposição: ângulo medido da horizontal]; descem ${fmt(queda)} mm abaixo do móvel. ` +
    'A conta da fixação na parede ainda não conta com elas (item 90): o resultado fica a favor da segurança.');
}
