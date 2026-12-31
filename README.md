# Blocos · Jogo de encaixe em JavaScript

**[Jogar no navegador](https://fernandoek.github.io/blocos/)** · [Controles](#controles) · [Testes](#testes)

Encaixe as peças em um tabuleiro de 11 × 20 casas e complete linhas para marcar pontos. Uma partida pode começar sem pressa, no Treino, ou já no nível 10. O jogo funciona com teclado ou toque e cabe em um único arquivo HTML.

[![Partida demonstrativa no modo Normal, com a próxima peça, o placar e a posição de queda no tabuleiro](docs/partida.png)](https://fernandoek.github.io/blocos/)

## Como jogar

Escolha o modo e pressione **Enter**. Cada peça vale 5 pontos. Completar duas linhas de uma vez rende 400 pontos extras, o dobro do bônus de completar as mesmas linhas separadamente.

| Modo | Como a peça desce |
| --- | --- |
| Calmo | Devagar, com tempo para ajustar o encaixe ao tocar a pilha. |
| Normal | Com velocidade constante ou progressiva. Na progressiva, o nível 2 começa aos 500 pontos se você partir do nível 1. |
| Difícil | Na velocidade progressiva, o nível 2 chega aos 300 pontos e a queda acelera mais a cada nível. |
| Treino | Só desce quando você pede. |

Para jogar offline, [abra o arquivo HTML](https://github.com/fernandoEK/blocos/blob/main/index.html), clique em **Download raw file** e abra a cópia no navegador. A partida, as preferências e os cinco melhores resultados por modo ficam no armazenamento local do navegador. A versão baixada e a online têm históricos independentes.

## Controles

| Ação | Teclado |
| --- | --- |
| Mover e girar | ← → para mover, ↑ para girar |
| Descer ou soltar de uma vez | ↓ ou Espaço |
| Desfazer a última peça, inclusive após perder | Z |
| Pausar e continuar | P ou Esc |
| Consultar os controles | C |
| Alternar tela cheia | F |

## Decisões de desenvolvimento

Meu objetivo era permitir que alguém abrisse o jogo e começasse a jogar sem instalar dependências. A partir do retorno de quem jogou, reduzi a quantidade de botões visíveis e ajustei o momento em que a peça se fixa. Nos modos Normal e Difícil, o encaixe é imediato. No Calmo, há uma margem de 1,5 segundo para corrigir a posição.

- **Tabuleiro e desenho.** Uma matriz representa as casas ocupadas. O Canvas 2D desenha a partida e a prévia da próxima peça. A mesma verificação de colisões serve para mover, girar e projetar o local da queda.
- **Desfazer.** Antes de fixar a peça, o jogo guarda o tabuleiro, a pontuação e a sequência de peças. Se o jogador desfizer a jogada que encerrou a partida, o ranking anterior também volta.
- **Tempo.** A queda tem um limite de avanço por quadro para evitar saltos em travamentos. O cronômetro mede o tempo de jogo separadamente e para quando a janela perde o foco.

Defini os requisitos e revisei o comportamento do jogo com base nos testes. Usei Claude e Codex para gerar e revisar o código.

## Testes

A execução dos testes requer Node.js 20 ou superior e Chrome ou Edge. O jogo em si dispensa Node.js. Com o Chrome disponível como `google-chrome`, rode na raiz do repositório:

```sh
node testes/jogo.mjs
```

Se o navegador estiver em outro local, defina `BROWSER_PATH` com o caminho do executável. Exemplo no macOS:

```sh
BROWSER_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node testes/jogo.mjs
```

O [teste de integração](testes/jogo.mjs) abre uma cópia do HTML em perfil temporário. Ele verifica progressão, eliminação simultânea de linhas, pontuação, pausa, retomada e desfazer. Também reproduz o fim de jogo por queda automática e com a seta pressionada, verificando se o ranking é revertido ao desfazer.
