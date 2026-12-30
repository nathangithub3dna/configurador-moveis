# Plano mestre — Configurador de Móveis

Aprovado pelo Nathan em 10/11/2026; reorganizado em 13/12/2026 (pedido dele: "reorganize o plano mestre e exclua o que for desnecessário ou virou lixo"). Onde cada item mora no código e quanto custa: `docs/plano-execucao.md` (mesmos números). Regras técnicas que valem para todo item: `docs/conhecimento-tecnico.md`.

## Como usar
- Começo de cada conversa: ler este plano e a passagem (`docs/PASSAGEM_CONVERSA.md`).
- O trabalho sai da **Fila**, um bloco por vez; o Nathan aprova antes do próximo.
- Pedido novo: se já está na fila, citar o número; se não, ganha número novo (o próximo livre é **121**) e entra no bloco certo. Defeito ou perda de dados passa na frente.
- Item feito: sai da Fila e ganha uma linha em **Feito** (data, commit, versão do link). O detalhe fica no GitHub e no `docs/HISTORICO.md`.
- Conversa saindo do plano com muitos pedidos soltos: o Claude avisa e mostra onde a Fila parou.
- Todo bloco fecha com um caso real saindo completo em todas as saídas, não só com o teste.

## Onde estamos (15/12/2026)
Link do Claude na versão 107 (27/12: 118, puxador Asopus, dobradiça 3D completa, foto do gabinete). Antes: 117, tela cheia (v106, 18/12); 88, face visível (15/12). Antes (13–14/12): 109, 86, 110–115 (GMAD, tabela de junções, frente da gaveta, parafusos da parede do suspenso, erros por extenso na Conferência). 116 (abertura com limite de espera, v104). **Próximo: Bloco 0, item 87.**

## Fila

Ordem definida pelo Nathan em 13/12: Bloco 0 → item 35 → Blocos 5, 3, 4, 7 → depois 2b, 6, 8, 9 (ordem destes ainda não escolhida). Blocos 1 e 2a fora do plano.

Custo: P pequeno · M médio · G grande · GG muito grande. ★ = destrava trabalho real (guarda-roupa ou cozinha).

### Bloco 0 — Base técnica (novo, 13/12; vem antes por segurança da fabricação)
- **87** (parte feita no 88: minifix e cavilha em face aparente já saem com os furos das duas peças) Furo de topo: pré-furo na peça que recebe o parafuso, cavilha ou minifix, com Ø, profundidade e distância da borda da ficha do fabricante. Depende da peça de teste da loja. M
- **89** Junção padrão: decidir com a loja entre parafuso 4 × 50 no topo do MDF (hoje), confirmat ou minifix + cavilha. Absorve a parte de junção do **31**. P–M
- **90** Caminho da carga: no móvel suspenso, conferir também os parafusos da travessa de fixação nas laterais (hoje fora da conta do item 82); flecha de prateleira e de tampo pelo vão e pela carga; outras paredes (bloco furado, concreto, drywall); peso da pedra no gabinete do formulário. M–G
- **92** (resto) Conferências que faltam: peça encostada sem ligação; recorte da divisória interna também no 3D. M

### Item 35 — passa na frente (Nathan, 13/12)
- **35** ★ Acabamentos reais com textura e preço (começou com Guararapes Cipres; faltam Duratex, Berneck, Arauco, preço e fita que combina). M–G

### Bloco 5 — Documentos
- **48** ★ Carimbo com logo, empresa e cidade (faltam os dados). P
- **47** ★ Folha A4 para peças pequenas. P–M
- **50** Prancha por módulo com tabela de peças. M
- **45** DXF por peça. M
- **52** STEP (caixas retas). M
- **49** ★ Planta e elevações cotadas para o cliente. G
- **53** Cotas e notas manuais no desenho. G

### Bloco 3 — Frentes e acessórios
- **26** Painel fixo e frente falsa (o fecho toque já existe). P–M
- **28** Ajuste de dobradiça por porta. P–M
- **31** Mão-francesa, cantoneira, suporte invisível na biblioteca (a junção foi para o 89). P
- **23** ★ Gola e cava. M (depende do catálogo)
- **20** Agregados: cabide basculante, aramado, cesto, lixeira, divisor de talheres, tulha, sapateira inclinada, rodízio, LED. M
- **27** Veio contínuo entre frentes vizinhas. M
- **24** Estilos: ripada, vidro com alumínio, espelho, tamburato, provençal. M cada · provençal G

