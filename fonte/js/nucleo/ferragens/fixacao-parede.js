/* FIXAÇÃO NA PAREDE DO MÓVEL SUSPENSO (item 82) — quantidade e tipo de bucha calculados pela carga.
   Dados, fontes e suposições em dados/fixacao-parede.json. Roda depois do ajuste por peça e antes da furação:
   reescreve os furos "parede" das travessas de fixação; as fixações (fixacoes.js) e as compras saem desses furos.
   Móvel apoiado no chão (pés ou rodapé) não passa por aqui: fica como sempre foi. */

function moduloSuspenso(c) { return c.apoio === 'pes' && !(Number(c.pes) > 0) && !c.rodapeEncaixe; }
// uso do móvel suspenso (mesa, armário/aéreo, nicho): uma escolha só decide a carga na parede E a altura do chão.
// Sem escolha não há padrão escondido (antes a carga caía em "armário" e a mesa ficava no chão): vira erro até escolher.
function usoSuspenso(m) { const u = m.construcao?.fixacaoParede?.uso; return FIXACAO_PAREDE.cargasUso[u] ? u : null; }

// PARAFUSOS NA PAREDE DO MÓVEL SUSPENSO (regra do Nathan, 14/12): uma função só distribui n parafusos pelas travessas de fixação,
// na proporção da largura e pelo menos 2 em cada, nunca menos que FIXACAO_PAREDE.minimoParafusos no total (só fica abaixo se não
// couber: aviso). Usada pelo cálculo pela carga e pelo modo manual. Móvel apoiado no chão não passa aqui (fica com os furos de complementos.js).
// fileiras: 1 (no meio da altura, a 50 das pontas) ou 2 (a FIXACAO_PAREDE.margemFileiras das pontas e das bordas, item 112)
let fileirasParede = 1;
const cabeNaTravessa = q => fileirasParede * Math.max(2, Math.floor((q.box[1] - q.box[0] - 100) / FIXACAO_PAREDE.espacamentoMin) + 1);
function distribuirParafusosParede(trav, n, bucha, A) {
  const maxTotal = trav.reduce((s, q) => s + cabeNaTravessa(q), 0), alvo = Math.min(maxTotal, Math.max(n, FIXACAO_PAREDE.minimoParafusos, 2*trav.length));
  if (alvo < FIXACAO_PAREDE.minimoParafusos && A) A.push(`Fixação na parede: só cabem ${alvo} parafusos nas travessas (mínimo pedido: ${FIXACAO_PAREDE.minimoParafusos}). Use travessa mais larga ou confira com a obra.`);
  const larg = trav.map(q => q.box[1] - q.box[0]), soma = larg.reduce((s, w) => s + w, 0);
  const ns = trav.map((q, i) => Math.min(cabeNaTravessa(q), Math.max(2, Math.round(alvo * larg[i] / soma))));
  for (let i = 0; ns.reduce((s, x) => s + x, 0) < alvo; i = (i + 1) % trav.length) if (ns[i] < cabeNaTravessa(trav[i])) ns[i]++;
  // 2 fileiras: as duas com o mesmo número (5 viraria 3 em cima e 2 embaixo; fica 6 = 4 nas pontas + 2 no meio, pedido do Nathan)
  if (fileirasParede > 1) ns.forEach((k, i) => { ns[i] = Math.min(cabeNaTravessa(trav[i]), Math.ceil(k / fileirasParede) * fileirasParede); });
  trav.forEach((q, i) => { const w = q.box[1] - q.box[0], h = q.box[3] - q.box[2], k = ns[i], f = fileirasParede, mg = f > 1 ? FIXACAO_PAREDE.margemFileiras : 50;
    const ys = f > 1 ? Array.from({ length:f }, (_, j) => mg + j*(h - 2*mg)/(f - 1)) : [h/2];
    const pts = ys.flatMap((y, j) => { const kj = Math.ceil((k - j) / f);   // parafusos desta fileira (a de baixo leva o que sobrar)
      const xs = kj === 1 ? [w/2] : Array.from({ length:kj }, (_, c) => mg + c*(w - 2*mg)/(kj - 1)); return xs.map(x => ({ x, y })); });
    q.des.furos = [...(q.des.furos || []).filter(f => f.tipo !== 'parede'), ...pts.map(({ x, y }) => ({ x, y, d:bucha?.broca ?? 6, prof:0, tipo:'parede', ...(bucha ? { ref:bucha.ref } : {}) }))]; });
  return ns;
}

