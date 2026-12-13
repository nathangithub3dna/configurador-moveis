PLANO MESTRE — Configurador de Móveis (10/11/2026)

Este é o plano que o Nathan aprovou para seguir daqui em diante. Onde cada item mora no código, quanto custa e a Fase 0 (preparar o código): docs/plano-execucao.md. Ele vem da revisão completa do programa contra os programas de mercado.

Substitui a conferência de 08/11 (lacunas-especificacao.md, apagada).
A ordem dos blocos substitui a "Ordem A" e a fila da tela.
Como usar (regras)
Começo de cada conversa: ler este documento junto com a passagem. O próximo trabalho sai da ordem aprovada (fim do documento), um bloco por vez, com aprovação do Nathan antes do próximo.
Pedido novo do Nathan:
se já está na lista, citar o número (ex.: "item 29");
se não está, acrescentar com número novo na área certa e dizer em que bloco entra.
Pedido urgente (defeito, perda de dados) passa na frente; o resto entra na fila.
Ao terminar um item: marcar ✅ feito dd/mm (commit, artifact vN) na linha do item e mover o resumo para "Já existe".
Antes de cada bloco: reler a pesquisa (pesquisa-base-parametrica.md) e as fontes abaixo para não deixar detalhe de fora. O bloco fecha com um caso real saindo completo em todas as saídas.
Divagação: se a conversa sair do plano por muitos pedidos soltos, o Claude avisa e mostra onde o plano parou.
Como foi feita
Mercado:
pesquisa de 06/11: Promob Maker, Polyboard, Mozaik, Woodwork for Inventor, Cabinet Vision, Blum, CorteCloud;
mais, em 10/11:
tabela completa de recursos do Mozaik;
artigos de suporte do Promob Plus e do Promob Maker;
Cabinet Vision (Hexagon);
manual completo do DinaBox, o concorrente brasileiro mais parecido com o nosso escopo (cobre do projeto à produção);
Gabster (o site bloqueou a leitura; só a descrição geral);
Pro100, SketchList, CabinetSense, Flatma (comparativo de 2026).
Programa:
inventário de dados/ (biblioteca com 47 itens, materiais, métodos, puxadores);
opções do editor (frentes, conteúdos), campos e botões da tela;
busca no código, conferindo os casos duvidosos.
Não usei cada função na tela, então um recurso com outro nome pode ter escapado [Provável no conjunto].
Fora desta revisão:
render: será feito no Blender (decisão do Nathan, 10/11);
realidade virtual;
ERP financeiro e multiusuário com permissões;
G-code próprio para CNC (o Nathan não tem CNC; a loja fura).
Já existe (resumo)
Estrutura do móvel:
árvore de vãos (dividir em pé/deitado, juntar qualquer vizinho, medida de cada vão);
frentes: porta, 2 portas, correr (RO-27, Dominus), basculante com pistão, gaveta;
conteúdos: prateleiras, divisórias em pé, vassoura, vassoura + sapateira, gavetas internas, botijão + gavetas.
Construção:
métodos de construção (lateral passante/entre, topo inteiro/travessas, rodapé/pés/clip, fundo sobreposto ou em rasgo, junção parafuso/minifix/cavilha, sistema 32/4 furos);
dobradiças por altura, peso e distância; colisão de abertura.
Ambiente:
parede reta ou em L;
balcão, gaveteiro, canto cego, aéreo, torre;
pontos de água, esgoto, gás e tomada;
tampo de pedra contínuo; planta;
peça livre (1a, 1b); ajuste por peça (1c-i).
Material: veio no plano de corte; material das frentes.
Puxadores: 5 modelos + Perfil G.
Saídas:
lista e plano de corte (guilhotina), compras;
CorteCloud, etiquetas com QR, folha A3, iLogic, GLB, pacote do Blender, volumes (só no móvel solto).
Comercial: orçamento com horas, despesas, markup, impostos, sinal, prazo, validade, "não incluso" e revisões; estudo/aprovado/liberado.
Arquivo: salvar .json e no Drive, nuvem automática, versão sem internet, desfazer.
Falta — por área

