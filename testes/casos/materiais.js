// Item 79: biblioteca de texturas — material da caixa, material por peça e textura real no 3D.

module.exports = { id:'materiais', descricao:'Texturas reais, material da caixa e material por peça', async executar({ ctx, pagina, nm }) {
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
  // pela tela: caixa e frentes em Cipres (a categoria Construção começa fechada)
  await page.click('#form [data-cat="construcao"] .ed-cat-abrir'); await page.waitForTimeout(200);
  await page.selectOption('#form [data-modulo="materialCaixa"]', 'mdf-guararapes-cipres'); await page.waitForTimeout(300);
  await page.selectOption('#form [data-modulo="materialFrentes"]', 'mdf-guararapes-cipres'); await page.waitForTimeout(300);
  await page.click('#b3D'); await page.waitForTimeout(300);
  // pela ficha da peça: o topo volta a branco
  await page.evaluate(() => window.__configurador.selecionar('topo')); await page.waitForTimeout(150);
  await page.selectOption('#fAjuste [data-aj-mat]', 'mdf-ru-branco'); await page.waitForTimeout(300);
  // veio da lateral esquerda na largura (pela ficha)
  await page.evaluate(() => window.__configurador.selecionar('lateral-esq')); await page.waitForTimeout(150);
  await page.selectOption('#fAjuste [data-aj-veio]', 'larg'); await page.waitForTimeout(300);
  const t = await page.evaluate(() => {
    const c = window.__configurador, e = c.estado, r = e.res, nos = c.nosAtual(), por = id => r.pecas.find(p => p.id === id);
    const temMapa = id => !!nos.get(id)?.mesh.material.map;
    const uv = nos.get('lateral-dir')?.mesh.geometry.attributes.uv;
    const caixaGaveta = r.pecas.filter(p => p.cat === 'gaveta').map(p => p.mat);
    return {
      lateral: por('lateral-esq')?.mat, topo: por('topo')?.mat, frentes: [...new Set(r.pecas.filter(p => p.cat === 'frente').map(p => p.mat))],
      caixaGaveta: [...new Set(caixaGaveta)], texturaLateral: temMapa('lateral-dir'), texturaTopo: temMapa('topo'), uvNaChapa: !!uv && Math.min(...uv.array) >= 0 && Math.max(...uv.array) <= 1.0001, veioEsq: por('lateral-esq')?.veio, veioDir: por('lateral-dir')?.veio,
      ajuste: e.projeto.parametros.pecasAjuste, erros: r.erros, plano: /Cipres/.test(e.textos.plano || JSON.stringify(c.planoDeCorte ? c.planoDeCorte(r.pecas).materiais.map(m => m.nome) : [])),
      lista: [...document.querySelectorAll('#form .ed-ajuste')].map(li => li.innerText.replace(/\s+/g, ' ').trim())
    };
  });
  // reabrir: o material da peça vai junto no arquivo
  const reaberto = await page.evaluate(() => {
    const c = window.__configurador, txt = JSON.stringify(c.estado.projeto);
    c.abrirProjetoTexto(txt);
    return c.estado.res.pecas.find(p => p.id === 'topo')?.mat;
  });
  t.reaberto = reaberto;
  const ok = t.lateral === 'mdf-guararapes-cipres' && t.topo === 'mdf-ru-branco' && t.frentes.length === 1 && t.frentes[0] === 'mdf-guararapes-cipres'
    && !t.caixaGaveta.includes('mdf-guararapes-cipres') && t.texturaLateral && !t.texturaTopo && t.uvNaChapa && t.veioEsq === 'larg' && t.veioDir === 'comp'
    && t.ajuste?.topo?.mat === 'mdf-ru-branco' && !t.erros.length && t.plano && t.lista.some(x => /material MDF RU branco/.test(x)) && t.lista.some(x => /veio na largura/.test(x))
    && t.reaberto === 'mdf-ru-branco' && !erros.length;
  if (!ok) { falhas++; console.log('TEXTURA E MATERIAL POR PEÇA (79) ERRADO  ' + JSON.stringify({ ...t, paginaErros: erros })); }
  else console.log('TEXTURA E MATERIAL POR PEÇA (79) OK  ' + JSON.stringify({ ...t, ajuste: undefined }));
  await page.close();
  return falhas;
} };
