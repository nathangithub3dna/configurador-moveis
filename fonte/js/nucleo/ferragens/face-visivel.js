/* FACE VISÍVEL (item 88, decisões do Nathan de 14–15/12/2026) — a junção segue a face.
   1. situacaoDaFace: a face por onde o parafuso entra aparece, está na parede, encostada em outro módulo ou escondida?
   2. tratamentoDaCabeca: em face aparente, a opção do móvel (Construção › Cabeça de parafuso em face aparente) decide a ferragem.
   3. juncaoEscondida: minifix + cavilha ou cavilha + cola no lugar dos parafusos, com os furos das duas peças.
   Opções e medidas em dados/juncoes.json ("cabecaAparente"). Quem chama é fixacoes.js: furos, 3D, compras e folhas leem dali.
   Móvel sem escolha gravada (projeto salvo antes do item 88, formulários) fica com o parafuso de sempre. */
const CABECA = JUNCOES.cabecaAparente;
const modoCabeca = c => CABECA.opcoes[c?.cabecaAparente] ? c.cabecaAparente : 'parafuso';

// o que cada peça precisa saber do móvel; roda antes da furação (fixacoes.js só recebe a lista de peças)
function marcarFaces(ctx) {
  const { amb, c, pecas } = ctx;
  const visto = { modo: modoCabeca(c), suspenso: moduloSuspenso(c), baixo: c.baixoAparente, encostos: amb.encostos || {},
    lados: { esq: c.paredeEsq ? 'parede' : c.vizinhoEsq ? 'modulo' : null, dir: c.paredeDir ? 'parede' : c.vizinhoDir ? 'modulo' : null } };
  pecas.forEach(q => { q.visto = visto; });
}

// situação da face de A no ponto p, por onde a ferragem entra na direção dir:
// 'dentro' (dentro do móvel), 'aparente', 'parede', 'modulo', 'interna' (embaixo do móvel do chão, ou marcada à mão), 'escolher' (embaixo do suspenso)
function situacaoDaFace(A, p, dir, pecas) {
  const V = A.visto; if (!V) return null;
  const ax = dir.findIndex(v => v), s = -dir[ax], o = [0, 1, 2].filter(i => i !== ax);
  const naFrente = C => C !== A && C.box && (C.lista || C.cat === 'tampo') && o.every(i => p[i] > C.box[2*i] && p[i] < C.box[2*i+1])
    && (s > 0 ? C.box[2*ax] >= p[ax] - 0.6 : C.box[2*ax+1] <= p[ax] + 0.6);
  if (pecas.some(naFrente)) return 'dentro';
  if (A.facePeca) return A.facePeca === 'aparente' ? 'aparente' : 'interna';   // corrigida na ficha da peça
  const lado = ax === 0 ? (s < 0 ? 'esq' : 'dir') : ax === 1 ? (s < 0 ? 'baixo' : 'cima') : null;
  if (!lado) return s < 0 ? 'parede' : 'aparente';                              // atrás do móvel: parede
  if (V.lados[lado]) return V.lados[lado];
  const enc = (V.encostos[lado] || []).find(r => o.every(i => p[i] > r.box[2*i] - 0.1 && p[i] < r.box[2*i+1] + 0.1));   // ambiente: só a parte coberta
  if (enc) return enc.tipo;
  if (lado !== 'baixo') return 'aparente';
  return !V.suspenso ? 'interna' : V.baixo === true ? 'aparente' : V.baixo === false ? 'interna' : 'escolher';
}
const tratamentoDaCabeca = (A, face) => face === 'aparente' ? CABECA.opcoes[A.visto.modo] : null;
// rebaixo do tampão: nunca deixa menos que "sobra" de chapa embaixo da cabeça
const fundoDaCabeca = (cab, A) => cab.sobra ? Math.min(cab.prof, A.esp - cab.sobra) : cab.prof;

/* FACES NA FOLHA — nome da face da peça a partir da direção (no móvel) para onde ela olha, e o contrário.
   Deitada: superior/inferior; em pé: interna (a da vista) / externa; bordas: topo-esq, topo-dir, topo-sup e topo-inf da folha. */
