# Passagem — Configurador de Móveis — 14/12/2026 18:05

## Onde paramos
Link do Claude na **versão 103** (artifact 1797281727-a48e, último commit 57d5dc4). Todos os testes iguais à referência. Esta conversa fez os itens 109, 86, 110–115 e reordenou a fila. O Nathan ficou de confirmar que a mesa suspensa mostra os 6 parafusos atrás (2 fileiras).

## Próximo passo
1. Perguntar ao Nathan (múltipla escolha) qual é a próxima alteração. Pela fila dele: Bloco 0 → **87** (furo de topo e furo das cavilhas; a loja NÃO fura, então a furação é manual na oficina e não depende mais da peça de teste) ou **88** (face visível: sem cabeça de parafuso em face aparente, ex.: enchimento frontal). Depois 89, 90 (mão-francesa na conta da parede), 92 (resto), item 35, Blocos 5, 3, 4, 7.
2. Se o Nathan disser que a mesa não mostra 6 parafusos: pedir que salve no Drive (botão Salvar) e conferir o arquivo DELE antes de mexer (regra no CLAUDE.md).

## Feito nesta conversa
- 109 (v97): itens do orçamento GMAD 728892 na biblioteca com preço e fonte — corrediça TT H35 Light (padrão; escolha por móvel em Construção › Corrediça das gavetas; trilho 35 mm), Perfil G GMAD Light PGM002 (opção 6; DMA virou 7), MDF branco comum 18 e Cipres 18. Preço da biblioteca vale quando nada foi digitado (aparece apagado no campo) — pedido do Nathan.
- Fila reordenada pelo Nathan: Bloco 0 → item 35 → Blocos 5, 3, 4, 7 → 2b, 6, 8, 9; Blocos 1 (guarda-roupa) e 2a (cozinha por dentro) fora do plano.
- 86 (v98): tabela de junções `dados/juncoes.json` (regras por função e contato + ordem de montagem); entrada tapada por peça montada antes anda pela linha ou vira cavilha 8 × 30 [Suposição]; fundo da gaveta 3,5 × 25 a cada 150 [Suposição]; furo de montagem em toda peça atravessada (folha ↔ 3D por `pontoNaFolha`/`pontoDaFolha`).
- 110 (v99): frente da gaveta com 4,0 × 30 + cola e colunas a cada 250 mm — Nathan achou 4 parafusos pouco.
- 111 (v100): mínimo de 5 parafusos na parede só no móvel SUSPENSO — Nathan corrigiu ("estamos colocando a mais por ser suspenso").
- 112/113 (v101): opções "Fileiras de parafusos" (1/2) e "Travessa de fixação" (80 mm / altura toda); Conferência mostra o texto de cada erro e aviso.
- 114 (v102): nenhum caminho fica abaixo de 5 no suspenso (sem uso, manual sem número, conta que não fecha, gabinete do formulário 3 → 5); 2 fileiras já levam a travessa à altura toda.
- 115 (v103): 2 fileiras sempre com o mesmo número (5 virava 3 + 2; agora 6 = 4 nas pontas a 40 mm + 2 no meio).
- CLAUDE.md: seção "Regras do Nathan que não podem voltar atrás", travadas por teste, e obrigação de conferir o projeto real dele antes de dizer "pronto".

## Decisões tomadas
- Itens GMAD como opção e padrão, com preço gravado no programa (Nathan).
- B1 e B2a fora do plano; item 35 logo depois do Bloco 0 (Nathan).
- Mínimo de 5 parafusos na parede só no móvel suspenso (Nathan). 6 parafusos em 2 fileiras, travessa altura toda, só na mesa (Nathan); as opções valem para qualquer móvel em que forem escolhidas.
- A loja não fura: furação manual na oficina (Nathan) — marcar "A loja só corta" na Conferência.
- Conferência mostra todos os erros por extenso (Nathan).
- Seguir o 86 na mesma conversa em vez de abrir outra (Nathan).

## Tentado e descartado
- Mínimo de 5 em TODO móvel (inclusive no chão) — Nathan disse que foi precipitado.
- Corrigir os parafusos da parede um caminho por vez — deixou o número "diminuindo do nada" (sem uso, manual vazio, NÃO SEGURA, formulário). Lição gravada no CLAUDE.md: procurar todos os lugares que decidem a mesma coisa e travar com teste.
- Decisão antiga 85c (sem furo quando a conta não fecha) — caiu, contrariava a regra do Nathan.

## Sem testar / riscos
- Mesa do Nathan no aparelho dele: não confirmado que mostra 6 parafusos — ele abre e olha atrás (fechar e abrir o programa para pegar a v103).
- Com 100 kg de uso, a conta da parede não fecha (pede 18 buchas) porque a mão-francesa não entra no cálculo — item 90.
- Cavilhas (beiral e as que substituem parafuso tapado) sem furo na folha — item 87.
- Enchimento frontal com furo de montagem em face aparente — item 88.
- Formulário do Armário sem furação nenhuma (140 parafusos sem furo).
- [Suposição]: folga/encaixe GMAD, cavilha no lugar do parafuso, 3,5 × 25 no fundo da gaveta, 54 mm entre fileiras de bucha, travessa de 464 mm só comporta 4 buchas (aviso).

## Pendências
- Confirmação do Nathan sobre a mesa (6 parafusos).
- Bloco 0: 87, 88, 89, 90, 92 (resto).
- Decisões antigas abertas: cor das sombras; ângulo da mão-francesa; carga da mesa.
- Corte da GMAD (R$ 10 por peça) fora do programa: o Nathan põe no orçamento.

## Arquivos tocados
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
