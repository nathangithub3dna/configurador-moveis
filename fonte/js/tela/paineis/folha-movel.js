// TELA — celular, etapa Montar (item 102, pedido do Nathan 13/12: "ocupe toda a tela… a informação fica dentro dela, em barras, botões ou títulos").
// O 3D ocupa a tela; o topo fica por cima numa barra; o painel do móvel vira uma barra embaixo que abre e fecha.
// Aqui: abrir/fechar a barra, o resumo escrito nela e as alturas do topo e da barra de baixo (o 3D usa para não esconder nada).
document.body.dataset.etapa = 'montar';
function mostrarFolhaMovel(res) {
  const p = estado.projeto, m = p.parametros || {}, nE = res.erros.length, nA = res.avisos.length;
  const medidas = m.largura && m.altura && m.profundidade ? `${fmt(m.largura)} × ${fmt(m.altura)} × ${fmt(m.profundidade)} mm` : '';
  const alerta = nE ? `${nE} erro${nE > 1 ? 's' : ''}` : nA ? `${nA} aviso${nA > 1 ? 's' : ''}` : 'sem avisos';
  preencherModelo($('ladoPuxar'), { titulo: 'Editar o móvel', resumo: [medidas, alerta].filter(Boolean).join(' · ') });
  $('ladoPuxar').classList.toggle('com-erro', nE > 0);
}
$('ladoPuxar').addEventListener('click', () => {
  const aberto = $('lado').classList.toggle('aberto');
  $('ladoPuxar').setAttribute('aria-expanded', String(aberto));
});
// alturas reais do topo e da barra das etapas (mudam com o texto e o tamanho da tela)
new ResizeObserver(() => {
  const raiz = document.documentElement.style;
  raiz.setProperty('--topo-h', document.querySelector('header.topo').getBoundingClientRect().height + 'px');
  raiz.setProperty('--etapas-h', $('etapas').getBoundingClientRect().height + 'px');
}).observe(document.querySelector('header.topo'));