function eixosDaFace(pc) {
  const [[i, si], [j, sj]] = eixosFolha(pc), u = [0, 0, 0], v = [0, 0, 0]; u[i] = si; v[j] = sj;
  return { u, v, n: [u[1]*v[2] - u[2]*v[1], u[2]*v[0] - u[0]*v[2], u[0]*v[1] - u[1]*v[0]] };
}
const negar = v => v.map(x => -x), mesmoVetor = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 0.01);
function facesDaPeca(pc) {
  const { u, v, n } = eixosDaFace(pc), deitada = Math.abs(n[1]) > 0.5;
  return { [deitada ? 'superior' : 'interna']: n, [deitada ? 'inferior' : 'externa']: negar(n), 'topo-esq': negar(u), 'topo-dir': u, 'topo-inf': negar(v), 'topo-sup': v };
}
const faceNaFolha = (pc, n) => Object.entries(facesDaPeca(pc)).find(([, w]) => mesmoVetor(w, n))[0];
const normalDaFace = (pc, face) => facesDaPeca(pc)[face] || eixosDaFace(pc).n;
const furoDeTopo = f => String(f.face || '').startsWith('topo');
const furoDoOutroLado = f => f.face === 'externa' || f.face === 'inferior';

// volume do furo no móvel: começa no ponto p da face que olha para n e entra prof
function volumeFuro(p, n, d, prof, folga = 0) {
  const ax = n.findIndex(v => v), b = p.flatMap(v => [v - d/2 - folga, v + d/2 + folga]), fim = p[ax] - n[ax] * prof;
  b[2*ax] = Math.min(p[ax], fim); b[2*ax+1] = Math.max(p[ax], fim); return b;
}
const cruzam = (a, b) => [0, 1, 2].every(i => Math.min(a[2*i+1], b[2*i+1]) - Math.max(a[2*i], b[2*i]) > 0.01);
// furos que a peça já tem (puxador, parede, corrediça, pino…), fora os que nascem das ligações: a conta dá o mesmo antes e depois da furação
function furosProntos(pc) {
  return (pc.des?.furos || []).filter(f => !f.lig && f.tipo !== 'montagem').map(f => {
    const n = normalDaFace(pc, f.face), ax = n.findIndex(v => v), p = pontoDaFolha(pc, f);
    if (!furoDeTopo(f)) p[ax] = n[ax] > 0 ? pc.box[2*ax+1] : pc.box[2*ax];
    return volumeFuro(p, n, f.d, f.prof || pc.esp);
  });
}

/* troca os parafusos de uma junção por ferragem escondida. g = { A, B, dir, ax, fE, q, meio, lim:[a, b], vs, xContato, regra, face }
   F = ligações já feitas (os furos delas contam). Devolve as ligações novas e as posições onde nada coube (lá fica o parafuso). */
