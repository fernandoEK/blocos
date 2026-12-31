# Blocos · Jogo de encaixe em JavaScript

**[Jogar no navegador](https://fernandoek.github.io/blocos/)** · [Decisões de desenvolvimento](#decisões-de-desenvolvimento) · [Testes](#testes) · [Controles](#controles)

Jogo de encaixe para teclado e toque, desenvolvido com JavaScript, Canvas 2D e armazenamento local. A partida pode ser retomada depois de fechar o navegador. O jogo inteiro cabe em um único arquivo HTML.

**Minha contribuição** foi definir as regras, avaliar a experiência de quem jogou e priorizar ajustes nos controles e na recuperação de partidas. Usei Claude e Codex para gerar e revisar o código e os testes.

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

Meu objetivo era permitir que alguém abrisse o jogo e começasse a jogar sem instalar dependências. A partir do retorno de quem jogou, reduzi a quantidade de botões visíveis e ajustei o momento em que a peça se fixa. Nos modos Normal e Difícil, a peça fixa ao encostar, com uma breve espera apenas quando dá para encaixá-la de lado sob outro bloco. No Calmo, há uma margem de 1,5 segundo para corrigir a posição.

- **Tabuleiro e desenho.** Uma matriz representa as casas ocupadas. O Canvas 2D desenha a partida e a prévia da próxima peça. A mesma verificação de colisões serve para mover, girar e projetar o local da queda.
- **Desfazer.** Antes de fixar a peça, o jogo guarda o tabuleiro, a pontuação e a sequência de peças. Se o jogador desfizer a jogada que encerrou a partida, o ranking anterior também volta.
- **Tempo.** A queda tem um limite de avanço por quadro para evitar saltos em travamentos. O cronômetro mede o tempo de jogo separadamente e para quando a janela perde o foco.

### Um erro que apareceu no fim da partida

Quando a última peça se fixava e a próxima não cabia, a partida terminava. No mesmo quadro, a rotina de queda ainda tentava ler a posição da peça que já havia sido removida. O erro podia ocorrer tanto com a seta para baixo pressionada quanto na queda automática.

O [teste de regressão](testes/jogo.mjs) bloqueia o centro do topo do tabuleiro e deixa espaço para a última peça no canto. Em cada cenário, ele verifica se o jogo termina, registra um único resultado e permite desfazer sem deixar pontos indevidos no ranking.

| Versão verificada no Chrome | Resultado |
| --- | --- |
| [Antes da correção](https://github.com/fernandoEK/blocos/tree/e17dbe3) | Falha ao ler a coordenada horizontal de uma peça inexistente. |
| [Após a correção](https://github.com/fernandoEK/blocos/tree/5a35bb6) | A rotina interrompe a queda quando a partida termina. Os dois cenários passam. |

## Testes

A execução dos testes requer Node.js 20 ou superior e Chrome ou Edge. O jogo em si dispensa Node.js. Com o Chrome disponível como `google-chrome`, rode na raiz do repositório:

```sh
node testes/jogo.mjs
```

Se o navegador estiver em outro local, defina `BROWSER_PATH` com o caminho do executável. Exemplo no macOS:

```sh
BROWSER_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node testes/jogo.mjs
```

O teste abre uma cópia do HTML em um perfil temporário. O processo termina com código diferente de zero se uma verificação falhar.

| Área | O que o teste verifica |
| --- | --- |
| Controles | Movimento pelo teclado e pelos botões, repetição de Espaço e desfazer. |
| Regras | Duas linhas simultâneas valem 405 pontos com a peça. Desfazer recupera o tabuleiro e o placar. |
| Dificuldade | Limites de progressão, nível inicial, intervalo do Calmo e queda manual no Treino. |
| Persistência | Pausa ao perder foco, recuperação da partida e separação do Top 5 por modo. |

Os testes simulam cliques e teclas. A experiência de toque em uma tela física requer verificação manual.
