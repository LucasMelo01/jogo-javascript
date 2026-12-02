# Jogo da Memória

Jogo da memória desenvolvido em JavaScript, HTML5 e CSS3 como trabalho prático da avaliação C3 da disciplina **Desenvolvimento de Aplicações Web I** (TADS - FAESA).

## Link do Jogo Publicado
Acesse o jogo online pelo GitHub Pages: [Jogar agora](https://lucasmelo01.github.io/jogo-javascript/)

## Como Jogar
1. Leia as instruções no quadro lateral à direita e clique em **Iniciar jogo**.
2. Clique em uma carta marcada com `?` para revelar o ícone escondido.
3. Clique em uma segunda carta para tentar formar o par correspondente.
4. O objetivo é encontrar todos os **8 pares** no menor número de tentativas e tempo possíveis.
5. A qualquer momento ou ao final da partida, clique em **Reiniciar jogo** para embaralhar as cartas e zerar o placar sem recarregar a página.

## Estrutura de Arquivos
- `index.html`: Estrutura da página principal, painel de pontuação, tabuleiro e quadro lateral de instruções.
- `css/estilo.css`: Estilização em duas colunas, estados visuais das cartas e adaptação para telas menores.
- `js/jogo.js`: Controle do estado da partida, embaralhamento das cartas, cronômetro, validação de pares e reinício via DOM.
- `imagens`: Pasta com as imagens das personalidades utilizadas nas cartas do jogo.

## Declaração de Uso de Inteligência Artificial
Para o desenvolvimento deste projeto, utilizei assistente de Inteligência Artificial (Gemini) como apoio para:
- Esclarecimento de dúvidas sobre manipulação dinâmica do DOM (`createElement`, `classList` e `dataset`) e controle de estado usando objeto em JavaScript.
- Revisão da lógica de bloqueio de cliques durante o tempo de espera (`setTimeout`) quando duas cartas diferentes são viradas.
- Orientação na utilização de imagens das personalidades e na exibição dinâmica desses arquivos nas cartas.

Toda a montagem do projeto, ajustes de código, testes de execução no navegador, versionamento com Git e publicação no GitHub Pages foram realizados por mim.
