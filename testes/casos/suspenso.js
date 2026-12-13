// 13/12/2026: móvel suspenso na altura de instalação (mesa: 750 em cima), 2 mãos-francesas metálicas a 50° até o meio,
// modo renderizado (sombras, sem linhas e sem grade) e só os acabamentos branco e Guararapes nos menus.

module.exports = { id:'suspenso', descricao:'Mesa suspensa: altura, mão-francesa, renderizado e acabamentos', async executar({ ctx, pagina, nm }) {
  let falhas = 0;
  const page = await ctx.newPage(); const erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.route('**/*', route => {
    const u = route.request().url();
    if (u.startsWith('http://teste/')) return route.fulfill({ body: pagina, contentType: 'text/html' });
    const m = u.match(/three@0\.160\.0\/(.*)$/);
    if (m) return route.fulfill({ path: nm('three/' + m[1]), contentType: 'application/javascript' });
    return route.abort();
  });
  await page.goto('http://teste/');
  await page.waitForFunction(() => window.__configurador?.estado?.res, null, { timeout: 20000 });
  await page.selectOption('#tipoMovel', 'modulo'); await page.waitForTimeout(300);
  const r = await page.evaluate(() => {
    const c = window.__configurador, T = c.TIPOS, base = JSON.parse(JSON.stringify(T.modulo.padrao));
    const mesa = extra => { const m = JSON.parse(JSON.stringify(base)); Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } });
      m.construcao = { ...m.construcao, beiral:0, fixacaoParede:{ uso:'mesa', cargaKg:30, ...extra.fix }, ...extra.cons }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; return T.modulo.gerar(m); };
    const com = mesa({ fix:{ maoFrancesa:'metalica' } }), sem = mesa({ fix:{} }), baixa = mesa({ fix:{ maoFrancesa:'metalica' }, cons:{ alturaTopo:300 } }), alta = mesa({ fix:{}, cons:{ alturaTopo:900 } });
    const mf = com.pecas.filter(q => q.papel === 'mao-francesa');
    return { elev:com.dims.elev, elevAlta:alta.dims.elev, mf:mf.length, mfBox:mf[0]?.box.map(Math.round), compra:com.ferragens.find(f => f.ref === 'mao-francesa-metalica')?.qtd,
      semMf:sem.pecas.some(q => q.papel === 'mao-francesa'), erroBaixa:baixa.erros.some(e => /mão-francesa/.test(e)), erros:com.erros,
      armario:T.modulo.gerar(base).dims.elev || 0 };
  });
  await page.click('#b3D'); await page.click('#bRender');
  const rend = await page.evaluate(() => ({ pressed:document.getElementById('bRender').getAttribute('aria-pressed'), est:window.__configurador.estado.render }));
  const mats = await page.evaluate(() => [...document.querySelectorAll('[data-modulo="materialFrentes"] option')].map(o => o.value));
  // 50° da horizontal com braço de 225 (meio de 450): desce 225 × tan 50° ≈ 268 mm
  const ok = r.elev === 580 && r.elevAlta === 730 && r.mf === 2 && JSON.stringify(r.mfBox) === '[38,63,-268,0,0,225]' && r.compra === 2 && !r.semMf && r.erroBaixa && !r.erros.length
    && r.armario === 0 && rend.pressed === 'true' && rend.est === true && JSON.stringify(mats) === '["mdf-ru-branco","mdf-guararapes-cipres"]' && !erros.length;
  if (!ok) { falhas++; console.log('MESA SUSPENSA (altura, mão-francesa, renderizado) ERRADO  ' + JSON.stringify({ r, rend, mats, paginaErros: erros })); }
  else console.log('MESA SUSPENSA (altura, mão-francesa, renderizado) OK  ' + JSON.stringify({ elev:r.elev, mf:r.mfBox }));
  await page.close();
  return falhas;
} };
