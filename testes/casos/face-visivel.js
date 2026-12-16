// Item 88 (Nathan, 14–15/12/2026): cabeça de parafuso em face aparente segue a opção do móvel.
// Travas: projeto salvo sem a opção não muda; móvel novo nasce com escareado + tapa-furo adesivo; face de baixo do suspenso só ele decide;
// nenhuma cabeça à vista nas opções que escondem; furos das duas peças iguais às ligações, sem cruzar outro furo.
module.exports = { id:'face-visivel', descricao:'Face visível: cabeça de parafuso em face aparente (item 88)', async executar({ ctx, pagina, nm }) {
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
    const C = window.__configurador, T = C.TIPOS, clone = o => JSON.parse(JSON.stringify(o)), M = () => clone(T.modulo.padrao), prob = [];
    const exige = (ok, txt) => { if (!ok) prob.push(txt); };
    const conta = (r, f) => r.fixacoes.filter(f).length, visivel = f => f.face === 'aparente' && /^paraf/.test(f.tipo) && !f.cab;
    const cons = (m, x) => { m.construcao = { ...m.construcao, ...x }; return m; };
    const mesa = x => { const m = M(); Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null }, raiz:{ tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] } });
      return cons(m, { beiral:0, topoPassante:true, fixacaoParede:{ modo:'manual', fileiras:2 }, ...x }); };
    const col3 = x => { const m = M(), vao = (tipo, conteudo = []) => ({ medida:'auto', no:{ tipo:'vao', frente:{ tipo }, conteudo } }); Object.assign(m, { largura:1500, altura:900, profundidade:550 });
      m.raiz = { tipo:'dividir', dir:'v', sep:'divisoria', partes:[vao('porta', [{ tipo:'prateleiras', n:2, min:100 }]), vao('gaveta'), vao('2portas')] }; return cons(m, x); };
    const moveis = { livre:M, passante:() => cons(M(), { topoPassante:true, beiral:0 }), entre:() => Object.assign(M(), { metodo:'topo-base-passantes' }), rasgo:() => Object.assign(M(), { metodo:'fundo-rasgo' }),
      travessas:() => Object.assign(M(), { metodo:'gabinete-atual' }), profundo:() => Object.assign(M(), { profundidade:650 }), mesa:() => mesa({ baixoAparente:true }), mesaEmbutida:() => mesa({ baixoAparente:true, frenteGaveta:'embutida' }),
      col3:() => col3({}), col3Passante:() => col3({ topoPassante:true, beiral:0 }), chapa15:() => cons(M(), { espMDF:15 }) };
    // 1. todas as opções em todos os móveis
    for (const [nome, faz] of Object.entries(moveis)) {
      const base = T.modulo.gerar(cons(faz(), { cabecaAparente:'parafuso' })), n = conta(base, f => f.face === 'aparente');
      exige(n > 0, `${nome}: nenhuma face aparente`);
      for (const modo of ['adesivo', 'tampao', 'minifix', 'cavilha']) {
        const r = T.modulo.gerar(cons(faz(), { cabecaAparente:modo })), rot = `${nome}/${modo}`;
        const novos = r.erros.filter(e => !base.erros.includes(e)); exige(!novos.length, `${rot}: ${novos.join(' / ')}`);
        exige(conta(r, visivel) === 0, `${rot}: ${conta(r, visivel)} cabeça(s) à vista`);
        if (modo === 'adesivo' || modo === 'tampao') exige(conta(r, f => f.tampa) === n && r.ferragens.filter(f => /^tapa-furo/.test(f.ref)).reduce((s, f) => s + f.qtd, 0) === n, `${rot}: tapa-furos diferentes das ${n} cabeças`);
        else exige(conta(r, f => f.face === 'aparente') >= n, `${rot}: menos ligações que os ${n} parafusos`);
        // furos das duas peças, um para cada ligação; ponta dentro da peça
        const esperados = r.fixacoes.flatMap(f => f.furos || []).length, feitos = r.pecas.reduce((s, q) => s + (q.des?.furos || []).filter(f => f.lig).length, 0);
        exige(esperados === feitos, `${rot}: ${feitos} furos nas folhas para ${esperados} das ligações`);
        exige(r.ferragens.filter(f => f.ref === 'minifix-15').reduce((s, f) => s + f.qtd, 0) === conta(r, f => f.tipo === 'minifix-15'), `${rot}: compra de minifix diferente do 3D`);
        for (const f of r.fixacoes.filter(f => f.furos)) { const d = r.pecas.find(q => q.id === f.dono), p = f.p.map((v, i) => v + f.dir[i] * (f.comp - 1)); if (![0, 1, 2].every(i => p[i] >= d.box[2*i] && p[i] <= d.box[2*i+1])) prob.push(`${rot}: ponta fora de ${f.dono}`); }
      }
    }
    // 2. projeto salvo sem a opção: igual ao de antes (só parafuso, nenhum aviso novo)
    const salvo = mesa({}); delete salvo.construcao.cabecaAparente; C.abrirProjetoTexto(JSON.stringify({ tipo:'modulo', nome:'Salvo', parametros:salvo }));
    const s = C.estado.res; exige(!C.estado.projeto.parametros.construcao.cabecaAparente && conta(s, f => f.cab || f.tampa || f.furos) === 0 && !s.avisos.some(a => /^Face/.test(a)), 'projeto salvo mudou sozinho');
    exige(conta(s, f => f.atravessa === 'topo') === 12 && conta(s, f => /^lateral-(esq|dir)$/.test(f.atravessa)) === 10 && conta(s, f => f.atravessa === 'base') === 6, 'mesa: contagem de cabeças diferente de 12 + 10 + 6');
    exige(T.modulo.padrao.construcao.cabecaAparente === 'adesivo', 'móvel novo não nasce com tapa-furo adesivo');
    // 3. face de baixo do suspenso: sem escolha avisa e fica parafuso; sim cobre; não deixa parafuso sem aviso
    const bx = v => { const r = T.modulo.gerar(mesa({ cabecaAparente:'adesivo', ...(v === undefined ? {} : { baixoAparente:v }) })); return [conta(r, f => f.tampa && f.dono === 'base'), r.avisos.some(a => /^Face de baixo/.test(a))]; };
    exige(JSON.stringify([bx(), bx(true), bx(false)]) === '[[0,true],[6,false],[0,false]]', 'face de baixo: ' + JSON.stringify([bx(), bx(true), bx(false)]));
    // 4. lado encostado e correção por peça
    const lat = (x, aj) => { const m = cons(M(), x); if (aj) m.pecasAjuste = aj; const r = T.modulo.gerar(m); return ['esq', 'dir'].map(l => conta(r, f => f.tampa && f.dono === 'lateral-' + l)); };
    const [e0, d0] = lat({}); exige(e0 > 0 && d0 > 0, 'móvel livre padrão sem cabeça nas laterais');
