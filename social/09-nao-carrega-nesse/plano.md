# Vídeo 09: "Meu carro não carrega nesse carregador"

Segundo curto do T3 (duração) do plano de alcance (`social/_estrategia/plano-alcance.md`, seção 6). Feito com a skill `novo-video`, o motor em `social/_motor/` e dois agentes pelo Maestri. Briefing em `handoff/claude/2026-12-23-video-09.md`.

- **Uma variável a mais no T3:** este vídeo estreia o estilo com câmera e profundidade. O longo que vier depois precisa do mesmo estilo para a comparação de duração valer.
- **E a voz também mudou:** Charon, do Gemini, no lugar do Matheus Alves, da ElevenLabs. Com estilo, voz e tema diferentes, a comparação do 09 com o 08 não isola a duração.
- Chamada final: "Siga pra acompanhar a construção.", sem mudança. O pedido de envio é o T4.

## O que o 08 ensinou (lido em 23/12)

- TikTok: 77% em 1 s, 52% em 3 s, 35% em 6 s e 6,3% até o fim, com 242 visualizações. Instagram: 458 visualizações e 12 s de tempo médio.
- O gancho segurou como o do 03b. A perda está entre 1 e 6 s; dos 8 aos 20 s quase ninguém sai.
- Para o 09: chegar à causa antes dos 6 s, sem frase de preparação, e deixar a chamada final curta.

## Fatos conferidos antes do roteiro (23/12)

