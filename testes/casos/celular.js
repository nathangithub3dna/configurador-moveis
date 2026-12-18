// 13/12/2026 (itens 94 e 95): no celular — etapas Montar/Conferência/Materiais/Compras, topo de app, trilho do 3D (opção B)
// e a página Materiais com a aba Particular (item fora do catálogo entra na compra com o preço digitado).

module.exports = { id:'celular', descricao:'Tela do celular: etapas, trilho do 3D e Materiais', async executar({ ctx, pagina, nm }) {
  let falhas = 0;
  const page = await ctx.newPage(); const erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
  await page.route('**/*', route => {
    const u = route.request().url();
    if (u.startsWith('http://teste/')) return route.fulfill({ body: pagina, contentType: 'text/html' });
    const m = u.match(/three@0\.160\.0\/(.*)$/);
    if (m) return route.fulfill({ path: nm('three/' + m[1]), contentType: 'application/javascript' });
    return route.abort();
  });
  await page.goto('http://teste/');
  await page.waitForFunction(() => window.__configurador?.estado?.res, null, { timeout: 20000 });
  await page.selectOption('#tipoMovel', 'modulo'); await page.waitForTimeout(400);
  await page.click('#b3D'); await page.waitForTimeout(300);
  const etapas = await page.evaluate(() => [...document.querySelectorAll('#etapas [data-etapa]')].map(b => b.dataset.etapa + ':' + (b.querySelector('.et-curto') || b).textContent.trim()));
  const topo = await page.evaluate(() => { const r = id => document.getElementById(id).getBoundingClientRect(); return { nome:r('nomeProjeto').top, desfazer:r('btnDesfazer').top, largura:document.documentElement.scrollWidth }; });
  // item 102: Montar ocupa a tela toda; a barra "Editar o móvel" fica acima das etapas e abre o painel
  const cheia = await page.evaluate(() => { const v = document.querySelector('.vista').getBoundingClientRect(), b = document.getElementById('ladoPuxar').getBoundingClientRect(), e = document.getElementById('etapas').getBoundingClientRect();
    return { altura3d:Math.round(v.height), barraAcimaEtapas: b.bottom <= e.top + 1, barraVisivel: b.height > 40 }; });
  // 13/12: todos os botões do trilho alcançáveis — inteiros acima da barra "Editar o móvel" e é o próprio botão que recebe o toque
  const alcance = await page.evaluate(() => { const lim = document.getElementById('ladoPuxar').getBoundingClientRect().top;
    return [...document.querySelectorAll('#trilho3d button, #bTelaCheia')].filter(b => { const r = b.getBoundingClientRect(), el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !(r.bottom <= lim && r.height > 40 && (el === b || b.contains(el))); }).map(b => b.textContent.trim()); });
  await page.click('#ladoPuxar'); const painelAbriu = await page.evaluate(() => !document.getElementById('form').closest('.painel').hidden && getComputedStyle(document.getElementById('form')).display !== 'none' && document.getElementById('lado').classList.contains('aberto'));
  await page.click('#ladoPuxar');
  // trilho: Fixações liga o mesmo botão da barra; Cortar › Largura muda o corte; Explodir move o mesmo controle
  await page.click('#trilho3d [data-ferramenta="fix"]');
  await page.click('#trilho3d [data-faixa-abre="cortar"]'); await page.click('#faixa3d [data-corte="x"]');
  await page.click('#trilho3d [data-faixa-abre="explodir"]'); await page.fill('#t3Explodir', '40');
  const t3 = await page.evaluate(() => ({ barra:getComputedStyle(document.querySelector('.vista>.barra')).display, fix:document.getElementById('bFix').getAttribute('aria-pressed'),
    corte:document.getElementById('selCorte').value, exp:document.getElementById('rExplodir').value, faixa:!document.getElementById('faixa3d').hidden }));
  // item 117 (Nathan, 18/12): botão da tela cheia no canto inferior direito; na tela cheia as ferramentas ficam numa linha embaixo,
  // todas recebem o toque, a faixa abre acima delas e "Sair" fica no mesmo canto, também no Esquema
  await page.click('#faixa3dFechar');
  const medirFoco = () => page.evaluate(() => { const bs = [...document.querySelectorAll('#trilho3d button, #bTelaCheia')], rs = bs.map(b => b.getBoundingClientRect()), s = rs.at(-1), H = innerHeight, W = innerWidth, fx = document.getElementById('faixa3d');
    return { semToque:bs.filter((b, i) => { const el = document.elementFromPoint(rs[i].left + rs[i].width/2, rs[i].top + rs[i].height/2); return !(el === b || b.contains(el)) || rs[i].height < 44 || rs[i].width < 40 || b.scrollWidth > b.clientWidth; }).map(b => b.textContent.trim()),
      umaLinha:rs.every(r => Math.abs(r.top - s.top) < 2) && s.top > H - 90, canto:W - s.right <= 12 && H - s.bottom <= 20, sair:bs.at(-1).textContent.trim(), faixaAcima:fx.hidden || fx.getBoundingClientRect().bottom <= s.top }; });
  const cantoNormal = await page.evaluate(() => { const r = document.getElementById('bTelaCheia').getBoundingClientRect(), b = document.getElementById('ladoPuxar').getBoundingClientRect(); return innerWidth - r.right <= 12 && b.top - r.bottom >= 0 && b.top - r.bottom < 30; });
  await page.click('#bTelaCheia'); const foco = [];
  for (const [width, height] of [[390, 844], [360, 600], [844, 390]]) { await page.setViewportSize({ width, height }); await page.waitForTimeout(250); foco.push(await medirFoco()); }
  await page.setViewportSize({ width:390, height:844 }); await page.click('#trilho3d [data-faixa-abre="cortar"]'); foco.push(await medirFoco()); await page.click('#faixa3dFechar');
  await page.click('#bEsquema'); const sairNoEsquema = await page.evaluate(() => { const b = document.getElementById('bTelaCheia'), r = b.getBoundingClientRect(), el = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2); return el === b || b.contains(el); });
  await page.click('#bTelaCheia'); const saiu = await page.evaluate(() => !document.body.classList.contains('foco')); await page.click('#b3D');
  const focoOk = cantoNormal && sairNoEsquema && saiu && foco.every(f => !f.semToque.length && f.umaLinha && f.canto && f.sair === 'Sair' && f.faixaAcima);
  // Materiais: as 6 abas; Particular entra na compra
  await page.click('#etapas [data-etapa="materiais"]');
  await page.click('[data-mat-aba="particular"]');
  await page.fill('#formParticular [name="nome"]', 'Lixeira deslizante 2 × 15 L'); await page.fill('#formParticular [name="qtd"]', '2'); await page.fill('#formParticular [name="preco"]', '150');
  await page.click('#formParticular button[type="submit"]'); await page.waitForTimeout(200);
  const mat = await page.evaluate(() => { const c = window.__configurador.estado.compras, l = c.linhas.find(x => x.grupo === 'Particular');
    return { abas:[...document.querySelectorAll('[data-mat-aba]')].map(b => b.textContent.trim()), visiveis:[...document.querySelectorAll('[data-secao="materiais"][data-mat]')].filter(s => !s.hidden).map(s => s.dataset.mat),
      linha: l && { nome:l.nome, compra:l.compra, total:l.total }, salvo:(window.__configurador.estado.projeto.particulares || []).length,
      mdf:document.querySelector('[data-mat="mdf"]').hidden }; });
  const ok = focoOk && !alcance.length && cheia.altura3d >= 840 && cheia.barraAcimaEtapas && cheia.barraVisivel && painelAbriu && JSON.stringify(etapas) === JSON.stringify(['montar:Montar', 'corte:Conferência', 'materiais:Materiais', 'compras:Compras'])
    && Math.abs(topo.nome - topo.desfazer) < 20 && topo.largura <= 390
    && t3.barra === 'none' && t3.fix === 'true' && t3.corte === 'x' && t3.exp === '40' && t3.faixa
    && mat.abas.length === 6 && mat.abas[5] === 'Particular' && JSON.stringify(mat.visiveis) === '["particular"]' && mat.mdf
    && mat.linha?.compra === 2 && mat.linha?.total === 300 && mat.salvo === 1 && !erros.length;
  if (!ok) { falhas++; console.log('TELA DO CELULAR (94/95) ERRADO  ' + JSON.stringify({ cantoNormal, foco, sairNoEsquema, saiu, alcance, cheia, painelAbriu, etapas, topo, t3, mat, paginaErros: erros })); }
  else console.log('TELA DO CELULAR (94/95) OK  ' + JSON.stringify({ topo, t3, mat:mat.linha }));
  await page.close();
  // 13/12: num celular o endereço principal do 3D (jsdelivr) falhou e o programa não abriu. Com ele bloqueado,
  // o programa tem que abrir pelo endereço reserva e o diagnóstico tem que anotar a falha.
  const p2 = await ctx.newPage(); const erros2 = [];
  p2.on('pageerror', e => erros2.push(e.message));
  await p2.route('**/*', route => {
    const u = route.request().url();
    if (u.startsWith('http://teste/')) return route.fulfill({ body: pagina, contentType: 'text/html' });
    if (u.includes('cdn.jsdelivr.net')) return route.abort();
    const m = u.match(/three@0\.160\.0\/(.*)$/);
    if (m) return route.fulfill({ path: nm('three/' + m[1]), contentType: 'application/javascript' });
    return route.abort();
  });
  await p2.goto('http://teste/');
  const abriu = await p2.waitForFunction(() => window.__configurador?.estado?.res, null, { timeout: 20000 }).then(() => true, () => false);
  if (!abriu || erros2.length) { falhas++; console.log('3D PELO ENDEREÇO RESERVA ERRADO  ' + JSON.stringify({ abriu, erros2 })); }
  else console.log('3D PELO ENDEREÇO RESERVA OK');
  await p2.close();
  return falhas;
} };
