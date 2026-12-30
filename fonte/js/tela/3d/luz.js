// TELA — luz do modo renderizado (item 120, pedido do Nathan 29/12): força, lado e altura, ajustados pelas réguas data-ajuste (barra-abas.js).
// Só vale com o Renderizado ligado; no modo técnico a luz é sempre a fixa. Fica guardada no aparelho, não no projeto.
const LUZ_PADRAO = { forca:100, lado:20, altura:35 };   // força em %; lado em graus (− esquerda, + direita do móvel); altura em graus acima do piso
const LUZ_LIMITES = { forca:[10, 200], lado:[-80, 80], altura:[10, 85] };   // iguais aos min/max das réguas em pagina.html; atrás do móvel é parede
const CHAVE_LUZ = 'configurador-moveis:luz';
const LUZ_FIXA = { pos:luz1.position.clone(), luzes:[luzCeu, luz1, luz2].map(l => [l, l.intensity]) };
const valorLuz = (k, v) => v !== null && v !== '' && Number.isFinite(Number(v)) ? Math.min(LUZ_LIMITES[k][1], Math.max(LUZ_LIMITES[k][0], Number(v))) : LUZ_PADRAO[k];
{ let g = {}; try { g = JSON.parse(localStorage.getItem(CHAVE_LUZ)) || {}; } catch (e) {}
  estado.luz = Object.fromEntries(Object.keys(LUZ_PADRAO).map(k => [k, valorLuz(k, g[k] ?? null)])); }
function aplicarLuz() {
  const on = !!estado.render, { forca, lado, altura } = estado.luz;
  LUZ_FIXA.luzes.forEach(([l, i]) => { l.intensity = on ? i * forca / 100 : i; });
  if (!on || !dimsCena) { luz1.position.copy(LUZ_FIXA.pos); return; }
  // gira em volta do centro do móvel, sempre à mesma distância (dentro do alcance da sombra definido em aplicarRender)
  const a = lado * Math.PI / 180, h = altura * Math.PI / 180, { L, P } = dimsCena, H = dimsCena.H + (dimsCena.elev || 0), dist = (Math.max(L, H, P) + 1500) * 2;
  luz1.position.set(Math.sin(a) * Math.cos(h), Math.sin(h), Math.cos(a) * Math.cos(h)).multiplyScalar(dist).add(luz1.target.position);
}
function definirLuz(mudar) {
  for (const [k, v] of Object.entries(mudar)) estado.luz[k] = valorLuz(k, v);
  try { localStorage.setItem(CHAVE_LUZ, JSON.stringify(estado.luz)); } catch (e) {}
  aplicarLuz();
}
