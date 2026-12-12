/* MONTAGEM (item 84) — parte 4: FOLHA A3 do instrutivo.
   Junta as outras partes: vista explodida (explodir.js) desenhada pela perspectiva das folhas (isometricaMovel,
   em folha-peca.js), balões (baloes.js) e passos (passos.js). Devolve uma lista de SVGs (uma folha por enquanto). */
function montagemSVG(itens, extra = {}, res = null) {
  const FW = FOLHA.w, FH = FOLHA.h, out = [], esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const t = (x, y, s, size = 3.2, anchor = 'start', peso = 'normal', cor = '#000') => out.push(`<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="${size}" font-family="Helvetica, Arial, sans-serif" text-anchor="${anchor}" font-weight="${peso}" fill="${cor}">${esc(s)}</text>`);
  out.push(`<rect x="${FOLHA.margemEsq}" y="${FOLHA.margem}" width="${FW - FOLHA.margemEsq - FOLHA.margem}" height="${FH - 2 * FOLHA.margem}" fill="none" stroke="#000" stroke-width="${FOLHA.linha.quadro}"/>`);
  const x0 = FOLHA.margemEsq + 8;
  t(x0, FOLHA.margem + 13, 'INSTRUÇÕES DE MONTAGEM', 7, 'start', 'bold');
  t(x0, FOLHA.margem + 21, `${extra.projeto || ''}${extra.medidas ? '  ·  ' + extra.medidas : ''}`, 3.4);
  if (extra.aviso) t(FW - FOLHA.margem - 6, FOLHA.margem + 13, extra.aviso, 4.2, 'end', 'bold', '#b00020');
  // vista explodida + balões (a área tem folga em volta para os balões)
  const exp = explodirPecas(extra.todas || []), area = { x: x0 + 18, y: FOLHA.margem + 40, w: 205, h: 190 };
  const r = isometricaMovel(out, exp, null, area.x, area.y, area.w, area.h);
  if (r.proj) desenharBaloes(out, itens, exp, r.proj, [area.x + area.w / 2, area.y + (r.fim - area.y) / 2]);
  t(area.x + area.w / 2, FH - FOLHA.margem - 8, 'VISTA EXPLODIDA (perspectiva, sem escala) — números = Nº da lista de peças', 3.2, 'middle', 'bold');
  // passos, com quebra de linha simples
  const xP = 262, larg = FW - FOLHA.margem - 6 - xP, porLinha = Math.floor(larg / 1.55);
  let y = FOLHA.margem + 40; t(xP, y - 6, 'PASSO A PASSO', 3.6, 'start', 'bold');
  passosMontagem(itens, res).forEach((p, i) => {
    const palavras = p.split(' '), linhas = ['']; palavras.forEach(w => { if ((linhas.at(-1) + ' ' + w).trim().length > porLinha) linhas.push(w); else linhas[linhas.length - 1] = (linhas.at(-1) + ' ' + w).trim(); });
    t(xP, y, `${i + 1}.`, 3, 'start', 'bold'); linhas.forEach((l, k) => t(xP + 6, y + k * 4.4, l, 3)); y += linhas.length * 4.4 + 3.2;
  });
  t(xP, Math.max(y + 4, FH - FOLHA.margem - 14), 'Instrução simples, gerada pelo app. Ferragens e furos de cada peça estão nas folhas anteriores.', 2.5);
  return [`<svg xmlns="http://www.w3.org/2000/svg" width="${FW}mm" height="${FH}mm" viewBox="0 0 ${FW} ${FH}"><rect width="${FW}" height="${FH}" fill="#fff"/>${out.join('')}</svg>`];
}
