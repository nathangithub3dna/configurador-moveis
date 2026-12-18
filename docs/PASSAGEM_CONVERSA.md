# Passagem — Configurador de Móveis — 18/12/2026

## Onde paramos
Link do Claude na **versão 106**: item 117 (tela cheia do celular com as ferramentas embaixo e o botão no canto inferior direito). Item 88 (face visível) pronto na versão 105. Todos os testes iguais à referência, com a área nova `face-visivel`. Conferido na mesa real do Nathan (Drive, 14/12 12h17) nas 5 opções: sem erros, 6 parafusos na parede em todas.

## Próximo passo
1. O Nathan escolhe a opção na mesa dele (Construção › Cabeça de parafuso em face aparente) e diz se a face de baixo aparece. O projeto salvo continua com parafuso até lá.
2. Pela fila: item 87 (furo de topo do parafuso e cavilhas que não vêm do 88), depois 89, 90, 92 (resto), item 35, Blocos 5, 3, 4, 7.

## Feito nesta conversa
- `fonte/js/nucleo/ferragens/face-visivel.js`: situação da face, opção da cabeça, minifix/cavilha com furos das duas peças, avisos. Opções e medidas em `dados/juncoes.json` (`cabecaAparente`).
- Tela: 4 campos em Construção (cabeça, lado esquerdo, lado direito, face de baixo) e "Face de fora desta peça" na ficha.
- Saídas: tapa-furo no 3D, compra por cor, folha (escareado/rebaixo, furo de borda, continuação da tabela), iLogic (furos que ele não corta vão na observação), CorteCloud, passo a passo.
- Ambiente: lateral coberta só em parte (torre ao lado de balcão) só esconde a parte coberta.

## Sem testar / riscos
- [Suposição] Escareado Ø8 × 2 e rebaixo Ø10 × 8: testar num retalho de MDF 18.
- Sem preço na biblioteca: tapa-furo adesivo, tampão e minifix.
- Resistência de tampão, minifix e cavilha na travessa do móvel suspenso não é calculada (item 90); sai aviso.
- Formulários Armário e Gabinete continuam com parafuso à vista (não têm Construção).
- Publicação v106 não aberta no aparelho do Nathan. v104 no Opera dele segue sem confirmação.
- Folha de peça com minifix tem muitas cotas juntas; a tabela tem todos os furos.

## Arquivos tocados
Ver o commit do item 88.