Entre parênteses, quem tem. ★ = destrava trabalho real (guarda-roupa ou cozinha).

A. Ambiente e obra
★ Formato em U e ângulo real entre paredes. Hoje só reta ou L a 90° (Mozaik, Polyboard).
★ Ilha e península (Mozaik, Promob). A 1c-ii cobre a ilha em parte.
★ Portas e janelas na parede (largura, altura, peitoril), com o móvel respeitando o vão (Mozaik, DinaBox).
★ Obstáculos: pilar, viga, cano; móvel recortado em volta (Polyboard, DinaBox).
Medição real: 3 alturas por parede, prumo e esquadro, menor medida útil, sobra de ajuste (pesquisa F1).
Planta (PDF ou foto) como fundo em escala.
Pontos que faltam: interruptor e registro.
★ Vão de eletro de piso: geladeira, fogão, lava-louças, com folga do fabricante (Mozaik).
Rodapé corrido, rodateto/sanca, lateral de acabamento e tamponamento automáticos (Mozaik, DinaBox).
★ Bancada:
recorte de cuba e cooktop;
rodabanca/frontão;
tampo em cascata até o chão (Mozaik).
Vários ambientes no mesmo projeto; copiar e espelhar ambiente (Mozaik) [Provável: hoje é um ambiente por projeto].
Levantamento completo da obra (auditoria, passo 5).
B. Módulos e conteúdos
72. ✅ Feito 11/11/2026 — “Juntar com o vizinho” movido para logo abaixo da seleção dos Espaços, seguido de “Dividir em mais espaços”, antes dos campos do vão. Pedido de facilidade de uso do Nathan; funcionamento de juntar preservado.
71. ✅ Feito 11/11/2026 — separar as escolhas do editor: Vassoura e aspirador, Sapateira e Botijão. Retirados os botões Vassoura + sapateira e Botijão + gavetas; projetos antigos conservam seus conjuntos. Pedido adicional do Nathan, antecipado durante a Fase 0; o próximo passo da Fase 0 continua sendo 0.7.
★ Guarda-roupa: cabideiro (tubo + suportes), maleiro, calceiro, cabide basculante (Promob, DinaBox). Sem isso não sai guarda-roupa. (item 13 ✅ 17/11/2026, v68: cabideiro, maleiro, maleiro + cabideiro e calceiro; cabide basculante passou para o bloco 3, junto do item 20 — decisão do Nathan em 17/11)
★ Modelos prontos por ambiente e "salvar o meu como modelo" (todos; DinaBox salva na nuvem por categoria). É o passo 3 do plano.
Canto em L com dobradiça 165°; torre de canto 45° (Promob, DinaBox).
Copiar e espelhar módulo; girar 90° (Mozaik, DinaBox).
Medida mínima e máxima por módulo (Promob).
Módulo com formato:
chanfrado ou curvo;
inclinado embaixo de escada ou de telhado (Polyboard, Mozaik).
Prateleira de vidro; prateleira "invisível"; divisória dupla estrutural (DinaBox). ✅ item 19 — 16/11/2026, commit a762f4f, artifact v65: tipo de prateleira (comum / vidro temperado 6 mm / pino escondido) e divisória dupla (2 chapas coladas) na divisão em pé.
Agregados: cabide basculante (veio do item 13), aramado, cesto, lixeira, divisor de talheres, tulha, sapateira inclinada, rodízio, LED (Promob, DinaBox).
★ Eletro embutido: forno, micro-ondas, cooktop, coifa (nicho pela medida do aparelho; Promob, Mozaik).
Cama de casal e de solteiro com gaveteiro (DinaBox).
C. Frentes e ferragens
★ Gola e cava, incluindo perfil cava em L ou C (Promob, DinaBox, Mozaik).
Estilos:
ripada;
provençal ou almofadada;
vidro com alumínio;
espelho;
tamburato (Promob).
★ Recobrimento total, parcial ou embutido, com dobradiça reta, curva ou supercurva e calço certo. A biblioteca só tem a reta.
Painel fixo e frente falsa; fecho toque em porta e gaveta.
Veio contínuo entre frentes vizinhas.
Ajuste de dobradiça por porta: quantidade, posição, recuo (DinaBox).
Puxador por vão: ✅ **feito em 15/11/2026** — modelo por vão (herda o do móvel), "usar em todos os vãos", altura em cima/meio/embaixo na porta de giro, "abre para baixo" e "sem puxador · fecho toque" (fecho na caixa, frente sem furo, aviso de dobradiça/corrediça sem amortecedor; correr fica com concha). Fecho genérico [Suposição]. Commit 4c16590, artifact v64.
Corrediça oculta (undermount) e gaveta metálica tipo Tandembox (Mozaik, Promob).
Junção confirmat; mão-francesa, cantoneira, suporte invisível na biblioteca.
D. Construção
Ligação entre peças editável (quem passa por cima de quem) e meia-esquadria 45° (Polyboard, Mozaik).
Fórmulas e parâmetros próprios; mostrar de onde vem cada valor (Mozaik).
Tampo engrossado e peça dupla (DinaBox, Promob).
E. Materiais e fita
★ Acabamentos reais: fabricante, código, textura, preço por chapa, fita que combina (Guararapes, Berneck, Duratex).
Fita por lado: espessura (0,45 / 1 / 2), altura (19 a 64), PVC ou ABS; desconto da fita na medida, configurável. Hoje: fita genérica de 22 e 35.
Material por grupo: portas, gavetas, caixa, prateleiras e tamponamentos separados (DinaBox). Hoje só "frentes".
Vidro e espelho com preço por m² (Promob).
Tapa-furo por cartela.
F. Corte e loja
Sobras registradas e reaproveitadas; etiqueta de retalho (Mozaik, DinaBox).
Otimizador melhor: escolher o sentido do 1º corte; vários tamanhos de chapa do mesmo material (Mozaik, DinaBox).
Juntar vários projetos num só plano de corte (lote; DinaBox).
Perfil de cada loja e "enviar pedido para a loja" (Promob Maker). Depende das respostas das lojas.
CorteCloud com recortes e vazados.
DXF por peça (para loja com CNC ou arquiteto).
Etiqueta com modelo editável (DinaBox). Hoje o modelo é fixo.
G. Documentos
★ Folha A4 para peças pequenas.
★ Carimbo com logo, nome da empresa e cidade (faltam os dados da empresa).
★ Para o cliente: planta e elevações cotadas do ambiente, capa, legenda (Mozaik, DinaBox).
Prancha por módulo com tabela de peças (DinaBox).
Manual de montagem (auditoria, passo 6).
STEP.
Cotas e notas manuais no desenho.
H. Comercial
Cadastro de clientes; projetos com situação (rascunho, fechado, produção, perdido) e busca (DinaBox, Mozaik). Hoje: "Meus projetos" sem situação.
Contrato de venda gerado do orçamento, com garantia (DinaBox, Mozaik).
Preço por m², por metro, condicional (ex.: só se tiver gaveta) para insumos (DinaBox).
Descontos pré-definidos; comissão de arquiteto (DinaBox).
Custo × lucro por categoria com gráfico; custo real × orçado depois da obra (DinaBox, Mozaik).
Orçamento alternativo (mesmo móvel, outro acabamento) lado a lado (Mozaik).
Página do cliente: catálogo, troca de acabamento, aceite.
Pedido de compra por fornecedor.
Robô de briefing do cliente (F13, já planejado).
I. Produção
Acompanhar peça por peça (cortada, fitada, furada, montada); checklist de carregamento (DinaBox PCP).
Volumes de transporte do ambiente (hoje só no móvel solto).
Pedido de peça de reposição (Mozaik).
J. Entradas e tela
Importar peças do Blender, FreeCAD ou Inventor (pedido nº 2 do Nathan).
Inserir modelo 3D próprio (eletro, acessório) na cena (Mozaik, Promob).
Histórico de versões do projeto, voltar a uma versão (Promob). A nuvem guarda só a última.
Localizar peça pelo código (DinaBox).
Cubo de navegação no 3D. (item 70 ✅ 16/11/2026, v67)
74. ✅ 17/11/2026 (v69) — pedido do Nathan, fora da ordem: esquema dos Espaços preso no alto do painel ao rolar; painel do móvel em categorias (Medidas, Dividir e juntar, Vão, O que tem dentro, Construção, Peças ajustadas) que abrem e fecham no título e mudam de ordem arrastando ⠿ (ou setas ↑ ↓); ordem e abertas/fechadas guardadas no aparelho. tela/paineis/categorias.js.
75. ✅ 17/11/2026 (v70) — pedido do Nathan: barra do 3D sem Esquema/3D, vista (Frente/Lateral/Topo) e Ortogonal; Esquema/3D foi para o canto de cima à esquerda do desenho, vista e Orto ficam no cubo; Medir foi para o menu do clique direito (com Abrir portas/gavetas) e começa desligado.
76. ✅ 17/11/2026 (v71) — pedido do Nathan: avisos e erros do painel num título que abre e fecha ("4 erros · 2 avisos", vermelho quando há erro); começa fechado e lembra a escolha no aparelho. tela/paineis/listas.js.
77. ✅ 17/11/2026 (v72) — pedido do Nathan: topo da tela reorganizado (versão B escolhida entre 3 no quadro de design). Etapas com ícones numa barra fixa embaixo no celular e numa coluna à esquerda no computador; em cima nome, tipo, situação e arquivo (Desfazer, Salvar no Drive, menu Arquivo com Meus projetos/Abrir do Drive/Abrir projeto/Restaurar medidas padrão, menu Exportar). Ícones de linha em `fonte/estilos/icones.css`; posições em `fonte/estilos/topo.css`.
78. ✅ 17/11/2026 (v73) — pedido do Nathan ("isso está feio"): bloco Medidas do móvel — cada medida numa cápsula só (− número +), "mm" na linha do nome, 14 px de respiro dentro de todos os cartões do painel. fonte/estilos/editor.css.
79. ✅ 12/12/2026 — pedido do Nathan ("vamos começar a nossa biblioteca de texturas"): primeira textura real, Guararapes Cipres (linha Naturale), escolhida pela foto de uma porta. `dados/texturas.json` guarda a imagem embutida e quantos mm de chapa ela cobre (imagem oficial da chapa inteira, 1850 × 2750 mm, da pasta de imagens da Guararapes: nenhuma peça repete; cada peça sai de um ponto diferente da chapa); `dados/materiais.json` ganhou fabricante, linha, acabamento e chapa. Construção ganhou "Material da caixa" (laterais, base, topo; a caixa da gaveta continua branca). Ficha da peça (toque no 3D) ganhou "Material desta peça", guardado em `pecasAjuste` e listado em Peças ajustadas; também "Veio desta peça" (automático / comprimento / largura), que o plano de corte segue. 3D mostra a imagem na escala real, com o veio na direção da peça. Teste novo: `testes/casos/materiais.js`. Pendente: mais padrões (Duratex, Berneck, Arauco), preço por chapa e fita que combina.
80. ✅ 12/12/2026 (commit 8d713f8, artifact v75 1797080775-e150) — Construção ganhou "Tampo" (passante: cobre as laterais e vai rente até a face da frente) e "Frente da gaveta" (sobreposta / embutida, folga 2 mm; a caixa vai até a frente e a gaveta e a corrediça ficam iguais). Ficam em `construcao` do módulo (não somem ao trocar o método). Embutida com porta ou basculante dá erro. Teste `tampo`. Pedido original: tampo passante — o topo cobre as laterais e vai até a frente, rente (sem sobra), escondendo as bordas das laterais e o topo da frente da gaveta; base e resto sem mudar ("só não mude outras coisas que não estou pedindo"). Mais a escolha da frente da gaveta: sobreposta (embaixo do tampo) ou embutida (entre as laterais, folga ~2 mm, caixa e corrediça 18 mm mais curtas). Embutida em porta fica para o item de recobrimento (bloco C). Referência: foto da mesa branca de 2 gavetas (conversa de 12/12).
81. ✅ 12/12/2026 — pedido do Nathan ("não tá dando certo salvar no drive e abrir… deixe mais fácil"): Salvar no Drive abre uma janela com o nome do projeto e as pastas (dentro de "Projetos de móveis"), com "Nova pasta"; Abrir do Drive navega nas pastas e junta os arquivos do mesmo nome numa linha (abre o mais novo; versões anteriores num botão). Ao abrir, o nome do projeto vira o nome do arquivo. Lembra a última pasta usada. Cópias de hora em hora vão para "Cópias automáticas". Teste `drive` (Drive de mentira em memória). A ligação do Drive não regrava um arquivo: cada salvamento continua sendo um arquivo novo com data.
82. ✅ 12/12/2026 — pedido do Nathan ("deve-se colocar de acordo com a necessidade de peso… não posso instalar algo que vai cair"): fixação do móvel suspenso (pés 0, sem rodapé) calculada pela carga. Construção: Fixação na parede (calculada / sem cálculo por conta do Nathan), Parede (tijolo maciço), Uso (mesa = 100 kg na borda; armário = 60 kg/m; nicho = 30 kg/m) e Carga de uso editável. Conta: momento em torno da borda de baixo → tração na linha dos parafusos + corte; carga recomendada fischer SX em tijolo ≥ Mz 12 × 0,5 [Suposição para tijolo comum]. Escolhe SX 8/10/12 e a quantidade (espaço mínimo 100 mm [Suposição]); se não cabe, erro que bloqueia liberar. Dados e fontes em `dados/fixacao-parede.json`; cálculo em `nucleo/ferragens/fixacao-parede.js`. Teste `fixacao`. Pendências: gabinete do formulário fica "sem cálculo" (falta o peso da pedra); outras paredes (bloco furado, concreto, drywall); conferir a fixação da travessa nas laterais; teste de arrancamento na obra para trocar o 0,5. **Reaberto 12/12 (Nathan):** quando a conta não fecha o app ainda desenha 2 furos de marcador na travessa (tirar); e as fixações do 3D/compras (fixacoes.js, por contato) não batem com os furos (furacao-laterais.js) — fazer as fixações nascerem dos furos e uma conferência automática de divergência.
83. ✅ 12/12/2026 — pedido do Nathan ("mostrei esse desenho pro vendedor e passei vergonha… corrija os documentos"): folhas A3 refeitas. Peça desenhada como fica montada (antes o lado maior ia em pé), título com o nome da vista; perspectiva "onde fica no móvel" (móvel em cinza, a peça em laranja; peças iguais todas marcadas); carimbo sem "LOGO"/"[NOME DA EMPRESA]" vazios, nome da peça inteiro, quantidade real e fita da lista de corte; marca grande "NÃO FABRICAR" atravessada saiu (fica a faixa vermelha até liberar). Correção no mesmo dia: a altura de todos os furos volta a sair na coluna "a partir da base" (com a peça deitada faltava a dos furos da metade esquerda). Capa nova: móvel montado + lista de peças (Nº, código, peça, qtd, C × L × E, material, fita, veio). `folha-peca.js` (isometricaMovel, capaSVG). Teste `documentos`.
84. ✅ 12/12/2026 — pedido do Nathan: instrutivo de montagem simples no fim do PDF, cada peça com balão (número = Nº da capa). Feito em partes, para crescer depois sem virar monólito: `fonte/js/montagem/` — `explodir.js` (vista explodida, só geometria), `baloes.js` (balões), `passos.js` (tabela de passos por função da peça + passo da parede do item 82), `folha-montagem.js` (junta tudo numa folha A3). Próximos: ferragem por passo, um desenho por passo.
85. ⏳ 13/12/2026 (85a, 85b, 85c, 85d–85g, 85i, 85j ✅ 13/12, commit 23f621b, artifact v80 1797142467-5645; 85h ✅ 13/12 (Nathan: furar todas); 85k ✅ 13/12 (Nathan: pé 0 = sempre suspenso, fica como está); commit ef845b9, artifact v81 1797143474-cb6e) — pedido do Nathan ("encontre erros e divergências… amanhã vou mostrar para o cliente"): auditoria automática em 17 móveis (padrões de gabinete, armário e livre; tampo passante; topo e base passantes; minifix; cavilha; método Gabinete; fundo em rasgo; pés; mesa suspensa normal, passante, embutida e com carga que não passa; 3 colunas; profundidade 650). Página sem erro de programa; nenhum furo fora da peça; nenhuma medida inválida. Correções, em ordem:
   - **85a (cliente vê / dinheiro)** Junção minifix ou cavilha: o 3D e as compras continuam pondo os parafusos 4 × 50 nas mesmas ligações (móvel padrão: 12 minifix + 220 parafusos). As fixações passam a seguir a junção escolhida.
   - **85b (cliente vê)** Método "Gabinete (como hoje)" no móvel livre com divisórias: a travessa de fixação única atravessa as divisórias (18 × 100 × 18 mm em cada uma) no 3D e no corte. Travessa recortada entre as divisórias (uma por vão) ou erro.
   - **85c (item 82 reaberto, ponto 1)** Fixação que não fecha a conta: tira os 2 furos de marcador e as 2 buchas da compra; fica só o erro e a nota "fixação não resolvida".
   - **85d (folhas × 3D)** Tampo passante: furos do tampo distribuídos no tampo inteiro (56/228/400 mm) e parafusos na faixa da lateral (56/219/382) — até 18 mm de diferença.
   - **85e (folhas × 3D)** Travessa de fixação nas laterais: furos a ±25 mm do centro, parafusos a ±20 (5 mm de diferença).
   - **85f (folhas × 3D)** Junção por parafuso: a lateral não recebe furo para o topo, mas o 3D e as compras põem 3 parafusos de cada lado.
   - **85g (folhas × 3D)** Profundidade acima de 600 mm: 3 furos por ligação e 4 parafusos (furo fixo em 3; parafuso a cada 250 mm).
   - **85h (decisão do Nathan)** Ligações parafusadas sem furo nenhum nas folhas: rodapé, reforço do vassoureiro e prateleira fixa (nas laterais); divisórias, travessas de fixação, beirais e rodapé (no topo e na base). Furar todas ou só as laterais? O armário do formulário não fura as laterais por escolha do método ("como hoje").
   - **85i (estrutura, resolve 85d–85h de vez — item 82 reaberto, ponto 2)** Uma regra só: cada ligação (peça que é atravessada, peça que recebe, posições) gera ao mesmo tempo os furos das folhas e os parafusos do 3D/compras, como já acontece na parede. `nucleo/ferragens/furacao-laterais.js` + `fixacoes.js`.
   - **85j (item 82 reaberto, ponto 3)** Conferência automática: erro no projeto quando um parafuso não tem furo ou um furo fica sem parafuso, e caso de teste novo com os 17 móveis da auditoria.
   - **85k [Provável]** Móvel livre com apoio em pés e altura do pé 0 (ex.: método "Gabinete (como hoje)") é tratado como suspenso: o app calculou 9 buchas para um armário de 2,1 m e 179 kg. Confirmar com o Nathan se pé 0 = suspenso sempre.
   - Feito em 13/12: furos de montagem das laterais e do topo/base passantes nascem das ligações que dão os parafusos (uma regra só, `furacao-laterais.js` lê `calcularFixacoes`); minifix/cavilha tiram o parafuso das mesmas ligações; fixação que não fecha a conta fica sem furo e sem bucha; fixação única com divisórias vira uma travessa por vão (aviso); conferência `nucleo/ferragens/conferencia-furos.js` (erro "Furação diverge das fixações"); teste `furacao` com 16 móveis. Com isso a lateral passou a ter furo também para rodapé, reforço do vassoureiro e prateleira fixa (85h no lado da lateral). 85h (Nathan 13/12, opção A): topo e base entre as laterais também furados em toda ligação (de cima ou de baixo); referência `nucleo-armario-misto` atualizada. 85k (Nathan 13/12, opção A): pé 0 continua sempre suspenso.
   - **85l (achado 13/12, fora do móvel suspenso — entra no item 92)** A auditoria agora confere se a face por onde o parafuso entra está livre. Parafusos com a entrada coberta por outra peça (não dá para aparafusar): base → divisória embaixo do rodapé frontal; topo → travessa de fixação coberta pela vizinha; tampo passante com beiral (lateral × beiral lateral); gabinete: lateral coberta pelo sarrafo. Mesa suspensa: nenhum. Corrigir junto com a tabela de junções (86).
