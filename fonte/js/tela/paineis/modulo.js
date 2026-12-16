/* =====================================================================
   5a. TELA DO MÓVEL LIVRE — liga a estrutura (modelos em pagina.html) à
   lógica (js/editor-modulo.js). Aqui só se preenche e se reage a cliques;
   aparência fica em estilos/editor.css.
   Também: abas das etapas (Montar, Lista de corte, Plano, Compras, Desenhos)
   e o esquema de frente onde se clica nos vãos.
   ===================================================================== */

// preenche [data-texto] com textos e mostra/esconde [data-se] conforme os dados
function preencherModelo(raiz, dados) {
  raiz.querySelectorAll('[data-texto]').forEach(e => { e.textContent = dados[e.dataset.texto] ?? ''; });
  raiz.querySelectorAll('[data-se]').forEach(e => { e.hidden = !dados[e.dataset.se]; });
}
function modeloDe(id) { return $(id).content.cloneNode(true); }

// o módulo que está sendo editado: o próprio projeto (móvel livre) ou um módulo aberto dentro do ambiente
function moduloEmEdicao() {
  const p = estado.projeto.parametros;
  return TIPOS[estado.projeto.tipo].editor === 'ambiente' ? (p.modulos?.[estado.modAberto]?.modulo || null) : p;
}
function montarEditorModulo() {
  const m = moduloEmEdicao(), ed = modeloDe('tplEditor'), noAmbiente = TIPOS[estado.projeto.tipo].editor === 'ambiente';
  const espacos = ED.espacos(m.raiz), vaos = espacos.filter(e => !e.divisao);
  if (!vaos.some(v => v.cam === estado.vaoSel)) estado.vaoSel = vaos[0]?.cam ?? '';
  const sel = vaos.find(v => v.cam === estado.vaoSel), no = sel.no, info = ED.parte(m, sel.cam);
  const rLocal = noAmbiente ? resultadoLocal() : (resultadoLocal() || estado.res);   // calculado agora: o editor é montado antes do atualizar() geral
  const reg = (rLocal?.vaos || []).find(r => r.caminho === sel.cam);

  // medidas e construção do módulo
  const fx0 = m.construcao?.fixacaoParede || {};   // item 82: fixação na parede do móvel suspenso
  const valor = { largura:m.largura, altura:m.altura, profundidade:m.profundidade, beiral:m.construcao?.beiral ?? 0,
    metodo:m.metodo, entrega:m.entrega || 'desmontado', puxador:Object.keys(PUXADORES).find(k => PUXADORES[k].ref === m.puxadorPorta?.ref) || '1', corredica:corredicaDe(m),
    materialFrentes:m.materiais?.frentes || 'mdf-ru-branco', materialCaixa:m.materiais?.caixa || '', topoPassante:m.construcao?.topoPassante ? 'passante' : '', frenteGaveta:m.construcao?.frenteGaveta === 'embutida' ? 'embutida' : '', fixModo:fx0.modo === 'manual' ? 'manual' : '', fixAlturaTopo:m.construcao?.alturaTopo ?? '', fixMao:fx0.maoFrancesa || '', fixParede:fx0.parede || 'tijolo-macico', fixUso:fx0.uso || '', fixCarga:fx0.cargaKg ?? '', fixParafusos:fx0.parafusos ? String(fx0.parafusos) : '', fixFileiras:fx0.fileiras === 2 ? '2' : '', fixTravessa:fx0.travessa === 'inteira' ? 'inteira' : '',
    cabeca:modoCabeca(m.construcao), ladoEsq:ladoEncosta(m, 'Esq'), ladoDir:ladoEncosta(m, 'Dir'), faceBaixo:m.construcao?.baixoAparente === true ? 'sim' : m.construcao?.baixoAparente === false ? 'nao' : '' };
  const opcoes = {
    metodo: Object.entries(METODOS_CONSTRUCAO.metodos).map(([k, v]) => [k, v.nome]),
    puxador: Object.entries(PUXADORES).map(([k, v]) => [k, v.rot]),
    corredica: opcoesCorredica(),
    cabeca: Object.entries(CABECA.opcoes).map(([k, v]) => [k, v.nome]),
    materialFrentes: acabamentosOferecidos(m.materiais?.frentes),
    fixParede: Object.entries(FIXACAO_PAREDE.paredes).map(([k, v]) => [k, v.nome]),
    fixUso: [['', '— escolha o uso —'], ...Object.entries(FIXACAO_PAREDE.cargasUso).map(([k, v]) => [k, v.nome])],
    materialCaixa: [['', 'Padrão do método (MDF RU branco)'], ...acabamentosOferecidos(m.materiais?.caixa).filter(([k]) => k !== 'mdf-ru-branco')],
  };
  ed.querySelectorAll('[data-modulo]').forEach(e => {
    const k = e.dataset.modulo;
    if (opcoes[k]) e.replaceChildren(...opcoes[k].map(([v, r]) => el('option', { value:v }, r)));
    e.value = valor[k];
  });

  const selPuxador = ed.querySelector('[data-vao="puxador"]');
  selPuxador.replaceChildren(el('option', {value:''}, 'Usar o padrão do móvel'), ...Object.entries(PUXADORES).map(([k,p]) => el('option', {value:k}, p.rot)), el('option', {value:'toque'}, PUXADOR_TOQUE.rot));
  selPuxador.value = no.puxador || '';
  ed.querySelector('[data-vao="puxadorAltura"]').value = no.puxadorAltura || '';
  const selPrat = ed.querySelector('[data-vao="modeloPrat"]'), ctPrat = (no.conteudo || []).find(c => c.tipo === 'prateleiras');   // tipo da prateleira (item 19)
  selPrat.replaceChildren(...Object.entries(MODELOS_PRAT).map(([k, v]) => el('option', { value:k }, v.rot)));
  selPrat.value = MODELOS_PRAT[ctPrat?.modelo] ? ctPrat.modelo : 'comum';
  ed.querySelector('[data-vao="divDupla"]').value = info?.divisao.dupla ? 'dupla' : '';   // divisória dupla da divisão em pé (item 19)
  // vão escolhido
  const tipoCt = ED.tipoConteudo(no), prat = (no.conteudo || []).find(c => c.tipo === 'prateleiras');
  // fixação na parede: carga padrão do uso no lugar vazio; nota com o resultado da conta
  { const U = FIXACAO_PAREDE.cargasUso[fx0.uso] || FIXACAO_PAREDE.cargasUso.armario, kgPadrao = Math.round(U.kg ?? U.kgPorMetro * m.largura / 1000);
    ed.querySelector('[data-modulo="fixCarga"]').placeholder = `${kgPadrao} (padrão)`; }
  const suspenso = (() => { try { return moduloSuspenso(resolverMetodo(m)); } catch (e) { return false; } })(), fxr = rLocal?.fixacaoParede;
  preencherModelo(ed, {
    foraAmbiente: !noAmbiente, notaFaces: notaDasFaces(rLocal, noAmbiente),   // item 88
    fixCalc: fx0.modo !== 'manual', fixManual: fx0.modo === 'manual', suspenso,
    notaFixacao: !suspenso ? 'Móvel apoiado no chão: a fixação na parede não entra na conta.' : fx0.modo === 'manual' ? 'Sem cálculo: a quantidade não é conferida com a carga.'
      : fxr?.escolha ? `${fxr.escolha.n} × ${fxr.escolha.nome}. ${fxr.resumo}.` : fxr ? `Não passa na conta: ${fxr.resumo}. Veja o erro.` : '',
    titulo: 'Vão ' + sel.num,
    medida: reg ? `${fmt(reg.x1 - reg.x0)} × ${fmt(reg.y1 - reg.y0)} mm (por dentro)` : '',
    rotLarg: 'Largura por dentro (mm ou auto)', rotAlt: 'Altura na frente (mm ou auto)',   // é assim que o núcleo lê cada uma (coluna: vão livre; faixa deitada: altura da frente)
    porta: no.frente?.tipo === 'porta', correr: no.frente?.tipo === 'correr',
    perfil: (PUXADORES[no.puxador] || m.puxadorPorta)?.modelo === 'perfil' && no.puxador !== 'toque' && ['porta', '2portas', 'portas', 'correr'].includes(no.frente?.tipo),   // campo "Perfil na borda" só com o perfil G
    alturaPux: !['perfil'].includes((PUXADORES[no.puxador] || m.puxadorPorta)?.modelo) && no.puxador !== 'toque' && ['porta', '2portas', 'portas'].includes(no.frente?.tipo),   // altura só na porta de giro com puxador de furo
    divisorias: tipoCt === 'divisorias', nDiv: (no.conteudo || []).find(c => c.tipo === 'divisorias')?.n ?? 0,
    podeDupla: info?.divisao.dir === 'v' && info.divisao.sep === 'divisoria',
    prateleiras: tipoCt === 'prateleiras', pratVidro: tipoCt === 'prateleiras' && prat?.modelo === 'vidro', nPrat: prat ? prat.n : 0, podeRemover: false,
    ...(() => { const pa = info ? ED.pai(sel.cam) : null, n = pa ? info.divisao.partes.length : 0, v = info?.divisao.dir === 'v';
      const podeAnt = !!pa && pa.i > 0, podeProx = !!pa && pa.i < n - 1;
      // vizinhos de outra coluna/faixa (a árvore é refeita ao juntar): só nas direções que o juntar comum não cobre
      const tEsp = m.construcao?.espMDF ?? 18, regsG = rLocal?.vaos || [], temG = lado => !!ED.vizinhoGeo(regsG, sel.cam, lado, tEsp);
      const cobre = { esq: v && podeAnt, dir: v && podeProx, baixo: !v && !!pa && podeAnt, cima: !v && !!pa && podeProx };
      const geo = Object.fromEntries(['esq', 'dir', 'baixo', 'cima'].map(l => ['geo' + l[0].toUpperCase() + l.slice(1), !cobre[l] && temG(l)]));
      return { podeAnt, podeProx, podeJuntar: (!!pa && n > 1) || Object.values(geo).some(Boolean), rotAnt: v ? '← Esquerda' : '↓ De baixo', rotProx: v ? 'Direita →' : '↑ De cima', ...geo }; })(),
    gavetas: tipoCt === 'gavetas' || tipoCt === 'gavetas+botijao', botijao: tipoCt === 'botijao' || tipoCt === 'gavetas+botijao',
    nGav: (no.conteudo || []).find(c => c.tipo === 'gavetas-internas')?.n ?? 0,
    maleiro: (no.conteudo || []).some(c => c.tipo === 'maleiro'), cabideiro: (no.conteudo || []).some(c => c.tipo === 'cabideiro'), calceiro: tipoCt === 'calceiro',   // item 13
    sapateira: !!sapateiraDoVao(no), sapateiraSozinha: tipoCt === 'sapateira', sapateiraComVassoura: tipoCt === 'vassoura+sapateira', conjuntoAntigo: !!ESCOLHAS.conteudo[tipoCt]?.legado, nSap: (() => { const s = sapateiraDoVao(no); return s?.max ? String(s.max) : 'máx'; })(),
    resumoMovel: espacos[0]?.divisao ? ED.resumoDivisao(espacos[0].no) : 'um vão só', resumoVao: `Vão ${sel.num}: ${ED.resumo(no)}`,
    dentroAmbiente: noAmbiente, nomeModulo: noAmbiente ? `M${estado.modAberto + 1} · ${estado.projeto.parametros.modulos[estado.modAberto].nome}` : '',
  });
  // espaços: mini desenho de frente (pedido do Nathan, 09/11) — um botão por vão na posição real; os textos (resumo) vão no preencherModelo acima
  const rNovo = rLocal, rDes = rNovo?.dims ? rNovo : estado.valido,   // calculado agora: o editor é montado antes do atualizar()
        mini = ed.querySelector('[data-lista="miniVaos"]');
  const L = rDes?.dims?.L, H = rDes?.dims?.H, regs = rDes?.vaos || [];
  const desenha = !!(L && H) && vaos.every(v => regs.some(x => x.caminho === v.cam));
  const botao = v => { const r = regs.find(x => x.caminho === v.cam);
    const b = el('button', { type:'button', class:'mini-vao', 'data-acao':'selecionar', 'data-cam':v.cam, title:`Vão ${v.num} · ${ED.resumo(v.no)}`, 'aria-label':`Vão ${v.num}: ${ED.resumo(v.no)}` }, String(v.num));
    if (v.cam === estado.vaoSel) b.setAttribute('aria-current', 'true');
    if (r && desenha) Object.assign(b.style, { left: r.x0 / L * 100 + '%', top: (H - r.y1) / H * 100 + '%', width: (r.x1 - r.x0) / L * 100 + '%', height: (r.y1 - r.y0) / H * 100 + '%' });
    return b; };
  mini.classList.toggle('mini-lista', !desenha);                       // sem o desenho (erro sem medidas): botões em fila
  if (desenha) mini.style.setProperty('--rw', (L / H).toFixed(4));
  // puxadores no mini desenho: um traço na posição real (para ver de que lado a porta abre)
  const marcas = desenha ? (rDes.pecas || []).filter(p => p.papel === 'puxador' && p.box && p.mov?.tipo === 'porta').map(p => { const d = el('span', { class:'mini-pux' });
    Object.assign(d.style, { left: p.box[0] / L * 100 + '%', top: (H - p.box[3]) / H * 100 + '%', width: Math.max(0.6, (p.box[1] - p.box[0]) / L * 100) + '%', height: Math.max(0.6, (p.box[3] - p.box[2]) / H * 100) + '%' }); return d; }) : [];
  mini.replaceChildren(...vaos.map(botao), ...marcas);

  // largura e altura do vão: cada campo mexe na divisão que manda naquela medida; sem divisão nessa direção, é a do móvel (só leitura)
  for (const [k, dir, rotulo] of [['larg', 'v', 'largura'], ['alt', 'h', 'altura']]) {
    const inp = ed.querySelector(`[data-vao="${k}"]`), md = ED.medidaNaDirecao(m, sel.cam, dir);
    if (md && md.nPartes > 1) { inp.value = md.parte.medida; inp.dataset.cam = md.cam; inp.title = md.cam === sel.cam ? '' : `Muda a ${rotulo} da parte de fora que contém este vão.`; }
    else { inp.value = ''; inp.disabled = true; inp.placeholder = `= ${rotulo} do móvel`; inp.title = `Este vão ocupa a ${rotulo} toda: mude a ${rotulo} do móvel em Medidas.`; }
  }
  // divisórias em pé: um campo por espaço; o automático aparece como sugestão (largura calculada agora)
  const div = (no.conteudo || []).find(c => c.tipo === 'divisorias');
  if (div && reg) {
    const xs = (rLocal?.pecas || []).filter(p => p.id.startsWith('divisoria-int-') && p.box[0] >= reg.x0 - 1 && p.box[1] <= reg.x1 + 1 && p.box[2] >= reg.y0 - 1 && p.box[3] <= reg.y1 + 1).map(p => [p.box[0], p.box[1]]).sort((a, b) => a[0] - b[0]);
    const bordas = [reg.x0, ...xs.flat(), reg.x1], sugestao = k => bordas.length === 2*(div.n + 1) ? Math.round(bordas[2*k + 1] - bordas[2*k]) : null;
    ed.querySelector('[data-lista="largDiv"]').replaceChildren(...Array.from({ length:div.n + 1 }, (_, k) => {
      const inp = el('input', { type:'number', inputmode:'decimal', placeholder: sugestao(k) ? `auto (${sugestao(k)})` : 'auto' });
      inp.dataset.vao = 'largDiv'; inp.dataset.k = k; const vv = div.larguras?.[k]; if (vv) inp.value = vv;
      return el('label', { class:'ed-campo' }, `Espaço ${k+1}`, inp);
    }));
  }
  // um campo por prateleira; o automático aparece como sugestão (posição calculada agora)
  if (prat) {
    const pecasVao = (rLocal?.pecas || []).filter(p => p.papel === 'prateleira' && reg && p.box[0] >= reg.x0 - 1 && p.box[1] <= reg.x1 + 1 && p.box[2] >= reg.y0 - 1 && p.box[3] <= reg.y1 + 1).sort((a, b) => a.box[2] - b.box[2]);
    ed.querySelector('[data-lista="alturasPrat"]').replaceChildren(...Array.from({ length:prat.n }, (_, k) => {
      const inp = el('input', { type:'number', inputmode:'decimal', placeholder: pecasVao[k] ? `auto (${Math.round(pecasVao[k].box[2] - reg.y0)})` : 'auto' });
      inp.dataset.vao = 'prat'; inp.dataset.k = k; const vv = prat.alturas?.[k]; if (vv) inp.value = vv;
      return el('label', { class:'ed-campo' }, `Prateleira ${k+1}`, inp);
    }));
  }
  const gavNo = (no.conteudo || []).find(c => c.tipo === 'gavetas-internas'), botNo = (no.conteudo || []).find(c => c.tipo === 'botijao');
  if (gavNo) ed.querySelector('[data-vao="altGav"]').value = gavNo.altura;
  if (botNo) ed.querySelector('[data-vao="altBot"]').value = botNo.altura;
  const malNo = (no.conteudo || []).find(c => c.tipo === 'maleiro'), cabNo = (no.conteudo || []).find(c => c.tipo === 'cabideiro');
  if (malNo) ed.querySelector('[data-vao="altMaleiro"]').value = malNo.altura ?? MALEIRO.altura;
  if (cabNo) ed.querySelector('[data-vao="distCabideiro"]').value = cabNo.dist ?? CABIDEIRO.distTeto;
  const sapNo = sapateiraDoVao(no); if (sapNo) ed.querySelector('[data-vao="nivelSap"]').value = sapNo.nivel;
  // campo "Puxador": o valor guardado continua sendo o lado da dobradiça (puxador à esquerda = dobradiça à direita);
  // no automático, o texto diz para que lado o puxador ficou
  const selLado = ed.querySelector('[data-vao="lado"]'); selLado.value = no.frente?.lado || 'auto';
  const regN = (rNovo?.vaos || []).find(r => r.caminho === sel.cam), portaVao = regN && (rNovo?.pecas || []).find(p => p.mov?.tipo === 'porta' && p.cat === 'frente' && p.box[0] >= regN.fx0 - 1 && p.box[1] <= regN.fx1 + 1 && p.box[2] >= regN.fy0 - 1 && p.box[3] <= regN.fy1 + 1);
  if (portaVao) selLado.options[0].textContent = `Automático (à ${portaVao.mov.lado === 'esq' ? 'direita' : 'esquerda'})`;
  ed.querySelector('[data-vao="abrirCorrer"]').value = no.frente?.abrir === 'dir' ? 'dir' : 'esq';
  ed.querySelector('[data-vao="perfil"]').value = no.frente?.perfil || 'auto';
  ed.querySelector('[data-vao="sistema"]').value = no.frente?.sistema || 'correr-rometal-dominus';
  const selCt = ed.querySelector('[data-vao="conteudo"]');
  selCt.replaceChildren(...CONTEUDOS_EDITOR.map(([v, r]) => el('option', { value:v }, r)));
  if (ESCOLHAS.conteudo[tipoCt]?.legado) { const o = el('option', { value:tipoCt }, ESCOLHAS.conteudo[tipoCt].rotulo); o.hidden = true; selCt.append(o); }
  selCt.value = tipoCt;
  ed.querySelector('[data-lista="frentes"]').replaceChildren(...FRENTES_EDITOR.map(([v, r]) => {
    const b = modeloDe('tplOpcao').querySelector('button'); b.textContent = r; b.dataset.valor = v;
    b.setAttribute('aria-pressed', String(no.frente?.tipo === v)); return b;
  }));
  aplicarPainelB(ed);                                                   // visual B: botões com desenho e − / + (tela/paineis/painel-b.js)
  // "Construção" e "Peças ajustadas" começam fechadas; "Peças ajustadas" abre sozinha se há peça ajustada (o que você escolher depois fica valendo)
  if (Object.keys(m.pecasAjuste || {}).length) ed.querySelector('.ed-cat[data-cat="ajustes"]')?.removeAttribute('data-fechada');
  aplicarCategorias(ed);                                                // abrir/fechar e ordem das categorias (tela/paineis/categorias.js)
  preencherAjustesEditor(ed, m);                                       // peças ajustadas (tela/paineis/ajuste.js)
  $('form').replaceChildren(ed);
}

