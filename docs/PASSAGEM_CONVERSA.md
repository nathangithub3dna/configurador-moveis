# Passagem — Configurador de Móveis — 27/12/2026

## Onde paramos
Link do Claude na **versão 107**: item 118. Puxador em alça tubular **Hettich Asopus 128** (9070103, inox escovado) entrou na biblioteca e nas opções de puxador; a dobradiça **Blum 71B3550** ganhou modelo 3D completo (caneco e cabeça andam com a porta; braço e calço ficam presos na lateral) e vai assim no pacote do Blender. Todos os testes iguais à referência, com a área nova `ferragens-3d`.

O gabinete do banheiro do Nathan (Drive, "Gabinete do banheiro — 2026-12-27 21h15.json") foi passado para **Móvel livre** com o puxador **Zen Elemento G 128 preto fosco** nas 2 portas e na gaveta (o mesmo das gavetas da mesa suspensa — o Nathan corrigiu: "puxador em H" era este, não o Asopus) e tapa-furo adesivo nas cabeças aparentes; salvo no Drive como "Gabinete do banheiro — Móvel livre — 2026-12-27.json" (o de 21h15 ficou como estava; a cópia com o Asopus foi para a lixeira). Foto realista renderizada no Blender **na nuvem** (bpy 5.0.1 instalado com uv em /tmp/bl; cena = cópia de `codigo/blender-cena-banheiro.py` com a pasta de saída trocada; tapa-furos postos a partir das fixações).

## Próximo passo
1. Item 119: o Nathan decide se cria o apoio "direto no chão". Hoje o gabinete com pés = 0 é lido como suspenso (5 parafusos na parede em vez de 3).
2. Pela fila: item 87, depois 89, 90, 92 (resto), item 35, Blocos 5, 3, 4, 7.

## Sem testar / riscos
- Formato do braço, da cabeça e do calço da dobradiça e diâmetro dos pés do puxador (0,8 da barra): [Suposição], sem CAD do fabricante.
- Sem preço do Asopus na biblioteca.
- Versão 107 não aberta no aparelho do Nathan.
- Render na nuvem: o ambiente (bpy) some quando a sessão acaba; para refazer, instalar de novo o wheel do bpy 5.0.1 (Python 3.11) com uv.

## Arquivos tocados
Ver o commit do item 118.
