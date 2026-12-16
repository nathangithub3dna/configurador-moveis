/* FURAÇÃO — laterais (montagem, minifix/cavilha, pinos de prateleira, dobradiças, corrediças), base e topo passantes,
   e os rasgos do fundo encaixado. Roda depois do ajuste por peça, para os furos saírem na peça real. */

function fazerFuracao(ctx) {
  const { H, c, entre, ferr, pecas, rasgo, t, tf, topoSobre, embutida, xa, xb, zFr, zFundo, zf } = ctx;
  const zCor = embutida ? zFr - t : zFr;   // frente da gaveta embutida: a corrediça começa atrás dela
  // JUNÇÃO (item 85a): peças presas na lateral por minifix/cavilha não levam também o parafuso 4 × 50
  const J0 = c.juncao || 'parafuso', xInDe = lado => lado === 'esq' ? xa + t : xb - t;
  if (c.furarLaterais && J0 !== 'parafuso') ['esq','dir'].forEach(lado => pecas.filter(q => ((q.papel === 'base' && !entre) || q.papel === 'divisoria' || (q.papel === 'topo' && !topoSobre))
    && Math.abs((lado === 'esq' ? q.box[0] : q.box[1]) - xInDe(lado)) < 0.6).forEach(q => { q.juncaoLateral = J0; }));
  // FURAÇÃO DAS LATERAIS (montagem, pinos, calços, corrediças)
  if (c.furarLaterais) ['esq','dir'].forEach(lado => {
    const lat = pecas.find(q => q.papel === 'lateral' && q.lado === lado); if (!lat) return;
    const [lz0, lz1, ly0, ly1] = [lat.box[4], lat.box[5], lat.box[2], lat.box[3]];   // a própria lateral (pode ter medida mudada — 1c)
    const X = z => lado === 'esq' ? lz1 - z : z - lz0, Y = y => y - ly0;
    const furos = [], outros = [], linhas = [], furo = (z,y,d,prof,tipo) => outros.push({ x:X(z), y:Y(y), d, prof, tipo });
    const xIn = lado === 'esq' ? xa + t : xb - t, encosta = pc => Math.abs((lado === 'esq' ? pc.box[0] : pc.box[1]) - xIn) < 0.6;
    pecas.filter(q => ((q.papel === 'base' && !entre) || q.papel === 'divisoria' || (q.papel === 'topo' && !topoSobre)) && encosta(q)).forEach(b => {
      const za = Math.max(lz0, b.box[4]), zb = Math.min(lz1, b.box[5]);
      const yc = (b.box[2]+b.box[3])/2, zs = [zb-50,(za+zb)/2,za+50], J = c.juncao || 'parafuso';
      if (J === 'parafuso') return;   // furos de parafuso: das ligações (abaixo)
      // JUNÇÃO por minifix e/ou cavilha: furos na lateral (face) e na peça que encosta (face + topo)
      const mf = R.minifix, cv = R.cavilha, fb = b.des.furos = b.des.furos || [], eixoX = lado === 'esq' ? 0 : b.box[1] - b.box[0], dirX = lado === 'esq' ? 1 : -1;
      const pontaB = lado === 'esq' ? 'topo-esq' : 'topo-dir', faceB = b.papel === 'topo' ? 'inferior' : 'superior';
      const minifixEm = J.includes('minifix') ? (J.includes('cavilha') ? [zs[0], zs[2]] : zs) : [];
      const cavilhaEm = J === 'cavilha' ? zs : J.includes('cavilha') ? [zs[0] - cv.desvio, (zs[0]+zs[2])/2, zs[2] + cv.desvio] : [];
      minifixEm.forEach(z => {
        furos.push({ x:X(z), y:Y(yc), d:mf.pinoFaceDiam, prof:mf.pinoFaceProf, tipo:'minifix-pino', face:'interna' });
        fb.push({ x:eixoX + dirX*mf.distancia, y:b.box[5] - z, d:mf.tamborDiam, prof:mf.tamborProf[t >= 18 ? '18' : '15'], tipo:'minifix-tambor', face:faceB });
        fb.push({ x:eixoX, y:b.box[5] - z, d:mf.canalTopoDiam, prof:mf.distancia, tipo:'minifix-canal', face:pontaB });
        ferr({ id:`minifix-${b.id}-${lado}-${Math.round(z)}`, nome:`Minifix ${b.nome} × lateral ${lado}`, ref:'kit-minifix-15', box:[(lado === 'esq' ? xIn : xIn) - 7.5 + dirX*mf.distancia, xIn + 7.5 + dirX*mf.distancia, yc - 7.5, yc + 7.5, z - 7.5, z + 7.5] });
      });
      cavilhaEm.forEach(z => {
        furos.push({ x:X(z), y:Y(yc), d:cv.diam, prof:cv.profFace, tipo:'cavilha', face:'interna' });
        fb.push({ x:eixoX, y:b.box[5] - z, d:cv.diam, prof:cv.profTopo, tipo:'cavilha', face:pontaB });
        ferr({ id:`cavilha-${b.id}-${lado}-${Math.round(z)}`, nome:`Cavilha ${b.nome} × lateral ${lado}`, ref:'cavilha-8x30', box:[xIn - (lado === 'esq' ? cv.profFace : cv.profTopo), xIn + (lado === 'esq' ? cv.profTopo : cv.profFace), yc - 4, yc + 4, z - 4, z + 4] });
      });
    });
    const pf = c.prateleira.furacao, vistos = new Set();
    const pino = (z, y) => {
      // Formulários também desenham a furação fora do limite quando há erro
      // nas medidas; o editor livre mantém o recorte e evita furos repetidos.
      if (ctx.contrato.limitarInterior !== false) {
        if (y < ly0 + t + 10 || y > ly1 - t - 10) return;
        const k = Math.round(z) + ':' + Math.round(y*10); if (vistos.has(k)) return; vistos.add(k);
      }
      furo(z, y, 5, 10, 'pino');
    };
    pecas.filter(q => q.papel === 'prateleira' && Math.abs((lado === 'esq' ? q.box[0] - (q.folga ?? R.folgaPrat) : q.box[1] + (q.folga ?? R.folgaPrat)) - xIn) < 0.6).forEach(s => [s.box[5]-40, s.box[4]+40].forEach(z => {
      const y0 = s.box[2] - 5;
      if (pf === '4-furos') pino(z, y0);
      else if (pf === 'faixa32') for (let k = -c.prateleira.faixa; k <= c.prateleira.faixa; k++) pino(z, y0 + 32*k);
      else for (let y = y0 - 32*Math.floor((y0 - ly0)/32); y < ly1; y += 32) pino(z, y);
    }));
    pecas.filter(q => q.papel === 'dobradica' && q.mov?.lado === lado && Math.abs(q.mov.pivX - (lado === 'esq' ? xa : xb)) < 0.6).forEach(h => { const yc = (h.box[2]+h.box[3])/2; [yc-16, yc+16].forEach(y => furo(zFr-37, y, 3, 10, 'calco')); });
    pecas.filter(q => q.papel === 'corredica' && q.lado === lado && Math.abs((lado === 'esq' ? q.box[0] : q.box[1]) - xIn) < 0.6).forEach(cr => { const yc = (cr.box[2]+cr.box[3])/2; linhas.push({ x1:X(zCor), y1:Y(yc), x2:X(cr.box[4]), y2:Y(yc), txt:'eixo da corrediça' }); [zCor-37, cr.box[4]+37].forEach(z => furo(z, yc, 3, 10, 'corredica')); });
    lat.des.furos = [...furos, ...outros]; lat.des.linhas = linhas; lat.nJuncao = furos.length;
  });
  // FUROS DE MONTAGEM (item 85i): nascem das mesmas ligações que dão os parafusos do 3D e das compras (fixacoes.js),
  // uma regra só — antes eram duas e desencontravam (tampo passante, travessa de fixação, topo, móvel fundo)
  // item 86: a tabela de junções diz quais ligações furam a peça atravessada ("furar")
  const ligacoes = c.furarLaterais ? calcularFixacoes(pecas) : [], montagem = ligacoes.filter(f => f.furar);
  const ordemPeca = id => pecas.findIndex(q => q.id === id);
  const atravessam = pc => montagem.filter(f => f.atravessa === pc.id)   // na folha: primeiro os que entram por cima (ou pela esquerda), peça por peça (ordem da lista), da frente para trás
    .sort((a, b) => Math.sign(a.dir[0] + a.dir[1] + a.dir[2]) - Math.sign(b.dir[0] + b.dir[1] + b.dir[2]) || ordemPeca(a.dono) - ordemPeca(b.dono) || b.p[2] - a.p[2]);
  const furoMontagem = (f, x, y) => ({ x, y, d:4, prof:0, tipo:'montagem', ...(f.cab ? { cab:{ ...f.cab, face:faceNaFolha(pecas.find(q => q.id === f.atravessa), f.dir.map(v => -v)) } } : {}) });
  // laterais: parafusos que as atravessam (base, topo, travessas, divisórias, rodapé, reforços…), um furo em cada;
  // na folha vêm depois do minifix/cavilha da junção e antes dos pinos, calços e corrediças
  if (c.furarLaterais) pecas.filter(q => q.papel === 'lateral' && q.nJuncao !== undefined).forEach(lat => {
    const n = lat.nJuncao, fs = lat.des.furos; delete lat.nJuncao;
    lat.des.furos = [...fs.slice(0, n), ...atravessam(lat).map(f => furoMontagem(f, ...pontoNaFolha(lat, f.p))), ...fs.slice(n)];
  });
  // toda outra peça atravessada (item 85h: furar todas as ligações; item 86: não só topo e base — divisórias, prateleira fixa,
  // travessas, laterais da gaveta…): um furo passante em cada parafuso que entra por ela, na posição da folha (pontoNaFolha);
  // furos de minifix/cavilha que já estejam na peça ficam
  if (c.furarLaterais) pecas.filter(pc => pc.papel !== 'lateral' && pc.des && montagem.some(f => f.atravessa === pc.id)).forEach(pc => {
    const novos = atravessam(pc).map(f => { const [x, y] = pontoNaFolha(pc, f.p); return furoMontagem(f, x, y); });
    pc.des.furos = [...(pc.des.furos || []).filter(f => f.tipo !== 'montagem'), ...novos]; });
  // minifix e cavilha no lugar do parafuso em face aparente (item 88): os furos das duas peças vêm da própria ligação
  if (c.furarLaterais) ligacoes.forEach(l => (l.furos || []).forEach(f => { const pc = pecas.find(q => q.id === f.peca), [x, y] = pontoNaFolha(pc, f.p);
    (pc.des.furos = pc.des.furos || []).push({ x, y, d:f.d, prof:f.prof, tipo:f.tipo, face:faceNaFolha(pc, f.n), lig:true }); }));
  // rasgos (canais) para o fundo encaixado
  if (rasgo) pecas.filter(q => ['lateral','base','topo','travessa'].includes(q.papel) && q.box[4] <= zFundo).forEach(q =>
    (q.des.canais = q.des.canais || []).push({ dist:zFundo, larg:tf + 2*c.fundo.folga, prof:c.fundo.prof, face:'interna', txt:'rasgo do fundo' }));
}
