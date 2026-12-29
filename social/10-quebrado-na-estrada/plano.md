# Vídeo 10: "Carregador quebrado na estrada?"

O longo que faltava no T3 (duração) do plano de alcance (`social/_estrategia/plano-alcance.md`, seção 6). Feito com a skill `novo-video` e o motor em `social/_motor/`. Tema, visual e voz escolhidos pelo Rafael.

- **Animação inteira por código:** 3D em linha, com Three.js, num plano contínuo do primeiro quadro ao logo. Nenhuma imagem ou clipe de IA.
- **Limite do T3:** o vídeo tem 33,6 s, um pouco abaixo dos 35 a 40 s previstos para o longo. Visual e tema também mudaram em relação ao 08 e ao 09, então a comparação não isola a duração.
- Chamada final: "Siga pra acompanhar a construção.", sem mudança. O pedido de envio é o T4.

## Fatos conferidos antes do roteiro

| # | O que o vídeo diz | Fonte |
|---|---|---|
| F1 | Parar antes de precisar, com folga de bateria | [Motor Show](https://motorshow.com.br/viajar-carro-eletrico-planejar-recargas-ferias), [Canaltech](https://canaltech.com.br/carros/5-dicas-para-viajar-com-carros-eletricos-no-brasil/) |
| F2 | Relatos mais recentes de outros motoristas dizem mais sobre o posto | [PlugShare](https://help.plugshare.com/hc/en-us/articles/6522559468563) |
| F3 | Mais devagar, o carro gasta menos | [Volvo](https://www.volvocars.com/br/support/car/s60-twin-engine/article/5fad0b9d8e2b1115c0a8015136e209f3/) |

Ressalva: sair com uma segunda parada marcada, e com bateria para chegar nela, é conclusão nossa a partir do F1. Não achei fonte que diga isso com essas palavras.

## Roteiro

**Título fixo:** "Carregador quebrado / na estrada?". Capítulos: "Pare antes", "Marque a segunda" e "Veja os relatos".

| # | Tempo | Fala | Na tela |
|---|---|---|---|
| 1 | 0,20–3,01 s | Bateria no fim, e o carregador da estrada tá apagado. | O carro chega com 9%, o carregador apaga: "Com defeito" |
| 2 | 3,42–5,07 s | Três jeitos de não ficar na mão. | A câmera sobe; a luz percorre a estrada e marca 1, 2 e 3 |
| 3 | 5,47–10,84 s | Um: para antes de precisar. Com bateria sobrando, carregador quebrado vira só um desvio. | O carro para com 40%, o posto apaga e ele segue viagem |
| 4 | 11,41–16,08 s | Dois: já sai com uma segunda parada marcada. E guarda bateria pra chegar nela. | Do alto, a luz liga o posto com defeito ao próximo |
| 5 | 16,64–21,73 s | Três: antes de ir, vê o que outros motoristas contaram do posto. Quanto mais recente, melhor. | A câmera gira em volta do posto; os relatos antigos somem e o de 20 min acende |
| 6 | 22,26–26,26 s | Já tá no aperto? Vai mais devagar, com segurança. O carro gasta menos. | O carro freia e o alcance cresce até o posto |
| 7 | 26,71–30,89 s | O Mapere vai mostrar se o posto tá funcionando e há quanto tempo alguém confirmou. | "Livre · há 4 min" |
| 8 | 31,29–32,77 s | Siga pra acompanhar a construção. | A luz do posto vira o ponto do logo |

Relatos e status aparecem na tela como ilustrativos.

## Quem fez o quê

- **Claude (Opus 5.6):** pesquisa, roteiro, cena 3D, motor, geração da voz, checagens e textos.
- **OpenCode, pelo Maestri:** ganchos alternativos (`_fonte/equipe/ganchos-opencode.md`), que não entraram; render final e capa.
- **Rafael:** aprovou o roteiro, o teste do gancho e a versão final.

## Narração

- **Voz:** Charon, do Gemini (`gemini-speak`), tom direto, **take B**. O gancho tem 2,8 s, um pouco acima da regra de 2,5 s.
- O Rafael pediu outro sotaque e entonação. Ouviu 4 amostras (`_fonte/audio/tons/`) e uma segunda versão inteira, neutra com ênfase (take C, 29,6 s, gancho de 2,35 s). **Preferiu a primeira versão.** As takes A, C e D ficam em `_fonte/audio/`.
- Foram 8 chamadas, todas em `_fonte/creditos.md`.

## Checagens

- Movimento entre o quadro de 0 s e o de 0,5 s: 45,61% dos pixels.
- Zona segura: nada fora, nos 1.007 quadros, na varredura e no render.
- MP4: 1080×1920, H.264, 30 fps, AAC, 33,6 s, 13,2 MB. Volume integrado de −14,0 LUFS e pico de −1,4 dBFS.
- O arquivo passa do limite do conector do Drive (cerca de 7,4 MB); as linhas finas em movimento pesam mais que os desenhos chapados dos vídeos anteriores. No Drive fica uma cópia leve (CRF 27, 6,3 MB), só para arquivo; o original, para postar, está em `video/` e na branch `social`.
- A capa (3,17 s, com o carregador já apagado) cabe no recorte 3:4.
- A voz foi conferida de ouvido só pelo Rafael; o alinhador não confere o texto dito.

## Como refazer, sem gastar crédito

Em `social/`:

1. `npm --prefix _motor install`
2. `python _motor/alinhar.py 10 b`
3. `node _motor/narracao.mjs 10 b`
4. `node _motor/dados.mjs 10` e `node _motor/legenda.mjs 10`
5. `node _motor/rascunho.mjs 10 --som` para uma prévia rápida com voz
6. `node _motor/quadros.mjs 10`
7. `node _motor/renderizar.mjs 10 --sem-previa`
8. `node _motor/capa.mjs 10`

## O que aprendi para o motor

- O 3D virou peça do kit: `_motor/kit/mundo3d.js`, com a câmera por chaves que não passa do ponto.
- `_motor/rascunho.mjs` captura em partes paralelas e entrega a prévia com voz em pouco mais de um minuto.
- `_motor/alinhar.py` escolhe as pausas pela duração esperada de cada trecho, em vez de só contá-las.
- As cenas são presas às marcas da fala. Trocar de take reencaixa o vídeo inteiro, mas ainda é preciso rever as transições.