// toda mudança: altera o módulo, refaz o editor e as peças
function mudarModulo(fn) { fn(moduloEmEdicao()); montarFormulario(); atualizar(); }
// resultado só do módulo aberto (no ambiente, as peças do projeto são do ambiente todo)
function resultadoLocal() { const m = moduloEmEdicao(); try { return resultadoModulo(gerarModuloV3(m), m); } catch (e) { return null; } }
// FACE VISÍVEL (item 88): em que cada lado encosta, e quantas ligações caem em face aparente
function ladoEncosta(m, L) { return m.construcao?.['parede' + L] ? 'parede' : m.construcao?.['vizinho' + L] ? 'modulo' : ''; }
function notaDasFaces(r, noAmbiente) {
  if (noAmbiente) return 'No ambiente, o programa marca sozinho os lados encostados em parede ou em outro módulo.';
  const n = new Map(); (r?.fixacoes || []).filter(f => f.face === 'aparente').forEach(f => n.set(f.atravessa, (n.get(f.atravessa) || 0) + 1));
  if (!n.size) return 'Nenhuma ligação em face aparente.';
  return `Ligações em face aparente: ${[...n].map(([id, q]) => `${r.pecas.find(p => p.id === id)?.nome || id} ${q}`).join(', ')}. Para corrigir uma peça: toque nela no 3D.`;
}
function ehModulo() { const ed = TIPOS[estado.projeto.tipo].editor; return ed === 'modulo' || (ed === 'ambiente' && !!moduloEmEdicao()); }   // funções (não const): a tela chama antes deste arquivo terminar de carregar

