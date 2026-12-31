# Blocos

Jogo de encaixar peças e completar linhas, feito para ser simples e sem poluição visual. É um único arquivo HTML, sem instalação, sem bibliotecas e sem internet.

## Como jogar

Abra o `index.html` no navegador.

| Ação | Teclado | Toque |
|---|---|---|
| Mover | ← → | ← → |
| Girar | ↑ | ↻ |
| Descer | ↓ | ↓ |
| Soltar | Espaço | ⤓ |
| Desfazer | Z | ↶ |
| Pausar | P ou Esc | botão Pausar |

## O que tem

- Quatro modos: Calmo, Normal, Difícil e Treino sem pressa
- Escolha do nível inicial (1 a 10)
- Desfazer a última peça, inclusive no fim de jogo
- Top 5 por modo, com data, nível e tempo
- Partida salva e preferências lembradas no navegador
- Sombra da peça e som opcionais

## Como foi feito

O código foi gerado com IA (Codex e Claude). Eu defini o que o jogo precisava fazer e ajustei a partir do retorno de quem jogou: menos janelas e botões, peças mais rápidas e, no Normal e no Difícil, a peça fixa assim que encosta embaixo.