function juncaoEscondida(tipo, g, F, pecas) {
  const { A, B, dir, ax, fE, q, meio, lim, vs, xContato } = g, mf = R.minifix, cv = R.cavilha, fora = negar(dir), novas = [], semLugar = [];
  const eixoB = B.box[2*ax+1] - B.box[2*ax], espB = B.box[2*fE+1] - B.box[2*fE];
  const contato = v => { const p = [0, 0, 0]; p[ax] = xContato; p[q] = v; p[fE] = meio; return p; };
  // tambor do minifix: na face da peça virada para o meio do móvel
  const centro = (Math.min(...pecas.map(x => x.box[2*fE])) + Math.max(...pecas.map(x => x.box[2*fE+1]))) / 2, sentido = centro > meio + 1 ? 1 : -1;
  const nT = [0, 0, 0]; nT[fE] = sentido;
  const fazer = {
    minifix(v) {
      if (eixoB < mf.distancia * 2 || espB < 15) return null;
      const p = contato(v), t = p.map((x, i) => x + dir[i] * mf.distancia); t[fE] = sentido > 0 ? B.box[2*fE+1] : B.box[2*fE];
      const profT = mf.tamborProf[espB >= 18 ? '18' : '15'];
      return { tipo: 'minifix-15', p: p.map((x, i) => x - dir[i] * mf.pinoFaceProf), comp: mf.pinoFaceProf + mf.distancia, d: mf.pinoFaceDiam, tambor: { p: t, n: nT, d: mf.tamborDiam, prof: profT },
        furos: [{ peca: A.id, p, n: dir, d: mf.pinoFaceDiam, prof: mf.pinoFaceProf, tipo: 'minifix-pino' }, { peca: B.id, p: t, n: nT, d: mf.tamborDiam, prof: profT, tipo: 'minifix-tambor' },
          { peca: B.id, p, n: fora, d: mf.canalTopoDiam, prof: mf.distancia, tipo: 'minifix-canal' }] };
    },
    cavilha(v) {
      if (eixoB < cv.profTopo + 4) return null;
      const p = contato(v);
      return { tipo: 'cavilha-8x30', p: p.map((x, i) => x - dir[i] * cv.profFace), comp: cv.comp, d: cv.diam,
        furos: [{ peca: A.id, p, n: dir, d: cv.diam, prof: cv.profFace, tipo: 'cavilha' }, { peca: B.id, p, n: fora, d: cv.diam, prof: cv.profTopo, tipo: 'cavilha' }] };
    },
  };
  const daPeca = { [A.id]: A, [B.id]: B }, prontos = { [A.id]: furosProntos(A), [B.id]: furosProntos(B) };
  const cabe = lig => lig && lig.furos.every(f => {
    const pc = daPeca[f.peca], v = volumeFuro(f.p, f.n, f.d, f.prof, CABECA.folgaFuros), eixo = f.n.findIndex(x => x);
    if ([0, 1, 2].some(i => i !== eixo && (f.p[i] - f.d/2 < pc.box[2*i] + 1 || f.p[i] + f.d/2 > pc.box[2*i+1] - 1))) return false;   // dentro da face
    if (prontos[pc.id].some(b => cruzam(b, v))) return false;
    if ([...F, ...novas].some(x => (x.furos || []).some(k => k.peca === pc.id && cruzam(volumeFuro(k.p, k.n, k.d, k.prof), v))
      || (x.furar && x.atravessa === pc.id && cruzam(volumeFuro(x.p, negar(x.dir), x.d, pc.esp), v)))) return false;
    if (f.tipo !== 'minifix-tambor') return true;
    const ent = volumeFuro(f.p.map((x, i) => x + f.n[i] * 0.5), f.n, f.d, 0.5);   // o tambor precisa de acesso: nada encostado em cima dele
    return !pecas.some(C => C !== pc && C.lista && C.box && cruzam(C.box, ent));
  });
  const [a, b] = lim, dentro = v => v > a + 5 && v < b - 5;
  const achar = (tp, v0, alcance) => { for (let k = 0; k <= alcance; k += 5) for (const v of k ? [v0 - k, v0 + k] : [v0]) if (dentro(v)) { const l = fazer[tp](v); if (cabe(l)) return { ...l, v }; } return null; };
  const por = l => novas.push({ ...l, dir, dono: B.id, atravessa: A.id, regra: g.regra, face: g.face });
  const ALCANCE = 60;   // mm: quanto a ferragem pode andar na linha para fugir de outro furo
  for (const v of vs) { const l = (tipo === 'minifix' && achar('minifix', v, ALCANCE)) || achar('cavilha', v, ALCANCE); if (l) por(l); else semLugar.push(v); }
  if (tipo === 'minifix') {   // uma cavilha ao lado do minifix de cada ponta: alinha e não deixa a peça girar
    const ms = novas.filter(l => l.tipo === 'minifix-15').map(l => l.v), meioLinha = (a + b) / 2;
    for (const v of [...new Set([ms[0], ms.at(-1)])].filter(v => v !== undefined)) { const l = achar('cavilha', v + (v <= meioLinha ? cv.desvio : -cv.desvio), 10); if (l) por(l); }
  }
  return { novas, semLugar };
}

// avisos do móvel sobre as faces (depois da furação)
function avisarFaces(ctx) {
  const { A, c, pecas } = ctx, modo = modoCabeca(c); if (modo === 'parafuso') return;
  const fx = calcularFixacoes(pecas), papel = id => pecas.find(q => q.id === id)?.papel;
  const baixo = fx.filter(f => f.face === 'escolher').length;
  if (baixo) A.push(`Face de baixo: ${baixo} cabeça(s) de parafuso embaixo do móvel suspenso. Escolha em Construção › Face de baixo se ela aparece; até lá ficam com parafuso.`);
  const sobrou = fx.filter(f => f.semLugar).length;
  if (sobrou) A.push(`Face aparente: em ${sobrou} ponto(s) não coube minifix nem cavilha sem cruzar outro furo; ali continua o parafuso à vista.`);
  if (moduloSuspenso(c) && modo !== 'adesivo' && fx.some(f => f.face === 'aparente' && papel(f.dono) === 'travessa-fixacao'))
    A.push(`Móvel suspenso com "${CABECA.opcoes[modo].nome}": essa ligação também segura a travessa da parede nas laterais, e o programa ainda não confere a resistência dela (item 90).`);
}
