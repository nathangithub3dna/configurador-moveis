// 29/12/2026 (item 120): no Renderizado, força, lado e altura da luz ajustáveis no computador (barra) e no celular (faixa);
// desligar o Renderizado devolve a luz fixa do modo técnico; o ajuste fica guardado no aparelho e "Luz padrão" desfaz.
module.exports = { id:'luz', descricao:'Luz do modo renderizado: força, lado, altura, padrão e memória', async executar({ ctx, pagina, nm }) {
  const page = await ctx.newPage(); const erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.route('**/*', route => {
    const u = route.request().url();
    if (u.startsWith('http://teste/')) return route.fulfill({ body: pagina, contentType: 'text/html' });
    const m = u.match(/three@0\.160\.0\/(.*)$/);
    if (m) return route.fulfill({ path: nm('three/' + m[1]), contentType: 'application/javascript' });
    return route.abort();
  });
  const abrir = async () => { await page.goto('http://teste/'); await page.waitForFunction(() => window.__configurador?.estado?.res, null, { timeout: 20000 }); };
  const ler = () => page.evaluate(() => { const c = window.__configurador, l = c.luzCena(), d = l.pos.map((v, i) => v - l.alvo[i]), n = Math.hypot(...d);
    return { forca:l.forca, ceu:l.ceu, pos:l.pos.map(Math.round), lado:Math.round(Math.atan2(d[0], d[2]) * 180 / Math.PI), altura:Math.round(Math.asin(d[1] / n) * 180 / Math.PI), noAlcance:n < l.alcance, aj:{ ...c.estado.luz }, render:c.estado.render }; });
  const falhas = [], confere = (nome, ok, dado) => { if (!ok) falhas.push(nome + ' ' + JSON.stringify(dado)); };
  const visivel = s => page.locator(s).isVisible();
  await abrir(); await page.selectOption('#tipoMovel', 'modulo'); await page.waitForTimeout(300); await page.click('#b3D');
  const fixa = await ler();
  confere('técnico', fixa.forca === 1.5 && fixa.ceu === 1.9 && String(fixa.pos) === '1400,2200,2600' && !(await visivel('#grupoLuz')), fixa);
  await page.click('#bRender'); let l = await ler();
  confere('padrão', l.forca === 1.5 && l.lado === 20 && l.altura === 35 && l.noAlcance && await visivel('#grupoLuz'), l);
  await page.fill('#rLuzForca', '50'); await page.fill('#rLuzLado', '-60'); await page.fill('#rLuzAltura', '70'); l = await ler();
  confere('barra', l.forca === 0.75 && l.ceu === 0.95 && l.lado === -60 && l.altura === 70, l);
  await page.evaluate(() => window.__configurador.atualizar()); l = await ler();
  confere('móvel redesenhado', l.forca === 0.75 && l.lado === -60 && l.altura === 70, l);
  await page.click('#bRender'); l = await ler();
  confere('desligar', l.forca === 1.5 && l.ceu === 1.9 && String(l.pos) === '1400,2200,2600' && !(await visivel('#grupoLuz')), l);
  await abrir(); l = await ler(); confere('memória', l.aj.forca === 50 && l.aj.lado === -60 && l.aj.altura === 70, l);
  // celular: ligar o Render abre a faixa; "Pronto" fecha só a faixa; desligar fecha
  await page.setViewportSize({ width:390, height:844 }); await page.waitForTimeout(300);
  if (await visivel('#b3D')) await page.click('#b3D');
  await page.click('#trilho3d [data-ferramenta="render"]');
  confere('faixa abre', await visivel('#t3LuzForca') && await page.inputValue('#t3LuzLado') === '-60', await ler());
  await page.fill('#t3LuzForca', '160'); l = await ler(); confere('faixa', Math.abs(l.forca - 2.4) < 1e-9 && l.lado === -60, l);
  await page.click('#faixa3d [data-acao="luz-padrao"]'); l = await ler(); confere('luz padrão', l.forca === 1.5 && l.lado === 20 && l.altura === 35 && await page.inputValue('#t3LuzForca') === '100', l);
  await page.click('#faixa3dFechar'); l = await ler(); confere('pronto', l.render && !(await visivel('#faixa3d')), l);
  await page.click('#trilho3d [data-ferramenta="render"]'); await page.click('#trilho3d [data-ferramenta="render"]'); confere('reabre', await visivel('#t3LuzForca'), await ler());
  await page.click('#trilho3d [data-ferramenta="render"]'); l = await ler(); confere('desliga e fecha', !l.render && !(await visivel('#faixa3d')), l);
  confere('página', !erros.length, erros);
  console.log('LUZ DO RENDERIZADO ' + (falhas.length ? 'ERRADO  ' + falhas.join(' | ') : 'OK'));
  await page.close();
  return falhas.length ? 1 : 0;
} };
