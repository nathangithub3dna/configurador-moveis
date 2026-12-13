// TELA — trilho do 3D no celular (item 94, opção B, 13/12). Aqui só fica o que é do trilho: qual faixa está aberta.
// Ligar/desligar, cortar e explodir são as mesmas funções da barra (barra-abas.js), pelos atributos data-ferramenta/data-ajuste/data-corte.
(() => {
  const TITULOS = { explodir:'Explodir', cortar:'Cortar o móvel', mostrar:'Mostrar no 3D' };
  let aberta = '';
  function mostrarFaixa() {
    const faixa = $('faixa3d');
    $('trilho3d').querySelectorAll('[data-faixa-abre]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.faixaAbre === aberta)));
    faixa.hidden = !aberta;
    faixa.querySelectorAll('[data-faixa]').forEach(d => { d.hidden = d.dataset.faixa !== aberta; });
    faixa.querySelector('[data-texto="titulo"]').textContent = TITULOS[aberta] || '';
  }
  $('trilho3d').addEventListener('click', e => { const b = e.target.closest('[data-faixa-abre]'); if (!b) return; aberta = aberta === b.dataset.faixaAbre ? '' : b.dataset.faixaAbre; mostrarFaixa(); });
  $('faixa3dFechar').addEventListener('click', () => { aberta = ''; mostrarFaixa(); });
  mostrarFaixa();
})();
