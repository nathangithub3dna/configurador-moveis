# Passagem — Configurador de Móveis — 12/12/2026 09:55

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
