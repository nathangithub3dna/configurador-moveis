// TELA — trilho do 3D no celular (item 94, opção B, 13/12). Aqui só fica o que é do trilho: qual faixa está aberta.
// Ligar/desligar, cortar e explodir são as mesmas funções da barra (barra-abas.js), pelos atributos data-ferramenta/data-ajuste/data-corte.
(() => {
  const TITULOS = { explodir:'Explodir', cortar:'Cortar o móvel', mostrar:'Mostrar no 3D', luz:'Luz' };
  let aberta = '';
  function mostrarFaixa() {
    const faixa = $('faixa3d');
    $('trilho3d').querySelectorAll('[data-faixa-abre]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.faixaAbre === aberta)));
    faixa.hidden = !aberta;
    faixa.querySelectorAll('[data-faixa]').forEach(d => { d.hidden = d.dataset.faixa !== aberta; });
    faixa.querySelector('[data-texto="titulo"]').textContent = TITULOS[aberta] || '';
  }
  $('trilho3d').addEventListener('click', e => { const b = e.target.closest('[data-faixa-abre]'); if (!b) return; aberta = aberta === b.dataset.faixaAbre ? '' : b.dataset.faixaAbre; mostrarFaixa(); });
  // item 120: ligar o Render abre a faixa da luz; desligar fecha. "Pronto" fecha só a faixa, e o Render continua ligado.
  // Escuta no document para rodar depois de barra-abas.js, que é quem muda estado.render.
  document.addEventListener('click', e => { if (!e.target.closest('#trilho3d [data-ferramenta="render"]')) return; aberta = estado.render ? 'luz' : aberta === 'luz' ? '' : aberta; mostrarFaixa(); });
  $('faixa3dFechar').addEventListener('click', () => { aberta = ''; mostrarFaixa(); });
  mostrarFaixa();
  // TELA CHEIA (13/12, pedido do Nathan): some o topo, as etapas e a barra "Editar o móvel"; fica só o móvel e as ferramentas.
  // Também pede tela cheia ao navegador; dentro do Claude o navegador pode recusar, e o modo continua valendo dentro da página.
  const bCheia = $('bTelaCheia');
  function telaCheia(liga) {
    document.body.classList.toggle('foco', liga);
    bCheia.setAttribute('aria-pressed', String(liga));
    bCheia.querySelector('[data-texto="telaCheia"]').textContent = liga ? 'Sair' : 'Tela cheia';
    try {
      if (liga && !document.fullscreenElement) document.documentElement.requestFullscreen?.()?.catch(() => {});
      if (!liga && document.fullscreenElement) document.exitFullscreen?.()?.catch(() => {});
    } catch (e) { /* navegador sem tela cheia: o modo da página já resolve */ }
  }
  bCheia.addEventListener('click', () => telaCheia(!document.body.classList.contains('foco')));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('foco')) telaCheia(false); });
})();
