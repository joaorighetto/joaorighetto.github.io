---
title: "Central Almoxarifado: do pedido no papel ao ERP"
category: Sistemas
order: 2
summary: Pedidos de material de uma autarquia municipal saíram do papel para um sistema web. Um robô lança as saídas no ERP e confere o que gravou.
lead: Os pedidos de material de uma autarquia municipal eram feitos de boca e anotados no papel. Hoje passam por um sistema web, e um robô lança cada saída no ERP (SCPI) e confere o lançamento no relatório oficial.
verification: cada lote lançado é comparado com o relatório oficial do ERP; 340 de 340 comprovados entre 06/11 e 04/12/2026.
seal:
  label: 340 lotes conferidos com o relatório oficial
  source: SCPI
  anchor: resultado
limits:
  title: O que falta
  items:
    - A maior parte das saídas ainda é registrada no balcão. Falta levar mais pedidos para os formulários.
    - O robô de entradas está em uso há pouco tempo, com 7 lançamentos até agora.
    - A volta do sistema depois de reiniciar o servidor ainda não foi testada.
tags: [Django, HTMX, Playwright, MariaDB]
stack: [Python, Django 6, HTMX 4, MariaDB, Playwright, pytest, Docker Compose, Bot API do Telegram]
context: Almoxarifado de uma autarquia municipal
year: 2026
links:
  code: https://github.com/joaozuneda11/CentralAlmoxarifado-Django-Docker
media:
  kind: capture
  src: central-almoxarifado/painel.jpg
  alt: Painel do almoxarifado com os pedidos que aguardam atendimento e o aviso de um pedido novo no Telegram, com dados fictícios.
video:
  src: /projetos/central-almoxarifado/central-almoxarifado.mp4
  size: MP4, 1,8 MB
  captions: /projetos/central-almoxarifado/central-almoxarifado.vtt
  description: "Vídeo de 42 segundos, sem narração, gravado num banco de demonstração com dados fictícios. Mostra um pedido feito no celular, o aviso no Telegram, o atendimento e o recibo no painel, o robô lançando as requisições e a conferência com o relatório do ERP, e a curva ABC."
---

## Problema

Os pedidos de material chegavam ao almoxarifado de boca e eram anotados no papel. Depois do atendimento, cada saída ainda precisava ser lançada no SCPI, o ERP da autarquia, que controla o estoque oficial.

## Restrições

- O lançamento no SCPI é feito pelas telas do próprio ERP. O robô as preenche num navegador controlado pelo Playwright.
- O SCPI só é estável das 7h às 17h, e um lançamento errado mexe no estoque oficial.
- Os tablets das equipes usam o Chrome 79 do Android.
- Roda num servidor Windows compartilhado com outros sistemas, em Docker Compose.

## O que foi difícil

**A tela do ERP mostrava uma coisa e gravava outra.** O robô conferia o formulário lendo a tela antes de salvar. Em 30% a 60% das simulações, o botão "Novo Item" recarregava a grade do servidor e devolvia a quantidade de uma linha para 1. Com uma pausa entre as ações, a quantidade digitada tecla a tecla e a conferência final relendo a grade do servidor, foram 35 simulações seguidas sem nenhuma perda. No segundo caso, depois de um lote que falhou, a tela mostrava o Tipo Saída BALCÃO e o servidor gravava o campo vazio. Sete requisições saíram assim e ninguém percebeu por duas semanas, porque o relatório era extraído com o filtro BALCÃO e elas não apareciam nele. Hoje o robô só aceita a escolha quando o servidor responde ao pedido que a leva.

**Nunca lançar o mesmo lote duas vezes.** Quando um lançamento é interrompido ou termina sem resposta clara, não dá para saber se o SCPI salvou. Por isso o lote é gravado como "em lançamento" antes de o formulário abrir, e um lote incerto nunca volta sozinho para a fila. Para liberá-lo, o sistema exige uma extração do relatório oficial feita depois da tentativa e nenhuma requisição no intervalo de números em que ela poderia estar. A numeração do SCPI é sequencial, e é isso que faz do intervalo vazio uma prova.

**Conferir cada lote no relatório oficial do ERP.** O robô escreve a marca do lote no campo Observações da requisição. Antes e depois de cada execução, outra sessão do navegador extrai o relatório de requisições do SCPI, e cada lote é comparado com a entrega: tipo, data, centro de custo, códigos e quantidades.

**Tablets com Chrome 79.** O HTMX 4 usa sintaxe que só existe a partir do Chrome 80 e falhava inteiro nos tablets. Passei a servir uma cópia transpilada com o esbuild e troquei por alternativas o CSS que dependia de `:has()`, `inset` e `@container`. Um teste automatizado impede que isso volte.

## Decisões

Registrei as decisões nas especificações antes do código. As principais:

- Qualquer requisição no intervalo de números bloqueia a liberação de um lote incerto, seja qual for o conteúdo. Uma requisição feita à mão no meio da execução também bloqueia: prefiro um lote parado a um lote lançado duas vezes.
- Se a extração do relatório antes do lançamento falha, a execução termina sem lançar nada.
- O saldo continua vindo do SCPI. O sistema não mantém um estoque paralelo.
- O agendador roda dentro do Docker Compose. Descartei uma fila com Celery e Redis, um subsistema novo para três tarefas e um botão.
- Os testes rodam em MariaDB, nunca em SQLite, porque as travas de linha e as transações precisam se comportar como no servidor.

Escrevi o código com assistentes de IA (Claude e Codex). As 15 especificações, as regras de negócio, as decisões e a revisão são minhas.

## Resultado

Em uso desde 20/10/2026. Até 10/12/2026:

- 442 pedidos e saídas passaram pelo sistema: 389 registrados no balcão pelo almoxarifado e 53 pelos formulários (25 de limpeza, 26 de peças de viaturas e 2 de outros materiais).
- 435 requisições de saída lançadas no SCPI a partir do sistema, com 1.118 itens.
- 340 lotes conferidos com o relatório oficial entre 06/11 e 04/12, todos comprovados. Nos 3 lotes que ficaram incertos, a conferência achou o intervalo vazio: o SCPI não os tinha salvo.
- 7 entradas de material por pedido de compra lançadas pelo robô de entradas.
- 3.219 testes automatizados.

Os totais vêm de contagens numa cópia do banco de produção de 10/12/2026. O número de testes vem do `pytest --collect-only` no commit `7a6c0a9`.
