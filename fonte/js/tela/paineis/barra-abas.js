// TELA — barra de ferramentas e abas (parte do antigo tela.js, na mesma ordem: ver pagina.html)
/* ---------- Ferramentas do 3D ----------
   Uma regra só para a barra (computador) e o trilho (celular, item 94): cada controle diz no HTML qual ferramenta é
   (data-ferramenta = liga/desliga; data-ajuste = régua; data-corte = eixo do corte). As funções abaixo mudam o estado
   e refletirFerramentas() acerta todos os controles iguais, onde quer que estejam. */
const DEPOIS_FERRAMENTA = { portas:construirCotas, gavetas:construirCotas, cotas:construirCotas, tampo:aplicarVisibilidade,
  fix:aplicarFix, render:aplicarRender, fundo:aplicarVisibilidade, paredes:aplicarVisibilidade, esgoto:aplicarVisibilidade,
  medir:() => { limparMedida(); $('dica').textContent = estado.medir ? 'Medir: toque em dois pontos. Perto de um canto, o ponto gruda no canto.' : 'Arraste para girar · botão direito ou dois dedos para mover · roda ou pinça para zoom · toque numa peça · clique direito parado (ou toque longo): abrir portas e gavetas, medir'; } };
function refletirFerramentas() {
  document.querySelectorAll('[data-ferramenta]').forEach(b => b.setAttribute('aria-pressed', String(!!estado[b.dataset.ferramenta])));
  document.querySelectorAll('[data-ajuste="explode"]').forEach(r => { r.value = Math.round(estado.explode * 100); });
  document.querySelectorAll('[data-ajuste="cortePos"]').forEach(r => { r.value = estado.cortePos; r.disabled = estado.corte === 'nenhum'; });
  document.querySelectorAll('[data-corte]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.corte === estado.corte)));
  $('selCorte').value = estado.corte;
  document.querySelectorAll('[data-ajuste^="luz-"]').forEach(r => { r.value = estado.luz[r.dataset.ajuste.slice(4)]; });
  $('grupoLuz').hidden = !estado.render;
}
function alternarFerramenta(chave) { estado[chave] = !estado[chave]; DEPOIS_FERRAMENTA[chave]?.(); refletirFerramentas(); }
function definirCorte(eixo) { estado.corte = eixo; aplicarCorte(); refletirFerramentas(); }
function aplicarCorte() {
  planos.length = 0;
  if (estado.corte !== 'nenhum' && dimsCena) {
    const f = estado.cortePos/100, { L, H, P } = dimsCena;
    if (estado.corte === 'x') planos.push(new THREE.Plane(new THREE.Vector3(-1,0,0), L*f));
    if (estado.corte === 'y') planos.push(new THREE.Plane(new THREE.Vector3(0,-1,0), dimsCena.alturaTampo*f));
    if (estado.corte === 'z') planos.push(new THREE.Plane(new THREE.Vector3(0,0,-1), P*f));
  }
  [...Object.values(matCat), matSel, matLinha].forEach(m => m.needsUpdate = true);
  document.querySelectorAll('[data-ajuste="cortePos"]').forEach(r => { r.disabled = estado.corte === 'nenhum'; });
}
document.addEventListener('click', e => {
  const f = e.target.closest('[data-ferramenta]'); if (f) return alternarFerramenta(f.dataset.ferramenta);
  const c = e.target.closest('[data-corte]'); if (c) return definirCorte(c.dataset.corte);
  if (e.target.closest('[data-acao="luz-padrao"]')) { definirLuz(LUZ_PADRAO); refletirFerramentas(); }
});
document.addEventListener('input', e => {
  const a = e.target.dataset?.ajuste; if (!a) return;
  if (a === 'explode') estado.explode = Number(e.target.value) / 100;
  if (a === 'cortePos') { estado.cortePos = Number(e.target.value); aplicarCorte(); }
  if (a.startsWith('luz-')) definirLuz({ [a.slice(4)]:e.target.value });
  refletirFerramentas();
});
document.addEventListener('change', e => { if (e.target.dataset?.ajuste === 'explode') construirCotas(); });
$('selCorte').addEventListener('change', e => definirCorte(e.target.value));
refletirFerramentas();

/* ---------- Abas ---------- */
[['abaParam','painelParam'],['abaPecas','painelPecas']].forEach(([a,p], _, todos) => $(a).addEventListener('click', () => {
  todos.forEach(([a2,p2]) => { $(a2).setAttribute('aria-selected', a2===a); $(p2).hidden = a2!==a; });
}));
