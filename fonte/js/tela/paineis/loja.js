/* =====================================================================
   5c. TELA DO PEDIDO PARA A LOJA — código do projeto, tabela de códigos,
   botões de etiquetas (PDF com QR) e pedido CorteCloud. Lógica em saidas-loja.js.
   ===================================================================== */
function codigoDoProjeto() { return estado.projeto.codigo || (estado.projeto.codigo = codigoProjetoPadrao()); }
function mostrarLoja() {
  const r = estado.res; if (!r) return;
  $('codProjeto').value = codigoDoProjeto();
  const cods = codigosDasPecas(r.pecas, codigoDoProjeto()); estado.codigos = cods;
  const linhas = r.pecas.filter(p => cods.has(p.id)).sort((a, b) => cods.get(a.id).codigo.localeCompare(cods.get(b.id).codigo));
  const ok = r.erros.length === 0;
  $('btnEtiquetas').disabled = !ok || !window.jspdf; $('btnCorteCloud').disabled = !ok;
  $('tabCodigos').replaceChildren(el('table', {},
    el('thead', {}, el('tr', {}, ...['Código', 'Peça', 'Medida para a loja', 'Material'].map(t => el('th', { text:t })))),
    el('tbody', {}, ...linhas.map(p => { const [c, l] = medidaLoja(p);
      return el('tr', {}, el('td', { class:'mono', text:cods.get(p.id).codigo }), el('td', { text:p.nomeLista || p.nome }),
        el('td', { class:'n', text:`${fmt(c)} × ${fmt(l)} × ${fmt(p.esp)}` }), el('td', { text:MATERIAIS[p.mat]?.nome || p.mat })); }))));
}
$('codProjeto').addEventListener('change', e => { estado.projeto.codigo = e.target.value.trim() || codigoProjetoPadrao(); salvarLocal(); mostrarLoja(); });
$('btnEtiquetas').addEventListener('click', () => {
  if (estado.res.erros.length || !window.jspdf) return;
  try { salvar(slug() + '-etiquetas.pdf', etiquetasPDF(estado.res.pecas, estado.codigos, estado.projeto.nome, rotuloDocumento(estado.projeto).curto)); } catch (e) { toast('Falha ao montar as etiquetas.'); }
});
$('btnCorteCloud').addEventListener('click', () => {
  if (estado.res.erros.length) return;
  salvar(slug() + '-cortecloud.json', JSON.stringify(pedidoCorteCloud(estado.res.pecas, estado.codigos, rotuloDocumento(estado.projeto).curto), null, 2));
});
mostrarLoja();

/* ---------- Folha A3 da peça (5c parte 2): prévia e PDF de todas ---------- */
function extraFolha(pc) { const r = rotuloDocumento(estado.projeto); return { projeto: estado.projeto.nome, codigo: estado.codigos?.get(pc.id)?.codigo || '', rev: r.rev, aviso: r.fabricar ? '' : r.longo, todas: estado.res?.pecas.filter(q => q.lista) || [] }; }
// capa das folhas (item 83): o móvel montado e a lista de todas as peças com código, medida, material e fita
function capaFolhas() { const r = estado.res, rot = rotuloDocumento(estado.projeto), p = estado.projeto.parametros; if (!r) return null;
  const itens = listaDesenhos(r.pecas).map(it => ({ pc:it.pc, qtd:it.qtd, nome:it.titulo, ids:it.ids, codigo:estado.codigos?.get(it.pc.id)?.codigo || '' }));
  const medidas = p?.largura && p?.altura && p?.profundidade ? `${p.largura} × ${p.altura} × ${p.profundidade} mm (L × A × P)` : '';
  return { itens, extra:{ projeto:estado.projeto.nome, medidas, rev:rot.rev, aviso:rot.fabricar ? '' : rot.longo, todas:r.pecas.filter(q => q.lista) } }; }
// instrutivo de montagem no fim das folhas (item 84; partes em js/montagem/)
function paginasMontagem(capa) { if (!capa) return []; try { return montagemSVG(capa.itens, capa.extra, estado.res); } catch (e) { return []; } }
async function pdfDasFolhas() { const capa = capaFolhas(); return folhasPDF(pecasComFolha(), extraFolha, capa, paginasMontagem(capa)); }
function pecasComFolha() { const r = estado.res; return r ? listaDesenhos(r.pecas).map(it => Object.assign(Object.create(Object.getPrototypeOf(it.pc)), it.pc, { qtdFolha:it.qtd, nomeFolha:it.titulo, idsFolha:it.ids })) : []; }
function mostrarFolha() {
  const r = estado.res, sel = $('selFolha'); if (!r) return;
  if (r.erros.length) { $('folhaSvg').replaceChildren(el('p', { class:'vazio', text:'Corrija os erros para ver as folhas.' })); $('btnFolhas').disabled = true; return; }
  const ps = pecasComFolha(), atual = ps.some(p => p.id === estado.folhaSel) ? estado.folhaSel : ps[0]?.id;
  sel.replaceChildren(...ps.map(p => el('option', { value:p.id, selected:p.id === atual }, `${estado.codigos?.get(p.id)?.codigo || ''} — ${p.nome}`)));
  estado.folhaSel = atual; $('btnFolhas').disabled = !window.jspdf || !window.svg2pdf && !window.jspdf?.jsPDF?.API?.svg;
  const pc = ps.find(p => p.id === atual); $('folhaSvg').innerHTML = pc ? folhasDaPeca(pc, extraFolha(pc)).join('') : '';
}
$('selFolha').addEventListener('change', e => { estado.folhaSel = e.target.value; mostrarFolha(); });
$('btnFolhas').addEventListener('click', async () => {
  if (estado.res.erros.length) return;
  toast('Montando as folhas…');
  try { salvar(slug() + '-folhas-A3.pdf', await pdfDasFolhas()); } catch (e) { toast('Falha ao montar as folhas.'); }
});
mostrarFolha();