### Bloco 4 — Materiais e fita
- **38** Vidro e espelho com preço por m². P
- **37** Material por grupo (portas, gavetas, prateleiras, tamponamentos; caixa já existe). P–M
- **36** Fita por lado (espessura, altura, PVC/ABS, desconto configurável). M
- **34** Tampo engrossado e peça dupla. M
- **33** Fórmulas e parâmetros próprios, mostrando de onde vem cada valor. G

### Bloco 7 — Comercial
- **57** Descontos e comissão · **61** pedido de compra por fornecedor. P + P–M
- **56** Preço por m², por metro e condicional. M
- **58** Custo × lucro com gráfico · **59** orçamento alternativo lado a lado. M + M
- **54** Clientes e situação do projeto. M
- **55** Contrato com garantia. M
- **60** Página do cliente · **62** robô de briefing. G + G

### Bloco 2b — Cozinha: forma do ambiente
- **3** ★ Portas e janelas na parede · **4** ★ pilar, viga e cano. M + M
- **5** Medição real (3 alturas, prumo, esquadro) · **6** planta de fundo em escala. M + M
- **1c-ii** Caixa solta ou afastada · **1c-iii** giro livre (detalhe em `peca-caixa-livre.md`). G + G
- **1** ★ Formato em U e ângulo real · **2** ★ ilha e península. GG
- **11** Vários ambientes no projeto. G
- Aceite (**1d**): a cozinha do Nathan saindo completa.

### Bloco 6 — Obra e montagem
- **65** Pedido de peça de reposição. P
- **64** Volumes de transporte do ambiente. M
- **63** Acompanhar peça por peça; checklist de carregamento. M
- **12** Levantamento completo da obra. G
- **51** Manual de montagem completo (começou no 84: falta ferragem por passo e um desenho por passo). GG

### Bloco 8 — Loja (depois das respostas das lojas)
- **46** Etiqueta editável · **44** CorteCloud com recortes. M + M
- **43** Perfil de cada loja e envio do pedido. M
- **40** Sobras · **42** vários projetos num plano. M + M
- **41** Otimizador melhor (sentido do 1º corte, vários tamanhos de chapa). G

### Bloco 9 — Avançados
- **69** Localizar peça pelo código. P
- **68** Histórico de versões do projeto. M
- **67** Modelo 3D próprio na cena. M
- **66** Importar do Blender, FreeCAD, Inventor. G
- **22** Cama com gaveteiro. G
- **18** Módulo chanfrado, curvo ou inclinado. GG

## Fora do plano (Nathan, 13/12: "ignore B1 e B2a")
Guardados para não perder; só voltam à fila se o Nathan pedir.

### Ex-Bloco 1 — Guarda-roupa
- **30** ★ Corrediça oculta e gaveta metálica tipo Tandembox. M
- **25** ★ Recobrimento total, parcial ou embutido, com dobradiça reta, curva ou supercurva e o calço certo (inclui porta embutida, que ficou do item 80). M–G
- **14** ★ Modelos prontos e "salvar o meu como modelo". M
- Aceite: um guarda-roupa real saindo completo.

### Ex-Bloco 2a — Cozinha: dentro e em volta do módulo
- **7** Interruptor e registro nos pontos. P
- **17** Medida mínima e máxima por módulo. P
- **16** Copiar, espelhar e girar 90°. P–M
- **9** Rodapé corrido, rodateto, lateral de acabamento e tamponamento automáticos. M
- **10** ★ Bancada: recorte de cuba e cooktop, rodabanca, cascata. M
- **8** ★ Vão de eletro de piso (geladeira, fogão, lava-louças). M
- **21** ★ Eletro embutido (forno, micro-ondas, cooktop, coifa). M
- **15** Canto em L com dobradiça 165°, torre de canto 45°. M–G

