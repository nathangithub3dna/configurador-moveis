// Item 85: furos das folhas × parafusos do 3D/compras — uma regra só, conferida em 17 móveis (auditoria de 13/12/2026).
// Nenhum móvel pode sair com "Furação diverge das fixações"; minifix/cavilha sem parafuso 4 × 50 nas mesmas ligações;
// fixação na parede que não fecha a conta sem furo e sem bucha; travessa única não atravessa divisória.

module.exports = { id:'furacao', descricao:'Furos das folhas iguais aos parafusos (item 85)', async executar({ ctx, pagina, nm }) {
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
  const r = await page.evaluate(() => {
    const C = window.__configurador, T = C.TIPOS, clone = o => JSON.parse(JSON.stringify(o)), M = () => clone(T.modulo.padrao);
    const mesa = (m, extra = {}) => { Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } });
      m.construcao = { ...m.construcao, beiral:0, ...extra }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; return m; };
    const col3 = m => { Object.assign(m, { largura:1500, altura:900, profundidade:550 });
      m.raiz = { tipo:'dividir', dir:'v', sep:'divisoria', partes:[ { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'porta', lado:'esq' }, conteudo:[{ tipo:'prateleira' }] } }, { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] } }, { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'2portas' }, conteudo:[] } } ] }; return m; };
    const casos = {
      gabinete: ['gabinete', clone(T.gabinete.padrao)], armario: ['armario', clone(T.armario.padrao)], livre: ['modulo', M()],
      passante: ['modulo', Object.assign(M(), { construcao:{ ...M().construcao, topoPassante:true } })],
      entre: ['modulo', Object.assign(M(), { metodo:'topo-base-passantes' })],
      minifix: ['modulo', Object.assign(M(), { metodoAjustes:{ ...M().metodoAjustes, juncao:'minifix' } })],
      cavilha: ['modulo', Object.assign(M(), { metodoAjustes:{ ...M().metodoAjustes, juncao:'cavilha' } })],
      gabAtual: ['modulo', Object.assign(M(), { metodo:'gabinete-atual' })], rasgo: ['modulo', Object.assign(M(), { metodo:'fundo-rasgo' })],
      profundo: ['modulo', Object.assign(M(), { profundidade:650 })],
      mesa: ['modulo', mesa(M())], mesaPassante: ['modulo', mesa(M(), { topoPassante:true })], mesaEmbutida: ['modulo', mesa(M(), { frenteGaveta:'embutida' })],
      mesa100: ['modulo', mesa(M(), { fixacaoParede:{ uso:'mesa', cargaKg:100 } })],
      col3: ['modulo', col3(M())], col3Passante: ['modulo', col3(Object.assign(M(), { construcao:{ ...M().construcao, topoPassante:true } }))],
    };
    const out = {};
    for (const [k, [tipo, p]] of Object.entries(casos)) { const res = T[tipo].gerar(p), fx = res.fixacoes || [];
      const caixa = res.pecas.filter(q => q.lista && q.box), sobre = [];
      for (let i = 0; i < caixa.length; i++) for (let j = i + 1; j < caixa.length; j++) { const a = caixa[i], b = caixa[j];
        if ([a, b].some(q => q.papel === 'fundo')) continue;   // fundo em rasgo entra no canal de propósito
        if ([0,1,2].every(e => Math.min(a.box[2*e+1], b.box[2*e+1]) - Math.max(a.box[2*e], b.box[2*e]) > 1)) sobre.push(a.id + '×' + b.id); }
      out[k] = { diverge: res.erros.filter(e => /Furação diverge/.test(e)), sobre,
        p4050: fx.filter(f => f.tipo === 'paraf-40x50').length, minifix: res.pecas.filter(q => q.papel === 'minifix').length,
        buchas: res.pecas.filter(q => q.papel === 'travessa-fixacao').reduce((s, q) => s + (q.des?.furos || []).filter(f => f.tipo === 'parede').length, 0),
        montagem: res.pecas.reduce((s, q) => s + (q.des?.furos || []).filter(f => f.tipo === 'montagem').length, 0) };
    }
    return out;
  });
  const prob = [];
  for (const [k, v] of Object.entries(r)) { if (v.diverge.length) prob.push(`${k}: ${v.diverge.join(' / ')}`); if (v.sobre.length) prob.push(`${k}: peças se atravessam ${v.sobre.join(', ')}`); }
  if (!(r.minifix.p4050 < r.livre.p4050 && r.minifix.minifix > 0)) prob.push(`minifix ainda leva parafuso 4 × 50 nas mesmas ligações (${r.minifix.p4050} × ${r.livre.p4050})`);
  if (!(r.cavilha.p4050 < r.livre.p4050)) prob.push('cavilha ainda leva parafuso 4 × 50 nas mesmas ligações');
  // Nathan 14/12: móvel suspenso nunca fica abaixo do mínimo; sem fechar a conta, ficam todos os que cabem (+ o erro)
  if (r.mesa100.buchas < 5) prob.push(`fixação que não fecha a conta ficou com ${r.mesa100.buchas} furo(s) de parede (mínimo 5)`);
  if (!(r.mesa.buchas > 0 && r.mesa.montagem > 0 && r.mesaPassante.montagem > 0)) prob.push('mesa suspensa sem furos de parede ou de montagem');
  if (erros.length) prob.push('erro na página: ' + erros.join(' | '));
  if (prob.length) { falhas++; console.log('FURAÇÃO × FIXAÇÕES (85) ERRADO\n  ' + prob.join('\n  ')); }
  else console.log('FURAÇÃO × FIXAÇÕES (85) OK');
  await page.close();
  return falhas;
} };
