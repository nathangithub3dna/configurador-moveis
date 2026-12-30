# Histórico — Configurador de Móveis

Passagens anteriores, guardadas aqui quando a passagem foi substituída (16/11/2026). A mais recente fica no topo.

## Passagem — Configurador de Móveis — 27/12/2026

### Onde paramos
Link do Claude na **versão 107**: item 118. Puxador em alça tubular **Hettich Asopus 128** (9070103, inox escovado) entrou na biblioteca e nas opções de puxador; a dobradiça **Blum 71B3550** ganhou modelo 3D completo (caneco e cabeça andam com a porta; braço e calço ficam presos na lateral) e vai assim no pacote do Blender. Todos os testes iguais à referência, com a área nova `ferragens-3d`.

O gabinete do banheiro do Nathan (Drive, "Gabinete do banheiro — 2026-12-27 21h15.json") foi passado para **Móvel livre** com o puxador **Zen Elemento G 128 preto fosco** nas 2 portas e na gaveta (o mesmo das gavetas da mesa suspensa — o Nathan corrigiu: "puxador em H" era este, não o Asopus) e tapa-furo adesivo nas cabeças aparentes; salvo no Drive como "Gabinete do banheiro — Móvel livre — 2026-12-27.json" (o de 21h15 ficou como estava; a cópia com o Asopus foi para a lixeira). Foto realista renderizada no Blender **na nuvem** (bpy 5.0.1 instalado com uv em /tmp/bl; cena = cópia de `codigo/blender-cena-banheiro.py` com a pasta de saída trocada; tapa-furos postos a partir das fixações).

### Próximo passo
1. Item 119: o Nathan decide se cria o apoio "direto no chão". Hoje o gabinete com pés = 0 é lido como suspenso (5 parafusos na parede em vez de 3).
2. Pela fila: item 87, depois 89, 90, 92 (resto), item 35, Blocos 5, 3, 4, 7.

### Sem testar / riscos
- Formato do braço, da cabeça e do calço da dobradiça e diâmetro dos pés do puxador (0,8 da barra): [Suposição], sem CAD do fabricante.
- Sem preço do Asopus na biblioteca.
- Versão 107 não aberta no aparelho do Nathan.
- Render na nuvem: o ambiente (bpy) some quando a sessão acaba; para refazer, instalar de novo o wheel do bpy 5.0.1 (Python 3.11) com uv.

### Arquivos tocados
Ver o commit do item 118.

## Passagem — Configurador de Móveis — 18/12/2026

### Onde paramos
Link do Claude na **versão 106**: item 117 (tela cheia do celular com as ferramentas embaixo e o botão no canto inferior direito). Item 88 (face visível) pronto na versão 105. Todos os testes iguais à referência, com a área nova `face-visivel`. Conferido na mesa real do Nathan (Drive, 14/12 12h17) nas 5 opções: sem erros, 6 parafusos na parede em todas.

### Próximo passo
1. O Nathan escolhe a opção na mesa dele (Construção › Cabeça de parafuso em face aparente) e diz se a face de baixo aparece. O projeto salvo continua com parafuso até lá.
2. Pela fila: item 87 (furo de topo do parafuso e cavilhas que não vêm do 88), depois 89, 90, 92 (resto), item 35, Blocos 5, 3, 4, 7.

### Feito nesta conversa
- `fonte/js/nucleo/ferragens/face-visivel.js`: situação da face, opção da cabeça, minifix/cavilha com furos das duas peças, avisos. Opções e medidas em `dados/juncoes.json` (`cabecaAparente`).
- Tela: 4 campos em Construção (cabeça, lado esquerdo, lado direito, face de baixo) e "Face de fora desta peça" na ficha.
- Saídas: tapa-furo no 3D, compra por cor, folha (escareado/rebaixo, furo de borda, continuação da tabela), iLogic (furos que ele não corta vão na observação), CorteCloud, passo a passo.
- Ambiente: lateral coberta só em parte (torre ao lado de balcão) só esconde a parte coberta.

### Sem testar / riscos
- [Suposição] Escareado Ø8 × 2 e rebaixo Ø10 × 8: testar num retalho de MDF 18.
- Sem preço na biblioteca: tapa-furo adesivo, tampão e minifix.
- Resistência de tampão, minifix e cavilha na travessa do móvel suspenso não é calculada (item 90); sai aviso.
- Formulários Armário e Gabinete continuam com parafuso à vista (não têm Construção).
- Publicação v106 não aberta no aparelho do Nathan. v104 no Opera dele segue sem confirmação.
- Folha de peça com minifix tem muitas cotas juntas; a tabela tem todos os furos.

### Arquivos tocados
Ver o commit do item 88.

## Passagem — Configurador de Móveis — 15/12/2026

### Onde paramos
Link do Claude na **versão 104** (artifact 1797288866-aeb7, commit do código 6848614). Todos os testes iguais à referência. O item 88 (face visível) está todo decidido pelo Nathan, mas **nenhum código dele foi escrito**.

### Próximo passo
1. Implementar o item 88 seguindo as decisões gravadas em `docs/plano-mestre.md`, Bloco 0, item 88. Antes de começar: ler `docs/conhecimento-tecnico.md` (seções 1 e 2.4), `dados/juncoes.json` e `fonte/js/nucleo/ferragens/fixacoes.js`, onde a ferragem de cada ligação é escolhida. Conferir na mesa real do Nathan (Drive, "mesa-suspensa-passante — 2026-12-14 12h17.json").
2. Preços de tapa-furo adesivo, tampão de encaixe e minifix não estão na biblioteca: perguntar ao Nathan ou marcar [Suposição].

### Feito nesta conversa
- Conferida a mesa do Nathan (arquivo do Drive salvo em 14/12 às 12h17) na v103: 6 parafusos na parede, em 2 fileiras (40/582/1124 × 40/94), travessa de 134 mm na altura toda, sem erros. A confirmação que estava pendente ficou resolvida.
- 116 (v104): o Opera do Nathan não abriu o programa, porque o jsdelivr não respondeu e o programa esperava esse endereço para sempre. Agora cada endereço do 3D tem 4 s; depois disso o próximo começa também, e vale o primeiro que chegar (`ferramentas/three-embutido.js`). Teste feito na nuvem com o jsdelivr mudo: abriu em 4,7 s. O `ferramentas/conferir-pagina.js` aceita o formato novo.
- Enviado o `configurador-offline.html` (v103) ao Nathan para abrir sem internet.
- Item 88: levantamento de onde cai cabeça de parafuso em face de fora. Mesa: 12 no tampo de cima, 10 nas laterais, 6 na face de baixo. Armário padrão: 30 nas laterais. Também foi feito um desenho em corte comparando parafuso, tapa-furo, minifix + cavilha e cavilha + cola.

### Decisões tomadas (todas do Nathan)
- Faces: o programa marca sozinho. Frente, tampo de cima e lateral sem nada ao lado = aparente; lateral encostada na parede ou em outro módulo = interna. No Móvel livre sem ambiente, ele marca o lado que encosta. Ele corrige por peça no Ajuste.
- Face de baixo do móvel suspenso: decisão dele por móvel. O programa não decide pela altura.
- 5 opções por móvel em Construção para cabeça em face aparente: parafuso (como hoje), escareado rente + tapa-furo adesivo, rebaixo Ø10–12 + tampão de encaixe, minifix + cavilha, cavilha + cola. Tapa-furo e tampão vão para a compra.
- Móvel novo nasce com escareado + tapa-furo adesivo. Projeto já salvo fica com parafuso até ele escolher outra opção.
- Fazer o 88 numa conversa nova.

### Tentado e descartado
- Sugestão do Claude "face de baixo aparente só acima de 1,20 m": o Nathan preferiu decidir ele mesmo.

### Sem testar / riscos
- v104 no Opera do Nathan: não confirmado que abre. Ele fecha e abre o programa; se aparecer o diagnóstico, manda o texto.
- O svg2pdf (folhas A3) e o JSZip (pacote .zip) vêm de fora e não têm reserva. Se falharem, o programa abre, mas esses dois botões ficam desligados.
- [Provável] O rebaixo com tampão deixa o parafuso segurar um pouco menos no MDF de 18.
- Os riscos da passagem anterior continuam: item 90 (mão-francesa fora da conta), 87 (cavilhas sem furo), formulário do Armário sem furação.

### Pendências
- Item 88 inteiro (código, tela, compras, folha, 3D, testes).
- Depois do 88: 87, 89, 90 (mão-francesa na conta da parede), 92 (resto), item 35, Blocos 5, 3, 4, 7.
- Decisões antigas abertas: cor das sombras, ângulo da mão-francesa, carga da mesa.

### Arquivos tocados
- `ferramentas/three-embutido.js` — limite de espera de 4 s por endereço do 3D.
- `ferramentas/conferir-pagina.js` — reconhece o carregamento novo.
- `docs/plano-mestre.md` — item 116 feito; decisões do 88; próximo número livre 117.
- `docs/PASSAGEM_CONVERSA.md` (esta), `docs/HISTORICO.md` (passagem anterior no topo).

## Passagem — Configurador de Móveis — 14/12/2026 18:05

### Onde paramos
Link do Claude na **versão 103** (artifact 1797281727-a48e, último commit 57d5dc4). Todos os testes iguais à referência. Esta conversa fez os itens 109, 86, 110–115 e reordenou a fila. O Nathan ficou de confirmar que a mesa suspensa mostra os 6 parafusos atrás (2 fileiras).

### Próximo passo
1. Perguntar ao Nathan (múltipla escolha) qual é a próxima alteração. Pela fila dele: Bloco 0 → **87** (furo de topo e furo das cavilhas; a loja NÃO fura, então a furação é manual na oficina e não depende mais da peça de teste) ou **88** (face visível: sem cabeça de parafuso em face aparente, ex.: enchimento frontal). Depois 89, 90 (mão-francesa na conta da parede), 92 (resto), item 35, Blocos 5, 3, 4, 7.
2. Se o Nathan disser que a mesa não mostra 6 parafusos: pedir que salve no Drive (botão Salvar) e conferir o arquivo DELE antes de mexer (regra no CLAUDE.md).

