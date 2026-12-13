# Passagem — Configurador de Móveis — 12/12/2026 22:55

## Onde paramos
Itens 80 a 84 publicados; o link do Claude está na **versão 79** (artifact 1797102575-3f1c, último commit 0dd31c8). A conversa terminou com dois defeitos da fixação/furação apontados pelo Nathan e **ainda não corrigidos** (ele pediu "não corrija, só responda"): (1) quando a fixação na parede não passa na conta, o app ainda desenha 2 furos na travessa; (2) os parafusos do 3D/compras não batem com os furos das folhas, e não há conferência automática disso.

## Próximo passo
**Atualizado 13/12 11:40 (v89):** Nathan viu no celular (foto): perfil G "ao contrário" (item 104, esperando ele dizer o lado da cava) e MDF branco cinza no tema escuro — corrigido (item 103: chapas na cor do material). Próximo: corrigir o 104 conforme a resposta; depois Bloco 0, item 86.

**Atualizado 13/12 05:35 (v88):** feitos 98–102 (mesa na altura 750 com 2 mãos-francesas a 50°, só acabamentos branco e Guararapes, modo renderizado simples, ferragens do 3D como a peça real, celular em tela cheia), 3D com endereço reserva e conferência automática da página. Plano mestre reorganizado (fila única; próximo livre 103). Decisões abertas no plano (Bloco 0 antes do Bloco 1? cor das sombras — Nathan disse que o Claude entendeu errado, perguntar de novo com exemplo grande; ângulo da mão-francesa medido da horizontal [Suposição]). Nada visto no celular do Nathan. Próximo: Bloco 0, item 86.

