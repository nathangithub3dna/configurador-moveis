# Conhecimento técnico que falta ao app — 13/12/2026

Por que existe: a auditoria do item 85 mostrou que os defeitos não vinham de descuido numa tela, e sim de **conhecimento de marcenaria e de engenharia que o programa não tem escrito em lugar nenhum**. Sem isso, cada pedido novo cria mais uma regra solta e o app diverge de si mesmo (furo × parafuso, compra × 3D). Este documento diz o que falta, o que o Claude passa a seguir em toda alteração e o que só o Nathan, a loja ou a obra podem trazer. Itens de trabalho: 86 a 93 do `plano-mestre.md`.

## 1. Regras que o Claude segue em toda alteração (a "instrução" que faltava)

1. **Uma coisa, uma regra.** Se a mesma informação sai em dois lugares (folha, 3D, compras, orçamento, montagem, Inventor), ela nasce num lugar só e os outros leem dali. Antes de criar uma regra nova, procurar se já existe outra que decide a mesma coisa. Foi assim que nasceu o item 85: furos em `furacao-laterais.js` e parafusos em `fixacoes.js`.
2. **Toda mudança de geometria passa pela conferência de ferragem:** `npm run testar -- furacao` (17 móveis) durante o trabalho e `node ferramentas/auditoria-fixacoes.js` quando mexer em peças novas ou ligações. Móvel novo que entrar no app entra também na lista desses casos.
3. **Invariantes** (nunca podem falhar; quando faltar a conferência automática, conferir à mão e anotar no item):
   - nenhuma peça atravessa outra (o fundo no rasgo é a única exceção);
   - toda peça encostada em outra tem uma ligação (parafuso, cavilha, minifix, cola, pino) — peça solta só se for de propósito (prateleira em pino);
   - toda ligação tem o furo nas duas peças (face e topo) e a ferragem na compra, na mesma quantidade do 3D;
   - todo furo fica a uma distância mínima da borda e não cruza outro furo;
   - toda carga tem caminho até o chão ou a parede, e cada elo do caminho foi conferido (não só a bucha).
4. **Pergunta de marcenaria sem dado → [Suposição] no `dados/*.json`**, com a fonte ou o "confirmar com a loja/obra" ao lado do número, e aviso no projeto. Nunca número de cabeça sem marca.
5. **Face visível antes de escolher a ferragem:** antes de pôr parafuso, perguntar "essa face aparece?". Cabeça de parafuso em face aparente é defeito para o cliente (ver item 88).
6. **Sem gambiarra** (pedido do Nathan 13/12): nada de controle escondido que outro "aperta" (use a mesma função), texto escondido com fonte zero (use `so-pc`), `!important` para ganhar de outra regra (acerte a ordem ou a regra), lista fixa só para manter uma referência de teste igual (mude a referência explicando o motivo), número mágico sem nome. Se achar uma, corrija na hora e diga ao Nathan.
7. **A página é conferida antes de qualquer teste** (`ferramentas/conferir-pagina.js`, dentro do montar, testar e publicar): id repetido, chaves de CSS quebradas, `!important` fora de `[hidden]`, `font-size:0`, biblioteca de endereço fora da lista, 3D sem endereço reserva. Problema novo de HTML/CSS que escapar: vira mais uma conferência ali, não só uma correção. Toda biblioteca de fora precisa de reserva ou de estar embutida: o programa não pode deixar de abrir porque um endereço caiu (13/12: jsdelivr falhou num celular).

## 2. Conhecimento de marcenaria que o programa não modela