$('form').addEventListener('click', e => {
  const b = e.target.closest('[data-acao]'); if (!b || !ehModulo()) return;
  const cam = estado.vaoSel, a = b.dataset.acao;
  if (a === 'voltar-ambiente') return;                                 // tela/paineis/ambiente.js cuida
  if (a.startsWith('ajuste-')) return;                                  // tela/paineis/ajuste.js cuida
  if (a === 'selecionar') { estado.vaoSel = b.dataset.cam; montarEditorModulo(); atualizarEsquema(); return; }
  mudarModulo(m => {
    if (a === 'frente') ED.definirFrente(m, cam, b.dataset.valor);
    if (a === 'puxador-todos') { const n = ED.puxadorEmTodos(m, cam); toast(`Puxador aplicado em ${n} vão(s).`); }
    if (a === 'div-mais') ED.divisorias(m, cam, 1);
    if (a === 'div-menos') ED.divisorias(m, cam, -1);
    if (a === 'prat-mais') ED.prateleiras(m, cam, 1);
    if (a === 'prat-menos') ED.prateleiras(m, cam, -1);
    if (a === 'gav-mais') ED.gavetas(m, cam, 1);
    if (a === 'gav-menos') ED.gavetas(m, cam, -1);
    if (a === 'sap-mais') ED.niveisSapateira(m, cam, 1);
    if (a === 'sap-menos') ED.niveisSapateira(m, cam, -1);
    if (a === 'dividir-v') estado.vaoSel = ED.dividir(m, cam, 'v');
    if (a === 'dividir-h') estado.vaoSel = ED.dividir(m, cam, 'h');
    if (a === 'remover' && ED.remover(m, cam)) estado.vaoSel = null;
    if (a === 'juntar-geo') {
      const regs = resultadoLocal()?.vaos || [], t = m.construcao?.espMDF ?? 18, b2 = ED.vizinhoGeo(regs, cam, b.dataset.lado, t);
      if (b2 && ED.juntarGeo(m, regs, cam, b2.caminho, t)) estado.vaoSel = null;
      else toast('Não deu para juntar: a junção não forma um retângulo inteiro.');
    }
    if (a === 'juntar-ant' || a === 'juntar-prox') {
      const dirV = ED.parte(m, cam)?.divisao.dir === 'v';
      const medidaAtual = c => { const r = ((TIPOS[estado.projeto.tipo].editor === 'ambiente' ? resultadoLocal() : estado.res)?.vaos || []).find(x => x.caminho === c); return r ? (dirV ? r.x1 - r.x0 : r.y1 - r.y0) : null; };
      if (ED.juntar(m, cam, a === 'juntar-ant' ? -1 : 1, medidaAtual)) estado.vaoSel = null;
    }
  });
});
$('form').addEventListener('change', e => {
  if (!ehModulo()) return;
  const k = e.target.dataset.modulo, kv = e.target.dataset.vao, v = e.target.value, cam = estado.vaoSel;
  if (k) mudarModulo(m => {
    if (['largura', 'altura', 'profundidade'].includes(k)) m[k] = Number(v);
    if (k === 'beiral') m.construcao = { ...m.construcao, beiral: Number(v) || 0 };
    if (k === 'metodo') { m.metodo = v; m.metodoAjustes = {}; }
    if (k === 'entrega') m.entrega = v;
    if (k === 'corredica') { m.construcao = { ...m.construcao, corredica: v }; if (v === R.corredicaPadrao) delete m.construcao.corredica; }   // o padrão não fica gravado: se o padrão mudar, o móvel acompanha
    if (k === 'puxador') { m.puxadorPorta = { ...PUXADORES[v], altura: m.puxadorPorta?.altura ?? 1050 }; m.puxadorGaveta = { ...PUXADORES[v] }; }   // o mesmo modelo nas portas e nas gavetas (o perfil de borda corre nas duas)
    if (k === 'materialFrentes') m.materiais = { ...m.materiais, frentes: v };
    // item 80: tampo passante e frente da gaveta embutida ficam na construção do módulo (não somem ao trocar o método)
    if (k === 'topoPassante') { m.construcao = { ...m.construcao, topoPassante: true }; if (!v) delete m.construcao.topoPassante; }
    if (k.startsWith('fix')) {   // item 82: fixação na parede (fica na construção do módulo)
      if (k === 'fixAlturaTopo') { m.construcao = { ...m.construcao }; if (Number(v) > 0) m.construcao.alturaTopo = Number(v); else delete m.construcao.alturaTopo; return; }
      const f = { ...(m.construcao?.fixacaoParede || {}) }, campo = { fixModo:'modo', fixParede:'parede', fixUso:'uso', fixCarga:'cargaKg', fixParafusos:'parafusos', fixMao:'maoFrancesa', fixFileiras:'fileiras', fixTravessa:'travessa' }[k];
      if (v === '') delete f[campo]; else f[campo] = ['cargaKg', 'parafusos', 'fileiras'].includes(campo) ? Number(v) : v;
      m.construcao = { ...m.construcao, fixacaoParede: f };
    }
    if (k === 'cabeca') m.construcao = { ...m.construcao, cabecaAparente: v };   // item 88
    if (k === 'ladoEsq' || k === 'ladoDir') { const L = k.slice(4); m.construcao = { ...m.construcao, ['parede' + L]: v === 'parede' }; if (v === 'modulo') m.construcao['vizinho' + L] = true; else delete m.construcao['vizinho' + L]; }
    if (k === 'faceBaixo') { m.construcao = { ...m.construcao, baixoAparente: v === 'sim' }; if (!v) delete m.construcao.baixoAparente; }
    if (k === 'frenteGaveta') { m.construcao = { ...m.construcao, frenteGaveta: 'embutida' }; if (!v) delete m.construcao.frenteGaveta; }
    if (k === 'materialCaixa') { m.materiais = { ...m.materiais, caixa: v }; if (!v) delete m.materiais.caixa; }
  });
  if (kv) mudarModulo(m => {
    const no = ED.no(m.raiz, cam);
    if (kv === 'larg' || kv === 'alt') ED.definirMedida(m, e.target.dataset.cam, v);
    if (kv === 'puxador') { if (v) no.puxador = v; else delete no.puxador; }
    if (kv === 'puxadorAltura') { if (v) no.puxadorAltura = v; else delete no.puxadorAltura; }
    if (kv === 'lado') no.frente.lado = v;
    if (kv === 'perfil') { if (v === 'auto') delete no.frente.perfil; else no.frente.perfil = v; }
    if (kv === 'sistema') no.frente.sistema = v;
    if (kv === 'abrirCorrer') { if (v === 'dir') no.frente.abrir = 'dir'; else delete no.frente.abrir; }
    if (kv === 'conteudo') ED.definirConteudo(m, cam, v);
    if (kv === 'largDiv') { const c = (no.conteudo || []).find(x => x.tipo === 'divisorias'); if (c) { c.larguras = [...(c.larguras || [])]; c.larguras[Number(e.target.dataset.k)] = Number(v) > 0 ? Number(v) : null; } }
    if (kv === 'prat') { const c = (no.conteudo || []).find(x => x.tipo === 'prateleiras'); if (c) { c.alturas = [...(c.alturas || [])]; c.alturas[Number(e.target.dataset.k)] = Number(v) > 0 ? Number(v) : null; } }
    if (kv === 'divDupla') { const d = ED.parte(m, cam)?.divisao; if (d) { if (v) d.dupla = true; else delete d.dupla; } }
    if (kv === 'modeloPrat') { const c = (no.conteudo || []).find(x => x.tipo === 'prateleiras'); if (c) { if (v === 'comum') delete c.modelo; else c.modelo = v; } }
    if (kv === 'altGav') { const c = (no.conteudo || []).find(x => x.tipo === 'gavetas-internas'); if (c && Number(v) > 0) c.altura = Number(v); }
    if (kv === 'altBot') { const c = (no.conteudo || []).find(x => x.tipo === 'botijao'); if (c && Number(v) > 0) c.altura = Number(v); }
    if (kv === 'altMaleiro') { const c = (no.conteudo || []).find(x => x.tipo === 'maleiro'); if (c && Number(v) > 0) c.altura = Number(v); }
    if (kv === 'distCabideiro') { const c = (no.conteudo || []).find(x => x.tipo === 'cabideiro'); if (c && Number(v) > 0) c.dist = Number(v); }
    if (kv === 'nivelSap') { const c = sapateiraDoVao(no); if (c && Number(v) > 0) c.nivel = Number(v); }
  });
});

