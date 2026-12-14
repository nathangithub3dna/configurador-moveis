/* =====================================================================
   1. REGRAS DE MARCENARIA (mm) — valem para todos os tipos de móvel
   ===================================================================== */
const R = (({ _explicacao, ...r }) => r)(/*@dados:regras*/null);
// Puxadores reais (medidas do fabricante; "conf" = medida não publicada, estimada — confirmar na loja)
const PUXADORES = Object.fromEntries(Object.entries(/*@dados:puxadores*/null).map(([k, v]) => [k, { ...v, cor: parseInt(v.cor.slice(1), 16) }]));
const opcoesPuxador = Object.entries(PUXADORES).filter(([,v]) => v.modelo !== 'perfil').map(([k,v]) => [Number(k), v.rot]);   // perfil de borda: só no Móvel livre e no ambiente (núcleo)
const dobradicasPorAltura = h => R.dobradicasPorAltura.find(f => f.ateAltura === null || h <= f.ateAltura).quantidade;
// REGRA DE DOBRADIÇA (núcleo novo): o maior entre altura, peso (Blum) e distância máxima (Duratex); +1 se a porta passa de 600 de largura
function dobradicasRegra(h, w, esp) {
  const peso = h * w * esp * R.densidade.mdf / 1e9, tab = R.dobradicasPorPeso, fPeso = tab.find(f => peso <= f.atePeso);
  const porDist = Math.ceil((h - 2*R.dobradicaBorda) / R.dobradicaDistMax) + 1;
  const n = Math.max(dobradicasPorAltura(h), fPeso ? fPeso.quantidade : tab.at(-1).quantidade + 1, porDist, 2) + (w > R.dobradicaLarguraExtra ? 1 : 0);
  return { n, peso, acimaTabela: !fPeso };
}

const MATERIAIS = /*@dados:materiais*/null;
// texturas dos padrões reais (item 79): imagem embutida + quantos mm de chapa ela cobre; o material aponta para cá em "textura"
const TEXTURAS = /*@dados:texturas*/null;
/* =====================================================================
   1b. BIBLIOTECA — chapas e ferragens reais (como os catálogos do Promob).
   Cada item: o que é, marca/código, unidade e embalagem de compra, dados técnicos
   que o gerador usa e o nome do modelo 3D na biblioteca do Blender.
   Preço: o que o Nathan digita na lista de compras vale; sem ele, vale o "preco"
   do item (valor + fonte, ex.: orçamento da loja) — precoPadrao().
   ===================================================================== */
const BIBLIOTECA = /*@dados:biblioteca*/null;
const precoPadrao = ref => { const p = BIBLIOTECA[ref]?.preco; return p && p.valor > 0 ? p : null; };
// CORREDIÇA (13/12): uma regra só para qual kit o móvel usa (Construção › Corrediça das gavetas; sem escolha, R.corredicaPadrao)
const ehKitCorredica = k => !!BIBLIOTECA[BIBLIOTECA[k]?.componentes?.[0]?.[0]]?.dados?.altura;
const trilhoCorredica = kit => BIBLIOTECA[kit].componentes[0][0];   // ref do par de corrediças dentro do kit
const corredicaDe = m => ehKitCorredica(m?.construcao?.corredica) ? m.construcao.corredica : R.corredicaPadrao;
const opcoesCorredica = () => Object.keys(BIBLIOTECA).filter(ehKitCorredica).sort((a, b) => (b === R.corredicaPadrao) - (a === R.corredicaPadrao)).map(k => { const b = BIBLIOTECA[trilhoCorredica(k)];
  return [k, (b.rot || b.nome) + (k === R.corredicaPadrao ? ' (padrão)' : '')]; });   // rot = nome curto para o menu