for (const t of ['armario', 'gabinete']) { const pf = clone(T[t].padrao), r = T[t].gerar(pf); exige(!(r.fixacoes || C.calcularFixacoes(r.pecas)).some(f => f.cab || f.tampa || f.furos), `formulário ${t} mudou`); }
    exige(JSON.stringify(lat({ paredeEsq:true, vizinhoDir:true })) === '[0,0]', 'lateral encostada ainda conta como aparente');
    exige(JSON.stringify(lat({ paredeEsq:true }, { 'lateral-esq':{ face:'aparente' }, 'lateral-dir':{ face:'escondida' } })) === JSON.stringify([e0, 0]), 'correção por peça não valeu');
    // 5. ambiente: torre ao lado de balcão só esconde a parte coberta; parede do canto esconde; balcão sob a pedra esconde em cima
    const amb = { formato:'L', paredes:[{ nome:'A', comprimento:3000, altura:2600 }, { nome:'B', comprimento:2200, altura:2600 }], pontos:[], tampo:{ esp:20, balanco:20 }, modulos:[], livres:[] };
    amb.modulos.push(C.AMB.novoModulo('balcao', 0, 0), C.AMB.novoModulo('torre', 0, 800)); const ra = T.ambiente.gerar(amb), tampas = id => conta(ra, f => f.tampa && f.dono === id);
    const torre = ra.fixacoes.filter(f => f.atravessa === 'M2-lateral-esq');
    exige(tampas('M1-lateral-esq') === 0 && tampas('M1-lateral-dir') === 0, 'ambiente: balcão entre a parede e a torre com lateral aparente');
    exige(torre.some(f => f.face === 'modulo') && torre.some(f => f.face === 'aparente') && torre.every(f => (f.face === 'modulo') === (f.p[1] < 850)), 'ambiente: lateral da torre devia aparecer só acima do balcão');
    exige(tampas('M2-lateral-dir') > 0 && tampas('M1-topo') === 0, 'ambiente: lateral livre da torre sem tapa-furo, ou topo sob a pedra com');
    const b2 = clone(amb); b2.modulos = [C.AMB.novoModulo('balcao', 1, 0)]; const rb = T.ambiente.gerar(b2), nb = l => conta(rb, f => f.tampa && f.dono === 'M1-lateral-' + l);
    exige(nb('dir') === 0 && nb('esq') > 0, 'ambiente: na parede B o lado do canto é o direito do módulo');
    return prob;
  });
  // 6. pela tela: opção em Construção, face de baixo, e correção na ficha da peça
  const tela = await page.evaluate(async () => {
    const C = window.__configurador, muda = (sel, v) => { const e = document.querySelector(sel); if (!e) return false; e.value = v; e.dispatchEvent(new Event('change', { bubbles:true })); return true; };
    const n = id => C.estado.res.fixacoes.filter(f => f.tampa && f.dono === id).length, o = {};
    o.inicio = document.querySelector('#form [data-modulo="cabeca"]').value;
    muda('#form [data-modulo="cabeca"]', 'adesivo'); o.topo = n('topo');
    muda('#form [data-modulo="faceBaixo"]', 'sim'); o.base = n('base');
    muda('#form [data-modulo="ladoEsq"]', 'modulo'); o.esq = n('lateral-esq');
    C.selecionar('topo'); o.auto = document.querySelector('#fAjuste [data-aj-face] option').textContent; muda('#fAjuste [data-aj-face]', 'escondida'); o.topoCorrigido = n('topo');
    o.nota = document.querySelector('#form [data-texto="notaFaces"]').textContent;
    C.selecionar('lateral-dir'); o.discos = [...C.nosAtual().get('lateral-dir').mover.children].filter(x => x.userData.fix?.tampa && x.visible).length;
    const pc = C.estado.res.pecas.find(q => q.id === 'lateral-dir'); o.folha = /escareado Ø8/.test(C.folhaPecaSVG(pc, {}));
    for (const modo of ['minifix', 'cavilha', 'tampao']) { muda('#form [data-modulo="cabeca"]', modo); C.estado.res.pecas.filter(q => q.lista).forEach(q => C.folhaPecaSVG(q, {})); C.listaDesenhos(C.estado.res.pecas); C.gerarILogic(); }
    // quem fura à mão precisa da lista inteira: tabela que não cabe na folha ganha continuação com todos os furos
    muda('#form [data-modulo="cabeca"]', 'minifix'); const tr = C.estado.res.pecas.find(q => q.papel === 'travessa-fixacao'), fs = C.folhasDaPeca(tr, {});
    o.continua = fs.length === 2 && (fs[1].match(/<text/g) || []).length >= tr.des.furos.length * 7;
    return o;
  });
  const certo = { inicio:'parafuso', topo:12, base:6, esq:0, auto:'Automático (aparece)', topoCorrigido:0, discos:5, folha:true, continua:true };
  for (const [k, v] of Object.entries(certo)) if (tela[k] !== v) prob.push(`tela: ${k} = ${JSON.stringify(tela[k])} (esperado ${JSON.stringify(v)})`);
  if (!/Lateral direita 5/.test(tela.nota)) prob.push('tela: nota das faces: ' + tela.nota);
  if (erros.length) prob.push('erro na página: ' + erros.join(' | '));
  console.log(prob.length ? 'FACE VISÍVEL (88) ERRADO\n  ' + prob.join('\n  ') : 'FACE VISÍVEL (88) OK');
  await page.close();
  return prob.length ? 1 : 0;
} };
