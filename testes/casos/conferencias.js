// Item 92: conferências automáticas do núcleo (conferencia-pecas.js). Em 20 móveis — formulários, métodos de construção,
// mesa suspensa e 3 colunas, com e sem perfil G em gaveta, porta, basculante e gaveta interna — nenhuma peça pode
// atravessar outra, nenhum perfil pode entrar no MDF e nenhum furo pode sair da peça, encostar na borda ou cruzar outro.
// E a conferência precisa pegar o defeito de propósito (base 40 mm mais larga atravessando as laterais).
// Item 86: nenhuma entrada de parafuso tapada por peça montada antes; furação igual às ligações; cavilha onde a entrada fica tapada.

module.exports = { id:'conferencias', descricao:'Peças que se atravessam, perfil dentro do MDF, furos ruins (item 92)', async executar({ ctx, pagina, nm }) {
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
    const T = window.__configurador.TIPOS, clone = o => JSON.parse(JSON.stringify(o)), M = () => clone(T.modulo.padrao);
    const mesa = (m, x = {}, pux) => { Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } });
      m.construcao = { ...m.construcao, beiral:0, ...x }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[], ...(pux ? { puxador:pux } : {}) }; return m; };
    const col = (m, pux) => { Object.assign(m, { largura:1500, altura:900, profundidade:550 }); const P = pux ? { puxador:pux } : {};
      m.raiz = { tipo:'dividir', dir:'v', sep:'divisoria', partes:[
        { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'porta', lado:'esq' }, conteudo:[{ tipo:'prateleira' }], ...P } },
        { medida:'auto', no:{ tipo:'dividir', dir:'h', sep:'divisoria', partes:[ { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[], ...P } }, { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'basculante' }, conteudo:[], ...P } } ] } },
        { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'2portas' }, conteudo:[], ...P } } ] }; return m; };
    const armG = clone(T.armario.padrao); armG.puxadorPorta = 6; armG.puxadorGaveta = 6;
    const casos = {
      gabinete:['gabinete', clone(T.gabinete.padrao)], armario:['armario', clone(T.armario.padrao)], armarioPerfil:['armario', armG], livre:['modulo', M()],
      passante:['modulo', Object.assign(M(), { construcao:{ ...M().construcao, topoPassante:true } })], entre:['modulo', Object.assign(M(), { metodo:'topo-base-passantes' })],
      minifix:['modulo', Object.assign(M(), { metodoAjustes:{ ...M().metodoAjustes, juncao:'minifix' } })], cavilha:['modulo', Object.assign(M(), { metodoAjustes:{ ...M().metodoAjustes, juncao:'cavilha' } })],
      gabAtual:['modulo', Object.assign(M(), { metodo:'gabinete-atual' })], rasgo:['modulo', Object.assign(M(), { metodo:'fundo-rasgo' })], profundo:['modulo', Object.assign(M(), { profundidade:650 })],
      mesa:['modulo', mesa(M())], mesaG:['modulo', mesa(M(), {}, '6')], mesaGPassante:['modulo', mesa(M(), { topoPassante:true }, '6')], mesaGEmbutida:['modulo', mesa(M(), { frenteGaveta:'embutida' }, '6')],
      col:['modulo', col(M())], colG:['modulo', col(M(), '6')], colGPassante:['modulo', col(Object.assign(M(), { construcao:{ ...M().construcao, topoPassante:true } }), '6')],
    };
    const confere = e => /Peças se atravessando|Furação com problema/.test(e);
    const out = {};
    for (const [k, [tipo, p]] of Object.entries(casos)) { const res = T[tipo].gerar(p);
      // item 86: nenhuma entrada de parafuso tapada por peça montada antes da ligação; furação igual às ligações
      const C = window.__configurador, fx = C.calcularFixacoes(res.pecas), chave = C.chaveMontagem(res.pecas), id = i => res.pecas.find(q => q.id === i);
      const tapadas = fx.filter(f => f.atravessa && /^paraf-/.test(f.tipo)).filter(f => { const A = id(f.atravessa), B = id(f.dono), fora = f.p.map((v, i) => v - f.dir[i] * 0.5);
        const kJ = C.antesDe(chave(A), chave(B)) ? chave(B) : chave(A);
        return res.pecas.some(q => q.lista && q.box && q !== A && q !== B && [0,1,2].every(i => fora[i] > q.box[2*i] - 0.01 && fora[i] < q.box[2*i+1] + 0.01) && C.antesDe(chave(q), kJ)); });
      out[k] = { achou:[...(res.erros || []).filter(confere), ...(res.erros || []).filter(e => /Furação diverge/.test(e)), ...tapadas.map(f => `entrada tapada ${f.tipo} → ${f.dono}`)],
        perfis:res.pecas.filter(q => q.forma?.modelo === 'perfil').length, noLugar:fx.filter(f => f.noLugarDe).length }; }
    const base = M(); base.pecasAjuste = { base:{ medidas:{ x:{ valor:(T.modulo.gerar(M()).pecas.find(q => q.id === 'base').comp) + 40, fixo:'centro' } } } };
    out.defeito = { achou:(T.modulo.gerar(base).erros || []).filter(confere) };
    return out;
  });
  const prob = [];
  for (const [k, v] of Object.entries(r)) if (k !== 'defeito' && v.achou.length) prob.push(`${k}: ${v.achou.join(' / ')}`);
  for (const k of ['armarioPerfil', 'mesaG', 'mesaGPassante', 'mesaGEmbutida', 'colG', 'colGPassante']) if (!r[k].perfis) prob.push(`${k}: o caso não tem perfil G (o teste não estaria conferindo nada)`);
  if (!r.defeito.achou.length) prob.push('a conferência não pegou a base atravessando as laterais');
  if (!r.armario.noLugar) prob.push('armário com travessas dos dois lados da divisória sem a cavilha no lugar do parafuso tapado (item 86)');
  if (erros.length) prob.push('erro na página: ' + erros.join(' | '));
  if (prob.length) { falhas++; console.log('CONFERÊNCIAS DO NÚCLEO (92) ERRADO\n  ' + prob.join('\n  ')); }
  else console.log('CONFERÊNCIAS DO NÚCLEO (92) OK');
  await page.close();
  return falhas;
} };