const METODOS_CONSTRUCAO = /*@dados:metodos-construcao*/null;
const FIXACAO_PAREDE = /*@dados:fixacao-parede*/null;
// TABELA DE JUNÇÕES (item 86): que ferragem liga cada par de peças e em que ordem as peças são montadas — nucleo/ferragens/fixacoes.js
const JUNCOES = /*@dados:juncoes*/null;
// acabamentos que aparecem nos menus (pedido do Nathan 13/12: só o branco e o Guararapes) — marcados com "acabamento" em dados/materiais.json.
// Um projeto antigo com outro material continua mostrando o dele, marcado "fora da lista".
// Perfil G de encaixe: o U abraça a borda da frente por FORA; a parede de cada lado = (largura externa − espessura da frente) / 2.
// Uma regra só: o 3D desenha com ela e o núcleo afasta a frente da caixa por ela (a parede de trás não pode entrar no MDF).
function paredePerfil(px, esp) { return Math.max(0.8, ((px?.largExterna ?? esp + 2.5) - esp) / 2); }

function acabamentosOferecidos(atual) {
  const l = Object.entries(MATERIAIS).filter(([, v]) => v.acabamento).map(([k, v]) => [k, v.nome]);
  if (atual && MATERIAIS[atual] && !l.some(([k]) => k === atual)) l.push([atual, MATERIAIS[atual].nome + ' (fora da lista)']);
  return l;
}   // item 82: fixação de móvel suspenso calculada pela carga

/* =====================================================================
   1c. FUNÇÃO (PAPEL) DE CADA PEÇA — definida num lugar só.
   Orientação no Inventor, contagens de ferragem e fixações usam o papel, nunca o nome da peça.
   ===================================================================== */
// Funções das peças livres (passo 1): id da peça livre = L<nº>-<função>
const FUNCOES_LIVRE = { 'painel':'Painel de parede', 'forro':'Forro', 'cortineiro':'Cortineiro', 'tamponamento':'Tamponamento',
  'lateral-acabamento':'Lateral de acabamento', 'tampo-mesa':'Tampo de mesa', 'pe-painel':'Pé em painel', 'prateleira-parede':'Prateleira de parede',
  'bancada':'Bancada', 'peca-generica':'Peça genérica' };
