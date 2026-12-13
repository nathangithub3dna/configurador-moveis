# Configurador de Móveis — instruções para o Claude

- O Nathan não é programador e só fala português. **Toda resposta em português, inclusive o texto final depois das ferramentas — nunca em inglês.** Explique mudanças pelo comportamento, não linha a linha.
- Documentação completa no projeto "MÓVEIS PLANEJADOS" do Claude (claude/*.md). Leia `claude/arquitetura.md` e `claude/plano-reestruturacao.md` antes de mudar a estrutura.
- **Plano a seguir: `claude/plano-mestre.md` no projeto** (aprovado pelo Nathan em 10/11/2026: 70 itens por área, blocos em ordem). Pedido novo entra na lista com número; item feito é marcado lá. Onde cada função mora no código, custo e contratos (registro de conteúdos/frentes/elementos/saídas): `claude/plano-execucao.md`. Se a conversa sair do plano por muitos pedidos soltos, avisar e mostrar onde o plano parou.
- Onde a última conversa parou: `docs/PASSAGEM_CONVERSA.md` (cópia em `claude/passagem-conversa.md` no projeto). Ler no começo de cada conversa.
- Reestruturação em etapas (arquitetura.md): uma etapa por vez, o Nathan aprova antes da próxima.
- **Antes de qualquer commit: `npm run testar` precisa dar IGUAL em todos os casos.** Se algo mudou de propósito, explique ao Nathan o que mudou e só então rode `npm run atualizar-referencia`.
- Editar só `fonte/` e `dados/*.json`; `configurador.html` é **gerado** por `npm run montar` (o `testar` já monta). A fonte é separada por assunto (pedido do Nathan: não misturar código com visual):
  - `fonte/estilos/tema.css` — cores, fontes e sombras (mudar o visual = só aqui); `fonte/estilos/layout.css` — posições e tamanhos.
  - `fonte/pagina.html` — estrutura da tela; inclui as outras partes com `/*@inclui:caminho*/`.
  - `fonte/js/` — lógica: `regras`, `tipos`, `formularios`, `nucleo`, `ambiente`, `editor-modulo`, `saidas` (listas, plano, desenhos, Inventor), `saidas-loja` (códigos, CorteCloud, etiquetas), `folha-peca` (folha A3), `orcamento`, `revisao` (estudo/aprovado/liberado, o que mudou); tela: `tela` (3D, eventos, salvar), `tela-modulo`, `tela-ambiente`, `tela-loja`, `tela-orcamento`, `tela-revisao`.
- Salvar: dentro do Claude usa o recurso de downloads; fora dele, baixa pelo navegador. O projeto (.json) salva mesmo com erros.
- `configurador-offline.html` (gerado por `ferramentas/offline.js`, junto com o montar): mesmo programa com as bibliotecas embutidas (de node_modules), abre sem internet e sem o Claude. O teste abre o arquivo com a rede bloqueada.
  - Estrutura dos painéis novos em `<template>` no `pagina.html`; o JS só preenche (`data-texto`, `data-se`, `data-acao`).
- Visual escolhido para a tela (5a): neomorfismo **só na interface**; o móvel (desenho e 3D) fica nas cores reais do material.
- O programa é publicado no artifact https://claude.ai/artifact/HsqccQZfs2utTfs3jVHp1Q. Para publicar: `npm run pagina-publicar` e publicar o arquivo `.publicar/index.html` (é o `configurador.html` dentro do esqueleto de página que o artifact exige; publicar só o `configurador.html` é recusado ou sai sem viewport). Sem passar capabilities, para manter nuvem, downloads e Google Drive.
- Nunca colocar projetos de clientes no repositório (vão para o Google Drive).
- Não tocar no Visualizador 3D Granfinale (GSA).
- O Nathan não quer ficar preso a um PC: nada instalado nos computadores dele; testes rodam na nuvem do Claude.
- **Antes de mexer em peças, ligações, furação ou ferragens: ler `docs/conhecimento-tecnico.md` (seção 1) e seguir as regras dele** — uma coisa, uma regra; invariantes; `npm run testar -- furacao` e `node ferramentas/auditoria-fixacoes.js`; face visível antes da ferragem; número sem fonte vira [Suposição] no dados/*.json.
- Toda peça nova precisa ter uma função na tabela `PAPEIS` (fonte/js/regras.js); orientação no Inventor vem de `ORIENTACAO` por função. O teste falha com "SEM FUNÇÃO" se faltar.

## Estrutura atual (Fase 0)

- Fonte em fonte/, telas em fonte/telas, núcleo com registro em fonte/js/nucleo, adaptadores dos formulários em fonte/js/formularios. Não existe mais geradores.js.
- Tela dividida em fonte/js/tela/3d, paineis e salvar; estilos continuam separados da lógica.
- Testes por área em testes/casos; filtros e instruções em testes/README.md. Conferência parcial nunca substitui npm run testar completo antes de commit.
- Mudanças planejadas na infraestrutura e documentação podem editar testes/, ferramentas/ e docs/; os HTML continuam gerados.
