// Itens 83 e 84: capa com o móvel e a lista de peças, folha de peça como montada e com "onde fica", sem marca grande nem campos vazios, e instrutivo de montagem com balões no fim.

module.exports = { id:'documentos', descricao:'Capa, folhas de peça e instrutivo de montagem', async executar({ ctx, pagina, nm }) {
  let falhas = 0;
  const page = await ctx.newPage(); const erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.setViewportSize({ width: 1400, height: 1000 });
  await page.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
  await page.route('**/*', route => {
    const u = route.request().url();
    if (u.startsWith('http://teste/')) return route.fulfill({ body: pagina, contentType: 'text/html' });
    const m = u.match(/three@0\.160\.0\/(.*)$/);
    if (m) return route.fulfill({ path: nm('three/' + m[1]), contentType: 'application/javascript' });
    if (u.includes('jspdf')) return route.fulfill({ path: nm('jspdf/dist/jspdf.umd.min.js'), contentType: 'application/javascript' });
    if (u.includes('jszip')) return route.fulfill({ path: nm('jszip/dist/jszip.min.js'), contentType: 'application/javascript' });
    if (u.includes('qrcode-generator')) return route.fulfill({ path: nm('qrcode-generator/qrcode.js'), contentType: 'application/javascript' });
    if (u.includes('svg2pdf')) return route.fulfill({ path: nm('svg2pdf.js/dist/svg2pdf.umd.min.js'), contentType: 'application/javascript' });
    return route.abort();
  });
  await page.goto('http://teste/');
  await page.waitForFunction(() => window.__configurador?.estado?.res, null, { timeout: 20000 });
  await page.selectOption('#tipoMovel', 'modulo'); await page.waitForTimeout(500);
  await page.evaluate(() => { const c = window.__configurador, m = c.estado.projeto.parametros;
    Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } });
    m.construcao = { ...m.construcao, beiral:0, topoPassante:true, fixacaoParede:{ uso:'nicho' } }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; c.atualizar(); });
  await page.waitForTimeout(400);
  const t = await page.evaluate(async () => { const c = window.__configurador, r = c.estado.res, todas = r.pecas.filter(q => q.lista), its = c.listaDesenhos(r.pecas);
    const itens = its.map(it => ({ pc:it.pc, qtd:it.qtd, nome:it.titulo, ids:it.ids, codigo:'X' })), extra = { projeto:'Mesa', aviso:'ESTUDO — não fabricar', todas };
    const capa = c.capaSVG(itens, extra), mont = c.montagemSVG(itens, extra, r);
    const lat = its.find(it => it.pc.papel === 'lateral-gaveta');
    const folha = c.folhaPecaSVG({ ...lat.pc, qtdFolha:lat.qtd, nomeFolha:lat.titulo, idsFolha:lat.ids }, extra);
    const pdf = await c.folhasPDF(its.slice(0, 2).map(it => it.pc), () => extra, { itens, extra }, mont);
    return { itens:itens.length, capaLinhas:(capa.match(/>X</g) || []).length, capaLista:capa.includes('LISTA DE PEÇAS'),
      montFolhas:mont.length, baloes:(mont[0].match(/<circle[^>]*r="3.4"/g) || []).length, passos:/Fixe a frente da gaveta/.test(mont[0]) && /Bucha fischer SX/.test(mont[0]),
      folhaOnde:folha.includes('ONDE FICA NO MÓVEL'), destacadas:(folha.match(/fill="#e8772e"/g) || []).length, semMarca:!folha.includes('>NÃO FABRICAR<') && !folha.includes('NOME DA EMPRESA') && !folha.includes('>LOGO<'),
      qtd2:/QTD\.<\/text><text[^>]*>2</.test(folha), faixa:folha.includes('ESTUDO — não fabricar'),
      paginas:(new TextDecoder('latin1').decode(pdf).match(/\/Type \/Page\b/g) || []).length };
  });
  const ok = t.capaLinhas === t.itens && t.capaLista && t.montFolhas === 1 && t.baloes === t.itens && t.passos && t.folhaOnde && t.destacadas === 2 && t.semMarca && t.qtd2 && t.faixa && t.paginas === 4 && !erros.length;
  if (!ok) { falhas++; console.log('DOCUMENTOS: CAPA, FOLHAS E MONTAGEM (83/84) ERRADO  ' + JSON.stringify({ ...t, paginaErros: erros })); }
  else console.log('DOCUMENTOS: CAPA, FOLHAS E MONTAGEM (83/84) OK');
  await page.close();
  return falhas;
} };
