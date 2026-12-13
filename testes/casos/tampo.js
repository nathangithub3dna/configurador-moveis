// Item 80: tampo passante rente (cobre as laterais e a frente) e frente da gaveta sobreposta ou embutida.

module.exports = { id:'tampo', descricao:'Tampo passante e frente da gaveta embutida', async executar({ ctx, pagina, nm }) {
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
  // móvel de uma gaveta só (como a mesa suspensa), pela tela
  const preparar = () => page.evaluate(() => { const c = window.__configurador, m = c.estado.projeto.parametros;
    Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } });
    m.construcao = { ...m.construcao, beiral:0, fixacaoParede:{ uso:'mesa', cargaKg:30 } }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; c.estado.vaoSel = ''; c.atualizar(); });
  await preparar(); await page.waitForTimeout(400);
  await page.click('#form [data-cat="construcao"] .ed-cat-abrir'); await page.waitForTimeout(200);
  const ler = () => page.evaluate(() => { const r = window.__configurador.estado.res, b = id => r.pecas.find(p => p.id === id)?.box.map(v => Math.round(v*10)/10);
    return { topo:b('topo'), lat:b('lateral-esq'), base:b('base'), frente:b('gaveta-1-frente'), cx:b('gaveta-1-lateral-esq'), cor:b('gaveta-1-corredica-esq'), erros:r.erros };
  });
  const antes = await ler();
  await page.selectOption('#form [data-modulo="topoPassante"]', 'passante'); await page.waitForTimeout(400);
  const passante = await ler();
  await page.selectOption('#form [data-modulo="frenteGaveta"]', 'embutida'); await page.waitForTimeout(400);
  const embutida = await ler();
  // trocar o método não apaga a escolha (fica na construção do módulo)
  const salvo = await page.evaluate(() => window.__configurador.estado.projeto.parametros.construcao);
  // porta num móvel com frente embutida: erro claro
  const comPorta = await page.evaluate(() => { const c = window.__configurador, m = JSON.parse(JSON.stringify(c.estado.projeto.parametros));
    m.raiz = { tipo:'vao', frente:{ tipo:'porta', lado:'esq' }, conteudo:[] }; return c.gerarModuloV3(m).erros; });
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const t = { antes, passante, embutida, salvo, comPorta };
  const ok = igual(antes.topo, [18,1182,152,170,6,432]) && igual(antes.frente, [1.5,1198.5,1.5,168.5,432,450])
    && igual(passante.topo, [0,1200,152,170,6,450]) && igual(passante.lat, [0,18,0,152,6,432]) && igual(passante.base, antes.base)
    && igual(passante.frente, [1.5,1198.5,1.5,150.5,432,450]) && igual(passante.cx, antes.cx) && igual(passante.cor, antes.cor)
    && igual(embutida.frente, [20,1180,20,150,432,450]) && igual(embutida.lat, [0,18,0,152,6,450]) && igual(embutida.cx, antes.cx) && igual(embutida.cor, antes.cor)
    && salvo.topoPassante === true && salvo.frenteGaveta === 'embutida'
    && comPorta.some(e => /embutida/.test(e)) && !antes.erros.length && !passante.erros.length && !embutida.erros.length && !erros.length;
  if (!ok) { falhas++; console.log('TAMPO PASSANTE E FRENTE EMBUTIDA (80) ERRADO  ' + JSON.stringify({ ...t, paginaErros: erros })); }
  else console.log('TAMPO PASSANTE E FRENTE EMBUTIDA (80) OK');
  await page.close();
  return falhas;
} };