### Feito nesta conversa
- 109 (v97): itens do orçamento GMAD 728892 na biblioteca com preço e fonte — corrediça TT H35 Light (padrão; escolha por móvel em Construção › Corrediça das gavetas; trilho 35 mm), Perfil G GMAD Light PGM002 (opção 6; DMA virou 7), MDF branco comum 18 e Cipres 18. Preço da biblioteca vale quando nada foi digitado (aparece apagado no campo) — pedido do Nathan.
- Fila reordenada pelo Nathan: Bloco 0 → item 35 → Blocos 5, 3, 4, 7 → 2b, 6, 8, 9; Blocos 1 (guarda-roupa) e 2a (cozinha por dentro) fora do plano.
- 86 (v98): tabela de junções `dados/juncoes.json` (regras por função e contato + ordem de montagem); entrada tapada por peça montada antes anda pela linha ou vira cavilha 8 × 30 [Suposição]; fundo da gaveta 3,5 × 25 a cada 150 [Suposição]; furo de montagem em toda peça atravessada (folha ↔ 3D por `pontoNaFolha`/`pontoDaFolha`).
- 110 (v99): frente da gaveta com 4,0 × 30 + cola e colunas a cada 250 mm — Nathan achou 4 parafusos pouco.
- 111 (v100): mínimo de 5 parafusos na parede só no móvel SUSPENSO — Nathan corrigiu ("estamos colocando a mais por ser suspenso").
- 112/113 (v101): opções "Fileiras de parafusos" (1/2) e "Travessa de fixação" (80 mm / altura toda); Conferência mostra o texto de cada erro e aviso.
- 114 (v102): nenhum caminho fica abaixo de 5 no suspenso (sem uso, manual sem número, conta que não fecha, gabinete do formulário 3 → 5); 2 fileiras já levam a travessa à altura toda.
- 115 (v103): 2 fileiras sempre com o mesmo número (5 virava 3 + 2; agora 6 = 4 nas pontas a 40 mm + 2 no meio).
- CLAUDE.md: seção "Regras do Nathan que não podem voltar atrás", travadas por teste, e obrigação de conferir o projeto real dele antes de dizer "pronto".

### Decisões tomadas
- Itens GMAD como opção e padrão, com preço gravado no programa (Nathan).
- B1 e B2a fora do plano; item 35 logo depois do Bloco 0 (Nathan).
- Mínimo de 5 parafusos na parede só no móvel suspenso (Nathan). 6 parafusos em 2 fileiras, travessa altura toda, só na mesa (Nathan); as opções valem para qualquer móvel em que forem escolhidas.
- A loja não fura: furação manual na oficina (Nathan) — marcar "A loja só corta" na Conferência.
- Conferência mostra todos os erros por extenso (Nathan).
- Seguir o 86 na mesma conversa em vez de abrir outra (Nathan).

### Tentado e descartado
- Mínimo de 5 em TODO móvel (inclusive no chão) — Nathan disse que foi precipitado.
- Corrigir os parafusos da parede um caminho por vez — deixou o número "diminuindo do nada" (sem uso, manual vazio, NÃO SEGURA, formulário). Lição gravada no CLAUDE.md: procurar todos os lugares que decidem a mesma coisa e travar com teste.
- Decisão antiga 85c (sem furo quando a conta não fecha) — caiu, contrariava a regra do Nathan.

### Sem testar / riscos
- Mesa do Nathan no aparelho dele: não confirmado que mostra 6 parafusos — ele abre e olha atrás (fechar e abrir o programa para pegar a v103).
- Com 100 kg de uso, a conta da parede não fecha (pede 18 buchas) porque a mão-francesa não entra no cálculo — item 90.
- Cavilhas (beiral e as que substituem parafuso tapado) sem furo na folha — item 87.
- Enchimento frontal com furo de montagem em face aparente — item 88.
- Formulário do Armário sem furação nenhuma (140 parafusos sem furo).
- [Suposição]: folga/encaixe GMAD, cavilha no lugar do parafuso, 3,5 × 25 no fundo da gaveta, 54 mm entre fileiras de bucha, travessa de 464 mm só comporta 4 buchas (aviso).

### Pendências
- Confirmação do Nathan sobre a mesa (6 parafusos).
- Bloco 0: 87, 88, 89, 90, 92 (resto).
- Decisões antigas abertas: cor das sombras; ângulo da mão-francesa; carga da mesa.
- Corte da GMAD (R$ 10 por peça) fora do programa: o Nathan põe no orçamento.

### Arquivos tocados
- `dados/biblioteca.json`, `dados/puxadores.json`, `dados/regras.json` — itens GMAD, preço, corrediça padrão.
- `dados/juncoes.json` (novo) — tabela de junções e ordem de montagem.
- `dados/fixacao-parede.json` — `minimoParafusos`, `margemFileiras`.
- `fonte/js/regras.js` — `precoPadrao`, corrediça (`corredicaDe`…), `JUNCOES`, `pontoNaFolha`/`pontoDaFolha`.
- `fonte/js/nucleo/ferragens/fixacoes.js` — lê a tabela; entrada tapada.
- `fonte/js/nucleo/ferragens/furacao-laterais.js`, `conferencia-furos.js` — furo em toda peça atravessada.
- `fonte/js/nucleo/ferragens/fixacao-parede.js` — `distribuirParafusosParede` (mínimo, fileiras), todos os caminhos.
- `fonte/js/nucleo/complementos.js` — travessa na altura toda.
- `fonte/js/nucleo/frentes/gaveta.js`, `conteudos/gavetas-internas.js` — trilho da corrediça escolhida.
- `fonte/js/formularios/*` — corrediça padrão, compras pela contagem.
- `fonte/js/saidas.js`, `tela/paineis/listas.js` — preço padrão.
- `fonte/js/revisao.js`, `tela/paineis/revisao.js`, `estilos/editor.css` — erros por extenso.
- `fonte/telas/editor.html`, `tela/paineis/modulo.js` — campos corrediça, fileiras, travessa.
- `ferramentas/auditoria-fixacoes.js`; testes `conferencias`, `ambiente`, `editor`, `nucleo`, `fixacao`, `furacao`.
- `CLAUDE.md`, `docs/plano-mestre.md`, `docs/plano-execucao.md`, `docs/conhecimento-tecnico.md`, esta passagem, `docs/HISTORICO.md`.

## Passagem — Configurador de Móveis — 13/12/2026 21:40 (atualizada até 14/12 12:40)

### Onde paramos
Link do Claude na **versão 96** (artifact 1797208419-465e, último commit 8dfd500). Feitos hoje à tarde/noite: perfil G como a peça real (104, 104b, 104c), conferência automática de peças e furos no núcleo (92), uso do móvel suspenso decidindo altura e carga (105), tela do Montar no celular revista (106), 3D sempre do móvel aberto (107) e botão Tela cheia (108). Todos os testes iguais à referência; nenhuma referência atualizada hoje à noite.

### Próximo passo
1. Bloco 0: **87** (furo de topo e furo das cavilhas; depende da peça de teste da loja) ou **88** (face visível). Perguntar ao Nathan qual (múltipla escolha).

### Atualização 14/12 12:40 — item 114 (causa do "sempre diminuem")
- O Nathan via 2 parafusos porque 3 caminhos ignoravam o mínimo: sem uso (erro → ficavam os 2 do complementos), manual sem número (2 por vão), NÃO SEGURA (0 furos, decisão antiga 85c). Agora todos passam por `distribuirParafusosParede`. Formulário do gabinete suspenso também (3 → 5).
- "2 fileiras" sozinho já põe a travessa na altura toda (complementos.js).

### Atualização 14/12 10:50 — itens 112 e 113
- O erro da mesa é a fixação na parede (uso mesa, 100 kg → NÃO SEGURA; a mão-francesa não entra na conta, item 90). Nathan pediu: 6 parafusos em 2 fileiras, 4 nas pontas a 40 mm da borda + 2 no meio, travessa na altura toda por dentro, SÓ nesta mesa. Feito como opção do móvel (Construção › Fileiras de parafusos / Travessa de fixação); ele precisa escolher na mesa: Fixação "Sem cálculo", Parafusos 6, Fileiras 2, Travessa altura toda.
- 113: Conferência lista cada erro e aviso por extenso.
- A loja não fura: furação manual na oficina (marcar "A loja só corta" na Conferência).

### Atualização 14/12 00:45 — itens 110 e 111 (v99, commit 859b63c)
- 110 (pedido do Nathan: "4 parafusos não são suficientes" na frente da gaveta): regra da tabela de junções → 4,0 × 30 + cola, grade u passo 250 / v passo 300. Gaveta estreita continua com 4; o Nathan pode pedir passo menor.
- 111 (Nathan: "já pedi umas 5 vezes… pelo menos 5 parafusos na parede"): `minimoParafusos: 5` em dados/fixacao-parede.json, SÓ para móvel suspenso (Nathan corrigiu em 14/12 08:15: "estamos colocando a mais por ser um móvel suspenso"); `distribuirParafusosParede` usada pelo calculado e pelo manual. Móvel no chão: 2 por travessa (3 no gabinete), como antes. Empate → bucha mais forte. Armário de 1 vão (travessa 464) só comporta 4 com espaçamento 100: aviso. NUNCA baixar desse mínimo sem o Nathan pedir.

### Atualização 14/12 00:05 — item 86 (v98, commit a0b3404)
- Fila reordenada pelo Nathan: Bloco 0 → item 35 → Blocos 5, 3, 4, 7 → 2b, 6, 8, 9; Blocos 1 e 2a fora do plano.
- 86: `dados/juncoes.json` (regras por contato e função + ordem de montagem); `fixacoes.js` lê a tabela (`regraJuncao`, `chaveMontagem`, `antesDe`); só a troca deu referência idêntica (conferido antes do resto).
- Entrada tapada por peça montada antes: anda pela linha de 10 em 10 mm; sem lugar, vira cavilha 8 × 30 [Suposição] (`noLugarDe`). Caso real: duas travessas de fixação dos dois lados da divisória.
- Fundo da gaveta: 3,5 × 25 a cada 150 (era 4 × 50) [Suposição].
- Furo de montagem em toda peça atravessada; folha ↔ 3D por `pontoNaFolha`/`pontoDaFolha` (regras.js, pela ORIENTACAO do Inventor). Conferência, auditoria e teste `conferencias` usam as mesmas funções.
- Auditoria (`node ferramentas/auditoria-fixacoes.js`): sem ENTRADA COBERTA; resta PARAFUSO SEM FURO só no formulário Armário (sem furação nenhuma) e PONTA FORA de bucha/pino (esperado).
- Referência atualizada com explicação ao Nathan.

### Atualização 13/12 22:30 — item 109 (v97, commit 53ea287)
- Nathan respondeu: itens GMAD como opção e padrão, com preço gravado no programa; MDF branco comum na biblioteca.
- Corrediça escolhida por móvel (Construção › Corrediça das gavetas), padrão `R.corredicaPadrao` = GMAD TT H35 Light (trilho 35 mm). Regra única em `regras.js` (`corredicaDe`, `trilhoCorredica`, `opcoesCorredica`); formulários usam o padrão.
- Preço padrão no item da biblioteca (`preco: {valor, fonte}`, `precoPadrao`); o digitado na lista de compras prevalece; o padrão aparece apagado no campo e com a fonte na observação.
- Perfil G: a opção 6 agora é o GMAD Light PGM002; o DMA virou a opção 7. Projeto já salvo com perfil continua com o DMA até o Nathan trocar o puxador.
- Referência atualizada (trilho 45 → 35 e nome da corrediça nos formulários), explicado ao Nathan antes.