86. Ligação como coisa própria — tabela de junções por par de funções (quem passa, junção, ferragem, posição, furo de face e de topo) no lugar do contato geométrico. Base para 87, 88 e 89. `docs/conhecimento-tecnico.md` 2.1.
87. Furo de topo (pré-furo na peça que recebe o parafuso/cavilha/minifix), com Ø, profundidade e distância de borda da ficha do fabricante. Depende da peça de teste da loja (93). 2.2.
88. Face visível: cada face marcada aparente / parede / outro módulo / interna; junção segue a face (sem cabeça de parafuso em face aparente; tapa-furo na compra quando houver). Ex.: tampo passante e lateral exposta. 2.4.
89. Junção padrão: decidir com a loja entre parafuso 4 × 50 no topo do MDF (hoje), confirmat ou minifix + cavilha; o app passa a ter os furos certos de cada uma. 2.3.
90. Caminho da carga: no móvel suspenso, conferir os parafusos da travessa de fixação nas laterais (elo provável mais fraco, fora da conta do item 82); flecha de prateleira e tampo por vão e carga; peso por módulo. 2.5.
91. Faces e furos com distância mínima da borda e sem cruzar outro furo (conferência automática).
92. Invariantes viram conferência automática e caso de teste (peças que se atravessam, peça encostada sem ligação, compras × 3D, furo × ferragem). Seção 3.
93. Dados que só o Nathan/loja/obra trazem: peça de teste de furação, junção e furação de topo da loja, fichas das ferragens, teste de arrancamento, faces que o cliente vê. Seção 4.
94. ✅ 13/12/2026 (Nathan escolheu a opção B; commit 3d1ad35, artifact v83 1797145490-1edd) — pedido do Nathan ("no celular as opções… explodir/fixadores… são muito ruins de selecionar… 3 opções"): ferramentas do 3D no celular. Quadro de design com 3 protótipos (A gaveta de ferramentas, B trilho de ícones, C modos em abas): https://claude.ai/artifact/SHCRnKCaroufjpd55szTG2. Feito: no celular a barra de cima do 3D some e entra o trilho à esquerda (Fixações, Cotas, Explodir, Cortar, Mostrar); Explodir/Cortar/Mostrar abrem uma faixa embaixo com botões grandes. O trilho só aciona os controles da barra (`tela/paineis/trilho-3d.js`); legenda das fixações vai para baixo. Teste `celular`.
95. ✅ 13/12/2026 (commit 95313d3, artifact v82 1797144715-34bc) — pedido do Nathan: etapa "Corte" virou "Conferência"; "Plano" e "Desenhos" viraram uma página só, "Materiais", com abas MDF (plano de corte + desenhos), Acabamento (chapas por material), Fita (metros por peça + compra), Furos e fixadores (furos por tipo e Ø + fixadores da compra) e Puxadores. `tela/paineis/materiais.js`. Aba "Particular" (Nathan 13/12, opção C): itens fora do catálogo, comprados só para este projeto, com preço digitado; ficam em `projeto.particulares` e entram na lista de compras (grupo Particular) e no orçamento. Achado: a aba de furos mostra 88 furos de montagem e a compra 220 parafusos 4 × 50 — os parafusos que entram por divisórias e outras peças que não são lateral/topo/base ainda não têm furo (entra no item 86).
96. ✅ 13/12/2026 (commit 3d1ad35, v83) — pedido do Nathan ("deixe a parte superior com cara de app, hoje parece um texto de Word"): topo no celular em 3 linhas compactas — nome do projeto como título + botões só de ícone (Desfazer, Salvar no Drive, Arquivo, Exportar); tipo do móvel numa etiqueta; nuvem, situação e aviso em etiquetas pequenas. Só estilos (`estilos/topo.css`); computador sem mudança.
97. ✅ 13/12/2026 (commit 06f0cf9, artifact v84 1797146815-2c26) — pedidos do Nathan: (a) raio dos botões e sombras 20% menores, sombras internas 50% menores (`tema.css`); (b) "evite gambiarras e corrija": ferramentas do 3D com uma regra só para barra e trilho (`data-ferramenta`/`data-ajuste`/`data-corte`, funções em `barra-abas.js`; o trilho não aperta mais botões escondidos), botão do Drive com o texto em `so-pc` (sem fonte zero), `!important` retirados dos estilos novos, ordem dos furos pela lista de peças (sem lista fixa de funções; referência dos gabinetes atualizada: só a ordem dos mesmos furos). Regra 6 em `conhecimento-tecnico.md`. (c) cor da "luz" das sombras: 4 opções mostradas, esperando a escolha.
Ordem aprovada (10/11/2026)

