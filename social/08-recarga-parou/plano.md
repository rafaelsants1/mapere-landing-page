# Vídeo 08: "A recarga parou no meio? 3 motivos"

Primeiro curto do T3 (duração) do plano de alcance (`social/_estrategia/plano-alcance.md`, seção 6). Feito com a skill `novo-video` e o motor em `social/_motor/`. Pronto e aprovado pelo Rafael em 08/12/2026: `video/mapere-recarga-parou.mp4`, com 22,7 s. Legendas e folha de upload em `legendas.md`.

- Postagem: em dia útil, às 19h. Sugestão: terça, 08/12.
- **T3, o critério fixado em 16/11:** no TikTok, os curtos com o dobro da conclusão (% que viu até o fim) dos longos. A comparação é com o longo novo do T3 ("Carregador quebrado na estrada", ainda por fazer) e com o 03b. Leitura definitiva em 72 h. Apoio: tempo médio dividido pela duração, nas duas redes.
- **T2, a leitura que segue nos vídeos novos:** % em 6 s ÷ % em 3 s, com o critério de 60%. Aqui a marca só aparece no fecho.
- Calendário: o T3 era de 30/11 a 04/12 e não foi produzido. Nada foi postado entre 25/11 (o 07) e 08/12 (confirmado pelo Rafael).

## Tema

Escolha do Rafael em 08/12, entre os três temas do T3 tirados dos termos de busca do TikTok (`social/_estrategia/analise-2026-11-25.md`, seção 7): "A recarga para sozinha no meio: por quê". O termo mais forte era "Recarga minima … desconecta ao chegar em 30 reais como configurar" (11,8% das buscas da conta em 7 dias).

## Fatos conferidos antes do roteiro

O Gemini estava sem cota (a API respondeu como plano gratuito, com limite zero no Pro). A checagem foi feita pela busca na web, em 08/12.

