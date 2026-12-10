---
title: "Fiscal de Obras: obras federais paradas no Paraná"
category: Dados públicos
order: 3
status: Demonstração, não contratado
summary: Mapa das 6.808 obras federais no Paraná, com três fontes oficiais. Cada número diz a fonte e a data; os alertas apontam obras a verificar.
lead: Feito para um gabinete parlamentar. Mostra as obras federais paradas, atrasadas ou sem início no Paraná, cruzando o Obrasgov.br, o Portal da Transparência e os tribunais de contas, com coleta toda noite.
verification: cada nota de empenho é buscada no Portal da Transparência e mostrada ao lado do valor do Obrasgov.br; 3.619 de 3.679 achadas em 10/12/2026.
seal:
  label: 3.619 de 3.679 notas achadas no Portal
  source: Portal da Transparência
  anchor: resultado
limits:
  title: O que falta (10/12/2026)
  items:
    - Nenhuma obra foi conferida à mão até agora. Os alertas apontam obras a verificar, não irregularidades comprovadas.
    - A coleta roda num Mac. Sem rede no horário, ela falha e o site segue com os últimos dados completos.
    - Nas obras de prefeitura ou estado, o pago é o repasse federal, não o pagamento à empresa.
tags: [Django, MapLibre, SQLite, htmx]
stack: [Python, Django 6, SQLite, htmx 2, Alpine.js, MapLibre GL JS, Tailwind CSS 4, Docker]
officialSource: Obrasgov.br, Portal da Transparência, TCE-PR e TCU
context: Demonstração para um gabinete parlamentar
year: 2026
links:
  code: https://github.com/joaozuneda11/fiscal-de-obras
  demo: https://fiscal-fiscal-de-obras.mrn5ls.easypanel.host/
media:
  kind: capture
  src: fiscal-de-obras/video.jpg
  alt: Tela do Fiscal de Obras aproximada nos indicadores de obras paradas, atrasadas e sem início, cada um com a fonte e a data, com a legenda "O mapa das obras federais no Paraná, com dado oficial".
video:
  src: /projetos/fiscal-de-obras/fiscal-de-obras.mp4
  size: MP4, 2,9 MB
  captions: /projetos/fiscal-de-obras/fiscal-de-obras.vtt
  description: "Vídeo de 25 segundos, sem narração, com telas da demonstração pública: indicadores, mapa, selos de fonte e data, um alerta de obra a verificar e as páginas dos tribunais de contas e da Itaipu."
---

## Problema

Onde há obras federais paradas ou atrasadas no Paraná? A resposta estava espalhada: situação e prazo no Obrasgov.br, empenho e pagamento no Portal da Transparência, apontamentos no TCE-PR e no TCU. E o dado precisava se atualizar sozinho.

## Restrições

- Tom neutro. Um alerta não pode soar como acusação.
- A coleta do TCE-PR e do TCU roda num Mac, não na nuvem.

## O que foi difícil

**A fonte oficial punha a obra no lugar errado.** As escolas e creches do FNDE vinham todas no mesmo ponto, no centro de Curitiba. O sistema tira o município do nome da obra ("Escola X - Cambira - PR") e leva a obra para lá: 1.227 das 1.360 obras do FNDE. Obra sem local confiável fica fora do mapa, em vez de inflar um município: 414 no total.

**Cada número precisa dizer de onde veio.** Cada valor leva um selo com a fonte e a data. Empenhado e pago saem do Portal, com link para a nota. Situação, prazo e execução física são informados pelo órgão.

## Decisões

- A tela nunca consulta a API na hora. Lê uma cópia local, atualizada pela coleta.
- Pelo desenho da coleta, a gravação é tudo ou nada: se vier mais de 0,5% abaixo do total da fonte, o retrato anterior continua valendo.
- Mudanças de situação, prazo e valor viram histórico: 2.651 até 10/12/2026.
- O valor do Obrasgov.br e o do Portal ficam lado a lado. Nenhum sobrescreve o outro.
- Os apontamentos dos tribunais ficam num mapa separado, sem parear com as obras. Um pareamento errado seria uma acusação errada.

Código escrito com o Claude Code. Regras, indícios e revisão são meus.

## Resultado

Situação em 10/12/2026, no banco da última coleta completa (09/12/2026):

- 6.808 obras federais no Paraná: 63 paradas, 247 atrasadas e 2.015 sem início.
- 2.175 obras com empenho; 3.619 das 3.679 notas achadas no Portal da Transparência.
- 190 obras paralisadas declaradas ao TCE-PR com recurso federal e 274 empresas e entidades do Paraná nas listas do TCU.
- 12 coletas completas das obras entre 28/11 e 09/12.
- A demonstração pública também mostra os convênios e patrocínios da Itaipu.

A demonstração pública usa uma cópia anterior do banco, por isso alguns números dela diferem.