O Nathan aprovou este documento ("é o que vamos seguir de agora em diante"); a ordem é a sugerida pelo Claude, sem mudança pedida.

Antes do bloco 1: Fase 0 (separar o código em arquivos pequenos, sem mudar resultado — ver plano-execucao.md) e duas pendências curtas:

aprovar a 1c-i;
item 29 (puxador por vão) ✅ 15/11/2026.
Antecipado em 16/11/2026 (pedido do Nathan): item 70, cubo de navegação no 3D, antes do item 13. ✅ Feito 16/11/2026 (v67): tela/3d/cubo.js — face, aresta e canto giram a câmera; casa volta à vista inicial; botão Orto; some no esquema; 56 px no PC e 42 px no celular (pedido do Nathan: não exagerado). Era o próximo da fila da tela de 09/11 e foi para o fim por engano ao montar este plano.
Guarda-roupa: 13, 25, 30, 14 (modelos prontos).
Cozinha real:
1c-ii/1c-iii (ilha);
3, 4, 8, 10, 21, 1/2;
1d.
Frentes: 23, 26, 29.
Acabamentos e fita: 35, 36, 37.
Documentos: 47, 48, 49.
Obra e montagem: 12, 51.
Comercial: 54, 55, 56.
Loja: 43, 44, 40, depois das respostas das lojas.

