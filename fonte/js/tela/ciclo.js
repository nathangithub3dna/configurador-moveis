// TELA — ciclo: parâmetros → peças → 3D e listas (parte do antigo tela.js, na mesma ordem: ver pagina.html)
/* =====================================================================
   8. CICLO: parâmetros → peças → 3D e listas
   ===================================================================== */
function atualizar(primeira = false) {
  let res;
  try { res = TIPOS[estado.projeto.tipo].gerar(estado.projeto.parametros); }
  catch(err) { res = { pecas:[], erros:['Combinação de medidas que o gerador não conseguiu montar. Revise os campos.'], avisos:[], ferragens:[], dims:null }; console.error(err); }
  estado.res = res;
  // o 3D mostra SEMPRE o móvel aberto, mesmo com erro (13/12: com erro ficava o móvel anterior na tela — ao abrir um projeto
  // com erro aparecia o armário padrão). estado.valido continua sendo o último sem erro (as exportações usam ele).
  // Só quando o gerador nem conseguiu montar (sem peças) fica o desenho anterior.
  if (res.pecas.length && res.dims) {
    const ant = estado.desenhado, mudouTam = !ant || ['L','H','P','elev'].some(k => ant.dims[k] !== res.dims[k]);
    if (res.erros.length === 0) estado.valido = res;
    estado.desenhado = res; construirCena(res); aplicarCorte(); montarArvore(res.pecas);
    if (primeira || mudouTam) aplicarVista(estado.vista);
  }
  mostrarAlertas(res); mostrarFolhaMovel(res); mostrarListas(res); mostrarMateriais(res); mostrarDesenhos(res); destacar(); salvarLocal(); atualizarEsquema(); mostrarLoja(); mostrarFolha(); mostrarSituacao();
}
function carregarProjeto() { $('nomeProjeto').value = estado.projeto.nome; montarFormulario(); estado.valido = null; estado.desenhado = null; atualizar(true); }
