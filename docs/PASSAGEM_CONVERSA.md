# Passagem — Configurador de Móveis — 13/12/2026 21:40

## Onde paramos
Link do Claude na **versão 96** (artifact 1797208419-465e, último commit 8dfd500). Feitos hoje à tarde/noite: perfil G como a peça real (104, 104b, 104c), conferência automática de peças e furos no núcleo (92), uso do móvel suspenso decidindo altura e carga (105), tela do Montar no celular revista (106), 3D sempre do móvel aberto (107) e botão Tela cheia (108). Todos os testes iguais à referência; nenhuma referência atualizada hoje à noite.

## Próximo passo
1. Bloco 0: **87** (furo de topo e furo das cavilhas; depende da peça de teste da loja) ou **88** (face visível). Perguntar ao Nathan qual (múltipla escolha).

## Atualização 14/12 12:40 — item 114 (causa do "sempre diminuem")
- O Nathan via 2 parafusos porque 3 caminhos ignoravam o mínimo: sem uso (erro → ficavam os 2 do complementos), manual sem número (2 por vão), NÃO SEGURA (0 furos, decisão antiga 85c). Agora todos passam por `distribuirParafusosParede`. Formulário do gabinete suspenso também (3 → 5).
- "2 fileiras" sozinho já põe a travessa na altura toda (complementos.js).

## Atualização 14/12 10:50 — itens 112 e 113
- O erro da mesa é a fixação na parede (uso mesa, 100 kg → NÃO SEGURA; a mão-francesa não entra na conta, item 90). Nathan pediu: 6 parafusos em 2 fileiras, 4 nas pontas a 40 mm da borda + 2 no meio, travessa na altura toda por dentro, SÓ nesta mesa. Feito como opção do móvel (Construção › Fileiras de parafusos / Travessa de fixação); ele precisa escolher na mesa: Fixação "Sem cálculo", Parafusos 6, Fileiras 2, Travessa altura toda.
- 113: Conferência lista cada erro e aviso por extenso.
- A loja não fura: furação manual na oficina (marcar "A loja só corta" na Conferência).

## Atualização 14/12 00:45 — itens 110 e 111 (v99, commit 859b63c)
- 110 (pedido do Nathan: "4 parafusos não são suficientes" na frente da gaveta): regra da tabela de junções → 4,0 × 30 + cola, grade u passo 250 / v passo 300. Gaveta estreita continua com 4; o Nathan pode pedir passo menor.
- 111 (Nathan: "já pedi umas 5 vezes… pelo menos 5 parafusos na parede"): `minimoParafusos: 5` em dados/fixacao-parede.json, SÓ para móvel suspenso (Nathan corrigiu em 14/12 08:15: "estamos colocando a mais por ser um móvel suspenso"); `distribuirParafusosParede` usada pelo calculado e pelo manual. Móvel no chão: 2 por travessa (3 no gabinete), como antes. Empate → bucha mais forte. Armário de 1 vão (travessa 464) só comporta 4 com espaçamento 100: aviso. NUNCA baixar desse mínimo sem o Nathan pedir.

## Atualização 14/12 00:05 — item 86 (v98, commit a0b3404)
- Fila reordenada pelo Nathan: Bloco 0 → item 35 → Blocos 5, 3, 4, 7 → 2b, 6, 8, 9; Blocos 1 e 2a fora do plano.
- 86: `dados/juncoes.json` (regras por contato e função + ordem de montagem); `fixacoes.js` lê a tabela (`regraJuncao`, `chaveMontagem`, `antesDe`); só a troca deu referência idêntica (conferido antes do resto).
- Entrada tapada por peça montada antes: anda pela linha de 10 em 10 mm; sem lugar, vira cavilha 8 × 30 [Suposição] (`noLugarDe`). Caso real: duas travessas de fixação dos dois lados da divisória.
- Fundo da gaveta: 3,5 × 25 a cada 150 (era 4 × 50) [Suposição].
- Furo de montagem em toda peça atravessada; folha ↔ 3D por `pontoNaFolha`/`pontoDaFolha` (regras.js, pela ORIENTACAO do Inventor). Conferência, auditoria e teste `conferencias` usam as mesmas funções.
- Auditoria (`node ferramentas/auditoria-fixacoes.js`): sem ENTRADA COBERTA; resta PARAFUSO SEM FURO só no formulário Armário (sem furação nenhuma) e PONTA FORA de bucha/pino (esperado).
- Referência atualizada com explicação ao Nathan.