## Decisões que esperam o Nathan
- Cor das sombras (13/12: "em vez do branco como luz, usar a cor de fundo mais clara"): o Claude mostrou 4 tons da luz do relevo e o Nathan disse que não era isso. Perguntar de novo, com exemplo grande, antes de mexer.
- Mesa suspensa: carga de uso 7 kg (3 buchas) ou 30 kg (6 buchas).
- Ângulo da mão-francesa: 50° medido da horizontal [Suposição]; confirmar.
- Junção padrão (item 89), com a loja.
- A loja NÃO fura (Nathan, 14/12): a furação é feita na oficina, à mão. Na Conferência, marcar "A loja só corta". Itens 87 e 89 deixam de depender da peça de teste da loja; furo manual pede folha legível e, talvez, gabarito.

## Defeitos conhecidos
- Corrediça GMAD TT H35 Light: folga de 13 mm por lado [Suposição] (a GMAD não publica a ficha); linha Light sem amortecedor; o orçamento cotou 45 cm e a mesa pede 40 cm.
- Perfil G com desconto suposto de 20 mm (encaixe 10 mm): nenhum fabricante (DMA, Rometal, DMT) publica a profundidade do encaixe; conferir na barra comprada antes de cortar frentes.
- Formulário do Armário não tem furação de montagem nenhuma (só o Móvel livre e o Gabinete furam): 140 parafusos sem furo na folha. Os blocos de guarda-roupa saíram do plano; resolver se o formulário continuar em uso.
- Cavilhas (beiral e as que entram no lugar do parafuso tapado) ainda sem furo na folha: item 87.

## Pendências fora do app (do Nathan)
- Perguntas às lojas de Ponta Grossa (junção, furação de topo, formato do pedido).
- Peça de teste de furação cortada e furada pela loja.
- Fichas de furação das ferragens compradas; catálogos de gola e cava; texturas e arquivos 3D Blum/Hettich.
- Teste de arrancamento da bucha na parede real (troca o fator 0,5 do item 82).
- Dados da empresa (nome, logo, cidade) para o carimbo.

## Já existe
- **Estrutura:** árvore de vãos (dividir, juntar, medida de cada vão); frentes porta, 2 portas, correr (RO-27, Dominus), basculante, gaveta (sobreposta ou embutida); conteúdos prateleiras (comum, vidro, pino escondido), divisórias (simples ou dupla), vassoura, sapateira, gavetas internas, botijão, cabideiro, maleiro, calceiro.
- **Construção:** métodos (lateral passante/entre, topo inteiro/travessas, tampo passante, rodapé/pés/clip, fundo sobreposto ou em rasgo, junção parafuso/minifix/cavilha, sistema 32/4 furos); dobradiças por altura e peso; colisão de abertura; fixação do móvel suspenso calculada pela carga.
- **Ferragem e furação:** furos das folhas e parafusos do 3D/compras saem da mesma regra, com conferência automática; puxador por vão, fecho toque, Perfil G.
- **Ambiente:** parede reta ou em L; balcão, gaveteiro, canto cego, aéreo, torre; pontos de água, esgoto, gás e tomada; tampo de pedra contínuo; planta; peças livres; ajuste por peça (medida, material, veio).
- **Material:** textura real (Guararapes Cipres) na escala da chapa; material da caixa e das frentes; veio no plano de corte.
- **Saídas:** lista e plano de corte, compras (com itens particulares), CorteCloud, etiquetas com QR, folhas A3 com capa e instrutivo de montagem, iLogic, GLB, pacote do Blender, volumes (móvel solto).
- **Tela:** etapas Montar, Conferência, Materiais (MDF, Acabamento, Fita, Furos e fixadores, Puxadores, Particular), Compras; no celular topo de app, barra de etapas embaixo e trilho de ferramentas do 3D; cubo de navegação; painel em categorias.
- **Comercial:** orçamento com horas, despesas, markup, impostos, sinal, prazo, validade e revisões; estudo/aprovado/liberado.
- **Arquivo:** .json, Drive com pastas e versões, nuvem automática, versão sem internet, desfazer; 3D com endereço reserva.

