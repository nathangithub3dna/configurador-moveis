# Passagem — Configurador de Móveis — 15/12/2026

## Onde paramos
Link do Claude na **versão 104** (artifact 1797288866-aeb7, commit do código 6848614). Todos os testes iguais à referência. O item 88 (face visível) está todo decidido pelo Nathan, mas **nenhum código dele foi escrito**.

## Próximo passo
1. Implementar o item 88 seguindo as decisões gravadas em `docs/plano-mestre.md`, Bloco 0, item 88. Antes de começar: ler `docs/conhecimento-tecnico.md` (seções 1 e 2.4), `dados/juncoes.json` e `fonte/js/nucleo/ferragens/fixacoes.js`, onde a ferragem de cada ligação é escolhida. Conferir na mesa real do Nathan (Drive, "mesa-suspensa-passante — 2026-12-14 12h17.json").
2. Preços de tapa-furo adesivo, tampão de encaixe e minifix não estão na biblioteca: perguntar ao Nathan ou marcar [Suposição].

## Feito nesta conversa
- Conferida a mesa do Nathan (arquivo do Drive salvo em 14/12 às 12h17) na v103: 6 parafusos na parede, em 2 fileiras (40/582/1124 × 40/94), travessa de 134 mm na altura toda, sem erros. A confirmação que estava pendente ficou resolvida.
- 116 (v104): o Opera do Nathan não abriu o programa, porque o jsdelivr não respondeu e o programa esperava esse endereço para sempre. Agora cada endereço do 3D tem 4 s; depois disso o próximo começa também, e vale o primeiro que chegar (`ferramentas/three-embutido.js`). Teste feito na nuvem com o jsdelivr mudo: abriu em 4,7 s. O `ferramentas/conferir-pagina.js` aceita o formato novo.
- Enviado o `configurador-offline.html` (v103) ao Nathan para abrir sem internet.
- Item 88: levantamento de onde cai cabeça de parafuso em face de fora. Mesa: 12 no tampo de cima, 10 nas laterais, 6 na face de baixo. Armário padrão: 30 nas laterais. Também foi feito um desenho em corte comparando parafuso, tapa-furo, minifix + cavilha e cavilha + cola.

## Decisões tomadas (todas do Nathan)
- Faces: o programa marca sozinho. Frente, tampo de cima e lateral sem nada ao lado = aparente; lateral encostada na parede ou em outro módulo = interna. No Móvel livre sem ambiente, ele marca o lado que encosta. Ele corrige por peça no Ajuste.
- Face de baixo do móvel suspenso: decisão dele por móvel. O programa não decide pela altura.
- 5 opções por móvel em Construção para cabeça em face aparente: parafuso (como hoje), escareado rente + tapa-furo adesivo, rebaixo Ø10–12 + tampão de encaixe, minifix + cavilha, cavilha + cola. Tapa-furo e tampão vão para a compra.
- Móvel novo nasce com escareado + tapa-furo adesivo. Projeto já salvo fica com parafuso até ele escolher outra opção.
- Fazer o 88 numa conversa nova.

## Tentado e descartado
- Sugestão do Claude "face de baixo aparente só acima de 1,20 m": o Nathan preferiu decidir ele mesmo.

## Sem testar / riscos
- v104 no Opera do Nathan: não confirmado que abre. Ele fecha e abre o programa; se aparecer o diagnóstico, manda o texto.
- O svg2pdf (folhas A3) e o JSZip (pacote .zip) vêm de fora e não têm reserva. Se falharem, o programa abre, mas esses dois botões ficam desligados.
- [Provável] O rebaixo com tampão deixa o parafuso segurar um pouco menos no MDF de 18.
- Os riscos da passagem anterior continuam: item 90 (mão-francesa fora da conta), 87 (cavilhas sem furo), formulário do Armário sem furação.

## Pendências
- Item 88 inteiro (código, tela, compras, folha, 3D, testes).
- Depois do 88: 87, 89, 90 (mão-francesa na conta da parede), 92 (resto), item 35, Blocos 5, 3, 4, 7.
- Decisões antigas abertas: cor das sombras, ângulo da mão-francesa, carga da mesa.

## Arquivos tocados
- `ferramentas/three-embutido.js` — limite de espera de 4 s por endereço do 3D.
- `ferramentas/conferir-pagina.js` — reconhece o carregamento novo.
- `docs/plano-mestre.md` — item 116 feito; decisões do 88; próximo número livre 117.
- `docs/PASSAGEM_CONVERSA.md` (esta), `docs/HISTORICO.md` (passagem anterior no topo).