**Atualizado 13/12 03:15:** item 85 feito em grande parte (v80, commits 23f621b/2bec35a): furos de montagem nascem das ligações dos parafusos (uma regra), minifix/cavilha sem parafuso duplicado, parede sem furo quando a conta não fecha, travessa única cortada por vão, conferência automática ("Furação diverge das fixações") e teste `furacao`. Referência `nucleo-armario-misto` atualizada de propósito (lateral com minifix ganhou furo para rodapé/travessa, que continuam parafusados). Nathan pediu (02:55) para não responder a pergunta "que conhecimento técnico nos trava" e sim usá-la: virou `docs/conhecimento-tecnico.md` (regras que o Claude segue + lacunas), CLAUDE.md manda ler, e itens 86–93 no plano. **03:40:** Nathan decidiu 85h = A (furar todas: topo e base entre as laterais ganharam furo) e 85k = A (pé 0 = sempre suspenso, sem mudança). Auditoria ganhou a checagem "entrada coberta" (85l, problemas antigos fora da mesa). **03:50:** item 95 feito (v82): Corte → Conferência; Plano + Desenhos → Materiais (abas MDF, Acabamento, Fita, Furos e fixadores, Puxadores). Item 94: quadro com 3 opções das ferramentas do 3D no celular (https://claude.ai/artifact/SHCRnKCaroufjpd55szTG2), esperando a escolha. Perguntado ao Nathan o que é a aba "Particular". **04:05:** Nathan escolheu B (trilho) e C (Particular = itens fora do catálogo com preço) e pediu topo com cara de app: feitos (v83, itens 94/95/96, teste `celular`). Nada visto no celular do Nathan ainda. **04:30:** item 97 (v84): sombras/raios menores, limpeza de gambiarras (regra 6 em conhecimento-tecnico.md). Mostradas 4 opções de cor de "luz" das sombras (branco atual; fundo 70%, 50%, 30% mais claro) — esperando a escolha. Próximo: aplicar a cor escolhida; depois 85l junto com 86 (tabela de junções; furo nas divisórias — aba Furos mostra 88 furos × 220 parafusos) (tabela de junções) e 90 (parafusos da travessa na conta do móvel suspenso). Nada visto no celular do Nathan.

Texto anterior:
Perguntar ao Nathan, em múltipla escolha, se corrige agora os dois defeitos (item 82 reaberto). Proposta já explicada a ele:
1. Fixação que não passa na conta: não desenhar furo nenhum na travessa (nota "fixação não resolvida") em vez dos 2 furos de marcador — `fonte/js/nucleo/ferragens/fixacao-parede.js`, trecho `if (!ok) {`.
2. Fixações (parafusos do 3D e da lista de compras) nascerem dos furos, como já acontece na parede: hoje `nucleo/ferragens/fixacoes.js` (contato entre peças, 50 mm da ponta, a cada ≤ 250 mm) e `nucleo/ferragens/furacao-laterais.js` (furos de montagem) são duas regras separadas. Com o tampo passante a ligação topo-lateral diverge.
3. Conferência automática (erro no projeto e no teste) quando um parafuso não tem furo ou um furo fica sem parafuso.

## Feito nesta conversa
- Item 80 (v75): Construção → "Tampo" (passante: cobre as laterais e vai rente até a face da frente) e "Frente da gaveta" (sobreposta / embutida, folga 2 mm). Ficam em `construcao` do módulo. Embutida com porta/basculante dá erro. Teste `tampo`.
- Item 81 (v76): Salvar/Abrir do Drive com escolha de nome e pasta (dentro de "Projetos de móveis"), "Nova pasta", versões do mesmo nome numa linha, lembra a última pasta; cópias de hora em hora na pasta "Cópias automáticas". Ao abrir, o nome do projeto vira o nome do arquivo. Teste `drive` (Drive de mentira).
- Item 82 (v77): fixação do móvel suspenso (pés 0, sem rodapé) calculada pela carga — Construção → Fixação na parede (calculada / sem cálculo), Parede (tijolo maciço), Uso (mesa 100 kg na borda, armário 60 kg/m, nicho 30 kg/m) e Carga de uso editável. Dados e fontes em `dados/fixacao-parede.json`; conta em `nucleo/ferragens/fixacao-parede.js`. Teste `fixacao`. Gabinete do formulário fica "sem cálculo" (conversor).
- Itens 83 e 84 (v78, correção v79): folhas A3 refeitas para o vendedor — capa com o móvel montado e a lista de peças (Nº, código, qtd, C × L × E, material, fita, veio); peça desenhada como fica montada; "Onde fica no móvel" (peça em laranja); carimbo sem LOGO/[NOME DA EMPRESA]; quantidade real; fita da lista de corte; sem a marca grande "NÃO FABRICAR" (fica a faixa vermelha). Instrutivo de montagem no fim do PDF com balões, em partes: `fonte/js/montagem/` (explodir, baloes, passos, folha-montagem). v79: a altura de todos os furos volta à coluna "a partir da base". Teste `documentos`.
- Ensinado (sem código): Perfil G em Construção → "Puxador das portas".
- PDF da mesa entregue ao Nathan (`Mesa suspensa - folhas A3.pdf`, gerado fora do app com faixa "ESTUDO — para orçamento, não cortar" e uso "Mesa").

## Decisões tomadas
- Frente embutida: a caixa do móvel vai até a face e a gaveta/corrediça ficam iguais às da sobreposta (sugestão do Claude; mudou o que o plano dizia, Nathan não contestou).
- Fixação na parede: calculada pela carga, padrão por tipo editável, tabela de fabricante, erro que bloqueia liberar, opção "sem cálculo" por conta dele (Nathan, por múltipla escolha). Parede: só tijolo maciço por enquanto (Nathan).
- Uso real da mesa suspensa (Nathan): ninguém senta; no máximo 5 kg em cima e 2 kg de papel na gaveta. Conta do Claude: 3 buchas SX 12 sem margem, 6 com margem para alguém apoiar a mão (~30 kg na borda); Claude recomendou 6. No app: Uso "Mesa" e carga 7 (3 buchas) ou 30 (6 buchas). Nathan ainda não disse qual usa.
- Instrutivo de montagem em partes separadas, sem virar monólito (Nathan).
- Marca grande "NÃO FABRICAR" retirada das folhas; faixa vermelha fica até liberar (Claude, depois da reclamação do Nathan).

## Tentado e descartado
- Escolher 2 a 6 parafusos na parede à mão como solução — descartado pelo Nathan ("não é um valor padrão… de acordo com o peso"); virou o modo "sem cálculo".
- Chumbador químico/bucha maior para a mesa — em tijolo quem limita é o tijolo (SX 8/10/12 = 0,60/0,65/0,70 kN; FIS V M8 0,43–0,71 kN).

## Sem testar / riscos
- Nada disso foi visto no celular do Nathan além da textura Cipres (apareceu) e do tampo passante (deu certo). Testar: Drive (salvar em "Quero ver", nova pasta, abrir), Construção da fixação, PDF das folhas pelo app.
- Com erro no projeto (ex.: fixação "Mesa" com 100 kg) a aba das folhas não gera o PDF — confirmar no app.
- O fator 0,5 do tijolo comum é [Suposição]; teste de arrancamento na obra.
- Peso da mesa (~26 kg) estimado de cabeça nas contas da conversa [Provável]; o app calcula o real.
- O app põe a carga de uso da mesa na borda do tampo; gaveta aberta não entra na conta.
- O texto da faixa no app continua "ESTUDO — não fabricar" (só o PDF entregue dizia "para orçamento").

## Pendências
- Item 82 reaberto: os 3 pontos do Próximo passo.
- Fixação: outras paredes (bloco furado, concreto, drywall), parafusos da travessa nas laterais fora da conta, peso da pedra no gabinete do formulário.
- Folhas: cotas das peças deitadas ficaram mais apertadas (escala 1:5 nas laterais); perspectiva da peça com furos saiu (Claude ofereceu colocar as duas).
- Montagem (item 84): ferragem por passo, um desenho por passo.
- Dados da empresa (nome, logo, cidade) para o carimbo.

## Arquivos tocados
- `fonte/js/nucleo/gerar-modulo.js`, `caixa.js`, `frentes/gaveta.js`, `ferragens/furacao-laterais.js` — tampo passante e frente embutida.
- `fonte/js/nucleo/ferragens/fixacao-parede.js` (novo), `fixacoes.js`, `modulo-livre.js`, `conversores.js`, `dados/fixacao-parede.json` (novo), `dados/biblioteca.json` (buchas fischer SX), `fonte/js/regras.js` — fixação pela carga.
- `fonte/js/tela/salvar/drive.js` (reescrito), `nuvem.js`, `fonte/telas/dialogos.html`, `fonte/estilos/componentes.css` — Drive.
- `fonte/js/folha-peca.js`, `fonte/js/montagem/*.js` (novos), `fonte/js/tela/paineis/loja.js`, `tela/salvar/exportar.js`, `fonte/pagina.html`, `tela/inicio.js` — documentos e montagem.
- `fonte/telas/editor.html`, `fonte/js/tela/paineis/modulo.js`, `tela/3d/cena.js`, `dados/regras.json` (folgaEmbutida).
- Testes novos: `testes/casos/tampo.js`, `drive.js`, `fixacao.js`, `documentos.js`; ajustes em `ambiente.js`, `livres.js`, `testes/apoio/selecao.js`.
- `docs/plano-mestre.md` — itens 80 a 84.
