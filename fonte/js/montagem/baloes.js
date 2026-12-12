/* MONTAGEM (item 84) — parte 2: BALÕES.
   Um círculo numerado por item da lista de peças (o mesmo Nº da capa), ligado por uma linha à peça na vista explodida.
   Recebe a função de projeção da perspectiva; não sabe nada de passos nem da folha. */
const BALAO = { raio: 3.4, distancia: 16, minimo: 8, letra: 3.2 };
function desenharBaloes(out, itens, pecasExplodidas, proj, centroTela) {
  const porId = new Map(pecasExplodidas.map(q => [q.id, q])), usados = [];
  itens.forEach((it, i) => {
    const q = (it.ids || [it.pc.id]).map(id => porId.get(id)).find(Boolean); if (!q) return;
    const [x0, x1, y0, y1, z0, z1] = q.box, [px, py] = proj((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    let vx = px - centroTela[0], vy = py - centroTela[1], m = Math.hypot(vx, vy) || 1; vx /= m; vy /= m;
    let bx = px + vx * BALAO.distancia, by = py + vy * BALAO.distancia;
    // afasta enquanto encostar em outro balão
    for (let k = 0; k < 12 && usados.some(([ux, uy]) => Math.hypot(ux - bx, uy - by) < BALAO.minimo); k++) { bx += vx * 5 - vy * 3; by += vy * 5 + vx * 3; }
    usados.push([bx, by]);
    out.push(`<line x1="${px.toFixed(2)}" y1="${py.toFixed(2)}" x2="${bx.toFixed(2)}" y2="${by.toFixed(2)}" stroke="#000" stroke-width="0.2"/>`,
      `<circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="0.6" fill="#000"/>`,
      `<circle cx="${bx.toFixed(2)}" cy="${by.toFixed(2)}" r="${BALAO.raio}" fill="#fff" stroke="#000" stroke-width="0.3"/>`,
      `<text x="${bx.toFixed(2)}" y="${(by + BALAO.letra * 0.36).toFixed(2)}" font-size="${BALAO.letra}" font-family="Helvetica, Arial, sans-serif" font-weight="bold" text-anchor="middle">${i + 1}</text>`);
  });
}
