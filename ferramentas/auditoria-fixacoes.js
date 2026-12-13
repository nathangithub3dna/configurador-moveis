// Auditoria de 13/12/2026 (item 85): gera 17 móveis e confere furos × parafusos, sobreposições e peças sem função.
// Uso: npm run montar && node ferramentas/auditoria-fixacoes.js  (abre uma cópia do configurador-offline.html que expõe calcularFixacoes; ainda fora do npm run testar — item 85j).
const abrir = async () => {
  const fs = require('fs'), os = require('os'), path = require('path'), { chromium } = require('playwright');
  const raiz = path.join(__dirname, '..'), k = 'window.__configurador = {';
  const html = fs.readFileSync(path.join(raiz, 'configurador-offline.html'), 'utf8').replace(k, 'window.__aud = { calcularFixacoes }; ' + k);
  const arq = path.join(os.tmpdir(), 'auditoria-configurador.html'); fs.writeFileSync(arq, html);
  const pw = '/opt/pw-browsers', d = fs.existsSync(pw) && fs.readdirSync(pw).find(x => x.startsWith('chromium-'));
  const exe = d && path.join(pw, d, fs.readdirSync(path.join(pw, d)).find(x => x.startsWith('chrome-linux')), 'chrome');
  const b = await chromium.launch(exe ? { executablePath: exe } : {}), p = await b.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  await p.goto('file://' + arq); await p.waitForFunction(() => window.__configurador?.estado?.res, null, { timeout: 30000 });
  return { b, p, errs };
}; const fs=require('fs');
(async()=>{ const {b,p,errs}=await abrir();
const out = await p.evaluate(() => {
  const C = window.__configurador, AUD = window.__aud, T = C.TIPOS;
  const clone = o => JSON.parse(JSON.stringify(o));
  const dentro = (pt, bx, tol=0.6) => [0,1,2].every(i => pt[i] >= bx[2*i]-tol && pt[i] <= bx[2*i+1]+tol);
  const r1 = v => Math.round(v*10)/10;
  function auditar(nome, tipo, params) {
    const rel = { nome, tipo, erros:[], avisos:[], prob:[] };
    let res; try { res = T[tipo].gerar(params); } catch (e) { rel.prob.push('EXCEÇÃO ao gerar: ' + e.message); return rel; }
    rel.erros = res.erros || []; rel.avisos = res.avisos || [];
    const pecas = res.pecas || [];
    const fx = res.fixacoes || AUD.calcularFixacoes(pecas);
    const caixa = pecas.filter(q => q.lista && q.box);
    // peças com medida inválida
    for (const q of pecas) { if (q.box && q.box.some(v => !isFinite(v))) rel.prob.push(`${q.id}: medida inválida (NaN)`);
      if (q.lista && (!(q.comp > 0) || !(q.larg > 0))) rel.prob.push(`${q.id}: comprimento/largura ${q.comp}×${q.larg}`);
      if (!q.papel) rel.prob.push(`${q.id}: SEM FUNÇÃO`); }
    // peças que se atravessam (só as da lista de corte)
    for (let i=0;i<caixa.length;i++) for (let j=i+1;j<caixa.length;j++) { const a=caixa[i].box, c=caixa[j].box;
      const ov=[0,1,2].map(k=>Math.min(a[2*k+1],c[2*k+1])-Math.max(a[2*k],c[2*k]));
      if (ov.every(v=>v>1)) rel.prob.push(`SOBREPOSIÇÃO ${caixa[i].id} × ${caixa[j].id}: ${ov.map(r1).join(' × ')} mm`); }
    // furos fora da peça
    for (const q of pecas) for (const f of (q.des?.furos||[])) { const w=q.des.w, h=q.des.h;
      if (w && h && !f.face && (f.x < -0.5 || f.x > w+0.5 || f.y < -0.5 || f.y > h+0.5)) rel.prob.push(`${q.id}: furo ${f.tipo} fora da peça (${r1(f.x)},${r1(f.y)}) em ${r1(w)}×${r1(h)}`); }
    // furos de montagem em 3D
    const furos3 = [];
    for (const q of pecas) { const fs = (q.des?.furos||[]).filter(f => f.tipo === 'montagem'); if (!fs.length) continue; const bx=q.box;
      for (const f of fs) {
        if (q.papel === 'lateral') { const esq = q.lado === 'esq'; furos3.push({ peca:q.id, tipo:f.tipo, p:[esq?bx[0]:bx[1], f.y+bx[2], esq? bx[5]-f.x : f.x+bx[4]], dir:[esq?1:-1,0,0], eixo:0 }); }
        else if (q.papel === 'topo') furos3.push({ peca:q.id, tipo:f.tipo, p:[bx[0]+f.x, bx[3], bx[5]-f.y], dir:[0,-1,0], eixo:1 });
        else if (q.papel === 'base') furos3.push({ peca:q.id, tipo:f.tipo, p:[bx[0]+f.x, bx[2], bx[5]-f.y], dir:[0,1,0], eixo:1 });
        else rel.prob.push(`${q.id}: furo de montagem numa peça que a conferência não sabe ler (${q.papel})`);
      } }
    // cada parafuso de montagem: por qual peça entra
    const parafs = fx.filter(f => f.tipo === 'paraf-40x50').map(f => { const ent = caixa.find(q => dentro(f.p.map((v,i)=>v+f.dir[i]*0.5), q.box, 0));
      return { ...f, entra: ent?.id, entraPapel: ent?.papel }; });
    const perto = (s, h) => s.dir[h.eixo] !== 0 && [0,1,2].every(i => i === h.eixo || Math.abs(s.p[i]-h.p[i]) < 3);   // furo passante: vale dos dois lados
    const furados = new Set(furos3.map(f => f.peca));
    for (const h of furos3) { const sc = parafs.find(s => perto(s, h));
      if (!sc) { // o furo pega alguma peça do outro lado?
        const esp = (pc => pc.box[2*h.eixo+1]-pc.box[2*h.eixo])(pecas.find(q=>q.id===h.peca)); const alvo = caixa.find(q => q.id !== h.peca && (dentro(h.p.map((v,i)=>v+h.dir[i]*25), q.box, 0) || dentro(h.p.map((v,i)=>v-h.dir[i]*(25-esp)), q.box, 0)));
        rel.prob.push(`FURO SEM PARAFUSO: ${h.peca} em (${h.p.map(r1).join(', ')}) → ${alvo ? 'pegaria ' + alvo.id : 'NÃO PEGA PEÇA NENHUMA (furo no vazio)'}`); } }
    for (const s of parafs) { if (!s.entra) { rel.prob.push(`PARAFUSO que não entra em peça nenhuma: (${s.p.map(r1).join(', ')}) dono ${s.dono}`); continue; }
      const ehFuravel = ['lateral','topo','base'].includes(s.entraPapel);
      if (ehFuravel && !furos3.some(h => h.peca === s.entra && perto(s, h)))
        rel.prob.push(`PARAFUSO SEM FURO: entra em ${s.entra} → ${s.dono} em (${s.p.map(r1).join(', ')})${furados.has(s.entra) ? '' : ' [peça sem nenhum furo de montagem]'}`); }
    // a cabeça precisa de lugar: a face por onde o parafuso entra não pode estar coberta por outra peça
    for (const f of fx.filter(f => /^paraf-(40|35)/.test(f.tipo))) { const fora = f.p.map((v,i)=>v-f.dir[i]*0.5), tampa = caixa.find(q => dentro(fora, q.box, 0));
      if (tampa) rel.prob.push(`ENTRADA COBERTA: ${f.tipo} → ${f.dono} entra por (${f.p.map(r1).join(', ')}), coberta por ${tampa.id}`); }
    // ponta de todo parafuso precisa ficar dentro da peça dona
    for (const f of fx) { const dono = pecas.find(q => q.id === f.dono); if (!dono?.box) continue;
      const ponta = f.p.map((v,i)=>v+f.dir[i]*(f.comp-1));
      if (!dentro(ponta, dono.box, 0.6)) rel.prob.push(`PONTA FORA: ${f.tipo} de ${dono.id}: ponta em (${ponta.map(r1).join(', ')}) fora da peça`); }
    // furos de parede x parafusos de parede
    const nFP = pecas.reduce((s,q)=>s+(q.des?.furos||[]).filter(f=>f.tipo==='parede').length,0);
    rel.resumo = { pecas: caixa.length, parafusos40x50: parafs.length, furosMontagem: furos3.length, furosParede: nFP,
      fixacoesPorTipo: fx.reduce((o,f)=>(o[f.tipo]=(o[f.tipo]||0)+1,o),{}),
      compras: (res.ferragens||res.compras||[]).filter(l=>/paraf|cavilha|bucha|minifix|sx/i.test(l.ref||'')).map(l=>`${l.ref}:${l.qtd}`) };
    return rel;
  }
  const out = [];
  for (const k of Object.keys(T)) if (T[k].padrao && k !== 'ambiente') out.push(auditar('padrão de ' + k, k, clone(T[k].padrao)));
  const M = () => clone(T.modulo.padrao);
  const v = (nome, f) => { const m = M(); f(m); out.push(auditar(nome, 'modulo', m)); };
  v('livre tampo passante', m => { m.construcao = { ...m.construcao, topoPassante:true }; });
  v('livre topo e base passantes', m => { m.metodo = 'topo-base-passantes'; });
  v('livre minifix', m => { m.metodoAjustes = { ...m.metodoAjustes, juncao:'minifix' }; });
  v('livre cavilha', m => { m.metodoAjustes = { ...m.metodoAjustes, juncao:'cavilha' }; });
  v('livre gabinete-atual (travessas, pés)', m => { m.metodo = 'gabinete-atual'; });
  v('livre fundo em rasgo', m => { m.metodo = 'fundo-rasgo'; });
  v('livre pés + tampo passante', m => { m.metodoAjustes = { apoio:'pes', pes:100 }; m.construcao = { ...m.construcao, topoPassante:true }; });
  v('mesa suspensa 1200x170x450 gaveta', m => { Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } }); m.construcao = { ...m.construcao, beiral:0 }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; });
  v('mesa suspensa + tampo passante', m => { Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } }); m.construcao = { ...m.construcao, beiral:0, topoPassante:true }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; });
  v('mesa suspensa carga 100 kg (não passa)', m => { Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } }); m.construcao = { ...m.construcao, beiral:0, fixacaoParede:{ uso:'mesa', cargaKg:100 } }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; });
  v('mesa suspensa embutida', m => { Object.assign(m, { largura:1200, altura:170, profundidade:450, metodoAjustes:{ apoio:'pes', pes:0, rodapeEncaixe:null } }); m.construcao = { ...m.construcao, beiral:0, frenteGaveta:'embutida' }; m.raiz = { tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] }; });
  v('livre 3 colunas com divisórias', m => { Object.assign(m, { largura:1500, altura:900, profundidade:550 });
    m.raiz = { tipo:'dividir', dir:'v', sep:'divisoria', partes:[ { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'porta', lado:'esq' }, conteudo:[{ tipo:'prateleira' }] } }, { medida:'auto', no:{ tipo:'dividir', dir:'h', sep:'divisoria', partes:[{ medida:'auto', no:{ tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] } },{ medida:'auto', no:{ tipo:'vao', frente:{ tipo:'gaveta' }, conteudo:[] } }] } }, { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'2portas' }, conteudo:[] } } ] }; });
  v('livre 3 colunas + tampo passante', m => { Object.assign(m, { largura:1500, altura:900, profundidade:550 }); m.construcao = { ...m.construcao, topoPassante:true };
    m.raiz = { tipo:'dividir', dir:'v', sep:'divisoria', partes:[ { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'porta', lado:'esq' }, conteudo:[] } }, { medida:'auto', no:{ tipo:'vao', frente:{ tipo:'porta', lado:'dir' }, conteudo:[] } } ] }; });
  v('livre profundo 650', m => { m.profundidade = 650; });
  return out;
});
fs.writeFileSync(require('path').join(require('os').tmpdir(),'auditoria-fixacoes.json'), JSON.stringify(out,null,1));
for (const r of out) { console.log(`\n=== ${r.nome} [${r.tipo}]  erros:${r.erros.length} avisos:${r.avisos.length}`); console.log(' resumo', JSON.stringify(r.resumo));
  r.erros.forEach(e=>console.log('  ERRO', e.slice(0,200))); r.avisos.forEach(e=>console.log('  aviso', e.slice(0,160)));
  const g={}; r.prob.forEach(x=>{const k=x.split(':')[0]; (g[k]=g[k]||[]).push(x);}); for (const [k,l] of Object.entries(g)) { console.log(`  * ${k} (${l.length})`); l.slice(0,4).forEach(x=>console.log('     '+x.slice(0,220))); } }
console.log('\nerros da página', errs); await b.close(); })();
