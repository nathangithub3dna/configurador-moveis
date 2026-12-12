/* MONTAGEM (item 84) — parte 1: VISTA EXPLODIDA.
   Afasta cada peça do centro do móvel para mostrar como elas se encaixam. Só geometria: recebe peças com box
   [x0,x1,y0,y1,z0,z1] em mm e devolve cópias com a box deslocada. Desenho, balões e passos ficam nas outras partes. */
const EXPLODIR = {
  minimo: 0.22,         // afastamento mínimo de cada peça, na direção da espessura dela (fração da maior medida do móvel)
  fator: 0.6,           // além do mínimo: fração da distância entre o centro da peça e o do móvel
  gavetaFrente: 1.0,    // a gaveta inteira sai para a frente (fração da profundidade do móvel)
  gavetaMinimo: 0.10,   // afastamento das peças da gaveta entre si (fração da maior medida do móvel)
  frenteGaveta: 0.6,    // a frente da gaveta sai mais um pouco, para não cobrir a frente interna
};
const ehDaGaveta = q => /^gaveta-\d+-/.test(q.id) || /-gaveta$/.test(q.papel || '');
// limites e centro de um grupo de peças
function caixaDe(pecas) {
  const lim = i => [Math.min(...pecas.map(q => q.box[i * 2])), Math.max(...pecas.map(q => q.box[i * 2 + 1]))];
  const L = [0, 1, 2].map(lim); return { L, C: L.map(([a, b]) => (a + b) / 2), maior: Math.max(...L.map(([a, b]) => b - a)) };
}
// a peça anda só na direção da própria espessura (o eixo em que ela é fina), para longe do centro do grupo
function afastar(q, C, minimo, fator) {
  const [x0, x1, y0, y1, z0, z1] = q.box, tam = [x1 - x0, y1 - y0, z1 - z0], c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
  const eixo = tam.indexOf(Math.min(...tam)), dist = c[eixo] - C[eixo], sinal = Math.abs(dist) < 1 ? (eixo === 2 ? -1 : 1) : Math.sign(dist);
  const d = [0, 0, 0]; d[eixo] = sinal * (minimo + Math.abs(dist) * fator); return d;
}
function mover(q, d) { const [x0, x1, y0, y1, z0, z1] = q.box; return { ...q, box: [x0 + d[0], x1 + d[0], y0 + d[1], y1 + d[1], z0 + d[2], z1 + d[2]] }; }
function explodirPecas(pecas) {
  const bs = pecas.filter(q => q.box && q.cat !== 'ferragem');
  if (!bs.length) return [];
  const M = caixaDe(bs), P = M.L[2][1] - M.L[2][0];
  const gav = bs.filter(ehDaGaveta), G = gav.length ? caixaDe(gav) : null;
  return bs.map(q => {
    if (!ehDaGaveta(q)) return mover(q, afastar(q, M.C, M.maior * EXPLODIR.minimo, EXPLODIR.fator));
    // gaveta: as peças se afastam entre si e o conjunto sai para a frente
    const d = afastar(q, G.C, M.maior * EXPLODIR.gavetaMinimo, 0.3); d[2] += P * EXPLODIR.gavetaFrente + (q.papel === 'frente-gaveta' ? P * EXPLODIR.frenteGaveta : 0);
    return mover(q, d);
  });
}