### 2.1 Ligação como coisa própria (item 86)
Feito em 14/12. O contato entre caixas só acha o par; a **tabela de junções** (`dados/juncoes.json`) decide, pela função das duas peças e pelo tipo de contato (face-topo, face-face, topo-topo): ferragem, linha de posições (margem e passo), se fura a peça atravessada e o que fazer quando a entrada está tapada. A **ordem de montagem** (na mesma tabela) diz se a peça que tapa a entrada já está lá: montada depois só esconde a cabeça; montada antes faz o parafuso andar pela linha até um ponto livre ou, sem ponto livre, virar a ferragem `seCoberta` (cavilha 8 × 30 [Suposição]). Trocar ferragem ou posição = mudar a tabela, não o código. Falta: furo de topo do parafuso e das cavilhas que não vêm do item 88 (87).

### 2.2 Furo de topo (item 87)
O app só desenha o furo da face (Ø4 passante na lateral). A peça que recebe o parafuso (base, topo, travessa, rodapé) não tem o pré-furo no topo. Na fábrica o pré-furo de topo é o que garante esquadro e evita estufar o MDF [Provável]. Cada ferragem precisa de: Ø e profundidade na face, Ø e profundidade no topo, distância mínima da borda e da ponta. Dados vêm da ficha do fabricante e da peça de teste da loja.

### 2.3 Junção padrão (item 89)
A regra de marcenaria do próprio projeto já diz "parafuso no topo do MDF não segura" (beiral), mas a junção padrão do app é exatamente essa: parafuso 4,0 × 50 entrando no topo da base, do topo e das travessas. Em móvel desmontável o padrão de mercado é confirmat (Ø7 × 50, pré-furo escalonado) ou minifix + cavilha [Provável]. Decisão do Nathan com a loja; o app só precisa ter a ferragem e os furos certos para cada uma.

### 2.4 Face visível (item 88)
Feito em 15/12 (`nucleo/ferragens/face-visivel.js`). Toda ligação que atravessa uma peça sabe a situação da face de entrada: dentro do móvel, aparente, parede, outro módulo, coberta pelo tampo, interna (embaixo do móvel do chão) ou "escolher" (embaixo do suspenso, decisão do Nathan). Em face aparente vale a opção do móvel (`dados/juncoes.json`, `cabecaAparente`). Minifix e cavilha andam na linha até um ponto que não cruze outro furo; se não couber, fica o parafuso e sai aviso. Falta: resistência dessas ligações no móvel suspenso (90) e medidas testadas em retalho.

### 2.5 Caminho da carga (item 90)
A fixação na parede (item 82) confere só a bucha. Num móvel suspenso a carga vai: tampo → laterais → **parafusos 4 × 50 no topo da travessa de fixação** → travessa → buchas → tijolo. O elo mais fraco provável é o parafuso no topo do MDF da travessa, que hoje não entra na conta. Falta também: flecha de prateleira e de tampo pelo vão e pela carga (MDF 15/18/25), peso por módulo para transporte e montagem, e tombamento além do aviso de 1,8 m.

## 3. Engenharia do programa (o que trava a evolução)

- **Conferências automáticas em vez de olho** (item 92): as invariantes da seção 1 viram erro do projeto e caso de teste, como o item 85 fez com furo × parafuso. Hoje os testes comparam com a referência (pegam mudança, não pegam erro que já estava na referência — a divergência furo × parafuso passou meses "igual à referência").
- **Catálogo de móveis-amostra** para testar: os 17 da auditoria, mais cada pedido real do Nathan (sem dados de cliente) como caso.
- **Dados com fonte**: toda ferragem em `dados/biblioteca.json` com ficha de furação e link do fabricante.

## 4. O que só o Nathan, a loja ou a obra podem trazer (item 93)

- Peça de teste de furação cortada e furada pela loja (já pendente): confirma face, canto de origem e se a loja fura topo.
- Qual junção a loja de Ponta Grossa faz e cobra (parafuso, confirmat, minifix) e se a máquina dela fura topo.
- Fichas de furação das ferragens compradas (dobradiça, calço, corrediça, minifix, confirmat): PDF do fabricante.
- Teste de arrancamento da bucha na parede real (troca o fator 0,5 do item 82).
- Quais faces o cliente vê em cada móvel típico (para o padrão da seção 2.4).
