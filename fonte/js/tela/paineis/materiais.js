// TELA — página MATERIAIS (pedido do Nathan 13/12): abas MDF (plano de corte + desenhos), Acabamento, Fita, Furos e fixadores, Puxadores, Particular.
// Só lê o resultado do móvel (peças e ferragens): nenhuma conta nova aqui — fita e chapas vêm de listaDeCorte, fixadores da compra.

let abaMateriais = 'mdf';
function aplicarAbaMateriais() {
  const naPagina = !document.querySelector('nav.mat-abas').hidden;
  document.querySelectorAll('[data-mat-aba]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.matAba === abaMateriais)));
  document.querySelectorAll('[data-secao="materiais"][data-mat]').forEach(s => { s.hidden = !naPagina || s.dataset.mat !== abaMateriais; });
}
document.querySelector('nav.mat-abas').addEventListener('click', e => {
  const b = e.target.closest('[data-mat-aba]'); if (!b) return;
  abaMateriais = b.dataset.matAba; aplicarAbaMateriais();
});

const FIXADORES = /^(paraf-|tapa-furo|cavilha|minifix|kit-minifix|fischer-|pino|suporte-vidro|clip-rodape)/;
function tabelaMat(cab, linhas, vazio, numCols = []) {
  if (!linhas.length) return el('p', { class:'vazio', text:vazio });
  return el('table', {}, el('thead', {}, el('tr', {}, ...cab.map((t, i) => el('th', { class:numCols.includes(i) ? 'n' : '', text:t })))),
    el('tbody', {}, ...linhas.map(l => el('tr', {}, ...l.map((v, i) => el('td', { class:numCols.includes(i) ? 'n' : '', text:String(v) }))))));
}

function mostrarMateriais(res) {
  const ok = res.erros.length === 0, msg = 'Corrija os erros nos parâmetros para ver os materiais.';
  if (!ok) { ['tabAcab','tabFita','tabFuros','tabFixadores','tabPux'].forEach(id => $(id).replaceChildren(el('p', { class:'vazio', text:msg }))); $('notaFita').textContent = ''; return; }
  const lc = listaDeCorte(res.pecas), itens = [...lc.grupos.values()].flat();
  // ACABAMENTO: um material de chapa por linha (o mesmo agrupamento da lista de corte)
  $('tabAcab').replaceChildren(tabelaMat(['Material', 'Peças', 'Área (m²)', 'Chapas'],
    [...lc.grupos.entries()].map(([g, its]) => { const r = lc.resumo.find(x => x.grupo === g);
      return [g, its.reduce((s, it) => s + it.qtd, 0), fmt(r.area), r.chapas]; }), 'Nenhuma peça de chapa.', [1, 2, 3]));
  // FITA: metros por peça (lados com fita × medida × quantidade) e o total de compra
  const metros = it => it.qtd * (it.fita[0] * it.comp + it.fita[1] * it.larg) / 1000;
  const comFita = itens.filter(it => it.fita[0] || it.fita[1]);
  const fitaCompra = res.ferragens.filter(f => /^fita-/.test(f.ref));
  $('notaFita').textContent = fitaCompra.length ? `Compra: ${fitaCompra.map(f => `${f.qtd} m de ${f.nome}`).join(' + ')} (já com a perda).` : 'Sem fita neste móvel.';
  $('tabFita').replaceChildren(tabelaMat(['Peça', 'Qtd', 'Fita', 'Metros'],
    comFita.map(it => [it.nomeLista || it.nome, it.qtd, fitaTxt(it.fita), fmt(metros(it))]), 'Nenhuma peça com fita.', [1, 3]));
  // FUROS: por tipo, diâmetro e profundidade, somando todas as peças
  const furos = new Map();
  for (const q of res.pecas.filter(q => q.lista)) for (const f of (q.des?.furos || [])) {
    const nome = [TIPOS_FURO[f.tipo]?.nome || f.tipo, f.cab ? `com ${f.cab.tipo} Ø${fmt(f.cab.d)}` : ''].filter(Boolean).join(', '), k = `${nome}|${f.d}|${f.prof || 0}`;
    const o = furos.get(k) || { nome, d:f.d, prof:f.prof || 0, n:0, pecas:new Set() }; o.n++; o.pecas.add(q.nomeLista || q.nome); furos.set(k, o);
  }
  $('tabFuros').replaceChildren(tabelaMat(['Furo', 'Ø', 'Prof.', 'Qtd'],
    [...furos.values()].sort((a, b) => b.n - a.n).map(o => [o.nome, fmt(o.d), o.prof ? fmt(o.prof) : 'passante', o.n]),
    'Nenhum furo.', [1, 2, 3]));
  $('tabFixadores').replaceChildren(tabelaMat(['Fixador', 'Qtd', 'Observação'],
    res.ferragens.filter(f => FIXADORES.test(f.ref)).map(f => [f.item, `${f.qtd} ${f.unid}`, f.obs || '']), 'Nenhum fixador.', [1]));
  // PUXADORES: da compra, mais quantas frentes têm puxador
  const pux = res.ferragens.filter(f => /^pux-/.test(f.ref) || f.ref === 'fecho-toque');
  $('tabPux').replaceChildren(tabelaMat(['Puxador', 'Qtd', 'Observação'], pux.map(f => [f.item, `${f.qtd} ${f.unid}`, f.obs || '']), 'Nenhum puxador neste móvel.', [1]));
  mostrarParticulares();
  aplicarAbaMateriais();
}

// PARTICULAR: itens fora do catálogo, com preço digitado; guardados em projeto.particulares e somados na compra (listaDeCompras)
function mostrarParticulares() {
  const its = estado.projeto.particulares || [];
  $('tabParticular').replaceChildren(its.length ? el('table', {},
    el('thead', {}, el('tr', {}, ...['Item', 'Qtd', 'Unit.', 'Total', ''].map((t, i) => el('th', { class:i && i < 4 ? 'n' : '', text:t })))),
    el('tbody', {}, ...its.map(it => el('tr', {},
      el('td', {}, el('div', { text:it.nome }), it.obs ? el('div', { class:'obs', text:it.obs }) : null),
      el('td', { class:'n', text:`${it.qtd} ${it.unid || 'un'}` }),
      el('td', { class:'n', text: it.preco ? reais(it.preco) : 'sem preço' }),
      el('td', { class:'n', text: it.preco ? reais(it.preco * it.qtd) : '—' }),
      el('td', {}, el('button', { type:'button', class:'btn', 'data-part-tira':it.id, 'aria-label':'Tirar ' + it.nome, title:'Tirar da lista', text:'×' })))))) :
    el('p', { class:'vazio', text:'Nenhum item particular neste projeto.' }));
}
function mudouParticulares() { salvarLocal(); mostrarParticulares(); mostrarCompras(); mostrarOrcamento(); }
$('formParticular').addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, nome = f.nome.value.trim(); if (!nome) return;
  const p = estado.projeto, lista = p.particulares = p.particulares || [];
  lista.push({ id:'p' + Date.now().toString(36), nome, qtd:Number(f.qtd.value) > 0 ? Number(f.qtd.value) : 1, unid:f.unid.value.trim() || 'un', preco:Number(f.preco.value) > 0 ? Number(f.preco.value) : null, obs:f.obs.value.trim() });
  f.reset(); f.qtd.value = 1; f.unid.value = 'un'; mudouParticulares(); toast(`${nome}: entrou na lista de compras.`);
});
$('tabParticular').addEventListener('click', e => {
  const b = e.target.closest('[data-part-tira]'); if (!b) return;
  estado.projeto.particulares = (estado.projeto.particulares || []).filter(it => it.id !== b.dataset.partTira); mudouParticulares();
});
