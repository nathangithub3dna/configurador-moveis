// TELA — trilho do 3D no celular (item 94, opção B, 13/12). Não tem lógica própria: cada botão aciona o controle
// da barra de ferramentas (Fixações, Cotas, Tampo… = clique; Explodir e Cortar = mesmo valor + o mesmo evento),
// e o estado aceso vem da própria barra. No computador o trilho fica escondido (estilos).
(() => {
  const trilho = $('trilho3d'), faixa = $('faixa3d');
  let aberta = '';
  const TITULOS = { explodir:'Explodir', cortar:'Cortar o móvel', mostrar:'Mostrar no 3D' };
  function sincronizar() {
    document.querySelectorAll('#trilho3d [data-t3], #faixa3d [data-t3]').forEach(b => b.setAttribute('aria-pressed', $(b.dataset.t3).getAttribute('aria-pressed') || 'false'));
    trilho.querySelectorAll('[data-faixa-abre]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.faixaAbre === aberta)));
    faixa.hidden = !aberta;
    faixa.querySelectorAll('[data-faixa]').forEach(d => { d.hidden = d.dataset.faixa !== aberta; });
    faixa.querySelector('[data-texto="titulo"]').textContent = TITULOS[aberta] || '';
    faixa.querySelectorAll('[data-corte]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.corte === $('selCorte').value)));
    $('t3Explodir').value = $('rExplodir').value; $('t3Corte').value = $('rCorte').value; $('t3Corte').disabled = $('selCorte').value === 'nenhum';
  }
  const repassar = (origem, destino, ...eventos) => origem.addEventListener('input', () => { destino.value = origem.value; eventos.forEach(ev => destino.dispatchEvent(new Event(ev))); });
  repassar($('t3Explodir'), $('rExplodir'), 'input');
  $('t3Explodir').addEventListener('change', () => $('rExplodir').dispatchEvent(new Event('change')));
  repassar($('t3Corte'), $('rCorte'), 'input');
  document.addEventListener('click', e => {
    const t3 = e.target.closest('#trilho3d [data-t3], #faixa3d [data-t3]');
    if (t3) { $(t3.dataset.t3).click(); return sincronizar(); }
    const ab = e.target.closest('#trilho3d [data-faixa-abre]');
    if (ab) { aberta = aberta === ab.dataset.faixaAbre ? '' : ab.dataset.faixaAbre; return sincronizar(); }
    const co = e.target.closest('#faixa3d [data-corte]');
    if (co) { $('selCorte').value = co.dataset.corte; $('selCorte').dispatchEvent(new Event('change')); return sincronizar(); }
    if (e.target.closest('#faixa3dFechar')) { aberta = ''; sincronizar(); }
  });
  sincronizar();
})();