### Feito nesta conversa
- Documentos do projeto atualizados (visão geral, biblioteca, regras de marcenaria, tela do celular, arquitetura, plano de execução) — pedido do Nathan.
- 104 (v90): perfil G com a cava para a frente (o dedo entra de frente, por baixo da aba de cima) — o Nathan viu "ao contrário" e pediu "para onde sempre abre na vida real".
- 104b (v91): perfil abraça a borda da porta por fora (U, nada entra no MDF); largura externa 20,5 (Rometal RM-086, catálogo) — o Nathan viu o puxador "entrando na madeira".
- 104c (v92): frente com perfil G fecha afastada da caixa pela parede do perfil (≈1,25 mm), com a gaveta junto; regra única `paredePerfil` em `regras.js` usada pelo núcleo e pelo 3D — o Nathan viu a parte de trás "enfiada no móvel".
- 92 (v93): `nucleo/ferragens/conferencia-pecas.js` — erro "Peças se atravessando" (inclui perfil dentro do MDF; aceita fundo no rasgo e recorte declarado) e "Furação com problema" (furo fora da peça, encostado na borda, furos que se cruzam). Não roda em móvel que já tem erro de medida. Teste novo `conferencias` (20 móveis + um defeito de propósito). Defeitos achados e corrigidos: caixa da gaveta entrando no perfil G (tampo passante/embutida: caixa fica 2 mm abaixo do encaixe); base com 2 parafusos no mesmo ponto (rodapé embaixo e divisória em cima: o segundo anda 30 mm, `fixacoes.js`); divisória interna × travessa de fixação (recorte na folha, `complementos.js`); furo do puxador de 320 acima da porta nos balcões do Ambiente (`giro.js`, puxador sempre dentro da porta).
- 105 (v94): móvel suspenso — "Uso do móvel" (mesa / armário-aéreo / nicho) decide altura do chão E carga; sem escolha é erro (antes a carga caía em armário sem avisar e a mesa ficava no chão). Aéreo topo 2,10 m e nicho 1,60 m [Suposição] em `dados/fixacao-parede.json`. No Ambiente, altura = posição do módulo na parede.
- Situação numa linha no celular ("ESTUDO — não fabricar" junto do Pronto), pedido do Nathan.
- 106 (v94): Montar no celular — topo em 2 linhas baixas; informação chapada × botão em relevo; tipo do móvel em botão quadrado; Esquema/3D segmentado; trilho do 3D com botões menores que cabem todos acima de "Editar o móvel" (rola se a tela for baixa). Teste `celular` confere que todo botão do trilho recebe o toque — o Nathan não conseguia tocar em todas as ferramentas.
- 107 (v95): o 3D mostra sempre o móvel aberto, mesmo com erro (antes mostrava o último sem erro: a mesa sem uso aparecia como o armário padrão). Exportações continuam usando o último sem erro (`ciclo.js`).
- 108 (v96): botão "Tela cheia" no topo do trilho: some topo, etapas e "Editar o móvel"; "Sair" volta; pede tela cheia ao navegador quando ele deixa.
- Análise do orçamento GMAD 728892 (12/12, válido 3 dias): chapa MDF branco 18 2F 2,75×1,85 Guararapes R$ 299,24 (R$ 58,82/m²); MDF Cipres 18 NT/NT 2F (Grupo 1) R$ 410,48 (R$ 80,68/m²); corte R$ 10,00 a unidade (31 un = R$ 310, 28% do total); corrediça GMAD TT H35 Light 45 cm R$ 14,80 o par; perfil puxador Light 18 mm PGM002 sem espiga fosco 3 m R$ 60,80. Mesa usa ≈ R$ 116 de chapa (16% de cada); faltam no orçamento: chapa 6 mm/HDF, ~11 m de fita, parafusos, buchas, mãos-francesas.

### Decisões tomadas
- Perfil G abre para a frente, como na vida real (Nathan).
- Seguir o plano até finalizar (Nathan: "Faça as próximas alterações do plano até finalizar"); começou pelo 92 por sugestão do Claude aceita ("Próxima alteração").
- "Não fabricar" na mesma linha da situação (Nathan).
- Uso do móvel suspenso sem padrão escondido: vira erro até escolher (Claude; Nathan não comentou).
- Tela cheia pelo botão no trilho (Claude, atendendo "onde está o modo tela cheia?").

### Tentado e descartado
- Primeira versão do perfil G com as paredes do U dentro da espessura do MDF e encostado na caixa — atravessava a madeira; corrigido em duas rodadas (104b, 104c). Lição: conferir sobreposição com o resto do móvel antes de publicar (agora é o teste `conferencias`).
- Pesquisa da profundidade do encaixe do perfil G: nenhum fabricante (DMA, Rometal, DMT) publica; um marceneiro desconta a altura inteira do perfil (35). Continua [Suposição] 10 mm de encaixe / 20 mm de desconto.

### Sem testar / riscos
- O projeto da mesa do Nathan (no aparelho dele) está sem "Uso do móvel": dá erro e fica no chão até ele escolher **Mesa** (Construção › Uso do móvel). Com Mesa e carga padrão 100 kg a fixação dá "NÃO SEGURA" (a mão-francesa não entra na conta — item 90); carga 7 ou 30 kg ainda é decisão aberta.
- Corrediça: o orçamento tem 45 cm, mas a caixa da mesa tem 426 mm e o programa pede 40 cm — avisado ao Nathan.
- Perfil da GMAD (Light, sem espiga) pode ter encaixe diferente do DMA da biblioteca; desconto de 20 mm na frente não confirmado — medir na barra antes de cortar.
- Recorte da divisória interna para a travessa aparece na folha, não no 3D.
- Tela cheia pede ao navegador; dentro do app do Claude pode ser recusada (a página esconde o resto mesmo assim). Não testado no app do Claude, só em navegador 390 × 844.
- Tema escuro das mudanças de tela (106, 108) não conferido em print; só o claro.
- Altura padrão do aéreo (2,10 m) e do nicho (1,60 m) são [Suposição].

### Pendências
- Resposta do Nathan: cadastrar preços GMAD e trocar perfil/corrediça na biblioteca.
- Medida real do encaixe do perfil (altura da barra acima da porta).
- Item 92 (resto): "peça encostada sem ligação"; recorte da divisória no 3D.
- Bloco 0: 86 (junções), 87 (furo de topo, depende da loja), 88 (face visível), 89 (junção padrão, depende da loja), 90 (caminho da carga: mão-francesa e travessa na conta).
- Decisões abertas antigas: cor das sombras (perguntar com exemplo grande), ângulo da mão-francesa (da horizontal?), carga da mesa 7 × 30 kg.
- Perguntar à GMAD como contam o "corte" (por passada de serra ou por peça).

### Arquivos tocados
- `fonte/js/tela/3d/pecas-reais.js` — seção do perfil G (U por fora, cava para a frente).
- `fonte/js/regras.js` — `paredePerfil`.
- `fonte/js/nucleo/frentes/perfil-afastamento.js` (novo) — frente com perfil afastada da caixa.
- `fonte/js/nucleo/frentes/gaveta.js` — caixa da gaveta abaixo do encaixe do perfil.
- `fonte/js/nucleo/frentes/giro.js` — puxador sempre dentro da porta.
- `fonte/js/nucleo/ferragens/conferencia-pecas.js` (novo) — conferência 92.
- `fonte/js/nucleo/ferragens/fixacoes.js` — parafusos no mesmo ponto se afastam 30 mm.
- `fonte/js/nucleo/ferragens/fixacao-parede.js` — `usoSuspenso`; sem uso = erro.
- `fonte/js/nucleo/complementos.js` — recorte da divisória interna para a travessa.
- `fonte/js/nucleo/modulo-livre.js` — altura do chão pelo uso.
- `fonte/js/nucleo/gerar-modulo.js` — chama afastamento do perfil e conferência 92.
- `fonte/js/ambiente.js` — módulo suspenso no Ambiente: uso armário e altura pela posição.
- `fonte/js/tela/ciclo.js` — 3D sempre do móvel aberto.
- `fonte/js/tela/paineis/modulo.js` — "— escolha o uso —".
- `fonte/js/tela/paineis/trilho-3d.js`, `fonte/pagina.html` — botão Tela cheia.
- `fonte/js/tela/salvar/nuvem.js` — texto da nuvem no title.
- `fonte/estilos/topo.css` — topo do celular, informação × botão, segmentado, trilho, tela cheia.
- `dados/puxadores.json` (largExterna 20,5), `dados/fixacao-parede.json` (alturaTopo do armário e nicho).
- `testes/casos/conferencias.js` (novo), `testes/casos/celular.js` (alcance do trilho), `testes/casos/tampo.js` (uso mesa 30 kg), `testes/apoio/selecao.js`, `testes/README.md`.
- `docs/plano-mestre.md` (itens 92, 104, 104b, 104c, 105–108), `docs/arquitetura.md`, `docs/plano-execucao.md`, `docs/HISTORICO.md`, esta passagem.

## Passagem — Configurador de Móveis — 12/12/2026 22:55 (atualizada até 13/12 11:40)

### Onde paramos
Itens 80 a 84 publicados; o link do Claude está na **versão 79** (artifact 1797102575-3f1c, último commit 0dd31c8). A conversa terminou com dois defeitos da fixação/furação apontados pelo Nathan e **ainda não corrigidos** (ele pediu "não corrija, só responda"): (1) quando a fixação na parede não passa na conta, o app ainda desenha 2 furos na travessa; (2) os parafusos do 3D/compras não batem com os furos das folhas, e não há conferência automática disso.

### Próximo passo
**Atualizado 13/12 11:40 (v89):** Nathan viu no celular (foto): perfil G "ao contrário" (item 104, esperando ele dizer o lado da cava) e MDF branco cinza no tema escuro — corrigido (item 103: chapas na cor do material). Próximo: corrigir o 104 conforme a resposta; depois Bloco 0, item 86.

**Atualizado 13/12 05:35 (v88):** feitos 98–102 (mesa na altura 750 com 2 mãos-francesas a 50°, só acabamentos branco e Guararapes, modo renderizado simples, ferragens do 3D como a peça real, celular em tela cheia), 3D com endereço reserva e conferência automática da página. Plano mestre reorganizado (fila única; próximo livre 103). Decisões abertas no plano (Bloco 0 antes do Bloco 1? cor das sombras — Nathan disse que o Claude entendeu errado, perguntar de novo com exemplo grande; ângulo da mão-francesa medido da horizontal [Suposição]). Nada visto no celular do Nathan. Próximo: Bloco 0, item 86.

