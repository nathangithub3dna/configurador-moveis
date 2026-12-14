/* CONFERÊNCIA FUROS × PARAFUSOS (item 85j) — roda depois da furação.
   Toda ligação que a tabela de junções manda furar (item 86) precisa de um furo na folha da peça atravessada, e todo furo de montagem precisa de um parafuso no 3D e nas compras. Divergência vira erro:
   peça furada errada não se conserta na obra. */

// furo da folha de volta ao 3D (pontoDaFolha, a mesma regra da furação); eixo = espessura da peça
function furosMontagem3D(pc) {
  const e = [0,1,2].map(i => pc.box[2*i+1] - pc.box[2*i]), eixo = e.indexOf(Math.min(...e));
  return (pc.des?.furos || []).filter(f => f.tipo === 'montagem').map(f => ({ p:pontoDaFolha(pc, f), eixo }));
}

function conferirFurosParafusos(ctx) {
  const { c, pecas, E } = ctx;
  if (!c.furarLaterais) return;
  const furadas = pecas.filter(q => q.box && (q.des?.furos || []).some(f => f.tipo === 'montagem'));
  const furos = furadas.flatMap(q => furosMontagem3D(q).map(h => h && { ...h, peca:q }));
  const parafs = calcularFixacoes(pecas).filter(f => f.furar);   // ligações que a tabela de junções manda furar (item 86)
  // furo passante: vale o ponto na face da peça (o parafuso pode entrar por qualquer lado)
  const bate = (f, h) => f.dir[h.eixo] !== 0 && [0,1,2].every(i => i === h.eixo || Math.abs(f.p[i] - h.p[i]) < 1);
  const semParafuso = furos.filter(h => !h || !parafs.some(f => bate(f, h)));
  const semFuro = parafs.filter(f => { const ent = pecas.find(q => q.id === f.atravessa);
    return ent && !furos.some(h => h && h.peca === ent && bate(f, h)); });
  const nomes = l => [...new Set(l)].slice(0, 4).join(', ');
  if (semParafuso.length) E.push(`Furação diverge das fixações: ${semParafuso.length} furo(s) de montagem sem parafuso (${nomes(semParafuso.map(h => h?.peca.nome || 'peça desconhecida'))}). Não fabricar: avise o Claude.`);
  if (semFuro.length) E.push(`Furação diverge das fixações: ${semFuro.length} parafuso(s) sem furo na folha (${nomes(semFuro.map(f => pecas.find(q => q.id === f.dono)?.nome || f.dono))}). Não fabricar: avise o Claude.`);
}