| Fato | Fonte | Como entrou |
|---|---|---|
| O carro para a recarga no limite de carga configurado | [manual da Hyundai](https://ownersmanual.hyundai.com/full_webhelp/SX2EV/2025/es_GN/topic_u0c_5tg_ocg.html), [Revista Oeste](https://revistaoeste.com/variedades/carregar-carro-eletrico-ate-80-preserva-a-bateria/) | dica 2 |
| Carro e carregador perdem a comunicação; tirar e encaixar de novo costuma resolver | [boletim da BMW](https://bmwtechinfo.bmwgroup.com/sib_attachments/B61%2025%2023%20Attachment%20BEV%20%20Reasons%20For%20NoSlow%20DC%20Charging%20Complaint%20.pdf), [guia de oficina](https://ev.care/en-ae/ev-repair/byd/dc-fast-charging-slow-or-interrupted) | dica 3 |
| A sessão para no valor escolhido no app | o próprio termo de busca; não achei documentação que valha para todos os apps | dica 1, em forma condicional: "se você marcou um valor" |
| Bateria quente ou fria reduz ou pausa a carga rápida | [boletim da BMW](https://bmwtechinfo.bmwgroup.com/sib_attachments/B61%2025%2023%20Attachment%20BEV%20%20Reasons%20For%20NoSlow%20DC%20Charging%20Complaint%20.pdf) | só na legenda do Instagram |

## Roteiro (checkpoint 1, aprovado em 08/12)

**Título fixo:** "A recarga parou / no meio? 3 motivos". Sem barra de capítulos: no T3, o curto é "uma ideia, sem capítulos". As dicas têm um cabeçalho simples ("1. O app", "2. O carro", "3. A conversa") no lugar do título.

| # | Tempo | Fala | Na tela |
|---|---|---|---|
| 1 | 0,20–2,78 s | [urgent] Bateria no fim, e a recarga parou sozinha. | O carro já está carregando no primeiro quadro, com a bateria subindo de 6% e a energia andando no cabo. No "parou", a energia some, a tela do carregador mostra o sinal de parar e sobe a etiqueta "recarga encerrada". A estação se aproxima devagar |
| 2 | 2,93–5,46 s | Três coisas pra conferir antes de trocar de carregador. | Três quadros: celular, carro e plugue. No "trocar", eles acendem um depois do outro |
| 3 | 5,96–9,65 s | [conversational] Um: o app. Se você marcou um valor, ela para quando chega nele. | Celular com um app genérico: "valor escolhido R$ 30,00". Um toque no valor, a barra anda e para no valor: "Recarga encerrada · valor atingido". Tela ilustrativa |
| 4 | 10,15–14,04 s | Dois: o carro. Se tem limite de carga, ela para quando chega nele. | Tela do carro com a bateria em 62%. No "limite", entra o marco de 80%. A carga sobe até o marco e para: "recarga concluída" |
| 5 | 14,54–19,72 s | Três: o carro e o carregador perderam a conversa. Tira, espera e encaixa de novo. | A estação volta, com um fio pontilhado andando entre a tela e o carro. No "conversa", o fio para e ganha um X. O cabo sai, a tela mostra três pontos, o cabo volta, e a energia e a bateria voltam a subir |
| 6 | 20,42–21,90 s | Siga pra acompanhar a construção. | A luz do carregador vira o ponto do logo |

As duas primeiras frases batem com a regra do gancho: a situação de tensão termina em 2,78 s, e a promessa começa em 2,93 s.

## Narração

Voz Matheus Alves (`wSbRKUhF0tUmkj9exCud`), modelo `eleven_v4`, flow `V0f4L5F6N8LWYctE0vCQ` ("Vídeo 08 - narração").

- **Tom (checkpoint 2):** o Rafael escolheu o urgente, entre urgente, firme e irritado, ouvindo as prévias de `_fonte/previa/tons/`. O urgente tinha a fala mais curta (2,72 s), e por isso a promessa ficou perto dos 3 s.
- Na narração inteira, `[urgent]` vai só no gancho e na promessa, e `[conversational]` entra do "Um:" em diante, como no 06.
- **Take:** A (20,72 s). A B (20,48 s) também está em `_fonte/audio/`. Trocar não gasta crédito: `node _motor/narracao.mjs 08 b`, depois `legenda.mjs` e o render.
- Pausas: 0,15 s depois da linha 1, para a promessa entrar perto dos 3 s; 0,5 s entre as dicas; 0,7 s antes da chamada.
- **Créditos:** 1.046 de 2.000 (ver `_fonte/creditos.md`).

## Checagens (08/12)

- Movimento entre o quadro de 0 s e o de 0,5 s: 1,08% dos pixels.
- Zona segura: nada fora, nos 681 quadros, na varredura e no render.
- MP4: 1080×1920, H.264, 30 fps, AAC, 22,7 s, 1,4 MB. Volume integrado de −14,7 LUFS e pico de −1,2 dBFS. A voz começa em 0,20 s.
- A capa (2,35 s) cabe no recorte 3:4.

## Como refazer, sem gastar crédito

Em `social/`:

1. `node _motor/narracao.mjs 08 a`
2. `node _motor/legenda.mjs 08`
3. `node _motor/quadros.mjs 08` e `node _motor/quadros.mjs 08 --folha 1.5`
4. `node _motor/renderizar.mjs 08 --sem-previa`
5. `node _motor/capa.mjs 08`

## O que aprendi para o motor

- Na cena, um `fromTo` com `autoAlpha: 1` no "de" desenha o elemento desde o quadro 0, porque o GSAP aplica o "de" na hora. Para aparecer só na marca, use `tl.set` e depois `tl.to`.
- O `{4|quatro}` da tela só casa com uma palavra falada. "80%" falado como "oitenta por cento" não funciona; por isso o 80% ficou só no desenho.
- O fecho do kit aceita um "posto" falso (`{ tela, anel, cheio }`). Aqui ele foi a luz do carregador, e o mapa não precisou aparecer.
