/* CONFERÊNCIA FUROS × PARAFUSOS (item 85j) — roda depois da furação.
   Todo parafuso de montagem (4 × 50) que atravessa uma peça furada (lateral; topo/base passantes) precisa de um furo
   na folha dessa peça, e todo furo de montagem precisa de um parafuso no 3D e nas compras. Divergência vira erro:
   peça furada errada não se conserta na obra. */

function furosMontagem3D(pc) {
  const bx = pc.box, fs = (pc.des?.furos || []).filter(f => f.tipo === 'montagem');
  if (pc.papel === 'lateral') { const esq = pc.lado === 'esq';
    return fs.map(f => ({ p:[esq ? bx[0] : bx[1], f.y + bx[2], esq ? bx[5] - f.x : f.x + bx[4]], eixo:0 })); }
  if (pc.papel === 'topo') return fs.map(f => ({ p:[bx[0] + f.x, bx[3], bx[5] - f.y], eixo:1 }));
  if (pc.papel === 'base') return fs.map(f => ({ p:[bx[0] + f.x, bx[2], bx[5] - f.y], eixo:1 }));
  return fs.map(() => null);   // furo de montagem numa peça que a conferência não sabe ler
}

function conferirFurosParafusos(ctx) {
  const { c, pecas, E } = ctx;
  if (!c.furarLaterais) return;
  const furadas = pecas.filter(q => q.box && (q.des?.furos || []).some(f => f.tipo === 'montagem'));
  const furos = furadas.flatMap(q => furosMontagem3D(q).map(h => h && { ...h, peca:q }));
  const parafs = calcularFixacoes(pecas).filter(f => f.tipo === 'paraf-40x50');
  // furo passante: vale o ponto na face da peça (o parafuso pode entrar por qualquer lado)
  const bate = (f, h) => f.dir[h.eixo] !== 0 && [0,1,2].every(i => i === h.eixo || Math.abs(f.p[i] - h.p[i]) < 1);
  const dentro = (p, bx) => [0,1,2].every(i => p[i] >= bx[2*i] - 0.01 && p[i] <= bx[2*i+1] + 0.01);
  // peças que a furação fura: laterais sempre; topo e base quando passam por cima/baixo das laterais
  const furavel = q => q.papel === 'lateral' || (['topo','base'].includes(q.papel) && furadas.includes(q));
  const semParafuso = furos.filter(h => !h || !parafs.some(f => bate(f, h)));
  const semFuro = parafs.filter(f => { const ent = pecas.find(q => q.lista && q.box && dentro(f.p.map((v, i) => v + f.dir[i] * 0.5), q.box));
    return ent && furavel(ent) && !furos.some(h => h && h.peca === ent && bate(f, h)); });
  const nomes = l => [...new Set(l)].slice(0, 4).join(', ');
  if (semParafuso.length) E.push(`Furação diverge das fixações: ${semParafuso.length} furo(s) de montagem sem parafuso (${nomes(semParafuso.map(h => h?.peca.nome || 'peça desconhecida'))}). Não fabricar: avise o Claude.`);
  if (semFuro.length) E.push(`Furação diverge das fixações: ${semFuro.length} parafuso(s) sem furo na folha (${nomes(semFuro.map(f => pecas.find(q => q.id === f.dono)?.nome || f.dono))}). Não fabricar: avise o Claude.`);
}