**Atualizado 13/12 03:15:** item 85 feito em grande parte (v80, commits 23f621b/2bec35a): furos de montagem nascem das ligações dos parafusos (uma regra), minifix/cavilha sem parafuso duplicado, parede sem furo quando a conta não fecha, travessa única cortada por vão, conferência automática ("Furação diverge das fixações") e teste `furacao`. Referência `nucleo-armario-misto` atualizada de propósito (lateral com minifix ganhou furo para rodapé/travessa, que continuam parafusados). Nathan pediu (02:55) para não responder a pergunta "que conhecimento técnico nos trava" e sim usá-la: virou `docs/conhecimento-tecnico.md` (regras que o Claude segue + lacunas), CLAUDE.md manda ler, e itens 86–93 no plano. **03:40:** Nathan decidiu 85h = A (furar todas: topo e base entre as laterais ganharam furo) e 85k = A (pé 0 = sempre suspenso, sem mudança). Auditoria ganhou a checagem "entrada coberta" (85l, problemas antigos fora da mesa). **03:50:** item 95 feito (v82): Corte → Conferência; Plano + Desenhos → Materiais (abas MDF, Acabamento, Fita, Furos e fixadores, Puxadores). Item 94: quadro com 3 opções das ferramentas do 3D no celular (https://claude.ai/artifact/SHCRnKCaroufjpd55szTG2), esperando a escolha. Perguntado ao Nathan o que é a aba "Particular". **04:05:** Nathan escolheu B (trilho) e C (Particular = itens fora do catálogo com preço) e pediu topo com cara de app: feitos (v83, itens 94/95/96, teste `celular`). Nada visto no celular do Nathan ainda. **04:30:** item 97 (v84): sombras/raios menores, limpeza de gambiarras (regra 6 em conhecimento-tecnico.md). Mostradas 4 opções de cor de "luz" das sombras (branco atual; fundo 70%, 50%, 30% mais claro) — esperando a escolha. Próximo: aplicar a cor escolhida; depois 85l junto com 86 (tabela de junções; furo nas divisórias — aba Furos mostra 88 furos × 220 parafusos) (tabela de junções) e 90 (parafusos da travessa na conta do móvel suspenso). Nada visto no celular do Nathan.

Texto anterior:
Perguntar ao Nathan, em múltipla escolha, se corrige agora os dois defeitos (item 82 reaberto). Proposta já explicada a ele:
1. Fixação que não passa na conta: não desenhar furo nenhum na travessa (nota "fixação não resolvida") em vez dos 2 furos de marcador — `fonte/js/nucleo/ferragens/fixacao-parede.js`, trecho `if (!ok) {`.
2. Fixações (parafusos do 3D e da lista de compras) nascerem dos furos, como já acontece na parede: hoje `nucleo/ferragens/fixacoes.js` (contato entre peças, 50 mm da ponta, a cada ≤ 250 mm) e `nucleo/ferragens/furacao-laterais.js` (furos de montagem) são duas regras separadas. Com o tampo passante a ligação topo-lateral diverge.
3. Conferência automática (erro no projeto e no teste) quando um parafuso não tem furo ou um furo fica sem parafuso.

### Feito nesta conversa
- Item 80 (v75): Construção → "Tampo" (passante: cobre as laterais e vai rente até a face da frente) e "Frente da gaveta" (sobreposta / embutida, folga 2 mm). Ficam em `construcao` do módulo. Embutida com porta/basculante dá erro. Teste `tampo`.
- Item 81 (v76): Salvar/Abrir do Drive com escolha de nome e pasta (dentro de "Projetos de móveis"), "Nova pasta", versões do mesmo nome numa linha, lembra a última pasta; cópias de hora em hora na pasta "Cópias automáticas". Ao abrir, o nome do projeto vira o nome do arquivo. Teste `drive` (Drive de mentira).
- Item 82 (v77): fixação do móvel suspenso (pés 0, sem rodapé) calculada pela carga — Construção → Fixação na parede (calculada / sem cálculo), Parede (tijolo maciço), Uso (mesa 100 kg na borda, armário 60 kg/m, nicho 30 kg/m) e Carga de uso editável. Dados e fontes em `dados/fixacao-parede.json`; conta em `nucleo/ferragens/fixacao-parede.js`. Teste `fixacao`. Gabinete do formulário fica "sem cálculo" (conversor).
- Itens 83 e 84 (v78, correção v79): folhas A3 refeitas para o vendedor — capa com o móvel montado e a lista de peças (Nº, código, qtd, C × L × E, material, fita, veio); peça desenhada como fica montada; "Onde fica no móvel" (peça em laranja); carimbo sem LOGO/[NOME DA EMPRESA]; quantidade real; fita da lista de corte; sem a marca grande "NÃO FABRICAR" (fica a faixa vermelha). Instrutivo de montagem no fim do PDF com balões, em partes: `fonte/js/montagem/` (explodir, baloes, passos, folha-montagem). v79: a altura de todos os furos volta à coluna "a partir da base". Teste `documentos`.
- Ensinado (sem código): Perfil G em Construção → "Puxador das portas".
- PDF da mesa entregue ao Nathan (`Mesa suspensa - folhas A3.pdf`, gerado fora do app com faixa "ESTUDO — para orçamento, não cortar" e uso "Mesa").

### Decisões tomadas
- Frente embutida: a caixa do móvel vai até a face e a gaveta/corrediça ficam iguais às da sobreposta (sugestão do Claude; mudou o que o plano dizia, Nathan não contestou).
- Fixação na parede: calculada pela carga, padrão por tipo editável, tabela de fabricante, erro que bloqueia liberar, opção "sem cálculo" por conta dele (Nathan, por múltipla escolha). Parede: só tijolo maciço por enquanto (Nathan).
- Uso real da mesa suspensa (Nathan): ninguém senta; no máximo 5 kg em cima e 2 kg de papel na gaveta. Conta do Claude: 3 buchas SX 12 sem margem, 6 com margem para alguém apoiar a mão (~30 kg na borda); Claude recomendou 6. No app: Uso "Mesa" e carga 7 (3 buchas) ou 30 (6 buchas). Nathan ainda não disse qual usa.
- Instrutivo de montagem em partes separadas, sem virar monólito (Nathan).
- Marca grande "NÃO FABRICAR" retirada das folhas; faixa vermelha fica até liberar (Claude, depois da reclamação do Nathan).

### Tentado e descartado
- Escolher 2 a 6 parafusos na parede à mão como solução — descartado pelo Nathan ("não é um valor padrão… de acordo com o peso"); virou o modo "sem cálculo".
- Chumbador químico/bucha maior para a mesa — em tijolo quem limita é o tijolo (SX 8/10/12 = 0,60/0,65/0,70 kN; FIS V M8 0,43–0,71 kN).

### Sem testar / riscos
- Nada disso foi visto no celular do Nathan além da textura Cipres (apareceu) e do tampo passante (deu certo). Testar: Drive (salvar em "Quero ver", nova pasta, abrir), Construção da fixação, PDF das folhas pelo app.
- Com erro no projeto (ex.: fixação "Mesa" com 100 kg) a aba das folhas não gera o PDF — confirmar no app.
- O fator 0,5 do tijolo comum é [Suposição]; teste de arrancamento na obra.
- Peso da mesa (~26 kg) estimado de cabeça nas contas da conversa [Provável]; o app calcula o real.
- O app põe a carga de uso da mesa na borda do tampo; gaveta aberta não entra na conta.
- O texto da faixa no app continua "ESTUDO — não fabricar" (só o PDF entregue dizia "para orçamento").

### Pendências
- Item 82 reaberto: os 3 pontos do Próximo passo.
- Fixação: outras paredes (bloco furado, concreto, drywall), parafusos da travessa nas laterais fora da conta, peso da pedra no gabinete do formulário.
- Folhas: cotas das peças deitadas ficaram mais apertadas (escala 1:5 nas laterais); perspectiva da peça com furos saiu (Claude ofereceu colocar as duas).
- Montagem (item 84): ferragem por passo, um desenho por passo.
- Dados da empresa (nome, logo, cidade) para o carimbo.

### Arquivos tocados
- `fonte/js/nucleo/gerar-modulo.js`, `caixa.js`, `frentes/gaveta.js`, `ferragens/furacao-laterais.js` — tampo passante e frente embutida.
- `fonte/js/nucleo/ferragens/fixacao-parede.js` (novo), `fixacoes.js`, `modulo-livre.js`, `conversores.js`, `dados/fixacao-parede.json` (novo), `dados/biblioteca.json` (buchas fischer SX), `fonte/js/regras.js` — fixação pela carga.
- `fonte/js/tela/salvar/drive.js` (reescrito), `nuvem.js`, `fonte/telas/dialogos.html`, `fonte/estilos/componentes.css` — Drive.
- `fonte/js/folha-peca.js`, `fonte/js/montagem/*.js` (novos), `fonte/js/tela/paineis/loja.js`, `tela/salvar/exportar.js`, `fonte/pagina.html`, `tela/inicio.js` — documentos e montagem.
- `fonte/telas/editor.html`, `fonte/js/tela/paineis/modulo.js`, `tela/3d/cena.js`, `dados/regras.json` (folgaEmbutida).
- Testes novos: `testes/casos/tampo.js`, `drive.js`, `fixacao.js`, `documentos.js`; ajustes em `ambiente.js`, `livres.js`, `testes/apoio/selecao.js`.
- `docs/plano-mestre.md` — itens 80 a 84.

## Passagem — Configurador de Móveis — 12/12/2026 09:55

## Onde paramos
O item 79 (biblioteca de texturas) está publicado na **versão 74** do link do Claude (commits 620ed4c e seguinte; versão do artifact 1797079698-ace7). Primeira textura real: Guararapes Cipres, com a imagem da chapa inteira. Construção ganhou "Material da caixa". A ficha da peça (toque no 3D) ganhou "Material desta peça" e "Veio desta peça". O Nathan ainda não viu a textura no celular: o projeto que ele abriu era o salvo antes, sem Cipres.

## Próximo passo
1. Perguntar ao Nathan, em múltipla escolha, se a textura apareceu (abrindo `mesa-suspensa-cipres.json` ou escolhendo Cipres em Construção). Se não apareceu nem assim, conferir se o celular está com a v74 (fechar e reabrir o link).
2. Fazer o **item 80** (está em `docs/plano-mestre.md`):
   - Tampo passante: o topo cobre as laterais e vai até a frente, rente, sem sobra.
   - Escolha da frente da gaveta: sobreposta (embaixo do tampo) ou embutida (entre as laterais).
   - Nada mais muda: o Nathan pediu "só não mude outras coisas que não estou pedindo".
   - Onde mexer: `fonte/js/nucleo/caixa.js` (peça `topo`, `lateral-esq/dir`), `fonte/js/nucleo/gerar-modulo.js` (yLat1, regiões, `fy1`), `fonte/js/nucleo/frentes/gaveta.js` (frente e caixa da gaveta) e a opção em Construção (`fonte/telas/editor.html` + `tela/paineis/modulo.js`). Pode virar um ajuste do método (`metodoAjustes`), como o `apoio:'pes'` do aéreo.
   - Referência: foto da mesa branca de 2 gavetas, com o tampo passando por cima das laterais e das frentes.

## Feito nesta conversa
- O Nathan pediu para abrir o app: mandei o link do artifact.
- `mesa-suspensa-travessa.json` não abria. O arquivo foi feito à mão em outra conversa, com `versao: 7` e um bloco `suspensao` que o app não conhece; o app recusa formato mais novo. Fiz uma cópia com formato 1 e sem `suspensao`.
- Erro "Gaveta 1: caixa com 0 mm": o método padrao-nathan põe rodapé de 100 mm. Na mesa ficou `metodoAjustes: { apoio:'pes', pes:0, rodapeEncaixe:null }`, como no aéreo. A mesa passou a abrir sem erro.
- Expliquei onde trocar o puxador da gaveta: painel do vão → "Modelo do puxador neste vão".
- Conferi a corrediça da mesa: 13 mm por lado (as fichas de mercado pedem 12,7–12,8), corrediça de 400 com 26 mm de sobra atrás, caixa de 100 mm com 22 mm livres em cima. Recomendei medir o vão real e cortar a gaveta com a menor medida − 25,4. Trocar 13 por 12,7 no app ficou como possível item novo, sem decisão.
- **Item 79**, pedido do Nathan ("vamos começar a nossa biblioteca de texturas"):
  - `dados/texturas.json` (novo): imagem da chapa inteira do Guararapes Cipres (1278 × 1920 px = 1850 × 2750 mm), embutida no HTML.
  - `dados/materiais.json`: `mdf-guararapes-cipres` com fabricante, linha, acabamento, chapa e espessuras.
  - Construção ganhou "Material da caixa" (laterais, base, topo, enchimento). A caixa da gaveta continua branca.
  - Ficha da peça: "Material desta peça" e "Veio desta peça" (automático / comprimento / largura), guardados em `pecasAjuste[id].mat` e `.veio` e listados em Peças ajustadas. O plano de corte segue o veio escolhido.
  - 3D: peça com material que tem textura mostra a imagem na escala da chapa, com o veio na direção da peça. Cada peça começa num ponto diferente da chapa (sorteio fixo pelo id).
  - Teste novo: `testes/casos/materiais.js` (área `materiais`). Teste completo igual à referência; nenhuma referência mudou.
- Arquivos enviados ao Nathan: `mesa-suspensa-cipres.json` (laterais e frente em Cipres, topo branco) e `configurador-offline.html` da v74.

## Decisões tomadas
- Padrão da porta da foto: **Guararapes Cipres**. O Nathan abriu esse produto no navegador depois de eu sugerir Carvalho Nórdico; comparei e bate (bege-acinzentado, veio longo). Decisão do Nathan.
- Textura escolhida "por móvel" (caixa e frentes), com exceção por peça. Decisão do Nathan.
- Na mesa, o tampo fica branco e o Cipres vai nas laterais e na frente da gaveta. Decisão do Nathan.
- Usar a imagem da chapa inteira para não repetir textura. Pedido do Nathan ("cuidado com repetição de textura"). Ele mandou a pasta oficial do Drive da Guararapes.
- Caixa da gaveta fora do "Material da caixa": sugestão do Claude, para não gastar chapa amadeirada por dentro.
- Item 80: tampo **rente** (decisão do Nathan). Ele perguntou se dá para ter as duas opções de frente; respondi que para gaveta é trabalho médio e para porta é grande (fica no item de recobrimento). Ele ainda não escolheu se a escolha sobreposta/embutida entra.

## Tentado e descartado
- Baixar a imagem pelo shell (images.prismic.io): recusado pela rede da nuvem. O print pelo navegador da nuvem deu só 855 px de um recorte, que repetia a cada 600 mm (escala suposta). Foi substituído pela imagem da chapa inteira do Drive.
- O cadastro do site da Guararapes não foi preenchido: precisa dos dados do Nathan.
- A pasta oficial de imagens dos padrões está no Drive (id 1HBLx7Zo3JCH74IeqqxV3cU2gzdZkDAge) e é lida pelo conector Google Drive. **Próximas texturas da Guararapes saem dali.**

## Sem testar / riscos
- O Nathan ainda não viu a textura no celular. Para testar: abrir `mesa-suspensa-cipres.json`, ver o 3D, tocar numa lateral, trocar "Veio desta peça".
- A ficha da peça no celular com os dois campos novos só foi conferida em print da nuvem.
- A imagem da chapa tem 0,7 px/mm: de muito perto fica menos nítida que o recorte antigo.
- A travessa de fixação (escondida atrás) também fica em Cipres. O Nathan pode trocá-la para branco pela ficha.
- A suspensão (travessa na parede, M8, tijolo) do arquivo original não existe no app.

## Pendências
- Item 80: o Nathan confirmar se entra a escolha frente sobreposta/embutida (só gaveta) e fazer.
- Possível item: folga da corrediça 12,7 em vez de 13 (muda todas as gavetas). O Nathan não decidiu.
- Mais padrões (Duratex, Berneck, Arauco), preço por chapa e fita que combina (resto do item "Acabamentos reais").
- 1c-i e conferências antigas (v65–v73) seguem sem resposta do Nathan.
- Do Nathan: dados da empresa, perguntas às lojas, peça de teste, catálogos de gola e cava, arquivos 3D Blum/Hettich.

## Arquivos tocados
- `dados/texturas.json` — novo (imagem do Cipres + escala).
- `dados/materiais.json` — `mdf-guararapes-cipres`.
- `fonte/js/regras.js` — `TEXTURAS`.
- `fonte/js/nucleo/acabamento.js` — material e veio por peça; caixa da gaveta fora do material da caixa.
- `fonte/js/nucleo/ajustes.js` — `mat` e `veio` em `pecasAjuste`.
- `fonte/js/tela/3d/cena.js` — textura, coordenadas em mm, ponto de partida por peça, transparência com Fixações.
- `fonte/js/tela/paineis/ajuste.js`, `fonte/telas/ajuste.html` — campos "Material desta peça" e "Veio desta peça".
- `fonte/js/tela/paineis/modulo.js`, `fonte/telas/editor.html` — "Material da caixa".
- `testes/casos/materiais.js`, `testes/apoio/selecao.js` — área de teste nova.
- `docs/plano-mestre.md` — itens 79 (✅) e 80 (pendente); `docs/PASSAGEM_CONVERSA.md`, `docs/HISTORICO.md`.

## Passagem — Configurador de Móveis — 16/11/2026 00:10

### Onde paramos
O item 29 (puxador por vão) está completo e publicado no link do Claude na **versão 64** (commit 4c16590; passagem em 88861a3). Cada vão pode ter modelo próprio, altura do puxador (em cima/meio/embaixo), "sem puxador · fecho toque" e o botão "Usar este puxador em todos os vãos". Faltam duas pendências curtas antes do bloco 1 (guarda-roupa).

### Próximo passo
1. Perguntar ao Nathan, em múltipla escolha: (a) se a **1c-i** (ajuste por peça) está aprovada; (b) se ele conferiu o item 29 na v64 (celular e PC).
2. Fechar o **0.9**: a skill configurador-moveis carregada em 15/11 já fala de testes por área e de `npm run pagina-publicar` [Provável: a proposta foi salva]. Conferir se falta o "cabeçalho curto em cada arquivo" pedido no 0.9 e marcar ✅ em `docs/plano-execucao.md`.
3. Começar o **item 19** (bloco 1): prateleira de vidro, prateleira "invisível", divisória dupla — `nucleo/conteudos/prateleiras.js`, `divisorias.js`, vidro em `dados/materiais.json`. Pesquisar itens reais antes (suporte de prateleira de vidro, suporte invisível).

### Feito nesta conversa
- Item 29 concluído — era a pendência combinada antes do bloco 1.
  - "Sem puxador · fecho toque": frente sem furo; 1 fecho por porta/gaveta/basculante nas compras; aviso por vão (porta: dobradiça sem amortecedor; gaveta: corrediça com abertura por toque; correr: continua com concha).
  - Altura do puxador por vão (Automática / Em cima / No meio / Embaixo), só em porta de giro com puxador de furo; o puxador nunca sai da porta.
  - "Usar este puxador em todos os vãos": copia modelo e altura; com "padrão do móvel" devolve todos ao padrão.
- Teste novo em `testes/casos/interface.js` (altura, fecho em porta/gaveta/basculante, aviso, usar em todos). Teste completo igual à referência; nenhuma referência mudou.
- Publicado v64; `codigo/configurador-moveis.html` e `claude/plano-mestre.md`, `plano-execucao.md`, `passagem-conversa.md` copiados para o projeto; arquivo sem internet enviado.
- Passagens antigas movidas para `docs/HISTORICO.md` (a passagem agora guarda só a última conversa).

### Decisões tomadas
- Fecho toque como modelo genérico [Suposição], sem marca/código — sugestão do Claude (Nathan não opinou).
- Dobradiça do kit não é trocada sozinha quando há fecho toque; só aviso — sugestão do Claude: falta uma dobradiça sem amortecedor real na biblioteca (Blum combina TIP-ON com CLIP top sem mola).
- Porta de correr ignora o fecho toque e fica com concha, com aviso — sugestão do Claude.
- Gavetas internas (atrás da porta) não seguem o puxador do vão — mantido como já era.

### Tentado e descartado
- Conferência visual com o `configurador.html` normal na nuvem: não abre (bibliotecas da internet bloqueadas). Usar o `configurador-offline.html`.
- Playwright avulso procura um Chromium que não existe; usar `/opt/pw-browsers/chromium-1243/chrome-linux*/chrome` (o `npm run testar` já acha sozinho).

### Sem testar / riscos
- v64 no celular e no PC do Nathan — abrir o link, tocar num vão com porta, trocar a altura (o puxador sobe/desce), escolher fecho toque (puxador some, aviso aparece), "Usar em todos".
- Aparência do fecho no 3D (cilindro pequeno atrás da frente).
- Posição do fecho na gaveta (atrás da traseira, 10 mm) e na porta (no lado do puxador) é simplificada [Suposição].

### Pendências
- 1c-i: aprovação do Nathan.
- 0.9: confirmar skill salva e cabeçalhos dos arquivos.
- Fecho toque real (marca/código) e dobradiça sem amortecedor na biblioteca.
- Do Nathan: dados da empresa para o carimbo; perguntas às lojas; peça de teste; catálogos de gola e cava; texturas Guararapes / arquivos 3D Blum e Hettich.
- Arquivo offline: sugestão de parar de enviar a cada versão continua sem resposta.

### Arquivos tocados
- `fonte/js/nucleo/ferragens/fecho-toque.js` — novo (fecho e avisos).
- `fonte/js/nucleo/arvore.js` — aplica o puxador e a altura do vão.
- `fonte/js/nucleo/frentes/giro.js`, `gaveta.js`, `basculante.js` — sem furo e fecho quando é toque; altura cima/meio/baixo na porta.
- `fonte/js/editor-modulo.js` — `ED.puxadorEmTodos`.
- `fonte/js/tela/paineis/modulo.js`, `fonte/telas/editor.html` — opção, campo de altura e botão.
- `dados/biblioteca.json` — item `fecho-toque`.
- `testes/casos/interface.js` — casos novos.
- `docs/plano-mestre.md`, `docs/plano-execucao.md` — item 29 ✅; `docs/PASSAGEM_CONVERSA.md`, `docs/HISTORICO.md` (novo).

### Atualização 16/11/2026 (mesma conversa)
- Item 19 feito (v65, a762f4f). Defeito de abertura com peça ajustada corrigido (v66, 89a25e0): EIXOS_TELA passou para tela/ajuste-nomes.js; teste novo em reabrir.
- **Próximo passo: item 70 (cubo de navegação no 3D), antecipado pelo Nathan para antes do item 13.** Depois: 13, 25, 30, 14 (ordem do plano mestre).
- Pendente com o Nathan: conferir v66 no celular, aprovar a 1c-i, conferir itens 29 e 19.

### Atualização 17/11/2026 (conversa nova)
- Item 70 (cubo) já estava feito (v67, 16f1396) quando esta conversa começou.
- Item 13 feito (v68): conteúdos novos `nucleo/conteudos/cabideiro.js`, `maleiro.js`, `calceiro.js`; escolhas Cabideiro, Maleiro, Maleiro + cabideiro, Calceiro.
  - Cabideiro: tubo oval 30 × 15 a 55 mm do teto do vão (campo para mudar), 2 suportes laterais, 1 central acima de 1 m; avisos de altura livre (camisa ~1000, longo ~1500) e profundidade (~500).
  - Maleiro: prateleira que fecha o maleiro (altura livre padrão 500, campo); baixa o "teto" (est.yTeto) para o cabideiro ou calceiro abaixo.
  - Calceiro: peça comprada pronta, vai nas compras com a medida do vão; avisos de largura (400–900), profundidade (450) e livre embaixo (600).
  - Biblioteca: tubo-oval-30x15 (metro), suporte-tubo-oval-lateral, suporte-tubo-oval-central, calceiro-deslizante — todos genéricos [Suposição/Provável], sem marca.
  - 3D: tubo oval (cil eixo x). Teste novo em `testes/casos/editor.js`. Nenhuma referência mudou.
- Cabide basculante: passou para o item 20 (bloco 3), decisão do Nathan.
- Nathan ainda não conferiu v65–v68 nem aprovou a 1c-i.
- Próximo: item 25, depois 30, 14.
- Item 74 (pedido novo do Nathan, fora da ordem) feito na v69: esquema dos Espaços preso no alto (`.ed-fixo`, sticky; no celular `.lado` usa overflow:clip para o sticky funcionar), categorias em `fonte/telas/editor.html` (`section.ed-cat[data-cat]`), lógica em `tela/paineis/categorias.js` (localStorage `configurador.categoriasEditor`). O `<details class="ed-mais">` saiu; "Peças ajustadas" abre sozinha quando há peça ajustada. Teste novo em `testes/casos/editor.js`.
- Sem conferir em aparelho de verdade: arrastar com o dedo no celular.
- Item 75 (v70): barra do 3D enxuta — saíram `#selVista` e `#bOrto` (o cubo cuida da vista e do Orto); `#grupoEsquema` (Esquema/3D) virou `.troca-vista` no canto de cima à esquerda do palco; `#bMedir` foi para `#menu3d`, desligado ao abrir. Teste do cubo em `testes/casos/interface.js` ajustado.
- Item 76 (v71): `#alertas` virou título que abre/fecha (`.alertas-topo` + `.alertas-corpo`), fechado por padrão, localStorage `configurador.alertasAbertos`. O selo de status no alto continua mostrando erros/avisos.
- Item 77 (v72, pedido novo do Nathan): topo B. Quadro com as 3 versões: https://claude.ai/artifact/GjA6JpH4zUKc82oPc9t876 (A faixas, B etapas embaixo — escolhida, C cartão).
  - `#etapas` saiu do topo-linha: fixo embaixo (≤900 px) ou coluna à esquerda (`--trilho` 84 px; o body ganhou padding-left). Rótulos longo/curto (`.et-longo`/`.et-curto`).
  - Menu novo `#menuArquivo` (details, mesma lógica do Exportar em `tela/salvar/exportar.js`, MENUS_TOPO). `#btnPadrao` está dentro dele.
  - Ícones por máscara CSS (`.ic .ic-<nome>`), então o JS pode trocar o texto dos botões sem apagar o ícone. Saiu o "☁ " do texto da nuvem (vira ícone).
  - Situação no celular quebra linha (não rola) para o teste do topo continuar valendo.
  - Sem conferir no aparelho: barra de baixo dentro do app do Claude (área segura do iPhone/Android), Salvar no Drive visível só no app.
- Item 78 (v73): `.ed-passo` virou cápsula única (fundo afundado, − e + redondos de 34 px; 30 px no celular); "mm" via `.ed-campo:has(.ed-passo)::after`; `.ed-cat` com padding 6/14/14 e corpo com gap 12.

## Passagem — Configurador de Móveis — 10/11/2026 13:05

## Item 29 concluído — 15/11/2026 (noite)

- **Feito:** no painel do vão, "Modelo do puxador neste vão" ganhou **Sem puxador · fecho toque**; campo novo **Altura do puxador** (Automática / Em cima / No meio / Embaixo, só em porta de giro com puxador de furo); botão **Usar este puxador em todos os vãos** (copia modelo e altura; com "padrão do móvel" devolve todos ao padrão).
- **Fecho toque:** frente sem furo de puxador; 1 "Fecho toque" por porta/gaveta/basculante na lista de compras (`fecho-toque` na biblioteca, genérico [Suposição]); aviso por vão: dobradiça sem amortecedor (porta) ou corrediça com abertura por toque (gaveta). Porta de correr não abre por toque: fica a concha, com aviso. A dobradiça do kit **não** é trocada sozinha (falta uma dobradiça sem amortecedor real na biblioteca).
- **Código:** `nucleo/ferragens/fecho-toque.js` (novo), `nucleo/arvore.js` (aplica o puxador do vão), `frentes/giro.js`, `gaveta.js`, `basculante.js`, `editor-modulo.js` (`ED.puxadorEmTodos`), `tela/paineis/modulo.js`, `telas/editor.html`, `dados/biblioteca.json`. Campos novos no vão: `puxador:'toque'` e `puxadorAltura`; formato continua 1 (campos opcionais).
- **Publicado: versão 64** (id 1794792847-770f), commit 4c16590. Cópia em `codigo/configurador-moveis.html` no projeto.
- **Teste:** completo igual à referência (nenhuma referência mudou); `testes/casos/interface.js` confere altura, fecho em porta/gaveta/basculante, aviso e "usar em todos".
- **Sem verificar na tela real:** celular do Nathan; aparência do fecho no 3D.
- **Próximo:** 0.9 (skill aguardando o Nathan salvar o cartão) e aprovação da 1c-i; depois item 19 (bloco 1).

## Volta ao Claude — 15/11/2026 (publicado)

- **Publicado no link do Claude: versão 63** (id 1794751160-5c61), a partir do commit 6436345. Leva tudo desde a v62: Fase 0 (0.1 a 0.8), "Abre p/ baixo", largura dos espaços das divisórias, pedidos 71 (Sapateira e Botijão separados), 72 (Juntar/Dividir logo abaixo dos Espaços), 73 (fonte Manrope) e o modelo de puxador por vão. Nuvem, downloads e Drive preservados. Formato do projeto continua 1.
- **Conferido no Claude antes de publicar:** código do Codex lido (8fc094b → 01c3e3e); teste completo na nuvem **igual em todos os casos**. O teste `testes/casos/interface.js` falhava só aqui por esperar 1,2 s fixo pela animação (sem placa de vídeo os quadros demoram); passou a esperar a porta chegar (até 15 s). Programa não mudou.
- **Como publicar daqui em diante:** `npm run pagina-publicar` gera `.publicar/index.html` (página completa); publicar esse arquivo. Ver CLAUDE.md.
- **Sem verificar na tela real:** a versão 63 aberta pelo Nathan (PC e celular); fonte Manrope dentro do artifact; animações da parede B.
- **Próximo:** fechar o 0.9 (skill do Claude: proposta de atualização feita em 15/11, aguardando o Nathan salvar) e o **item 29** (falta: "usar em todos os vãos", altura do puxador em cima/meio/embaixo, "sem puxador / fecho toque"). Depois itens 19, 13, 30, 25, 14 (bloco 1). Aprovação da 1c-i continua pendente.

## Nota de custo (15/11/2026 11:04)

- Nathan avisou que uma única mensagem gastou ~40% da sessão. Causa provável: conversa longa (cada resposta reenvia todo o histórico + prompt grande) e leitura de diffs/saídas de teste inteiras. [Suposição: sem medição de uso registrada.]
- **Para a próxima conversa:** um passo do plano por conversa; não ler o repositório inteiro; ler diffs só do que mudou; rodar testes com saída resumida (`npm run testar 2>&1 | tail -5`) e abrir o log só se falhar.
- Nada de código mudou depois do commit 1368b73. v63 publicada. Próximo: item 29 (três opções do puxador); skill do 0.9 ainda aguarda o Nathan salvar o cartão.

## Pedido 73 — fonte escolhida (11/11/2026)

Nathan escolheu a opção 2 dos três protótipos: Manrope nas letras e nos números. Aplicada nas variáveis do tema e embutida em fonte/fontes/manrope.css, com licença SIL OFL preservada, para funcionar também sem internet. Números de medidas usam alinhamento tabular. HTML normal e offline regenerados.

A skill configurador-moveis agora está disponível em C:/Users/NATHAN.OLIVEIRA/.codex/skills/configurador-moveis/SKILL.md; foi lida. Seu roteiro é da nuvem do Claude, mas esta sessão já tem autorização para trabalhar na cópia local/offline. Não publicar. As dez mudanças autorizadas continuam pendentes conforme o registro abaixo; não declarar o lote concluído.


## Lote autorizado por Nathan — 11/11/2026

Nathan autorizou as próximas dez mudanças listadas na conversa. Não pedir autorização novamente para esse escopo; seguir a ordem do plano. Este registro não declara o lote inteiro concluído.

- 0.8: corrigido o caminho de seleção ao dividir, cabeçalho responsivo e movimento de correr/basculantes da parede B (incluindo abertura para baixo). Não muda peças, listas nem compras.
- 0.9: arquitetura, CLAUDE.md e AGENTS.md atualizados para os caminhos atuais. Skill externa do Claude não está no repositório; foi solicitado a Nathan onde encontrá-la. Etapa ainda não concluída.
- Item 29 parcialmente implementado: modelo de puxador por vão, com opção de herdar o padrão do móvel. A escolha fica no nó do vão e é copiada ao dividir, preservada no JSON e afeta apenas suas frentes/conteúdos. Restam as opções mais amplas do plano: aplicar a todos, altura e sem puxador/fecho toque.
- Testes de regressão em testes/casos/interface.js: cabeçalho em 320/375/768 px, correr e basculantes na parede B, escolha independente de puxador e retorno ao padrão. editor.js verifica a seleção logo após dividir.
- Próximos após fechar 0.9 e 29: item 19 (prateleiras/dupla divisória), 13 (cabideiro/maleiro/calceiro), 30 (gavetas), 25 (recobrimentos), 14 (modelos), 7 (pontos), 17 (limites). Não iniciados. Aprovação da 1c-i continua registrada como pendência de conferência do Nathan, não como teste de software.
- Não publicar; Nathan publica pelo Claude. Nunca atualizar referências sem perguntar.


## Fase 0.7 — concluída em 11/11/2026

- Testes separados em dez áreas em testes/casos/. Comando completo preservado; filtros como npm run testar -- editor ou gabinete conferem só a área escolhida e avisam que a conferência é parcial. --listar mostra as opções. Guarda-roupa ainda não possui casos próprios.
- Mesmas entradas e verificações; cada área abre um contexto independente. Ambiente mantém juntos os cenários encadeados. Referência ausente causa falha, sem criar padrão automaticamente. Nenhuma referência alterada.
- Validação: npm run testar terminou com **Todos os casos iguais à referência.**, saída 0; filtro gabinete passou com quatro casos; cinco testes da seleção passaram. Logs locais: .ferramentas-codex/testar-07.log e testar-07-filtro.log.
- Inclui o pedido 72 pendente: Espaços → Juntar com o vizinho → Dividir em mais espaços → campos do vão. HTML normal e offline regenerados e conferidos na suíte completa.
- **Onde parou:** 0.7 concluído na branch codex/fase-0-7, baseada em codex/conteudos-separados (PR #3).
- **Próximo:** 0.8 — barra superior no celular, manter o vão escolhido ao dividir e animação das frentes de correr/basculante na parede B. Não iniciado. Não publicar; Nathan publica pelo Claude.


## Pedido 72 — juntar perto dos espaços (11/11/2026)

- A ordem solicitada por Nathan é: Espaços → Juntar com o vizinho → Dividir em mais espaços → campos do vão. Mesmas ações e critérios para mostrar os vizinhos; apenas os blocos do template mudaram de posição.
- Validação: `npm run testar` terminou com **Todos os casos iguais à referência.**, saída 0, incluindo juntar espaços pela tela. Referências intactas. Log local: `.ferramentas-codex/testar-juntar.log`. Esta alteração está no arquivo local; ainda não foi acrescentada ao PR #3.
- Ajuste posterior: dividir foi movido para abaixo de juntar; montagem normal/offline e ordem do template conferidas. A suíte completa acima refere-se à mudança anterior de juntar. Próximo passo da Fase 0 continua sendo 0.7; não iniciado. Publicação continua com Nathan pelo Claude.

## Pedido 71 — conteúdos separados no editor (11/11/2026)

- Nathan pediu e confirmou três opções separadas: **Vassoura e aspirador**, **Sapateira** e **Botijão**, retirando os botões dos conjuntos. Aplicado ao editor do Móvel livre e ao módulo aberto dentro do Ambiente.
- Sapateira independente ocupa o vão sem reservar 1,2 m para vassouras; altura dos níveis e quantidade são ajustáveis, com máximo automático. Botijão usa seu conteúdo existente, com tampo e verificações de ventilação, sem acrescentar gavetas.
- Projetos antigos não são convertidos nem perdem conteúdo: os conjuntos continuam reconhecidos, com campos de edição e aviso de que uma nova escolha substitui o conjunto. Eles não aparecem como botões para novas escolhas. Os formulários legados e os modelos existentes conservam os resultados anteriores.
- Conteúdo novo registrado em `nucleo/conteudos/sapateira.js`; o núcleo não ganhou ramificação por tipo. Novas peças usam o papel de prateleira já existente.
- `npm run testar`: **Todos os casos iguais à referência.** Nenhuma referência atualizada. HTML normal e offline regenerados. Log: `.ferramentas-codex/testar-separados.log`.
- **Onde parou:** pedido 71 implementado na branch `codex/conteudos-separados`, baseada no 0.6 (PR #2). **Próximo passo do plano: 0.7**, não iniciado. Não publicar; Nathan publica pelo Claude.

## Fase 0.6 — concluída em 11/11/2026

- Gabinete e Armário de formulário agora convertem os parâmetros em módulo e geram todas as peças por gerarModuloV3. fonte/js/geradores.js foi removido.
- fonte/js/formularios/ conserva validações, mensagens, identificação/ordem, instruções de montagem, medidas da tela e listas de compras. Não gera geometria. Sapateira e cálculo de fixações foram movidos sem alteração para seus assuntos no núcleo.
- Contrato opcional do núcleo conserva fundo inteiro, dobradiças por altura, furação em medidas inválidas e tratamento anterior do puxador de perfil nos formulários. O Móvel livre e o Ambiente continuam com suas regras atuais. A ventilação do formulário mantém a regra do primeiro botijão no último vão.
- **Validação:** npm run testar, com npm portátil e Chromium 151 no Windows: **“Todos os casos iguais à referência.”**, saída 0. Inclui referências dos dez formulários, editor, ambiente, desenhos/PDF, exportações, versão sem internet e reabertura de projetos guardados.
- Conferência adicional local comparou os resultados completos dos geradores antigos com os adaptadores: casos de referência, limites individuais, entradas inválidas e 180 combinações de parâmetros, incluindo os seis puxadores. Nenhuma diferença além de arredondamento numérico menor que 1e-8. Os scripts de auditoria ficam em .ferramentas-codex/; não são parte do aplicativo.
- Testes existentes, referências, dados e dependências intactos. HTML normal e offline regenerados pelos comandos de montagem. Log final: .ferramentas-codex/testar-06-final.log.
- **Onde parou:** 0.6 implementado e conferido na branch codex/fase-0-6, baseada em c58936f. O PR desta etapa depende do PR #1 (organização dos documentos e conferência do 0.5), que ainda estava aberto durante o trabalho.
- **Próximo:** 0.7 — separar testes por área e acrescentar execução rápida por área; a suíte completa continua obrigatória antes de gravar. Etapa 0.7 não iniciada.
- **Não publicar; o Nathan publica pelo Claude.** O diagnóstico anterior e a solução estão em docs/diagnostico-fase-0-6.md.

## Conferência no Codex — 11/11/2026

- Base consultada: `main` em `d00bb96` (documentos enviados pelo Nathan recebidos). O passo **0.5 já está implementado** no commit `b22df6b`, posterior ao `06f39bc` informado no pedido. Não foi refeito nem houve mudança no comportamento do programa nesta conferência.
- Conferido no código: escolhas, rótulos e ordem do editor vêm do registro; cada frente/conteúdo declara sua aplicação; reconhecimento do conteúdo e desenhos do painel B consultam esse registro; modelos da tela ficam em `fonte/telas/`.
- Criado `AGENTS.md` a partir de `CLAUDE.md`, com referências em `docs/` e a instrução: **não publicar; o Nathan publica pelo Claude**.
- Os planos enviados pelo Nathan foram lidos e organizados: `planomestre.md` → `docs/plano-mestre.md`, `planoexecucao.md` → `docs/plano-execucao.md`, `arquitetura.md` → `docs/arquitetura.md`, `planoreestruturacao.md` → `docs/plano-reestruturacao.md`. O 0.5 foi marcado como implementado no commit existente `b22df6b`, com teste completo igual no Codex em 11/11/2026.
- **Validação:** `npm run testar` terminou com **“Todos os casos iguais à referência.”**, código de saída 0, em 11/11/2026, usando Chromium 151.0.7922.34 no Windows. Nenhuma referência ou dependência do projeto foi alterada. Ferramentas portáteis foram preparadas em `.ferramentas-codex/` após autorização do Nathan; essa pasta está ignorada pelo Git.
- **Compatibilidade dos testes:** a primeira execução, com Chromium 130.0.6723.31, falhou no caso PEÇAS LIVRES PELA TELA (1b), com erros de `replaceChildren` durante a troca de foco. A mesma suíte passou integralmente com Chromium 151, sem mudar o aplicativo ou as verificações. O mecanismo de busca de navegador alternativo em `testes/rodar.js` passou a reconhecer também `chrome-win64/chrome.exe` e `chrome-win/chrome.exe`; os caminhos Linux continuam disponíveis. A falha no navegador antigo não foi corrigida no aplicativo.
- **Como repetir neste ambiente (PowerShell):** definir `$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $PWD '.ferramentas-codex/navegadores-atuais'` e executar `node .ferramentas-codex/package/bin/npm-cli.js run testar` (o comando npm portátil). Log local: `.ferramentas-codex/testar-atual.log`.
- **Onde parou:** 0.5 conferido, documentos organizados e teste completo aprovado; alterações preparadas para revisão em PR. Nenhuma publicação ou mudança de comportamento do configurador.
- **Próximo passo do plano:** 0.6 — formulários do Gabinete e do Armário montados pelo núcleo, retirando o gerador antigo somente se os testes continuarem iguais. Não iniciado nesta solicitação. Revisar o PR desta conferência antes de continuar. **Não publicar; o Nathan publica pelo Claude.**


## Onde paramos
- **Plano mestre aprovado:** `claude/plano-mestre.md` no projeto. É a revisão completa do programa contra o mercado (Mozaik, Promob, DinaBox, Polyboard, Cabinet Vision…), com 70 itens por área e blocos em ordem.
  - O Nathan: "isso é o que vamos seguir de agora em diante, esse documento é muito importante".
  - Render fica no Blender, fora do plano.
- **Plano de execução aprovado:** `claude/plano-execucao.md` diz onde cada função mora no código, o custo de cada item (P/M/G/GG), as regras de cada tipo de arquivo e a **Fase 0**.
- O programa publicado está no **artifact v62** (commit 72a9191). O último commit é 3dc1374 (só documentos).

## Atualização — 10/11/2026 14:10 (Fase 0 em andamento)
- **Feito:** 0.1 (montador: `@inclui-pasta` e `dados/<nome>/*.json`, commit 3aa04c6) · 0.2 (número do formato + conversor; nuvem guarda o original antes de gravar convertido; teste FORMATO DO PROJETO, commit 8b0fe6a) · 0.3a (núcleo dividido em `fonte/js/nucleo/`, só mudança de lugar, commit 6e9a4a9) · 0.3b parte 1 (registro: `nucleo/registro.js`, `nucleo/frentes/*.js`, `nucleo/conteudos/*.js`; o `vao()` do gerador só consulta o registro).
- **Teste completo igual em todos os passos.** Nada publicado: artifact continua na v62 (o Nathan escolheu publicar uma vez depois do 0.4).
- **0.3b parte 2 feita:** `porta` (frentes/giro.js), `portasCorrer`, `basculante`, `gavetaExterna` (frentes/), `prateleira` e `gavetasInternas` (conteudos/) saíram do gerador; recebem tudo pelo `ctx` (lista no fim do roteiro, antes de `percorrer`). O gerador ficou com 294 linhas (era 562). Teste igual.
- **0.3c feita (0.3 concluído):** `gerar-modulo.js` virou só o roteiro (84 linhas): monta o `ctx` com as medidas, chama `fazerCaixa` (nucleo/caixa.js), `percorrerArvore`/`vaoDaArvore` (nucleo/arvore.js), `fazerFundoSobreposto` (nucleo/fundo.js), `fazerComplementos` (nucleo/complementos.js: fixação, ventilação, pés, enchimento, tampo), ajuste por peça, `fazerFuracao` (nucleo/ferragens/furacao-laterais.js), `avisarTransporte` (nucleo/validacoes.js), acabamento, volumes e colisão de portas. Teste igual.
- **0.4 feito:** `tela.js` dividido em `fonte/js/tela/` (estado, formulario, ciclo, inicio; `3d/` cena, cotas, camera, selecao, medir, clique; `paineis/` barra-abas, arvore-pecas, listas + os antigos tela-modulo/ambiente/ajuste/loja/orcamento/revisao, painel-b e miniatura; `salvar/` exportar, abrir, drive, nuvem, eventos-projeto). Mesma ordem de antes no pagina.html (os trechos dependem da ordem). Teste igual.
- **0.5 feito:** escolhas do painel do vão registradas (`registrarEscolha` em nucleo/registro.js; cada frente/conteúdo declara rótulo, ordem, desenho, `aplicar(no, m)` e, no conteúdo, `reconhece(no)` + prioridade). `FRENTES_EDITOR`/`CONTEUDOS_EDITOR`, `ED.definirFrente/definirConteudo/tipoConteudo` e os desenhos do painel B vêm do registro. Modelos `<template>` em `fonte/telas/` (editor, ambiente, ajuste, dialogos). Listas e desenhos conferidos iguais aos de antes; teste igual.
- **Pedidos do Nathan fora da Fase 0 (10/11 noite), feitos:** (1) frente **"Abre p/ baixo"** (`nucleo/frentes/basculante-baixo.js`; `fazerBasculante` ganhou `sentido`, com dobradiças embaixo, pistão a gás inverso, puxador/perfil em cima, giro no 3D com `mov.sentido`); 5 pistões inversos na biblioteca (100 N visto à venda, Zamar; 60/80/120/140 N [Suposição]) — parte do item 29. (2) **Largura de cada espaço nas "Divisórias em pé"** (`ct.larguras`, campo por espaço no painel; vazio = automático) — parte do item 19. Referência atualizada com aprovação do Nathan (só ganhou os 2 resultados novos do caso nucleo-armario-misto).
- **Publicação pendente:** o link do Claude está na v62. A publicação exige ler a versão publicada inteira (12 mil linhas): fazer numa conversa nova, primeira coisa.
- **Próximo:** 0.6 — o formulário do Gabinete e do Armário monta o módulo pelo núcleo e `geradores.js` sai, só se o teste der igual (aprovado pelo Nathan). Depois 0.7 → 0.9.
- **Entra no 0.8 (decisão do Nathan):** abrir um .json com o mesmo nome de um projeto da nuvem grava por cima da nuvem sem cópia (risco que já existia).
- **Codex:** o Nathan pode continuar no Codex quando o limite do Claude acabar. Instruções num Claude Doc ("Continuar o Configurador no Codex"). Decisão: a pasta `docs/` do repositório vira a fonte oficial dos documentos (o Nathan copia os do projeto à mão); o Codex cria o `AGENTS.md` a partir do `CLAUDE.md`.

## Próximo passo (de 10/11 13:05, já cumprido até o 0.3b parte 1)
1. Ler `claude/plano-mestre.md` e `claude/plano-execucao.md`.
2. **Começar a Fase 0, passo 0.1** (montador inclui pasta inteira e junta `dados/biblioteca/*.json`).
   - Depois seguir 0.2 → 0.9, um passo por vez, com teste igual a cada passo e sem mudar nada que o Nathan veja.
   - Exceção: o 0.8 corrige 3 defeitos e deve ser explicado ao Nathan.
   - O 0.2 (versão do formato + conversor) **nunca** sobrescreve projeto salvo na nuvem, no Drive ou em .json.
3. Depois da Fase 0:
   - perguntar em múltipla escolha se a **1c-i** está aprovada;
   - fazer o **item 29** (puxador por vão);
   - fazer o **bloco 1, guarda-roupa** (itens 19, 13, 30, 25, 14), que fecha com um guarda-roupa real saindo completo.

## Feito nesta conversa (09–10/11)
- **Desenhos e barra de cima:**
  - folhas A3 (padrão FreeCAD);
  - Medidas em primeiro;
  - menu Exportar na barra de cima;
  - botão direito / toque longo no 3D.
- **Painel do móvel:**
  - mini desenho dos espaços; miniaturas das peças; painel visual B;
  - largura e altura de cada vão;
  - juntar com qualquer vizinho;
  - divisórias em pé.
- **Puxadores e portas:**
  - "Puxador" com posição;
  - Perfil G nas 4 bordas e em correr/basculante;
  - portas que não se atravessam;
  - correr e basculante animados;
  - correr "libera o lado".
- **Salvar:** aviso "Não salvo"; nuvem automática (Meus projetos + cópia de hora em hora no Drive).
- **Correção (v62):** cópia velha de um aparelho nunca sobrescreve a nuvem; aviso "Sem nuvem" no arquivo aberto fora do Claude. Motivo: o Nathan achou que tinha perdido tudo, mas o trabalho estava na nuvem (11:13).
- **Plano mestre:** revisão completa de recursos de mercado. O manual do DinaBox foi a fonte nova mais útil. A conferência no programa foi feita pelos dados e pela busca no código.
- **Plano de execução:** estrutura de pastas alvo, regras de registro, Fase 0 em 9 passos, os 70 itens com arquivo e custo, e 35–45 conversas estimadas [Suposição].
- **Documentos atualizados:**
  - `plano-reestruturacao.md`;
  - `proximas-alteracoes-tela.md` (encerrada);
  - `CLAUDE.md` (aponta para os dois planos).

## Decisões tomadas
- Plano mestre como guia daqui em diante; render no Blender — Nathan.
- Ordem dos blocos — sugestão do Claude, aceita pelo Nathan ao aprovar o documento:
  1. guarda-roupa;
  2. cozinha (2a dentro do módulo, 2b forma do ambiente);
  3. frentes;
  4. acabamentos;
  5. documentos;
  6. obra/montagem;
  7. comercial;
  8. loja;
  9. avançados.
- **Fase 0 antes do bloco 1** — Nathan (opção recomendada).
- **0.6 aprovado:** formulários do Gabinete e do Armário passam a montar pelo núcleo e o gerador antigo sai, se o teste der igual — Nathan.
- Nuvem do próprio app para salvar sozinho; Drive como cópia — Nathan ("2c").
- Painel visual B — Nathan.

## Tentado e descartado
- Abrir o site do Gabster para a pesquisa: o site bloqueou a leitura. Ficou só a descrição geral.
- Publicar versões enquanto o Nathan editava: causou a perda de 09/11. Agora a nuvem salva sozinha, mas continua valendo pedir para salvar antes de publicar.

## Sem testar / riscos
- **No celular de verdade:** toque longo, toque na miniatura, nuvem. Para testar: abrir pelo link no celular, mudar uma medida, esperar 5 s e abrir no PC.
- **Botão Salvar no Drive** dentro do app do Claude.
- **Perfil G:** desconto de 20 mm suposto; conferir na peça.
- **Juntar vãos de colunas diferentes:** sem caso no teste automático.
- **Conferência de recursos do plano mestre:** feita pela busca no código, não usando cada função; algo pode ter escapado [Provável].
- **Fase 0:** mexe em quase todos os arquivos. A garantia é o teste completo igual a cada passo.

## Pendências
- **Arquivo offline:** sugeri parar de enviá-lo a cada versão (confunde, porque não tem nuvem). Sem resposta.
- **Do Nathan:**
  - dados da empresa para o carimbo;
  - perguntas às lojas;
  - peça de teste;
  - catálogos de gola e cava;
  - texturas Guararapes / arquivos 3D Blum e Hettich.
- 1c-i: aprovação.

## Arquivos tocados
- **Repositório:**
  - `fonte/js`: tela, nucleo, editor-modulo, tela-modulo, painel-b (novo), miniatura (novo), regras, ambiente;
  - `fonte/pagina.html` e os CSS;
  - `dados/puxadores.json`, `dados/biblioteca.json`;
  - `CLAUDE.md`, esta passagem.
- **Projeto:**
  - novos `claude/plano-mestre.md` e `claude/plano-execucao.md`;
  - `claude/lacunas-especificacao.md` apagado (substituído);
  - `claude/plano-reestruturacao.md`, `claude/proximas-alteracoes-tela.md` e `claude/biblioteca.md` atualizados;
  - `codigo/configurador-moveis.html` (v62).
- **Artifact:** v49 → v62.

Validação do pedido 73 e das alterações locais anteriores: npm run testar terminou com Todos os casos iguais à referência., saída 0 (log .ferramentas-codex/testar-manrope.log). Fonte Manrope carregada com rede bloqueada, zero pedidos externos; interface conferida em 320/375/768 px. Referências intactas.
