// Item 82: fixação do móvel suspenso na parede calculada pela carga (bucha e quantidade), sem cálculo por escolha, e móvel no chão sem mudança.

module.exports = { id:'fixacao', descricao:'Fixação na parede pela carga', async executar({ ctx, pagina, nm }) {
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
  // mesa suspensa 1200 × 170 × 450, uma gaveta (como o projeto do Nathan)
  const t = await page.evaluate(() => { const c = window.__configurador, base = JSON.parse(JSON.stringify(c.estado.projeto.parametros));
    Object.assign(base, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } });
    base.construcao = { ...base.construcao, beiral:0, topoPassante:true }; base.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] };
    const com = fx => { const m = JSON.parse(JSON.stringify(base)); m.construcao.fixacaoParede = fx; return c.gerarModuloV3(m); };
    const furos = r => r.pecas.filter(q => q.papel === 'travessa-fixacao').map(q => q.des.furos.filter(f => f.tipo === 'parede').map(f => [Math.round(f.x), f.d, f.ref || '']));
    const mesa = com({ uso:'mesa' }), nicho = com({ uso:'nicho' }), leve = com({ uso:'mesa', cargaKg:10 }), manual = com({ modo:'manual', parafusos:4 });
    // item 112 (mesa do Nathan): 6 parafusos em 2 fileiras, travessa na altura toda por dentro (base ao topo)
    const duasMin = com({ modo:'manual', fileiras:2 }).pecas.find(q => q.papel === 'travessa-fixacao').des.furos.filter(f => f.tipo === 'parede').length;   // 2 fileiras sem número: 6, nunca 3 + 2
    const duas = com({ modo:'manual', parafusos:6, fileiras:2, travessa:'inteira' }), trDuas = duas.pecas.find(q => q.papel === 'travessa-fixacao');
    const duasFuros = trDuas.des.furos.filter(f => f.tipo === 'parede').map(f => [Math.round(f.x), Math.round(f.y)]), duasAltura = Math.round(trDuas.box[3] - trDuas.box[2]), duasErros = duas.erros;
    const noChao = (() => { const m = JSON.parse(JSON.stringify(base)); m.metodoAjustes = { apoio:'rodape' }; return c.gerarModuloV3(m); })();
    return { mesaErro: mesa.erros.some(e => /NÃO SEGURA/.test(e)), mesaT: +mesa.fixacaoParede.T.toFixed(2),
      nicho: nicho.fixacaoParede.escolha, nichoFuros: furos(nicho), leve: leve.fixacaoParede.escolha?.n, leveErros: leve.erros,
      manualFuros: furos(manual), manualAviso: manual.avisos.some(a => /SEM CÁLCULO/.test(a)), manualErros: manual.erros,
      noChao: !!noChao.fixacaoParede, noChaoFuros: furos(noChao), duasMin, duasFuros, duasAltura, duasErros };
  });
  // pela tela: a escolha fica na construção do módulo e a nota mostra o resultado
  await page.evaluate(() => { const c = window.__configurador, m = c.estado.projeto.parametros;
    Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } });
    m.construcao = { ...m.construcao, beiral:0 }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; c.estado.vaoSel = ''; c.atualizar(); });
  await page.waitForTimeout(400);
  await page.click('#form [data-cat="construcao"] .ed-cat-abrir'); await page.waitForTimeout(200);
  await page.selectOption('#form [data-modulo="fixUso"]', 'nicho'); await page.waitForTimeout(400);
  t.tela = await page.evaluate(() => ({ cfg:window.__configurador.estado.projeto.parametros.construcao.fixacaoParede, nota:document.querySelector('#form [data-texto="notaFixacao"]')?.textContent,
    compras:(window.__configurador.estado.res.ferragens || []).filter(f => /fischer/.test(f.ref)).map(f => [f.ref, f.qtd]) }));
  // regra do Nathan (14/12): pelo menos 5 parafusos na parede no móvel SUSPENSO (calculado e manual); móvel no chão fica com os 2 de sempre; empate de quantidade: a bucha mais forte
  const ok = t.mesaErro && t.mesaT > 4 && t.nicho?.ref === 'fischer-sx-12x60' && t.nicho.n === 5 && t.nichoFuros[0].length === 5 && t.nichoFuros[0].every(f => f[1] === 12 && f[2] === 'fischer-sx-12x60')
    && t.leve >= 5 && !t.leveErros.length && t.manualFuros[0].length === 5 && t.manualAviso && !t.manualErros.length
    && !t.noChao && t.noChaoFuros[0].length === 2
    && t.duasMin === 6 && t.duasAltura === 134 && !t.duasErros.length && JSON.stringify(t.duasFuros) === JSON.stringify([[40,40],[582,40],[1124,40],[40,94],[582,94],[1124,94]]) && t.noChaoFuros[0].every(f => f[1] === 6 && f[2] === '')
    && t.tela.cfg?.uso === 'nicho' && /5 × Bucha fischer SX 12/.test(t.tela.nota || '') && t.tela.compras.some(([r, q]) => r === 'fischer-sx-12x60' && q === 5) && !erros.length;
  if (!ok) { falhas++; console.log('FIXAÇÃO NA PAREDE PELA CARGA (82) ERRADO  ' + JSON.stringify({ ...t, paginaErros: erros })); }
  else console.log('FIXAÇÃO NA PAREDE PELA CARGA (82) OK  ' + JSON.stringify({ mesaT: t.mesaT, nicho: t.nicho?.n, leve: t.leve }));
  await page.close();
  return falhas;
} };