Itens de Ambiente que dependem da caixa livre: 1c-ii (solta/afastada, 4 lados) e 1c-iii (giro livre). Detalhe em peca-caixa-livre.md. Entram no bloco 2.

Defeitos conhecidos, que entram quando tocar na área:

no celular, a barra de cima passa da largura da tela; ✅ resolvido no item 77 (17/11/2026, v72);
ao dividir, o vão escolhido volta para o Vão 1;
correr e basculante da parede B não animam no 3D;
Perfil G com desconto suposto de 20 mm (conferir na peça).

Pendências fora do app (do Nathan):

perguntas às lojas de Ponta Grossa;
peça de teste de furação;
catálogos de gola e cava;
texturas Guararapes e arquivos 3D Blum/Hettich;
dados da empresa (nome, logo, cidade) para o carimbo.
Fontes
Mozaik — recursos por versão
Mozaik — visão geral (Cyncly)
DinaBox — manual geral do plugin
DinaBox — planos e módulos
Promob — central de ajuda (categorias)
Promob Maker — seção de ajuda
Promob Maker — página do produto
Cabinet Vision (Hexagon)
Gabster (Portal Software)
Comparativo de 12 programas (2026)
Pesquisa de 06/11: claude/pesquisa-base-parametrica.md

73. ✅ 11/11/2026 — Manrope nos textos e números (opção 2 escolhida por Nathan), embutida para funcionar offline; dígitos alinhados nas medidas.