function fazerFixacaoParede(ctx) {
  const { A, E, P, c, m, pecas } = ctx, F = FIXACAO_PAREDE;
  // formulários (Gabinete/Armário) têm compras próprias e ficam como estão por enquanto (pendência do item 82)
  if (!moduloSuspenso(c)) return;   // formulário também (Nathan 14/12: móvel suspenso nunca abaixo do mínimo, inclusive o gabinete do formulário)
  const trav = pecas.filter(q => q.papel === 'travessa-fixacao' && q.box);
  if (!trav.length) { E.push('Móvel suspenso sem travessa de fixação na parede.'); return; }
  const cfg = c.fixacaoParede || {};
  fileirasParede = Number(cfg.fileiras) === 2 ? 2 : 1;
  // SEM CÁLCULO (escolha do Nathan, por conta dele): quantidade digitada ou a de sempre
  if (cfg.modo === 'manual') {
    const n = Number(cfg.parafusos) >= 2 ? Math.round(Number(cfg.parafusos)) : null;   // parafusos por travessa, como digitado
    distribuirParafusosParede(trav, (n || 0) * trav.length, null, A);   // sem número digitado: o mínimo (5) — nunca os 2 antigos
    A.push('Fixação na parede SEM CÁLCULO: a quantidade de parafusos não foi conferida com a carga.');
    return;
  }
  // CARGA: peso próprio (peças da lista) + carga de uso do tipo escolhido (editável)
  const parede = F.paredes[cfg.parede] ? cfg.parede : 'tijolo-macico', fator = F.paredes[parede].fator;
  const uso = usoSuspenso(m), U = F.cargasUso[uso];
  if (!uso) { E.push('Móvel suspenso sem uso escolhido: em Construção › Uso do móvel, escolha mesa, armário/aéreo ou nicho. A altura do chão e os parafusos na parede dependem disso.');
    distribuirParafusosParede(trav, 0, null, A); return; }   // mesmo com o erro, nunca abaixo do mínimo do Nathan (o projeto não fica com 2)
  const Lm = m.largura / 1000;
  const Q = Number(cfg.cargaKg) >= 0 && cfg.cargaKg !== '' && cfg.cargaKg != null ? Number(cfg.cargaKg) : (U.kg ?? U.kgPorMetro * Lm);
  const G = pecas.filter(q => q.lista && q.comp && q.larg && q.esp && !['ferragem','tampo'].includes(q.cat)).reduce((s, q) => s + pesoPeca(q), 0);
  const yPivo = Math.min(...pecas.filter(q => q.lista && q.box && q.cat !== 'ferragem').map(q => q.box[2]));
  const yLinha = Math.min(...trav.map(q => (q.box[2] + q.box[3]) / 2)), h = yLinha - yPivo;   // a linha mais baixa é a que tem menos braço
  const eQ = U.braco === 'frente' ? P : P / 2, g = 9.81 / 1000;                                 // kgf → kN
  const T = (G * g * P/2 + Q * g * eQ) / Math.max(h, 1), V = (G + Q) * g, R0 = Math.hypot(T, V);  // kN
  // BUCHA: a que precisa de menos unidades (empate: a mais forte); respeita o espaçamento mínimo em cada travessa e o mínimo de 5 do Nathan
  const maxTotal = trav.reduce((s, q) => s + cabeNaTravessa(q), 0);
  const opcoes = F.buchas.filter(b => b.carga[parede]).map(b => { const cap = b.carga[parede] * fator; return { b, cap, n:Math.max(2*trav.length, Math.min(F.minimoParafusos, maxTotal), Math.ceil(R0 / cap)) }; });   // nunca menos que o mínimo do Nathan
  const ok = opcoes.filter(o => o.n <= maxTotal).sort((a, b) => a.n - b.n || b.cap - a.cap)[0];   // menos buchas; empate (ex.: todas no mínimo de 5): a mais forte, para sobrar folga
  const resumo = `peso do móvel ${Math.round(G)} kg + uso ${Math.round(Q)} kg (${U.nome}); tração ${T.toFixed(2)} kN e corte ${V.toFixed(2)} kN na linha dos parafusos (${Math.round(h)} mm acima da borda de baixo)`;
  ctx.fixacaoParede = { parede, uso, G, Q, T, V, h, resumo };
  if (!ok) {
    const melhor = opcoes.sort((a, b) => b.cap - a.cap)[0];
    E.push(`Fixação na parede NÃO SEGURA: ${resumo}. Precisaria de ${melhor?.n ?? '?'} buchas ${melhor?.b.nome ?? ''} e só cabem ${maxTotal}. ` +
      'Saídas: mão-francesa ou suporte metálico embaixo (dá braço contra a parede), menos carga de uso, móvel mais alto (mais distância até os parafusos) ou parede de concreto. Chumbador químico não resolve em tijolo: quem limita é o tijolo. Ou escolha "sem cálculo" em Construção, por sua conta.');
    // não fecha a conta: fica o erro E todos os parafusos que cabem, com a bucha mais forte (Nathan 14/12: nunca menos que o mínimo;
    // antes, item 85c, a travessa ficava sem furo nenhum)
    distribuirParafusosParede(trav, maxTotal, melhor?.b, A);
    trav.forEach(q => { q.obs = 'Fixação na parede NÃO fecha a conta: veja o erro do projeto.'; });
    return;
  }
  const ns = distribuirParafusosParede(trav, ok.n, ok.b, A);
  trav.forEach((q, i) => {
    q.obs = `${ns[i]} × ${ok.b.nome}. Bucha inteira dentro do tijolo (depois do reboco): parafuso ≥ ${fmt(q.esp)} mm da travessa + reboco + ${ok.b.comprimentoBucha} mm.`; });
  ctx.fixacaoParede.escolha = { ref:ok.b.ref, nome:ok.b.nome, n:ns.reduce((s, n) => s + n, 0), porBucha:R0 / ns.reduce((s, n) => s + n, 0), cap:ok.cap };
  A.push(`Fixação na parede calculada: ${ctx.fixacaoParede.escolha.n} × ${ok.b.nome} (${resumo}; cada bucha ${ctx.fixacaoParede.escolha.porBucha.toFixed(2)} de ${ok.cap.toFixed(2)} kN). ` +
    `Carga da tabela fischer para tijolo ≥ Mz 12 × ${fator} para tijolo comum [Suposição]: confirme com um teste de arrancamento na obra.`);
}