## Feito (desde a aprovação do plano)
| Item | O quê | Quando |
|---|---|---|
| 117 | Celular: botão "Tela cheia" no canto inferior direito; na tela cheia as ferramentas do 3D ficam numa linha embaixo, com "Sair" no mesmo canto, e as opções de Explodir, Cortar e Mostrar abrem acima dela. Corrigido: na tela cheia, passar para Esquema escondia o "Sair" | 18/12 ✅ v106 |
| 118 | Gabinete do banheiro atualizado (27/12): puxador em alça tubular Hettich Asopus 128 (9070103, inox escovado; 140 × 40, Ø12) na biblioteca e nas opções de puxador; dobradiça Blum 71B3550 com modelo 3D completo (caneco e cabeça na porta; braço e calço presos na lateral — formato [Suposição], sem o CAD da Blum); braço e calço também no pacote do Blender. Gabinete passado para Móvel livre com tapa-furo adesivo e, a pedido do Nathan (27/12, 22h), puxador Zen Elemento G 128 preto fosco nas 2 portas e na gaveta (o mesmo da mesa suspensa; o Asopus ficou só na biblioteca); salvo no Drive; foto realista renderizada no Blender na nuvem (sem PC). Teste `ferragens-3d` | 27/12 ✅ v107 |
| 119 | Móvel no chão sem pés e sem rodapé (como o gabinete do banheiro, laterais até o chão): hoje "pés = 0" é lido como SUSPENSO e a parede leva 5 parafusos em vez de 3. Falta o Nathan decidir se cria a opção "direto no chão" | pendente |
| 120 | Luz do modo renderizado ajustável: força, lado e altura, com "Luz padrão" (barra no computador; no celular, faixa que abre ao ligar o Render). Fica guardada no aparelho; o modo técnico não muda (`tela/3d/luz.js`, teste `luz`) | 29/12 ✅ v108 |
| 88 (e 39) | Face visível: o programa marca sozinho as faces que aparecem (tampo, laterais livres; no ambiente só a parte não coberta por vizinho, parede do canto, peça livre ou pedra); lados e face de baixo em Construção; correção por peça na ficha (Ajuste). 5 opções para a cabeça do parafuso, com furos, 3D, compra por cor, folha e passo a passo. Projeto salvo não muda; móvel novo: escareado + tapa-furo adesivo; formulários Armário/Gabinete ficam no parafuso. Folha: tabela de furos que não cabe ganha continuação. [Suposição] escareado Ø8 × 2 e rebaixo Ø10 × 8: testar num retalho. Sem preço: tapa-furo, tampão, minifix | 15/12 ✅ v105 |
| 116 | Abertura: se um endereço do 3D não responde em 4 s, o programa tenta o próximo sem esperar para sempre (Opera do Nathan travou no jsdelivr) | 14/12 ✅ v104 (6848614) |
| 115 | 2 fileiras sempre com o mesmo número de parafusos (o mínimo 5 virava 3 em cima + 2 embaixo; agora 6 = 4 nas pontas + 2 no meio) | 14/12 |
| 114 | Móvel suspenso nunca abaixo de 5 parafusos na parede em NENHUM caminho: sem "Uso do móvel" (erro + 5), modo manual sem número (5), conta que não fecha (erro + todos os que cabem, bucha mais forte; antes, item 85c, ficava sem furo), gabinete suspenso do formulário (3 → 5). 2 fileiras levam a travessa para a altura toda sozinhas (antes, numa travessa de 80, as duas fileiras caíam na mesma linha) | 14/12 |
| 113 | Conferência mostra o texto de cada erro e aviso embaixo do item (antes só "1 erro(s)") | 14/12 |
| 112 | Fixação na parede por móvel (Construção): "Fileiras de parafusos" 1 ou 2 (2 = pontas a 40 mm da ponta e da borda, meio no meio; `margemFileiras` em dados/fixacao-parede.json) e "Travessa de fixação" 80 mm ou altura toda por dentro (base ao topo). Mesa do Nathan: sem cálculo, 6 parafusos, 2 fileiras, travessa inteira (134 mm). Pela conta com 100 kg e sem a mão-francesa (item 90) seriam 18 | 14/12 |
| 111 | Parede do móvel SUSPENSO: pelo menos 5 parafusos com bucha (regra do Nathan; 14/12 manhã: só suspenso, móvel no chão volta aos 2 por travessa / 3 no gabinete; `minimoParafusos` em dados/fixacao-parede.json); o cálculo pela carga só aumenta; empate de quantidade = bucha mais forte; uma função só distribui (`distribuirParafusosParede`) para o calculado e o manual; compras do Gabinete contam os furos da travessa. Travessa estreita que não comporta 5 (espaçamento 100): aviso | 14/12 · 859b63c · v99 |
| 110 | Frente da gaveta presa com 4,0 × 30 + cola (era 3,5 × 25, que entrava 7 mm na frente) e mais parafusos conforme a largura: coluna a cada 250 mm, 2 filas (3 acima de 360 mm) [Suposição]; compras do Gabinete pela contagem das ligações | 14/12 · 859b63c · v99 |
| 86 | Tabela de junções (`dados/juncoes.json`): o contato acha o par, a tabela decide ferragem, posições, furo e o que fazer com entrada tapada. Ordem de montagem: peça montada depois só esconde a cabeça; montada antes faz o parafuso andar pela linha ou virar cavilha 8 × 30 [Suposição] (duas travessas de fixação na mesma divisória). Fundo da gaveta com 3,5 × 25 a cada 150 (era 4 × 50). Furo de montagem em toda peça atravessada (divisória, prateleira fixa, travessas, enchimento, lateral da gaveta), folha ↔ 3D pela ORIENTACAO; conferência e auditoria usam as mesmas regras; teste `conferencias` confere entradas tapadas | 14/12 · a0b3404 · v98 |
| 109 | Itens do orçamento GMAD 728892 na biblioteca, com preço e origem: corrediça TT H35 Light (padrão; escolha por móvel em Construção › Corrediça das gavetas; trilho 35 mm), Perfil G Light 18 PGM002 (perfil G da lista; o DMA continua como opção), MDF branco comum 18 e Guararapes Cipres 18. Preço da biblioteca vale quando nada foi digitado na lista de compras (aparece apagado no campo; digitar troca). Folga e encaixe da GMAD [Suposição] | 13/12 · 53ea287 · v97 |
| 108 | Botão "Tela cheia" no topo do trilho do 3D (celular): some topo, etapas e "Editar o móvel"; "Sair" volta. Pede tela cheia ao navegador quando ele deixa | 13/12 |
| 107 | 3D mostra sempre o móvel aberto, mesmo com erro (antes ficava o último móvel sem erro: abrir a mesa sem uso mostrava o armário padrão). Exportações continuam usando o último sem erro | 13/12 |
| 105 | Móvel suspenso: o "Uso do móvel" (mesa, armário/aéreo, nicho) decide a altura do chão E a carga na parede; sem escolha é erro (antes a carga caía em armário sem avisar e a mesa ficava no chão). Aéreo 2,10 m e nicho 1,60 m de topo [Suposição]; no Ambiente a altura vem da posição na parede | 13/12 |
| 106 | Celular, Montar: topo em 2 linhas baixas; situação numa linha ("não fabricar" junto); informação chapada × botão em relevo; tipo do móvel em botão quadrado; Esquema/3D segmentado; trilho do 3D com botões menores que cabem todos acima da barra (e rola se a tela for baixa). Teste: todo botão do trilho recebe o toque | 13/12 |
| 92 | Conferência automática no núcleo (`nucleo/ferragens/conferencia-pecas.js`), vira ERRO: peças que se atravessam, perfil puxador dentro do MDF, furo fora da peça, encostado na borda ou cruzando outro. Teste novo `conferencias` (20 móveis, com e sem perfil G, e um defeito de propósito). Defeitos que ela achou e foram corrigidos: caixa da gaveta entrando no perfil G (tampo passante e frente embutida); base com dois parafusos no mesmo ponto (rodapé embaixo e divisória em cima: o segundo anda 30 mm); divisória interna atravessando a travessa de fixação (ganhou recorte na folha); furo do puxador acima da porta nos balcões do ambiente com puxador de 320. Não roda em móvel que já tem erro de medida | 13/12 |
| 104c | Frente com perfil G fecha afastada da caixa pela parede de trás do perfil (≈1,25 mm), com a gaveta junto: o perfil não entra mais nas laterais nem no topo. Regra única paredePerfil (regras.js) usada pelo núcleo e pelo 3D; conferido por sobreposição de peças | 13/12 |
| 104b | Perfil G abraça a borda da porta por fora (encaixe em U, nada entra no MDF); largura externa 20,5 pelo Rometal RM-086. Encaixe de 10 mm e desconto de 20 mm continuam [Suposição]: nenhum fabricante publica | 13/12 |
| 104 | Perfil G com a cava para a frente, como a peça real (o dedo entra de frente e puxa pela aba de cima; funciona com tampo logo acima). Seção [Suposição] sem ficha | 13/12 |
| 0.1–0.9 | Fase 0: código separado em arquivos pequenos, sem mudar resultado | 10–16/11 |
| 29 | Puxador por vão, sem puxador/fecho toque | 15/11 · v64 |
| 19 | Prateleira de vidro, pino escondido, divisória dupla | 16/11 · v65 |
| 70 | Cubo de navegação no 3D | 16/11 · v67 |
| 13 | Cabideiro, maleiro, calceiro | 17/11 · v68 |
| 71, 72 | Vassoura, sapateira e botijão separados; "Juntar" acima de "Dividir" | 11/11 |
| 73 | Fonte Manrope embutida, dígitos alinhados | 11/11 |
| 74–78 | Painel em categorias; barra do 3D enxuta; avisos que abrem e fecham; topo B; medidas em cápsula | 17/11 · v69–v73 |
| 79 | Primeira textura real (Cipres), material da caixa, material e veio por peça | 12/12 |
| 80 | Tampo passante; frente da gaveta sobreposta ou embutida | 12/12 · v75 |
| 81 | Drive com nome, pastas, versões e cópias automáticas | 12/12 · v76 |
| 82 | Fixação do móvel suspenso pela carga | 12/12 · v77 |
| 83, 84 | Folhas A3 para o vendedor, capa, instrutivo de montagem | 12/12 · v78–v79 |
| 85 | Auditoria: furos = parafusos, minifix/cavilha sem parafuso duplicado, travessa por vão, parede sem furo quando a conta não fecha, topo e base furados em toda ligação, conferência e teste `furacao` | 13/12 · v80–v81 |
| 94 | Trilho de ferramentas do 3D no celular (opção B) | 13/12 · v83 |
| 95 | Conferência; página Materiais com abas e itens particulares | 13/12 · v82–v83 |
| 96 | Topo com cara de app no celular | 13/12 · v83 |
| 97 | Raios e sombras menores; limpeza de gambiarras | 13/12 · v84 |
| — | 3D com endereço reserva; conferência automática da página (HTML/CSS) | 13/12 · v85 |
| 98 | Móvel suspenso na altura de instalação (mesa: 750 em cima) e 2 mãos-francesas metálicas a 50° até o meio (`nucleo/ferragens/mao-francesa.js`); teste `suspenso` | 13/12 · v86 |
| 99 | Só os acabamentos branco e Guararapes nos menus (`acabamento` em `dados/materiais.json`; projeto antigo mostra o dele "fora da lista") | 13/12 · v86 |
| 101 | Ferragens do 3D próximas da peça real: perfil G, corrediça telescópica e trilho de correr pela seção real extrudada; parafusos com cabeça escareada e rosca, cavilha estriada, pino com colar, bucha de náilon; cores de material (bicromatizado, zincado, niquelado, madeira, náilon) e brilho de metal (`tela/3d/pecas-reais.js`) | 13/12 · v87 |
| 103 | Chapas no 3D na cor do próprio material em qualquer tema (no tema escuro o MDF branco saía cinza) | 13/12 · v89 |
| 102 | Celular, etapa Montar: o 3D ocupa a tela toda; topo por cima numa barra; painel do móvel numa barra "Editar o móvel" (medidas e avisos) que abre puxando (`tela/paineis/folha-movel.js`, `estilos/topo.css`) | 13/12 · v88 |
| 100 | Modo renderizado, primeira versão: sombras, tom de foto, sem linhas e sem grade (botão Renderizado / Render) | 13/12 · v86 |

## Fontes (reler antes de cada bloco)
Pesquisa de 06/11 (`claude/pesquisa-base-parametrica.md`); Mozaik (recursos por versão, visão geral); DinaBox (manual geral, planos e módulos); Promob (central de ajuda, Promob Maker); Cabinet Vision; Gabster; comparativo de 12 programas (2026). Fora do escopo: render (vai no Blender), realidade virtual, ERP financeiro, G-code próprio.