const PAPEIS = [   // [expressão do id, papel] — o lado (esq/dir) vem do próprio id quando existir
  ...Object.keys(FUNCOES_LIVRE).map(f => [new RegExp('^L\\d+-' + f + '$'), f]),
  [/^lateral-(esq|dir)$/, 'lateral'], [/^topo$/, 'topo'], [/^base$/, 'base'],
  [/^divisoria(-h-\d+)?$/, 'divisoria'], [/^divisoria-v-\d+(-2)?$/, 'divisoria-vertical'], [/^divisoria-int-\d+-\d+$/, 'divisoria-vertical'],
  [/^travessa-(frontal|traseira)$/, 'travessa'], [/^travessa-fixacao(-\d+)?$/, 'travessa-fixacao'],
  [/^rodape-(frontal|traseiro|encaixe)$/, 'rodape'], [/^fundo(-\d+)?$/, 'fundo'], [/^pe-regulavel-\d+$/, 'pe'], [/^perfil-h-fundo-\d+$/, 'emenda-fundo'], [/^ponto-\d+$/, 'ponto'], [/^peca-teste$/, 'teste'],
  [/^prateleira-\d+(-\d+)?$/, 'prateleira'], [/^prateleira-fixa-g?\d+$/, 'prateleira-fixa'],
  [/^reforco-/, 'reforco'], [/^beiral-frontal$/, 'beiral-frontal'], [/^beiral-(esq|dir)$/, 'beiral-lateral'],
  [/^enchimento-(esq|dir)$/, 'enchimento'], [/^sarrafo-(esq|dir)$/, 'sarrafo'], [/^espacador-\d+$/, 'espacador'],
  [/^porta-(esq|dir|\d+)$/, 'porta'], [/^porta-correr-\d+$/, 'porta-correr'], [/^porta-basculante-\d+$/, 'porta-basculante'],
  [/-kit-correr$/, 'kit-correr'], [/-desempenador-\d+$/, 'desempenador'], [/^trilho-(superior|inferior)-\d+$/, 'trilho-correr'], [/-pistao-\d+$/, 'pistao'], [/^gaveta-\d+-frente$/, 'frente-gaveta'],
  [/^gaveta-\d+-frente-interna$/, 'frente-interna-gaveta'], [/^gaveta-\d+-traseira$/, 'traseira-gaveta'],
  [/^gaveta-\d+-lateral-(esq|dir)$/, 'lateral-gaveta'], [/^gaveta-\d+-fundo$/, 'fundo-gaveta'],
  [/-dobradica-\d+$/, 'dobradica'], [/-puxador$/, 'puxador'], [/-corredica-(esq|dir)$/, 'corredica'],
  [/-suporte-\d+$/, 'suporte-vassoura'], [/-tubo-cabideiro$/, 'tubo-cabideiro'], [/-suporte-cabideiro-(esq|dir|central)$/, 'suporte-cabideiro'], [/-calceiro$/, 'calceiro'], [/^minifix-/, 'minifix'], [/^cavilha-/, 'cavilha'], [/-gancho$/, 'gancho'], [/^botijao-/, 'botijao'], [/^tampo$/, 'tampo'], [/^mao-francesa-\d+$/, 'mao-francesa'],
];
function papelDe(id) {
  for (const [re, papel] of PAPEIS) if (re.test(id)) { const m = id.match(/(?:^|-)(esq|dir)(?:-|$)/); return { papel, lado: m && papel !== 'porta' && papel !== 'dobradica' && papel !== 'puxador' ? m[1] : null }; }
  return { papel: null, lado: null };
}
// Orientação da peça no Inventor (eixo da largura do desenho, eixo da altura do desenho), por papel
const ORIENTACAO = {
  'lateral:esq': ['-z','+y'], 'lateral:dir': ['+z','+y'],
  'porta': ['-x','+y'], 'porta-correr': ['-x','+y'], 'porta-basculante': ['-x','+y'], 'frente-gaveta': ['-x','+y'], 'fundo': ['-x','+y'],
  'divisoria-vertical': ['-z','+y'], 'espacador': ['-z','+y'], 'beiral-lateral': ['-z','+y'],
  'rodape': ['+x','+y'], 'travessa-fixacao': ['+x','+y'], 'beiral-frontal': ['+x','+y'],
  'frente-interna-gaveta': ['+x','+y'], 'traseira-gaveta': ['+x','+y'], 'enchimento': ['+x','+y'],
  'lateral-gaveta:esq': ['+z','+y'], 'lateral-gaveta:dir': ['-z','+y'], 'sarrafo': ['+z','+y'],
};
// FOLHA ↔ 3D (item 86): os eixos da vista de cada peça são os do Inventor (ORIENTACAO); X e Y a partir do canto inferior esquerdo da vista.
// Uma regra só para quem põe furo na folha a partir do 3D (furação) e para quem lê o furo de volta (conferência, auditoria).
const EIXO_FOLHA = { x:0, y:1, z:2 };
const eixosFolha = pc => (ORIENTACAO[pc.papel + ':' + pc.lado] || ORIENTACAO[pc.papel] || ['+x','-z']).map(s => [EIXO_FOLHA[s[1]], s[0] === '-' ? -1 : 1]);
const pontoNaFolha = (pc, p) => eixosFolha(pc).map(([i, s]) => s > 0 ? p[i] - pc.box[2*i] : pc.box[2*i+1] - p[i]);
const pontoDaFolha = (pc, f) => { const p = [0,1,2].map(i => pc.box[2*i]);
  eixosFolha(pc).forEach(([i, s], k) => { const v = k ? f.y : f.x; p[i] = s > 0 ? pc.box[2*i] + v : pc.box[2*i+1] - v; }); return p; };
const chapasDe = (mat, esp) => Object.entries(BIBLIOTECA).filter(([,b]) => b.unid==='chapa' && b.mat===mat && b.esp===esp).map(([k]) => k);
const chapaDe = (mat, esp) => chapasDe(mat, esp)[0] || null;

const CATS = { caixa:'Caixa', enchimento:'Enchimento', frente:'Frentes', gaveta:'Caixa das gavetas', fundo:'Fundo', livre:'Peças livres', ferragem:'Ferragens', tampo:'Tampo', vidro:'Vidro (vidraçaria)', referencia:'Referência (não fabricar)' };

const fmt = v => { const r = Math.round(v*10)/10; return Number.isInteger(r) ? String(r) : r.toFixed(1).replace('.', ','); };
const fitaTxt = f => { const s = []; if (f[0]) s.push(f[0]+'C'); if (f[1]) s.push(f[1]+'L'); return s.length ? s.join(' ') : '—'; };

