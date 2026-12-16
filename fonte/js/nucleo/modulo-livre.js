/* MÓVEL LIVRE (5a) — o móvel montado pela tela: módulo + árvore de vãos, gerado pelo núcleo novo.
   O resultado ganha ferragens, fixações e medidas no mesmo formato do gabinete e do armário,
   para as listas, o plano de corte, as compras, os desenhos e o 3D funcionarem igual. */
function resultadoModulo(r, m) {
  const c = resolverMetodo(m), soma = new Map(), add = (ref, q) => { if (q > 0 && BIBLIOTECA[ref]) soma.set(ref, (soma.get(ref) || 0) + q); };
  r.compras.filter(l => BIBLIOTECA[l.ref]?.unid !== 'chapa').forEach(l => add(l.ref, l.qtd));
  r.pecas.filter(q => q.papel === 'prateleira').forEach(q => add(MODELOS_PRAT[q.apoio]?.suporte || 'pino-5', 4));   // suporte conforme o tipo da prateleira (item 19)
  const fx = calcularFixacoes(r.pecas), red10 = v => Math.ceil(v*1.2/10)*10;
  ['paraf-40x50','paraf-40x30','paraf-35x14','paraf-35x25','paraf-50x60-bucha','cavilha-8x30','minifix-15', ...FIXACAO_PAREDE.buchas.map(b => b.ref)].forEach(t => { const n = fx.filter(f => f.tipo === t).length; add(t, t.startsWith('paraf-4') || t === 'paraf-35x14' ? red10(n) : n); });
  const fitaMm = r.pecas.filter(q => q.lista).reduce((s, q) => s + q.fita[0]*q.comp + q.fita[1]*q.larg, 0);
  add(c.espMDF <= 19 ? 'fita-pvc-22' : 'fita-pvc-35', Math.ceil(fitaMm*R.perdaFita/1000));
  r.ferragens = [...soma.entries()].map(([ref, qtd]) => { const b = BIBLIOTECA[ref];
    return { ref, item: b.nome + (b.marca ? ` — ${b.marca}${b.codigo ? ' ' + b.codigo : ''}` : ''), nome:b.nome, marca:b.marca, codigo:b.codigo, qtd, unid: b.metro ? 'm' : (b.unid === 'par' ? 'par' : 'un'), obs: b.metro ? 'metros, com 10% de perda' : (b.obs || ''), var:'' }; });
  // tapa-furo e tampão (item 88): uma linha por cor, a da peça onde ele vai
  const tampas = new Map(); fx.filter(f => f.tampa).forEach(f => { const k = f.tipo + '|' + r.pecas.find(q => q.id === f.dono).mat; tampas.set(k, (tampas.get(k) || 0) + 1); });
  for (const [k, qtd] of tampas) { const [ref, mat] = k.split('|'), b = BIBLIOTECA[ref], cor = MATERIAIS[mat].nome, nome = `${b.nome}, cor ${cor}`;
    r.ferragens.push({ ref, item:nome, nome, marca:b.marca, codigo:b.codigo, qtd, unid:'un', obs:b.obs, var:cor }); }
  // vidro: a linha de compra leva as medidas para a vidraçaria (ex.: "2 × 562 × 480 mm")
  const vidros = r.pecas.filter(q => q.ref === 'vidro-temperado-6' && q.lista === false), linhaVidro = r.ferragens.find(f => f.ref === 'vidro-temperado-6');
  if (linhaVidro && vidros.length) { const med = new Map(); vidros.forEach(q => { const k = `${fmt(q.comp)} × ${fmt(q.larg)}`; med.set(k, (med.get(k) || 0) + 1); });
    linhaVidro.obs = 'Vidraçaria — medidas: ' + [...med].map(([k, n]) => `${n} × ${k} mm`).join('; '); }
  r.fixacoes = fx;
  r.dims = { L:m.largura, H:m.altura, P:m.profundidade, t:c.espMDF, top:m.altura, faixaEsgoto:null, paredeEsq:!!c.paredeEsq, paredeDir:!!c.paredeDir, alturaTampo:m.altura };
  if (m.altura > 1800) r.avisos.push('Móvel alto: fixe na parede antes de colocar peso (risco de tombar).');
  // ALTURA DO CHÃO (13/12): móvel suspenso fica pendurado na altura de instalação; o padrão vem do uso (mesa: 750 em cima)
  if (moduloSuspenso(c)) {
    const uso = FIXACAO_PAREDE.cargasUso[usoSuspenso(m)], topo = Number(m.construcao?.alturaTopo) || uso?.alturaTopo || 0;
    if (!topo) { if (uso) r.avisos.push('Móvel suspenso sem altura de instalação: no 3D ele aparece no chão. Informe em Construção › Altura do chão até em cima.'); }   // sem uso: o erro da fixação já pede a escolha
    else if (topo < m.altura) r.erros.push(`Altura do chão até em cima (${fmt(topo)} mm) é menor que a altura do móvel (${fmt(m.altura)} mm).`);
    else {
      r.dims.elev = topo - m.altura;
      if (r.maoFrancesa && r.maoFrancesa.queda > r.dims.elev) r.erros.push(`A mão-francesa desce ${fmt(r.maoFrancesa.queda)} mm e o móvel está a ${fmt(r.dims.elev)} mm do chão: não cabe.`);
    }
  }
  return r;
}
// móvel NOVO nasce com escareado + tapa-furo adesivo (Nathan, 15/12); projeto salvo não ganha a opção sozinho (parametrosAbertos, em tela/estado.js)
const CABECA_MOVEL_NOVO = 'adesivo';
TIPOS.modulo = {
  nomePadrao:'Móvel novo', nome:'Móvel livre (pela tela)', grupos:[], editor:'modulo',
  padrao: JSON.parse(JSON.stringify({ ...moduloDeArmario(TIPOS.armario.padrao), metodo:'padrao-nathan', metodoAjustes:{}, entrega:'desmontado' })),
  gerar: p => resultadoModulo(gerarModuloV3(p), p),
};
TIPOS.modulo.padrao.construcao.cabecaAparente = CABECA_MOVEL_NOVO;