| # | Fato | Fonte |
|---|---|---|
| F1 | Existem dois tipos de recarga: a lenta (AC) e a rápida (DC). Na lenta, o carregador de dentro do carro converte a energia. A rápida pula essa peça e vai direto para a bateria | [Electroverse](https://electroverse.com/community/ev-blogs-and-guides/ccs-vs-chademo-vs-type-2-ev-connector-types-explained), [Moottori](https://moottori.fi/uutinen/kysy-autoista-miksi-lataushybrideja-ei-voi-ladata-pikalatauspisteilla/), [Vrum](https://www.vrum.com.br/aceleradas/2026/06/7432522-lento-a-ultrarrapido-entenda-os-tipos-de-carregadores-para-eletricos.html) |
| F2 | A maioria dos híbridos plug-in só aceita a recarga lenta. Há exceções, então não dá para dizer "todo híbrido" | [Moottori](https://moottori.fi/uutinen/kysy-autoista-miksi-lataushybrideja-ei-voi-ladata-pikalatauspisteilla/), [SlashGear](https://www.slashgear.com/2307593/can-you-use-level-3-fast-charger-for-plug-in-hybrid-battery/); exemplo no Brasil: [Motor Show](https://motorshow.com.br/byd-song-pro-gs-a-grande-aposta-chinesa-para-iniciar-a-fabricacao-brasileira) |
| F3 | O plugue rápido mais comum (CCS2) é o plugue lento (Tipo 2) com dois pinos grandes a mais, embaixo. Ele não entra num carro que só tem a entrada lenta | [Electroverse](https://electroverse.com/community/ev-blogs-and-guides/ccs-vs-chademo-vs-type-2-ev-connector-types-explained), [The Driven](https://thedriven.io/2019/05/03/why-cant-the-cable-i-was-given-work-with-certain-types-of-charging-plugs/) |
| F4 | Dá para ver na entrada do carro: com os dois furos grandes embaixo, ela aceita a rápida nesse padrão. Só com a parte de cima, é recarga lenta | [Electroverse](https://electroverse.com/community/ev-blogs-and-guides/ccs-vs-chademo-vs-type-2-ev-connector-types-explained), [Consulta de Placa](https://consultadeplaca.net/blog/conector-carro-eletrico-ccs2-type-2) |
| F5 | O contrário funciona: o plugue lento Tipo 2 entra na parte de cima da entrada CCS2 e carrega devagar | [Electroverse](https://electroverse.com/community/ev-blogs-and-guides/ccs-vs-chademo-vs-type-2-ev-connector-types-explained) |
| F6 | Há mais de um tipo de conector no Brasil, e nem todos servem uns nos outros (GB/T e Tipo 2 são parecidos e não são compatíveis) | [Canaltech](https://canaltech.com.br/carros/carros-eletricos-tipos-conectores-209412/), [Revista Carro](https://revistacarro.com.br/carregador-de-carro-eletrico-conheca-os-tipos-e-conectores/) |

Ressalvas: F4 vale para CCS2; carros com CHAdeMO ou GB/T têm outro desenho. Não achei manual de fabricante sobre F3; são guias e imprensa. Nada disso cita marca no vídeo.

## Roteiro (checkpoint 1, aprovado em 23/12)

**Título fixo:** "Por que o plugue / não encaixa?". Sem barra de capítulos.

| # | Tempo | Fala | Na tela |
|---|---|---|---|
| 1 | 0,22–2,58 s | O carregador tá livre, mas o plugue não encaixa. | O plugue já avança no primeiro quadro. Etiqueta "Livre". Ele bate em "não encaixa" e recua |
| 2 | 3,23–4,89 s | O motivo tá na entrada do carro. | A câmera mergulha na entrada do carro |
| 3 | 5,58–7,64 s | Muito híbrido só aceita a recarga lenta. | "Só a parte de cima: recarga lenta" |
| 4 | 8,35–11,12 s | O plugue rápido tem dois pinos a mais, embaixo. | Entrada e plugue rápido lado a lado; os dois pinos acendem |
| 5 | 11,74–15,82 s | Abre a tampa e olha: tem dois furos grandes embaixo? Aceita a rápida. | A tampa abre, os dois furos acendem, o plugue encaixa |
| 6 | 16,45–18,30 s | Não tem? Procura um carregador lento. | A parte de baixo some; a câmera volta para a rua e o carregador lento encaixa |
| 7 | 19,00–20,63 s | Siga pra acompanhar a construção. | A luz do carregador vira o ponto do logo |

A causa entra em 3,23 s, antes dos 6 s em que o 08 perdia gente.

## Quem fez o quê

- **OpenCode ("Mapere Roteiro"):** ganchos e duas versões do roteiro (`_fonte/equipe/roteiro-opencode.md` e `-v2.md`). A primeira voltou por contradizer o fato F3 e prometer função do app. O Claude corrigiu a segunda (erro de digitação, linhas repetidas e uma linha ambígua). O gancho escolhido é do OpenCode.
- **Antigravity ("Mapere Voz"):** direção de voz (`_fonte/equipe/direcao-voz.md`), com os 3 tons e a recomendação do direto.
- **Claude:** pesquisa dos fatos, correção do roteiro, geração da voz, cena, motor, checagens e textos.
- **Rafael:** aprovou o roteiro, o tom com a voz e o vídeo final.

## Narração

- A ElevenLabs recusou as 6 gerações do gancho e a transcrição por pagamento pendente. A pedido do Rafael, a voz passou para o Gemini (`gemini-speak`). Cada chamada está em `_fonte/creditos.md`.
- **Tom e voz (checkpoint 2):** direto, Charon, entre 3 tons e 2 vozes (`_fonte/audio/gancho/`).
- **Take:** A (gancho de 2,35 s). A B está em `_fonte/audio/`, mas o gancho dela tem 2,71 s.
- **Tempo das palavras:** `_motor/alinhar.py`, sem serviço externo.
- As pausas entre frases ficaram as da take, perto de 0,65 s. O `narracao.mjs` só acrescenta silêncio, não corta, então os `{0.2}` e `{0.3}` do roteiro não tiveram efeito ali.

## Checagens (23/12)

- Movimento entre o quadro de 0 s e o de 0,5 s: 10,53% dos pixels.
- Zona segura: nada fora, nos 643 quadros, na varredura e no render.
- MP4: 1080×1920, H.264, 30 fps, AAC, 21,4 s, 3,6 MB. Volume integrado de −14,0 LUFS e pico de −1,9 dBFS.
- A capa (2,40 s) cabe no recorte 3:4.
- Motor: a narração do 08 sai idêntica depois da mudança no `narracao.mjs`, e o `quadros.mjs 08` continua passando.

## Como refazer, sem gastar crédito

Em `social/`:

1. `python _motor/alinhar.py 09 a`
2. `node _motor/narracao.mjs 09 a`
3. `node _motor/dados.mjs 09` e `node _motor/legenda.mjs 09`
4. `node _motor/quadros.mjs 09` e `node _motor/quadros.mjs 09 --folha 1.5`
5. `node _motor/renderizar.mjs 09 --sem-previa`
6. `node _motor/capa.mjs 09`

## O que aprendi para o motor

- Câmera com profundidade virou peça do kit (`_motor/kit/camera.js`).
- Voz sem transcrição funciona com `_motor/alinhar.py`, desde que as pausas da take batam com a pontuação.
- O Gemini faz pausas longas entre frases. Para um ritmo mais apertado, falta o `narracao.mjs` saber encurtar pausa.