## Atualização 13/12 22:30 — item 109 (v97, commit 53ea287)
- Nathan respondeu: itens GMAD como opção e padrão, com preço gravado no programa; MDF branco comum na biblioteca.
- Corrediça escolhida por móvel (Construção › Corrediça das gavetas), padrão `R.corredicaPadrao` = GMAD TT H35 Light (trilho 35 mm). Regra única em `regras.js` (`corredicaDe`, `trilhoCorredica`, `opcoesCorredica`); formulários usam o padrão.
- Preço padrão no item da biblioteca (`preco: {valor, fonte}`, `precoPadrao`); o digitado na lista de compras prevalece; o padrão aparece apagado no campo e com a fonte na observação.
- Perfil G: a opção 6 agora é o GMAD Light PGM002; o DMA virou a opção 7. Projeto já salvo com perfil continua com o DMA até o Nathan trocar o puxador.
- Referência atualizada (trilho 45 → 35 e nome da corrediça nos formulários), explicado ao Nathan antes.

## Feito nesta conversa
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

## Decisões tomadas
- Perfil G abre para a frente, como na vida real (Nathan).
- Seguir o plano até finalizar (Nathan: "Faça as próximas alterações do plano até finalizar"); começou pelo 92 por sugestão do Claude aceita ("Próxima alteração").
- "Não fabricar" na mesma linha da situação (Nathan).
- Uso do móvel suspenso sem padrão escondido: vira erro até escolher (Claude; Nathan não comentou).
- Tela cheia pelo botão no trilho (Claude, atendendo "onde está o modo tela cheia?").

## Tentado e descartado
- Primeira versão do perfil G com as paredes do U dentro da espessura do MDF e encostado na caixa — atravessava a madeira; corrigido em duas rodadas (104b, 104c). Lição: conferir sobreposição com o resto do móvel antes de publicar (agora é o teste `conferencias`).
- Pesquisa da profundidade do encaixe do perfil G: nenhum fabricante (DMA, Rometal, DMT) publica; um marceneiro desconta a altura inteira do perfil (35). Continua [Suposição] 10 mm de encaixe / 20 mm de desconto.

## Sem testar / riscos
- O projeto da mesa do Nathan (no aparelho dele) está sem "Uso do móvel": dá erro e fica no chão até ele escolher **Mesa** (Construção › Uso do móvel). Com Mesa e carga padrão 100 kg a fixação dá "NÃO SEGURA" (a mão-francesa não entra na conta — item 90); carga 7 ou 30 kg ainda é decisão aberta.
- Corrediça: o orçamento tem 45 cm, mas a caixa da mesa tem 426 mm e o programa pede 40 cm — avisado ao Nathan.
- Perfil da GMAD (Light, sem espiga) pode ter encaixe diferente do DMA da biblioteca; desconto de 20 mm na frente não confirmado — medir na barra antes de cortar.
- Recorte da divisória interna para a travessa aparece na folha, não no 3D.
- Tela cheia pede ao navegador; dentro do app do Claude pode ser recusada (a página esconde o resto mesmo assim). Não testado no app do Claude, só em navegador 390 × 844.
- Tema escuro das mudanças de tela (106, 108) não conferido em print; só o claro.
- Altura padrão do aéreo (2,10 m) e do nicho (1,60 m) são [Suposição].

## Pendências
- Resposta do Nathan: cadastrar preços GMAD e trocar perfil/corrediça na biblioteca.
- Medida real do encaixe do perfil (altura da barra acima da porta).
- Item 92 (resto): "peça encostada sem ligação"; recorte da divisória no 3D.
- Bloco 0: 86 (junções), 87 (furo de topo, depende da loja), 88 (face visível), 89 (junção padrão, depende da loja), 90 (caminho da carga: mão-francesa e travessa na conta).
- Decisões abertas antigas: cor das sombras (perguntar com exemplo grande), ângulo da mão-francesa (da horizontal?), carga da mesa 7 × 30 kg.
- Perguntar à GMAD como contam o "corte" (por passada de serra ou por peça).

## Arquivos tocados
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
