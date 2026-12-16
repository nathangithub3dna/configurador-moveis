/* CONFERÊNCIA DAS PEÇAS (item 92, 13/12/2026) — roda no fim de toda geração; o que achar vira ERRO (não fabricar).
   1. Chapas que se atravessam (o fundo dentro do rasgo desenhado na folha é o único encaixe aceito).
   2. Perfil puxador entrando em outra chapa que não a própria frente.
   3. Furo fora da peça, furo de face perto demais da borda e dois furos da mesma face que se cruzam.
   Nasceu do perfil G que entrava na caixa: o defeito só apareceu no print. Agora aparece aqui e no teste "conferencias". */

const FOLGA_CONF = 0.5;   // mm: abaixo disso é encosto, não peça atravessando

function sobreposicao(a, b) { return [0, 1, 2].map(i => Math.min(a[2*i+1], b[2*i+1]) - Math.max(a[2*i], b[2*i])); }

// fundo em rasgo: entra no canal desenhado da peça vizinha, no máximo a profundidade do canal (com folga)
function fundoNoCanal(a, b, ov) {
  const [fundo, outra] = a.papel === 'fundo' ? [a, b] : b.papel === 'fundo' ? [b, a] : [];
  if (!fundo) return false;
  const canal = (outra.des?.canais || [])[0];
  return !!canal && Math.min(ov[0], ov[1]) <= canal.prof + 0.6;
}

// encaixe declarado: a sobreposição cabe inteira num recorte desenhado de uma das peças (ex.: divisória interna × travessa)
function noRecorte(a, b) {
  const ov = [0, 1, 2].flatMap(i => [Math.max(a.box[2*i], b.box[2*i]), Math.min(a.box[2*i+1], b.box[2*i+1])]);
  return [a, b].some(q => (q.recortes3d || []).some(r => [0, 1, 2].every(i => ov[2*i] >= r[2*i] - 0.01 && ov[2*i+1] <= r[2*i+1] + 0.01)));
}

function conferirPecas(ctx) {
  const { pecas, E } = ctx;
  if (E.length) return;   // móvel com erro de medida (vão que não cabe etc.) já está bloqueado; a conferência roda depois de corrigir
  const r1 = v => Math.round(v * 10) / 10, achou = [];
  const chapas = pecas.filter(q => q.lista && q.box && !q.desligada);
  for (let i = 0; i < chapas.length; i++) for (let j = i + 1; j < chapas.length; j++) {
    const a = chapas[i], b = chapas[j], ov = sobreposicao(a.box, b.box);
    if (ov.every(v => v > FOLGA_CONF) && !fundoNoCanal(a, b, ov) && !noRecorte(a, b)) achou.push(`${a.nome} × ${b.nome} (${ov.map(r1).join(' × ')} mm)`);
  }
  for (const pf of pecas.filter(q => q.forma?.modelo === 'perfil' && q.box)) {
    const frente = pecas.find(q => q.id === pf.expPai);
    const px = Object.values(PUXADORES).find(p => p.ref === pf.ref), esp = frente ? frente.box[5] - frente.box[4] : 18;
    const e = paredePerfil(px, esp), enc = (px?.larg ?? 30) - (px?.reducao ?? 20);
    // volume real do perfil: o U desce 'enc' sobre a frente e tem parede 'e' de cada lado (mesma regra do 3D)
    const sd = pf.forma.saida === 'baixo' || pf.forma.embaixo ? 'baixo' : 'cima';
    const bx = [...pf.box]; bx[4] -= e; bx[5] += e; if (sd === 'cima') bx[2] -= enc; else bx[3] += enc;
    for (const q of chapas) if (q !== frente) { const ov = sobreposicao(bx, q.box);
      if (ov.every(v => v > FOLGA_CONF)) achou.push(`${pf.nome} entra em ${q.nome} (${ov.map(r1).join(' × ')} mm)`); }
  }
  const naFace = f => !f.face || ['interna', 'externa', 'superior', 'inferior', 'A', 'B'].includes(f.face);   // furo de topo (borda) tem coordenada própria
  const furosRuins = [];
  for (const q of chapas) { const w = q.des?.w, h = q.des?.h, fs = (q.des?.furos || []).filter(naFace); if (!w || !h) continue;
    for (const f of fs) { const r = Math.max(f.d || 0, f.cab?.d || 0) / 2;   // com o escareado ou o rebaixo da cabeça (item 88)
      if (f.x < -0.5 || f.x > w + 0.5 || f.y < -0.5 || f.y > h + 0.5) furosRuins.push(`${q.nome}: furo ${f.tipo} fora da peça`);
      else if (r > 0 && (f.x - r < 1 || f.x + r > w - 1 || f.y - r < 1 || f.y + r > h - 1)) furosRuins.push(`${q.nome}: furo ${f.tipo} Ø${f.d} encostado na borda`); }
    for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) { const a = fs[i], b = fs[j];
      if (furoDoOutroLado(a) !== furoDoOutroLado(b) && a.prof && b.prof) continue;   // faces opostas, sem nenhum passante
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < (a.d + b.d) / 2 - 0.1 && !(a.tipo === b.tipo && dist < 0.1)) furosRuins.push(`${q.nome}: furos ${a.tipo} e ${b.tipo} se cruzam`); }
  }
  const lista = l => [...new Set(l)].slice(0, 3).join('; ') + (new Set(l).size > 3 ? ` e mais ${new Set(l).size - 3}` : '');
  if (achou.length) E.push(`Peças se atravessando: ${lista(achou)}. Não fabricar: avise o Claude.`);
  if (furosRuins.length) E.push(`Furação com problema: ${lista(furosRuins)}. Não fabricar: avise o Claude.`);
}
