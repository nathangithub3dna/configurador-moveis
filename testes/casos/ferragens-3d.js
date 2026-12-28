// Item 118 (Nathan, 27/12/2026): puxador em alça tubular (Hettich Asopus 128) e dobradiça com modelo 3D completo.
// Travas: o puxador tubular aparece no 3D com o tamanho da ficha (140 × 40, Ø12), em pé na porta e deitado na gaveta;
// cada dobradiça tem caneco na porta e braço + calço presos na lateral (não andam com a porta); a página não dá erro.
module.exports = { id:'ferragens-3d', descricao:'Puxador tubular e dobradiça 3D completa (item 118)', async executar({ ctx, pagina, nm }) {
  const page = await ctx.newPage(), erros = [];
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
  const prob = await page.evaluate(() => {
    const C = window.__configurador, prob = [], exige = (ok, txt) => { if (!ok) prob.push(txt); };
    const m = JSON.parse(JSON.stringify(C.TIPOS.modulo.padrao));
    const A = { ref:'pux-hettich-asopus-128', rot:'Hettich Asopus 128', modelo:'tubular', furacao:128, comp:140, larg:12, proj:40, cor:0xb9bec2 };
    Object.assign(m, { largura:800, altura:800, profundidade:450, puxadorPorta:{ ...A, altura:'topo-120' }, puxadorGaveta:{ ...A } });
    const vao = (tipo, medida = 'auto') => ({ medida, no:{ tipo:'vao', frente:{ tipo }, conteudo:[] } });
    m.raiz = { tipo:'dividir', dir:'h', sep:'prateleira', partes:[vao('gaveta', 200), vao('2portas')] };
    C.abrirProjetoTexto(JSON.stringify({ app:'Configurador de Móveis', tipo:'modulo', nome:'Teste 118', parametros:m }));
    const res = C.estado.res, nos = C.nosAtual();
    const tam = o => { o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; return [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z].map(v => Math.round(v)); };
    const pux = res.pecas.filter(q => q.papel === 'puxador');
    exige(pux.length === 3, `puxadores: ${pux.length} (esperado 3: 2 portas + 1 gaveta)`);
    const emPe = pux.filter(q => { const t = tam(nos.get(q.id).mesh); return t[1] === 140 && t[0] === 12 && t[2] === 40; }).length;
    const deitado = pux.filter(q => { const t = tam(nos.get(q.id).mesh); return t[0] === 140 && t[1] === 12 && t[2] === 40; }).length;
    exige(emPe === 2 && deitado === 1, `puxador tubular: ${emPe} em pé e ${deitado} deitado (esperado 2 e 1); tamanhos ${pux.map(q => tam(nos.get(q.id).mesh).join('×')).join(', ')}`);
    exige(res.ferragens.some(f => /Asopus/.test(f.item) && f.qtd === 3), 'compras sem 3 puxadores Asopus');
    const dob = res.pecas.filter(q => q.papel === 'dobradica');
    exige(dob.length >= 4, `dobradiças: ${dob.length}`);
    const bracos = [];
    for (const no of nos.values()) no.mover.traverse(o => { if (o !== no.mesh && o.userData.peca?.papel === 'dobradica') bracos.push({ dono:no.pc, o }); });
    exige(bracos.length === dob.length, `braços de dobradiça: ${bracos.length} (esperado ${dob.length})`);
    exige(bracos.every(b => b.dono.mov?.tipo !== 'porta'), 'braço da dobradiça preso numa peça que se mexe');
    exige(bracos.every(b => tam(b.o).some(v => v >= 45)), 'braço da dobradiça sem o comprimento do braço (47 = 58 menos a cabeça): ' + bracos.map(b => tam(b.o).join('×')).join(', '));
    exige(dob.every(q => { const t = tam(nos.get(q.id).mesh); return t.filter(v => v >= 34).length >= 1; }), 'caneco da dobradiça sem Ø35');
    exige(!res.erros?.length, 'erros no móvel: ' + (res.erros || []).join(' | '));
    return prob;
  });
  if (erros.length) prob.push('erro na página: ' + erros.join(' | '));
  console.log(prob.length ? 'FERRAGENS 3D (118) ERRADO\n  ' + prob.join('\n  ') : 'FERRAGENS 3D (118) OK');
  await page.close();
  return prob.length ? 1 : 0;
} };
