/* MONTAGEM (item 84) — parte 3: PASSOS.
   Tabela de passos por função da peça (papel). Cada passo só entra se o móvel tem aquela peça; os números entre
   parênteses são os dos balões. Para detalhar depois (ferragem por passo, desenho por passo), mexer só aqui. */
const PASSOS_MONTAGEM = [
  { papeis: ['lateral', 'base'], texto: n => `Una a base ${n.base} às laterais ${n.lateral}, nos furos de montagem marcados. Confira o esquadro.` },
  { papeis: ['divisoria-vertical'], texto: n => `Coloque as divisórias ${n['divisoria-vertical']} entre a base e o topo.` },
  { papeis: ['topo'], texto: n => `Coloque o topo ${n.topo} e parafuse nas laterais.` },
  { papeis: ['travessa-fixacao'], texto: n => `Parafuse a travessa de fixação ${n['travessa-fixacao']} entre as laterais, no alto e atrás: é nela que o móvel vai na parede.` },
  { papeis: ['prateleira'], texto: n => `Coloque as prateleiras ${n.prateleira} nos suportes.` },
  { papeis: ['fundo'], texto: n => `Encaixe o fundo ${n.fundo} atrás. Antes de fixar, meça as duas diagonais: precisam dar iguais.` },
  { papeis: ['lateral-gaveta'], texto: n => `Monte a caixa da gaveta: laterais ${n['lateral-gaveta']}${n['frente-interna-gaveta'] ? `, frente interna ${n['frente-interna-gaveta']}` : ''}${n['traseira-gaveta'] ? `, traseira ${n['traseira-gaveta']}` : ''}${n['fundo-gaveta'] ? ` e fundo ${n['fundo-gaveta']}` : ''}.` },
  { papeis: ['lateral-gaveta'], texto: () => 'Instale as corrediças: uma parte nas laterais do móvel (furos marcados), a outra na caixa da gaveta. Encaixe a gaveta.' },
  { papeis: ['frente-gaveta'], texto: n => `Fixe a frente da gaveta ${n['frente-gaveta']} por dentro, pela frente interna. Regule as folgas antes de apertar.` },
  { papeis: ['porta'], texto: n => `Instale as dobradiças e as portas ${n.porta}; regule as folgas.` },
];
// texto do passo final de fixação na parede (vem do cálculo do item 82, quando houver)
function passoParede(res, nTravessa) {
  const fx = res?.fixacaoParede;
  if (fx?.escolha) return `Fixe na parede pela travessa ${nTravessa}: ${fx.escolha.n} × ${fx.escolha.nome}. Bucha inteira dentro do tijolo, depois do reboco.`;
  if (fx) return 'Fixação na parede NÃO calculada como segura: veja o erro do projeto antes de instalar.';
  return nTravessa ? `Fixe na parede pela travessa ${nTravessa}, com bucha e parafuso adequados à parede.` : '';
}
function passosMontagem(itens, res) {
  const nums = {};   // papel → "(1, 2)"
  itens.forEach((it, i) => { const p = it.pc.papel; if (p) (nums[p] = nums[p] || []).push(i + 1); });
  const n = Object.fromEntries(Object.entries(nums).map(([p, v]) => [p, `(${v.join(', ')})`]));
  const passos = ['Separe as peças e confira pela lista da primeira folha: o número do balão é o Nº da lista.',
    ...PASSOS_MONTAGEM.filter(ps => ps.papeis.every(p => nums[p])).map(ps => ps.texto(n))];
  const parede = passoParede(res, n['travessa-fixacao']); if (parede) passos.push(parede);
  return passos;
}
