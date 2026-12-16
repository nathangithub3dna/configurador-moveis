/* =====================================================================
   5c (parte 2). DESENHO DE PEÇA — folha A3 no padrão da folha de teste do
   FreeCAD aprovada pelo Nathan (06/11): quadro NBR 10068, carimbo NBR 10582,
   1º diedro (frontal, lateral à direita, superior embaixo), corte do furo
   cego, perspectiva isométrica, cotas pelas regras da especificação (seção 14)
   e tabela de furos. Gera um SVG em mm; o PDF sai do mesmo SVG (vetor).
   Só lógica de desenho: nada aqui mexe na tela.
   ===================================================================== */
const FOLHA = { w:420, h:297, margemEsq:25, margem:7, carimbo:[178, 42], escalas:[0.5, 0.2, 0.1, 0.05, 0.04], escalaCorte:0.5,
  linha:{ visivel:0.5, oculta:0.25, cota:0.18, chamada:0.13, quadro:0.7 }, cotaPrimeira:10, cotaEntre:8 };

// info.faltam: quantos furos não couberam na tabela (a lista inteira vai na folha de continuação, folhaFurosSVG)
function folhaPecaSVG(pc, extra = {}, info = {}) {
  const d = pc.des || {}, out = [];
  // item 83: a peça é desenhada como fica no móvel montado (des.w × des.h, a vista que a peça descreve); antes o lado maior ia em pé
  const W = d.w ?? pc.larg, H = d.h ?? pc.comp, todosFuros = (d.furos || []).map(f => ({ ...f })),
    furos = todosFuros.filter(f => !furoDeTopo(f)), deTopo = todosFuros.filter(furoDeTopo),   // furo de borda (item 88): desenhado tracejado e só na tabela, sem cota na frontal
    fita = [...(d.fita || [])];
  const E = pc.esp, FW = FOLHA.w, FH = FOLHA.h, L = FOLHA.linha;
  const n = v => (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, '').replace('.', ',');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const t = (x, y, s, size = 3.2, anchor = 'start', peso = 'normal', rot = 0) => out.push(`<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="${size}" font-family="Helvetica, Arial, sans-serif" text-anchor="${anchor}" font-weight="${peso}"${rot ? ` transform="rotate(${rot} ${x.toFixed(2)} ${y.toFixed(2)})"` : ''}>${esc(s)}</text>`);
  const ln = (x1, y1, x2, y2, w = 0.25, extra = '') => out.push(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#000" stroke-width="${w}" ${extra}/>`);
  const rect = (x, y, w, h, sw = 0.5, extra = 'fill="none"') => out.push(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" stroke="#000" stroke-width="${sw}" ${extra}/>`);
  const circ = (cx, cy, r, sw = L.visivel, extra = '') => out.push(`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="none" stroke="#000" stroke-width="${sw}" ${extra}/>`);
  const oculta = `stroke-dasharray="2,1"`;
  const seta = 'marker-start="url(#s)" marker-end="url(#s)"';
  const cotaH = (x1, x2, y, ylin, txt) => { [x1, x2].forEach(x => ln(x, y + (ylin > y ? 1.5 : -1.5), x, ylin + (ylin > y ? 1.5 : -1.5), L.cota)); ln(x1, ylin, x2, ylin, L.cota, seta); t((x1 + x2) / 2, ylin - 1, txt, 2.8, 'middle'); };
  const cotaV = (y1, y2, x, xlin, txt) => { [y1, y2].forEach(y => ln(x + (xlin > x ? 1.5 : -1.5), y, xlin + (xlin > x ? 1.5 : -1.5), y, L.cota)); ln(xlin, y1, xlin, y2, L.cota, seta); t(xlin - 1, (y1 + y2) / 2, txt, 2.8, 'middle', 'normal', -90); };

  // ESCALA: a maior escala normalizada em que a frontal cabe na coluna da esquerda
  const S = FOLHA.escalas.find(s => H * s <= 165 && W * s <= 165) || FOLHA.escalas.at(-1), den = Math.round(1 / S);
  rect(FOLHA.margemEsq, FOLHA.margem, FW - FOLHA.margemEsq - FOLHA.margem, FH - 2 * FOLHA.margem, L.quadro);

  // grupos de furos: mesma coluna (x) e mesmo tipo de furo → cotas em cadeia
  const grupos = []; for (const f of furos) { const g = grupos.find(g => Math.abs(g.x - f.x) < 0.5 && g.d === f.d && g.prof === f.prof && furoDoOutroLado(g) === furoDoOutroLado(f)); if (g) g.furos.push(f); else grupos.push({ x:f.x, d:f.d, prof:f.prof, tipo:f.tipo, face:f.face, cab:f.cab, furos:[f] }); }
  grupos.forEach(g => g.furos.sort((a, b) => a.y - b.y));
  const dir = grupos.filter(g => g.x > W / 2), esq = grupos.filter(g => g.x <= W / 2);
  // colunas com as mesmas alturas usam uma cadeia de cotas só
  const cadeias = gs => { const vistas = new Set(); return gs.filter(g => { const k = g.furos.map(f => f.y.toFixed(1)).join(); return g.furos.length > 1 && !vistas.has(k) && vistas.add(k); }); };
  const cadDir = cadeias(dir), cadEsq = cadeias(esq), nCadeiaDir = cadDir.length, nCadeiaEsq = cadEsq.length;
  const larguraDir = 10 + Math.max(0, nCadeiaDir - 1) * FOLHA.cotaEntre + (furos.length ? 16 : 0), larguraEsq = 10 + (nCadeiaEsq + 1) * FOLHA.cotaEntre;

  // posição da frontal: bloco centralizado na altura da coluna da esquerda (grade — regra 10)
  const bloco = 20 + H * S + 14 + E * S + 16;
  const topo = FOLHA.margem + (FH - 2 * FOLHA.margem - bloco) / 2;
  // centraliza na horizontal o conjunto (cotas da esquerda + frontal + cotas da direita + lateral) na coluna da esquerda
  const wEsq = FOLHA.cotaPrimeira + nCadeiaEsq * FOLHA.cotaEntre + 6, wDir = larguraDir + 18 + E * S + 4, area0 = FOLHA.margemEsq + 4, area1 = 218;
  const ini = area0 + Math.max(0, (area1 - area0 - (wEsq + W * S + wDir)) / 2);
  const cxF = ini + wEsq + W * S / 2, cyF = topo + 20 + H * S / 2;
  const X = x => cxF + (x - W / 2) * S, Y = y => cyF - (y - H / 2) * S;
  const yTitulo = Y(H) - 14 - (grupos.length ? 6 + Math.max(0, grupos.length - 1) * FOLHA.cotaEntre * 0.75 : 0);
  t(cxF, yTitulo, (d.vista || 'Vista frontal (face interna)').toUpperCase(), 3.2, 'middle', 'bold');   // item 83: o nome da vista que a peça descreve (de cima, de frente…)
  rect(X(0), Y(H), W * S, H * S, L.visivel);
  // fita marcada nas bordas (regra 8): linha grossa por fora
  const bordas = { t:[X(0), Y(H), X(W), Y(H), 0, -0.6], b:[X(0), Y(0), X(W), Y(0), 0, 0.6], l:[X(0), Y(0), X(0), Y(H), -0.6, 0], r:[X(W), Y(0), X(W), Y(H), 0.6, 0] };
  fita.forEach(s => { const b = bordas[s]; if (b) ln(b[0] + b[4], b[1] + b[5], b[2] + b[4], b[3] + b[5], 0.9, 'stroke-opacity="0.55"'); });
  // recortes na borda (des.recortes: na borda de cima do desenho) e vazados (des.rasgos), girados junto com a folha
  const hOrig = H, gira = q => q;
  const recs = (d.recortes || []).map(r => gira({ x: r.x, y: hOrig - r.h, w: r.w, h: r.h })), vaz = (d.rasgos || []).map(gira);
  for (const q of recs) {
    rect(X(q.x), Y(q.y + q.h), q.w * S, q.h * S, L.visivel, 'fill="#fff"');
    const borda = [[q.y + q.h >= H - 0.01, X(q.x), Y(H), X(q.x + q.w), Y(H)], [q.y <= 0.01, X(q.x), Y(0), X(q.x + q.w), Y(0)],
      [q.x <= 0.01, X(0), Y(q.y), X(0), Y(q.y + q.h)], [q.x + q.w >= W - 0.01, X(W), Y(q.y), X(W), Y(q.y + q.h)]];
    borda.filter(b => b[0]).forEach(([, x1, y1, x2, y2]) => out.push(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#fff" stroke-width="1.4"/>`));   // apaga a borda onde a chapa foi cortada
    t(X(q.x + q.w / 2), Y(q.y + q.h / 2) + 1, `recorte ${n(q.w)} × ${n(q.h)}`, 2.2, 'middle');
  }
  for (const q of vaz) { rect(X(q.x), Y(q.y + q.h), q.w * S, q.h * S, L.visivel); t(X(q.x + q.w / 2), Y(q.y) + 3, `vazado ${n(q.w)} × ${n(q.h)} passante`, 2.2, 'middle'); }
  for (const f of deTopo) { const p = retanguloDeTopo(f).map(([x, y]) => `${X(x).toFixed(2)} ${Y(y).toFixed(2)}`); out.push(`<path d="M${p.join(' L')} Z" fill="none" stroke="#000" stroke-width="${L.oculta}" ${oculta}/>`); }
  for (const f of furos) { circ(X(f.x), Y(f.y), Math.max(0.35, f.d * S / 2), f.prof && furoDoOutroLado(f) ? L.oculta : L.visivel, f.prof && furoDoOutroLado(f) ? oculta : '');
    if (f.cab) circ(X(f.x), Y(f.y), Math.max(0.7, f.cab.d * S / 2), L.oculta, furoDoOutroLado(f.cab) ? oculta : '');   // escareado ou rebaixo da cabeça
    if (f.d * S > 2) { ln(X(f.x) - f.d * S / 2 - 1, Y(f.y), X(f.x) + f.d * S / 2 + 1, Y(f.y), 0.13, 'stroke-dasharray="3,1,0.5,1"'); ln(X(f.x), Y(f.y) - f.d * S / 2 - 1, X(f.x), Y(f.y) + f.d * S / 2 + 1, 0.13, 'stroke-dasharray="3,1,0.5,1"'); } }
  // cotas totais (1ª linha a 10 mm — regra 12)
  cotaH(X(0), X(W), Y(0), Y(0) + FOLHA.cotaPrimeira, n(W));
  cotaV(Y(0), Y(H), X(0), X(0) - FOLHA.cotaPrimeira - nCadeiaEsq * FOLHA.cotaEntre, n(H));
  // cadeias entre furos (regra 2) — direita e esquerda; ordenadas da base numa coluna separada (regra 11)
  const cadeia = (g, k, lado) => { const ys = [0, ...g.furos.map(f => f.y), H], xl = lado > 0 ? X(W) + FOLHA.cotaPrimeira + k * FOLHA.cotaEntre : X(0) - FOLHA.cotaPrimeira - k * FOLHA.cotaEntre;
    for (let i = 0; i + 1 < ys.length; i++) cotaV(Y(ys[i]), Y(ys[i + 1]), lado > 0 ? X(W) : X(0), xl, n(ys[i + 1] - ys[i])); };
  cadDir.forEach((g, k) => cadeia(g, k, 1));
  cadEsq.forEach((g, k) => cadeia(g, k, -1));
  // item 83: a altura de TODOS os furos sai nesta coluna (antes só a dos furos da metade direita; com a peça deitada faltava a dos outros)
  if (furos.length) { const xo = X(W) + FOLHA.cotaPrimeira + Math.max(0, nCadeiaDir - 1) * FOLHA.cotaEntre + 9;
    const ysO = [...new Set(furos.map(f => Math.round(f.y * 10) / 10))].sort((a, b) => a - b);
    [0, ...ysO].forEach(y => { ln(X(W) + 1.5, Y(y), xo - 1, Y(y), L.chamada); t(xo, Y(y) + 1, y ? n(y) : '0', 2.6); });
    t(xo + 4, Y(H) - 5, 'a partir da base', 2.2, 'middle'); }
  // posição de cada coluna de furos a partir da borda mais perto (em cima da peça)
  grupos.forEach((g, k) => { const daDir = g.x > W / 2, yl = Y(H) - 6 - k * FOLHA.cotaEntre * 0.75;
    if (daDir) cotaH(X(g.x), X(W), Y(H), yl, n(W - g.x)); else cotaH(X(0), X(g.x), Y(H), yl, n(g.x)); });
  // chamadas: uma por grupo (regra 4)
  const porTipo = new Map(); grupos.forEach(g => { const k = `${g.d}|${g.prof}|${textoCabeca(g)}|${furoDoOutroLado(g)}`; porTipo.set(k, [...(porTipo.get(k) || []), ...g.furos]); });
  const textos = [];   // chamadas já escritas: a próxima sobe até não encostar nelas
  for (const [, fs] of porTipo) { const f = fs[Math.floor(fs.length / 2)], daDir = f.x > W / 2, dx = daDir ? -14 : 12; let dy = -10;
    const xt = X(f.x) + dx, caixa = () => [daDir ? xt - 48 : xt, daDir ? xt : xt + 48, Y(f.y) + dy];
    while (textos.some(([a, b, y]) => { const c = caixa(); return c[0] < b && c[1] > a && Math.abs(c[2] - y) < 4; })) dy -= 4;
    textos.push(caixa());
    ln(X(f.x), Y(f.y), X(f.x) + dx, Y(f.y) + dy, L.cota); t(X(f.x) + dx + (daDir ? -1 : 1), Y(f.y) + dy - 1, `${fs.length}× Ø${n(f.d)} ${f.prof ? 'prof. ' + n(f.prof) : 'passante'}${f.cab ? ` + ${f.cab.tipo} Ø${n(f.cab.d)}` : ''}${f.prof && furoDoOutroLado(f) ? ' (outra face)' : ''}`, 2.8, daDir ? 'end' : 'start'); }

  const fA = furos.filter(f => f.prof && f.prof < E).sort((a, b) => b.d - a.d || a.y - b.y)[0];
  if (fA) [X(fA.x) - fA.d * S / 2 - 6, X(fA.x) + fA.d * S / 2 + 3].forEach(x => t(x, Y(fA.y) - 1.5, 'A', 3, 'middle', 'bold'));
  // LATERAL (1º diedro: à direita da frontal) — espessura, furos ocultos tracejados
  const cxL = X(W) + larguraDir + 18 + E * S / 2;
  t(cxL, yTitulo, 'LATERAL', 3.2, 'middle', 'bold');
  rect(cxL - E * S / 2, Y(H), E * S, H * S, L.visivel);
  for (const f of furos) { const p = f.prof || E, x0 = furoDoOutroLado(f) ? cxL - E * S / 2 : cxL + E * S / 2 - p * S; rect(x0, Y(f.y + f.d / 2), p * S, f.d * S, L.oculta, `fill="none" ${oculta}`); }
  cotaH(cxL - E * S / 2, cxL + E * S / 2, Y(0), Y(0) + FOLHA.cotaPrimeira, n(E));
  // SUPERIOR (1º diedro: abaixo da frontal)
  const yT = Y(0) + FOLHA.cotaPrimeira + 10;
  rect(X(0), yT, W * S, E * S, L.visivel);
  for (const f of furos) { const p = f.prof || E; rect(X(f.x - f.d / 2), furoDoOutroLado(f) ? yT + (E - p) * S : yT, f.d * S, p * S, L.oculta, `fill="none" ${oculta}`); }
  t(X(W) + 3, yT + E * S / 2 + 1, 'VISTA SUPERIOR', 2.6);

  // COLUNA DA DIREITA: corte do furo cego, isométrica, notas e tabela de furos
  const xR = Math.max(cxL + E * S / 2 + 22, 225), wR = FW - FOLHA.margem - 6 - xR;
  let yR = FOLHA.margem + 14;
  const cego = fA;
  if (cego) {
    const SC = FOLHA.escalaCorte, larg = Math.min(90, cego.d + 50), cx = xR + wR / 2 - 30, cy = yR + 18, borda = Math.min(cego.x, W - cego.x);
    t(xR + wR / 2 - 30, yR, `CORTE A-A (1:${Math.round(1 / SC)}) — furo Ø${n(cego.d)}`, 3.2, 'middle', 'bold');
    const x0 = cx - larg * SC / 2, x1 = cx + larg * SC / 2, ya = cy, yb = cy + E * SC, h0 = cx - cego.d * SC / 2, h1 = cx + cego.d * SC / 2, hp = ya + cego.prof * SC;
    out.push(`<path d="M${x0} ${ya} L${h0} ${ya} L${h0} ${hp} L${h1} ${hp} L${h1} ${ya} L${x1} ${ya} M${x0} ${yb} L${x1} ${yb}" fill="none" stroke="#000" stroke-width="${L.visivel}"/>`);
    ln(x0, ya, x0, yb, 0.18, 'stroke-dasharray="4,1,1,1"'); ln(x1, ya, x1, yb, 0.18, 'stroke-dasharray="4,1,1,1"');
    // hachura 45° só na parte cheia (recorte com clipPath)
    out.push(`<clipPath id="cl"><path d="M${x0} ${ya} L${h0} ${ya} L${h0} ${hp} L${h1} ${hp} L${h1} ${ya} L${x1} ${ya} L${x1} ${yb} L${x0} ${yb} Z"/></clipPath><g clip-path="url(#cl)">`);
    for (let a = x0 - E * SC; a < x1; a += 1.6) ln(a, yb, a + E * SC, ya, 0.13);
    out.push('</g>');
    cotaH(h0, h1, ya, ya - 8, 'Ø' + n(cego.d)); cotaV(ya, hp, x1, x1 + 8, n(cego.prof)); cotaV(ya, yb, x1, x1 + 16, n(E));
    if (borda < larg / 2) cotaH(cx, cx + (cego.x > W / 2 ? 1 : -1) * borda * SC, yb, yb + 8, n(borda));
    yR = yb + 20;
  }
  // PERSPECTIVA (item 83): o móvel inteiro em cinza claro e esta peça em destaque, para quem lê saber onde ela fica.
  // Sem o móvel (folha avulsa, peça de teste), fica a chapa sozinha com os furos.
  if (extra.todas?.length && pc.box) {
    const alt = 92, larg = wR - 6;
    const r = isometricaMovel(out, extra.todas, pc, xR, yR, larg, alt);
    t(xR + larg / 2, r.fim + 5, 'ONDE FICA NO MÓVEL (perspectiva, sem escala)', 3.2, 'middle', 'bold');
    yR = r.fim + 14;
  } else { const SI = Math.min(wR * 0.55 / (W * 0.866 + E * 0.866 + 1), 85 / (H + 0.5 * (W + E))), c30 = 0.866, s30 = 0.5;
    const P = (x, y, z) => [x * c30 - z * c30, -y + x * s30 + z * s30].map(v => v * SI);
    const minX = P(0, 0, E)[0], maxX = P(W, 0, 0)[0], minY = P(0, H, 0)[1], maxY = P(W, 0, E)[1];
    const ox = xR + wR / 2 - (minX + maxX) / 2 - 30, oy = yR + 6 - minY;
    const pt = (x, y, z) => { const [u, v] = P(x, y, z); return `${(ox + u).toFixed(2)} ${(oy + v).toFixed(2)}`; };
    const face = pts => out.push(`<path d="M${pts.map(p => pt(...p)).join(' L')} Z" fill="#fff" stroke="#000" stroke-width="${L.visivel}" stroke-linejoin="round"/>`);
    face([[0, 0, 0], [W, 0, 0], [W, H, 0], [0, H, 0]]); face([[0, H, 0], [W, H, 0], [W, H, E], [0, H, E]]); face([[0, 0, 0], [0, H, 0], [0, H, E], [0, 0, E]]);
    for (const f of furos) { const r = f.d / 2, pts = []; for (let a = 0; a < 24; a++) { const ang = a / 24 * Math.PI * 2; pts.push(pt(f.x + r * Math.cos(ang), f.y + r * Math.sin(ang), 0)); }
      out.push(`<path d="M${pts.join(' L')} Z" fill="none" stroke="#000" stroke-width="0.3"/>`); }
    const fim = oy + maxY + 6; t(xR + wR / 2 - 30, fim + 2, `PERSPECTIVA ISOMÉTRICA (sem escala)`, 3.2, 'middle', 'bold'); yR = fim + 12; }
  // NOTAS
  const notas = ['NOTAS:', '1. Medidas em mm.', `2. Fita de borda: ${pc.fita && pc.fita[0] + pc.fita[1] ? `${pc.fita[0] + pc.fita[1]} lado(s) (${[pc.fita[0] && pc.fita[0] + ' no comprimento', pc.fita[1] && pc.fita[1] + ' na largura'].filter(Boolean).join(', ')})${fita.length ? '; os da vista, com linha grossa' : ''}` : fita.length ? fita.length + ' lado(s), marcados com linha grossa' : 'sem fita'}.`,
    `3. ${todosFuros.some(f => f.prof && f.face && f.face !== 'interna') ? 'Furos cegos na face indicada na tabela' : 'Furos cegos na face interna'}; furos sem profundidade são passantes.`,
    ...[...new Set(furos.filter(f => f.cab).map(textoCabeca))].map(s => `• Cabeça do parafuso: ${s}.`), ...(pc.veio ? [`4. Veio: ${pc.veio === 'comp' ? 'no comprimento' : 'na largura'} (não girar no corte).`] : []),
    ...(d.canais || []).map((c, i) => `${5 + i}. Rasgo: ${n(c.larg)} × ${n(c.prof)} a ${n(c.dist)} da borda (${c.txt || c.face || ''}).`)];
  notas.forEach((s, i) => t(xR, yR + i * 4.6, s, 2.7, 'start', i ? 'normal' : 'bold')); yR += notas.length * 4.6 + 4;
  // TABELA DE FUROS (regra 5)
  const yMax = FH - FOLHA.margem - FOLHA.carimbo[1] - 4;
  if (todosFuros.length) { const cols = [['Nº', 8], ['X', 16], ['Y', 18], ['Ø', 10], ['Prof.', 14], ['Face', 16], ['Função', 30]], lh = 4.2;
    const linhas = Math.max(0, Math.floor((yMax - yR - lh) / lh)), caber = linhas < todosFuros.length ? Math.max(0, linhas - 1) : linhas, lista = todosFuros.slice(0, caber);
    let x = xR; t(xR, yR, 'TABELA DE FUROS', 2.8, 'start', 'bold'); yR += 2;
    rect(xR, yR, cols.reduce((s, c) => s + c[1], 0), lh * (lista.length + 1), 0.25);
    cols.forEach(([c, w]) => { t(x + 1, yR + 3, c, 2.4, 'start', 'bold'); x += w; ln(x, yR, x, yR + lh * (lista.length + 1), 0.13); });
    lista.forEach((f, i) => { const y = yR + lh * (i + 1); ln(xR, y, xR + cols.reduce((s, c) => s + c[1], 0), y, 0.13); let x2 = xR;
      [i + 1, n(f.x), n(f.y), n(f.d), f.prof ? n(f.prof) : 'pass.', BORDA_FOLHA[f.face] || f.face || 'interna', (f.tipo || '') + (f.cab ? ` + ${f.cab.tipo}` : '')].forEach((v, j) => { t(x2 + 1, y + 3, String(v), 2.4); x2 += cols[j][1]; }); });
    if (lista.length < todosFuros.length) t(xR, yR + lh * (lista.length + 1) + 3.5, `+ ${info.faltam = todosFuros.length - lista.length} furos: lista completa na folha seguinte`, 2.4);
  }
  // CARIMBO (NBR 10582)
  const [cw, ch] = FOLHA.carimbo, cx0 = FW - FOLHA.margem - cw, cy0 = FH - FOLHA.margem - ch;
  rect(cx0, cy0, cw, ch, L.quadro);
  [10, 20, 30].forEach(yy => ln(cx0 + 40, cy0 + yy, cx0 + cw, cy0 + yy, 0.25));
  ln(cx0 + 40, cy0, cx0 + 40, cy0 + ch, 0.5); ln(cx0 + 120, cy0 + 10, cx0 + 120, cy0 + ch, 0.25); ln(cx0 + 150, cy0 + 20, cx0 + 150, cy0 + ch, 0.25);
  // item 83: sem "LOGO" e "[NOME DA EMPRESA]" vazios; com a empresa cadastrada ela aparece em cima
  if (extra.empresa) t(cx0 + 20, cy0 + 14, extra.empresa, 3, 'middle', 'bold');
  t(cx0 + 20, cy0 + (extra.empresa ? 22 : 18), extra.autor || 'Nathan', 3.2, 'middle', 'bold'); t(cx0 + 20, cy0 + (extra.empresa ? 28 : 25), extra.cidade || 'Ponta Grossa - PR', 2.6, 'middle');
  const campo = (x, y, rot, val, size = 3.4, peso = 'bold') => { t(x + 1.5, y + 3, rot, 1.8); t(x + 1.5, y + 8, val, size, 'start', peso); };
  campo(cx0 + 40, cy0, 'PROJETO · CÓDIGO DA PEÇA', `${extra.projeto || ''}${extra.codigo ? ' · ' + extra.codigo : ''}`.slice(0, 62), 2.9);
  { const txt = `${pc.nomeFolha || pc.nome} — ${MATERIAIS[pc.mat]?.nome || pc.mat} ${n(E)} mm`;   // nome inteiro: a letra diminui em vez de cortar
    campo(cx0 + 40, cy0 + 10, 'PEÇA', txt, Math.max(1.9, Math.min(3.0, 3.0 * 50 / txt.length))); campo(cx0 + 120, cy0 + 10, 'QTD.', String(pc.qtdFolha || 1)); }
  campo(cx0 + 40, cy0 + 20, 'DIMENSÕES (C × L × E)', `${n(pc.comp ?? Math.max(W, H))} × ${n(pc.larg ?? Math.min(W, H))} × ${n(E)}`, 3.2); campo(cx0 + 120, cy0 + 20, 'ESCALA', `1:${den}`, 3.2); campo(cx0 + 150, cy0 + 20, 'FOLHA', 'A3', 3.2);
  // item 83: a fita do carimbo é a da lista de corte (pc.fita: lados do comprimento e da largura); o desenho só marca as bordas que aparecem
  const nC = pc.fita ? pc.fita[0] : fita.filter(x => x === 'l' || x === 'r').length, nL = pc.fita ? pc.fita[1] : fita.filter(x => x === 't' || x === 'b').length, nFita = nC + nL;
  campo(cx0 + 40, cy0 + 30, 'FITA', nFita ? `${nFita} lado${nFita > 1 ? 's' : ''} (${[nC && nC + 'C', nL && nL + 'L'].filter(Boolean).join(' ')})` : 'sem fita', 3.0); campo(cx0 + 120, cy0 + 30, 'DATA', new Date().toLocaleDateString('pt-BR'), 3.0); campo(cx0 + 150, cy0 + 30, 'REV.', extra.rev || '—', 3.0);
  const sx = cx0 + 160, sy = cy0 + 4;   // símbolo do 1º diedro
  out.push(`<path d="M${sx} ${sy + 3} L${sx + 7} ${sy + 1} L${sx + 7} ${sy + 7} L${sx} ${sy + 5} Z" fill="none" stroke="#000" stroke-width="0.25"/><circle cx="${sx + 12}" cy="${sy + 4}" r="3" fill="none" stroke="#000" stroke-width="0.25"/><circle cx="${sx + 12}" cy="${sy + 4}" r="1.3" fill="none" stroke="#000" stroke-width="0.25"/>`);
  // documento que não está liberado sai marcado (ninguém fabrica com folha de estudo)
  if (extra.aviso) { out.push(`<text x="${FW / 2 - 40}" y="${FOLHA.margem + 8}" font-size="5" font-family="Helvetica, Arial, sans-serif" font-weight="bold" fill="#b00020" text-anchor="middle">${esc(extra.aviso)}</text>`);
    /* item 83: a marca grande atravessada saiu (atrapalhava ler o desenho); a faixa vermelha em cima continua até liberar */ }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${FW}mm" height="${FH}mm" viewBox="0 0 ${FW} ${FH}"><defs><marker id="s" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.5" markerHeight="2.5" orient="auto-start-reverse"><path d="M0,2 L10,5 L0,8 z" fill="#000"/></marker></defs><rect width="${FW}" height="${FH}" fill="#fff"/>${out.join('')}</svg>`;
}

const BORDA_FOLHA = { 'topo-esq':'borda esq.', 'topo-dir':'borda dir.', 'topo-sup':'borda cima', 'topo-inf':'borda baixo' };
// CONTINUAÇÃO (item 88): todos os furos da peça, quando a tabela não cabe na folha dela (ex.: minifix); quem fura à mão precisa da lista inteira
function folhaFurosSVG(pc, extra = {}) {
  const FW = FOLHA.w, FH = FOLHA.h, out = [], furos = pc.des.furos, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), n = v => fmt(v);
  const t = (x, y, s, size = 2.6, peso = 'normal', cor = '#000') => out.push(`<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="${size}" font-family="Helvetica, Arial, sans-serif" font-weight="${peso}" fill="${cor}">${esc(s)}</text>`);
  const ln = (x1, y1, x2, y2) => out.push(`<line x1="${x1}" y1="${y1.toFixed(2)}" x2="${x2}" y2="${y2.toFixed(2)}" stroke="#000" stroke-width="0.13"/>`);
  out.push(`<rect x="${FOLHA.margemEsq}" y="${FOLHA.margem}" width="${FW - FOLHA.margemEsq - FOLHA.margem}" height="${FH - 2 * FOLHA.margem}" fill="none" stroke="#000" stroke-width="${FOLHA.linha.quadro}"/>`);
  const x0 = FOLHA.margemEsq + 6, y0 = FOLHA.margem + 30, lh = 4.4, cols = [['Nº', 8], ['X', 14], ['Y', 14], ['Ø', 9], ['Prof.', 12], ['Face', 19], ['Função', 44]], larg = cols.reduce((s, c) => s + c[1], 0) + 4;
  t(x0, FOLHA.margem + 12, `TABELA DE FUROS: ${pc.nomeFolha || pc.nome}`, 5, 'bold');
  t(x0, FOLHA.margem + 20, [extra.projeto, extra.codigo, `${furos.length} furos`, 'X e Y a partir do canto de baixo, à esquerda, da vista da folha anterior; medidas em mm'].filter(Boolean).join('  ·  '), 3);
  if (extra.aviso) t(FW - 130, FOLHA.margem + 12, extra.aviso, 4, 'bold', '#b00020');
  const porCol = Math.floor((FH - FOLHA.margem - 6 - y0) / lh) - 1;
  furos.forEach((f, i) => { const c = Math.floor(i / porCol), xc = x0 + c * larg, y = y0 + (i % porCol + 1) * lh;
    const linha = (yy, vals, peso) => { let x = xc; vals.forEach((v, j) => { t(x + 1, yy + 3.1, v, 2.5, peso); x += cols[j][1]; }); ln(xc, yy + lh, xc + larg - 4, yy + lh); };
    if (i % porCol === 0) linha(y0, cols.map(k => k[0]), 'bold');
    linha(y, [i + 1, n(f.x), n(f.y), n(f.d), f.prof ? n(f.prof) : 'pass.', BORDA_FOLHA[f.face] || f.face || 'interna', TIPOS_FURO[f.tipo].nome.split(',').slice(0, 2).join(',') + (f.cab ? ` + ${f.cab.tipo}` : '')].map(String).map((v, j) => j === 6 ? v.slice(0, 33) : v)); });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${FW}mm" height="${FH}mm" viewBox="0 0 ${FW} ${FH}"><rect width="${FW}" height="${FH}" fill="#fff"/>${out.join('')}</svg>`;
}
// as folhas de uma peça: o desenho e, se a tabela não couber, a continuação
function folhasDaPeca(pc, extra = {}) { const info = {}, svg = folhaPecaSVG(pc, extra, info); return info.faltam ? [svg, folhaFurosSVG(pc, extra)] : [svg]; }

// PERSPECTIVA DO MÓVEL (item 83): cada peça é a caixa dela (box, em mm), vista de frente, de cima e da direita.
// Desenha em out, dentro do retângulo (x, y, w, h); destaque = peça pintada por cima das outras. Devolve onde terminou.
function isometricaMovel(out, todas, destaque, x, y, w, h) {
  const c30 = 0.866, s30 = 0.5, P = (a, b, c) => [(a - c) * c30, -b + (a + c) * s30];
  const ids = new Set(destaque ? destaque.idsFolha || [destaque.id] : []);   // peças iguais (qtd 2, 3…) ficam todas em destaque
  const pecas = todas.filter(q => q.box && q.cat !== 'ferragem' && !ids.has(q.id)), marcadas = todas.filter(q => q.box && ids.has(q.id));
  if (destaque?.box && !marcadas.length) marcadas.push(destaque);
  const cantos = q => { const [x0, x1, y0, y1, z0, z1] = q.box; return [[x0,y0,z0],[x1,y0,z0],[x0,y1,z0],[x1,y1,z0],[x0,y0,z1],[x1,y0,z1],[x0,y1,z1],[x1,y1,z1]].map(c => P(...c)); };
  const todosPts = [...pecas, ...marcadas].flatMap(cantos);
  if (!todosPts.length) return { fim:y };
  const us = todosPts.map(p => p[0]), vs = todosPts.map(p => p[1]), u0 = Math.min(...us), u1 = Math.max(...us), v0 = Math.min(...vs), v1 = Math.max(...vs);
  const k = Math.min(w / Math.max(u1 - u0, 1), h / Math.max(v1 - v0, 1)), ox = x + (w - (u1 - u0) * k) / 2 - u0 * k, oy = y - v0 * k;
  const pt = (a, b, c) => { const [u, v] = P(a, b, c); return `${(ox + u * k).toFixed(2)} ${(oy + v * k).toFixed(2)}`; };
  const faces = (q, estilo) => { const [x0, x1, y0, y1, z0, z1] = q.box;
    [[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]], [[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]], [[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]]]
      .forEach((f, i) => out.push(`<path d="M${f.map(c => pt(...c)).join(' L')} Z" ${estilo(i)} stroke-linejoin="round"/>`)); };
  // de trás para a frente (pintor): o que está mais perto de quem olha é desenhado por último
  pecas.slice().sort((a, b) => (a.box[0] + a.box[1] + a.box[2] + a.box[3] + a.box[4] + a.box[5]) - (b.box[0] + b.box[1] + b.box[2] + b.box[3] + b.box[4] + b.box[5]))
    .forEach(q => faces(q, i => `fill="${['#f2f2f2', '#fafafa', '#e6e6e6'][i]}" stroke="#8a8a8a" stroke-width="0.15"`));
  marcadas.forEach(q => faces(q, i => `fill="${['#e8772e', '#f3a46b', '#c85f1c'][i]}" stroke="#000" stroke-width="0.35"`));
  return { fim: y + (v1 - v0) * k, proj: (a, b, c) => { const [u, v] = P(a, b, c); return [ox + u * k, oy + v * k]; } };   // proj: para os balões da montagem
}

// CAPA (item 83): o móvel inteiro e a lista de todas as peças, para a loja e o vendedor entenderem o conjunto antes das folhas
function capaSVG(itens, extra = {}) {
  const FW = FOLHA.w, FH = FOLHA.h, out = [], esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const n = v => (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, '').replace('.', ',');
  const t = (x, y, s, size = 3.2, anchor = 'start', peso = 'normal', cor = '#000') => out.push(`<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="${size}" font-family="Helvetica, Arial, sans-serif" text-anchor="${anchor}" font-weight="${peso}" fill="${cor}">${esc(s)}</text>`);
  const ln = (x1, y1, x2, y2, w = 0.2) => out.push(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#000" stroke-width="${w}"/>`);
  out.push(`<rect x="${FOLHA.margemEsq}" y="${FOLHA.margem}" width="${FW - FOLHA.margemEsq - FOLHA.margem}" height="${FH - 2 * FOLHA.margem}" fill="none" stroke="#000" stroke-width="${FOLHA.linha.quadro}"/>`);
  const x0 = FOLHA.margemEsq + 8;
  t(x0, FOLHA.margem + 13, (extra.projeto || 'Projeto').toUpperCase(), 7, 'start', 'bold');
  t(x0, FOLHA.margem + 21, [extra.medidas, `${itens.reduce((s, it) => s + it.qtd, 0)} peças`, extra.autor || 'Nathan', extra.cidade || 'Ponta Grossa - PR', new Date().toLocaleDateString('pt-BR'), extra.rev ? `Rev. ${extra.rev}` : ''].filter(Boolean).join('  ·  '), 3.4);
  if (extra.aviso) t(FW - FOLHA.margem - 6, FOLHA.margem + 13, extra.aviso, 4.2, 'end', 'bold', '#b00020');
  // móvel montado (sem destaque)
  const r = isometricaMovel(out, extra.todas || [], null, x0, FOLHA.margem + 32, 150, 150);
  t(x0 + 75, Math.min(r.fim + 7, FH - 20), 'MÓVEL MONTADO (perspectiva, sem escala)', 3.2, 'middle', 'bold');
  // lista de peças
  const xT = 196, cols = [['Nº', 9], ['Código', 26], ['Peça', 56], ['Qtd', 10], ['C × L × E (mm)', 32], ['Material', 48], ['Fita', 18], ['Veio', 15]];
  const largT = cols.reduce((s, c) => s + c[1], 0), lh = 5.2; let y = FOLHA.margem + 34;
  t(xT, y - 3, 'LISTA DE PEÇAS (cada uma tem a sua folha a seguir, na mesma ordem)', 3.4, 'start', 'bold');
  out.push(`<rect x="${xT}" y="${y}" width="${largT}" height="${lh}" fill="#eee" stroke="#000" stroke-width="0.25"/>`);
  let x = xT; cols.forEach(([c, w]) => { t(x + 1.2, y + 3.7, c, 2.6, 'start', 'bold'); x += w; });
  itens.forEach((it, i) => { const pc = it.pc, yy = y + lh * (i + 1), nC = (pc.fita || [0, 0])[0], nL = (pc.fita || [0, 0])[1];
    const vals = [String(i + 1), (it.codigo || '').replace(/^\d{4}-\d{2} · /, '') /* o número do projeto já está no título */, it.nome, String(it.qtd), `${n(pc.comp)} × ${n(pc.larg)} × ${n(pc.esp)}`, (MATERIAIS[pc.mat]?.nome || pc.mat), nC + nL ? [nC && nC + 'C', nL && nL + 'L'].filter(Boolean).join(' ') : '—', pc.veio === 'comp' ? 'no C' : pc.veio === 'larg' ? 'na L' : '—'];
    let xx = xT; vals.forEach((v, j) => { const max = Math.floor(cols[j][1] / 1.45); t(xx + 1.2, yy + 3.7, v.length > max ? v.slice(0, max - 1) + '…' : v, 2.5); xx += cols[j][1]; });
    ln(xT, yy + lh, xT + largT, yy + lh, 0.13); });
  const yFim = y + lh * (itens.length + 1);
  out.push(`<rect x="${xT}" y="${y}" width="${largT}" height="${yFim - y}" fill="none" stroke="#000" stroke-width="0.25"/>`);
  x = xT; cols.slice(0, -1).forEach(([, w]) => { x += w; ln(x, y, x, yFim, 0.13); });
  ['C = comprimento, L = largura, E = espessura. Fita: quantos lados levam fita (C nos lados do comprimento, L nos da largura).',
   'Veio: direção do veio da chapa na peça (não girar no corte). Medidas em mm, já descontada a fita.']
    .forEach((s, i) => t(xT, yFim + 6 + i * 4.4, s, 2.5));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${FW}mm" height="${FH}mm" viewBox="0 0 ${FW} ${FH}"><rect width="${FW}" height="${FH}" fill="#fff"/>${out.join('')}</svg>`;
}

// PDF das folhas (uma folha A3 por peça), vetorial: o mesmo SVG convertido pelo svg2pdf; capa opcional antes (item 83)
async function folhasPDF(pecas, extraDe, capa, finais = []) {
  const { jsPDF } = window.jspdf, doc = new jsPDF({ orientation:'landscape', unit:'mm', format:'a3' });
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-99999px;top:0'; document.body.append(host);
  try {
    let primeira = true;
    if (capa) { host.innerHTML = capaSVG(capa.itens, capa.extra); await doc.svg(host.firstElementChild, { x:0, y:0, width:FOLHA.w, height:FOLHA.h }); primeira = false; }
    for (const pc of pecas) {
      for (const svg of folhasDaPeca(pc, extraDe(pc))) {
        host.innerHTML = svg; if (!primeira) doc.addPage('a3', 'landscape'); primeira = false;
        await doc.svg(host.firstElementChild, { x:0, y:0, width:FOLHA.w, height:FOLHA.h });
      }
    }
    for (const svg of finais) { host.innerHTML = svg; if (!primeira) doc.addPage('a3', 'landscape'); primeira = false; await doc.svg(host.firstElementChild, { x:0, y:0, width:FOLHA.w, height:FOLHA.h }); }   // ex.: instrutivo de montagem (item 84)
  } finally { host.remove(); }
  return doc.output('arraybuffer');
}
