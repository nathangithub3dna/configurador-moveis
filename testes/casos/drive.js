// Item 81: Google Drive — salvar escolhendo nome e pasta, abrir navegando nas pastas, versões do mesmo nome numa linha só.
// O Drive de verdade só existe dentro do Claude; aqui um Drive de mentira, em memória, responde às mesmas chamadas.

module.exports = { id:'drive', descricao:'Salvar e abrir no Google Drive (pastas, nome, versões)', async executar({ ctx, pagina, nm }) {
  let falhas = 0;
  const page = await ctx.newPage(); const erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.setViewportSize({ width: 420, height: 860 });
  await page.addInitScript(() => {
    try { localStorage.clear(); } catch (e) {}
    const F = 'application/vnd.google-apps.folder', D = window.__drive = { n:0, files:[], chamadas:[] };
    const add = o => { const f = { id:'f' + (++D.n), modifiedTime:new Date(Date.now() + D.n*1000).toISOString(), ...o }; D.files.push(f); return f; };
    const raiz = add({ title:'Projetos de móveis', mimeType:F, parent:'root' });
    add({ title:'Quero ver', mimeType:F, parent:raiz.id }); add({ title:'Cópias automáticas', mimeType:F, parent:raiz.id });
    D.add = add; D.raiz = raiz.id;
    const b64 = t => btoa(String.fromCharCode(...new TextEncoder().encode(t)));
    window.claude = { use: async () => ({ callTool: async (srv, tool, a) => {
      D.chamadas.push([tool, a]);
      if (tool === 'search_files') {
        const q = a.query, t = /title = '([^']*)'/.exec(q)?.[1], p = /'([^']+)' in parents/.exec(q)?.[1], pasta = /mimeType = 'application\/vnd.google-apps.folder'/.test(q);
        let r = D.files.filter(f => (!t || f.title === t) && (!p || f.parent === p) && (!pasta || f.mimeType === F));
        r = r.slice().sort((x, y) => y.modifiedTime.localeCompare(x.modifiedTime));
        return { payload:{ files:r.slice(0, a.pageSize || 100).map(({ content, ...f }) => f) } };
      }
      if (tool === 'create_file') { const f = add({ title:a.title, mimeType:a.contentMimeType, parent:a.parentId || 'root', content:a.textContent }); return { payload:{ id:f.id } }; }
      if (tool === 'download_file_content') return { payload:{ content:b64(D.files.find(f => f.id === a.fileId).content) } };
      throw { code:'tool_desconhecida' };
    } }) };
  });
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
  // dois salvamentos antigos do mesmo projeto, com nome interno diferente do nome do arquivo, e um arquivo feito à mão
  await page.evaluate(() => { const e = window.__configurador.estado, D = window.__drive;
    const txt = nome => JSON.stringify({ app:'Configurador de Móveis', versao:1, tipo:e.projeto.tipo, nome, parametros:e.projeto.parametros });
    D.add({ title:'Mesa — 2026-12-11 18h40.json', mimeType:'application/json', parent:D.raiz, content:txt('Nome antigo') });
    D.add({ title:'Mesa — 2026-12-12 10h11.json', mimeType:'application/json', parent:D.raiz, content:txt('Nome antigo') });
    D.add({ title:'mesa-a-mao.json', mimeType:'application/json', parent:D.raiz, content:txt('Outro') }); });
  const lista = () => page.evaluate(() => ({ cam:[...document.querySelectorAll('#dlgDrive .drive-pasta-cam')].map(b => b.textContent),
    itens:[...document.querySelectorAll('#dlgDrive [data-lista="arquivos"] > li')].map(li => li.innerText.replace(/\s+/g, ' ').trim()),
    nota:document.querySelector('#dlgDrive [data-texto="nota"]').textContent }));
  // ABRIR: pastas primeiro (cópias automáticas por último), o mesmo nome numa linha só com as versões anteriores
  await page.evaluate(() => document.getElementById('btnDriveAbrir').click()); await page.waitForFunction(() => /projeto/.test(document.querySelector('#dlgDrive [data-texto="nota"]').textContent));
  const abrir1 = await lista();
  await page.click('#dlgDrive .drive-versoes'); await page.waitForTimeout(100);
  const comVersoes = await lista();
  await page.click('#dlgDrive .drive-grupo > .drive-arq[data-nome="Mesa"]'); await page.waitForFunction(() => !document.getElementById('dlgDrive').open);
  const aberto = await page.evaluate(() => ({ nome:window.__configurador.estado.projeto.nome, campo:document.getElementById('nomeProjeto').value }));
  // SALVAR: nome preenchido, entrar em "Quero ver", criar pasta "Clientes", trocar o nome e salvar
  await page.evaluate(() => document.getElementById('btnDriveSalvar').click()); await page.waitForFunction(() => /Vai salvar/.test(document.querySelector('#dlgDrive [data-texto="nota"]').textContent));
  const nomeSugerido = await page.inputValue('#dlgDrive [data-campo="nomeDrive"]');
  await page.click('#dlgDrive .drive-pasta >> text=Quero ver'); await page.waitForFunction(() => /Quero ver/.test(document.querySelector('#dlgDrive [data-texto="nota"]').textContent));
  await page.click('#dlgDrive [data-acao="nova-pasta"]'); await page.fill('#dlgDrive [data-campo="novaPasta"]', 'Clientes');
  await page.click('#dlgDrive [data-acao="criar-pasta"]'); await page.waitForFunction(() => /"Clientes"/.test(document.querySelector('#dlgDrive [data-texto="nota"]').textContent));
  const naPastaNova = await lista();
  await page.fill('#dlgDrive [data-campo="nomeDrive"]', 'Mesa nova');
  await page.click('#dlgDrive [data-acao="salvar-aqui"]'); await page.waitForFunction(() => !document.getElementById('dlgDrive').open);
  const salvo = await page.evaluate(() => { const D = window.__drive, f = D.files[D.files.length - 1], pai = D.files.find(x => x.id === f.parent), avo = D.files.find(x => x.id === pai?.parent);
    return { titulo:f.title, pasta:pai?.title, pastaDaPasta:avo?.title, nomeNoArquivo:JSON.parse(f.content).nome, nomeProjeto:window.__configurador.estado.projeto.nome }; });
  // ABRIR de novo: começa na última pasta usada
  await page.evaluate(() => document.getElementById('btnDriveAbrir').click()); await page.waitForFunction(() => /projeto/.test(document.querySelector('#dlgDrive [data-texto="nota"]').textContent));
  const abrir2 = await lista();
  await page.click('#dlgDrive [data-acao="fechar-drive"]');
  const t = { abrir1, comVersoes, aberto, nomeSugerido, naPastaNova, salvo, abrir2 };
  const ok = JSON.stringify(abrir1.itens.slice(0, 2)) === JSON.stringify(['📁 Quero ver', '📁 Cópias automáticas'])
    && abrir1.itens.some(x => /^mesa-a-mao /.test(x)) && abrir1.itens.filter(x => /^Mesa /.test(x)).length === 1 && abrir1.itens.some(x => /^Mesa .*1 versão/.test(x))
    && comVersoes.itens.some(x => /^Mesa .*10h11 Ocultar versões Mesa .*18h40$/.test(x))
    && aberto.nome === 'Mesa' && aberto.campo === 'Mesa' && nomeSugerido === 'Mesa'
    && JSON.stringify(naPastaNova.cam) === JSON.stringify(['Projetos de móveis', 'Quero ver', 'Clientes'])
    && /^Mesa nova — \d{4}-\d{2}-\d{2} \d{2}h\d{2}\.json$/.test(salvo.titulo) && salvo.pasta === 'Clientes' && salvo.pastaDaPasta === 'Quero ver'
    && salvo.nomeNoArquivo === 'Mesa nova' && salvo.nomeProjeto === 'Mesa nova'
    && JSON.stringify(abrir2.cam) === JSON.stringify(['Projetos de móveis', 'Quero ver', 'Clientes']) && abrir2.itens.length === 1 && /^Mesa nova hoje/.test(abrir2.itens[0])
    && !erros.length;
  if (!ok) { falhas++; console.log('GOOGLE DRIVE (81) ERRADO  ' + JSON.stringify({ ...t, paginaErros: erros })); }
  else console.log('GOOGLE DRIVE (81) OK');
  await page.close();
  return falhas;
} };