/* ---------- Esquema de frente (clicar nos vãos) ---------- */
estado.esquema = true;
function atualizarEsquema() {
  const caixa = $('esquema'), amb = TIPOS[estado.projeto.tipo].editor === 'ambiente', mod = ehModulo();
  $('grupoEsquema').hidden = !(mod || amb);
  caixa.hidden = !((mod || amb) && estado.esquema);
  $('palco').classList.toggle('com-esquema', !caixa.hidden);
  $('bEsquema').setAttribute('aria-pressed', String(estado.esquema)); $('b3D').setAttribute('aria-pressed', String(!estado.esquema));
  if (caixa.hidden) return;
  if (amb && !mod) { desenharPlanta(caixa); return; }                  // ambiente: planta vista de cima (tela/paineis/ambiente.js)
  const r = amb ? resultadoLocal() : (estado.res?.dims ? estado.res : estado.valido); if (!r?.dims) { caixa.replaceChildren(); return; }   // mesmo com erro, mostra os vãos para corrigir
  // enquadra pelo módulo e por peças que saem dele (medida mudada à mão — 1c)
  const bx = r.pecas.filter(p => p.box && p.lista), xMin = Math.min(0, ...bx.map(p => p.box[0])), yMin = Math.min(0, ...bx.map(p => p.box[2]));
  const xMax = Math.max(r.dims.L, ...bx.map(p => p.box[1])), yMax = Math.max(r.dims.H, ...bx.map(p => p.box[3]));
  const L = xMax - xMin, H = yMax - yMin, margem = 32;
  const esc = Math.min((caixa.clientWidth - 2*margem) / L, (caixa.clientHeight - 2*margem) / H) || 0.25;
  const x0 = (caixa.clientWidth - L*esc) / 2 - xMin*esc, y0 = (caixa.clientHeight - H*esc) / 2;
  const ret = (b, cls) => { const d = el('div', { class: cls });
    Object.assign(d.style, { left: x0 + b[0]*esc + 'px', top: y0 + (yMax - b[3])*esc + 'px', width: (b[1] - b[0])*esc + 'px', height: (b[3] - b[2])*esc + 'px' }); return d; };
  const escondidas = ['porta', 'porta-correr', 'porta-basculante', 'fundo', 'emenda-fundo', 'travessa-fixacao'];
  const pecas = r.pecas.filter(p => p.box && p.lista && !escondidas.includes(p.papel)).sort((a, b) => a.box[5] - b.box[5]);
  const nos = pecas.map(p => ret(p.box, 'esq-peca esq-' + p.cat));
  const vaos = (r.vaos || []).map(v => {
    const b = ret([v.x0, v.x1, v.y0, v.y1], 'esq-vao'), bt = el('button', { type:'button', class:'esq-vao', 'aria-label':'Editar o vão ' + v.num, 'data-cam':v.caminho }, el('span', { text:'Vão ' + v.num }));
    bt.style.cssText = b.style.cssText; if (v.caminho === estado.vaoSel) bt.setAttribute('aria-current', 'true'); return bt;
  });
  const puxadores = r.pecas.filter(p => p.papel === 'puxador' && p.box).map(p => ret(p.box, 'esq-puxador'));   // mostra o lado do puxador (as portas não são desenhadas)
  caixa.replaceChildren(...nos, ...puxadores, ...vaos);
}
$('esquema').addEventListener('click', e => {
  const b = e.target.closest('[data-cam]'); if (!b) return;
  estado.vaoSel = b.dataset.cam; montarEditorModulo(); atualizarEsquema();
});
$('bEsquema').addEventListener('click', () => { estado.esquema = true; atualizarEsquema(); });
$('b3D').addEventListener('click', () => { estado.esquema = false; atualizarEsquema(); });
new ResizeObserver(() => atualizarEsquema()).observe($('palco'));

/* ---------- Abas das etapas ---------- */
$('etapas').addEventListener('click', e => {
  const b = e.target.closest('[data-etapa]'); if (!b) return;
  document.querySelectorAll('#etapas [data-etapa]').forEach(x => x.toggleAttribute('aria-current', x === b));
  document.body.dataset.etapa = b.dataset.etapa;   // no celular, Montar ocupa a tela toda (item 102, estilos/topo.css)
  document.querySelectorAll('[data-secao]').forEach(s => { s.hidden = s.dataset.secao !== b.dataset.etapa; });
  if (b.dataset.etapa === 'montar') { redimensionar(); atualizarEsquema(); }
  if (b.dataset.etapa === 'materiais') aplicarAbaMateriais();
});
atualizarEsquema();
