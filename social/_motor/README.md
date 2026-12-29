# Motor dos vídeos do Mapere

Pipeline compartilhado dos vídeos verticais (TikTok e Reels). A cena é HTML e SVG animados com GSAP numa linha do tempo determinística. O Playwright, usando o Edge do sistema, captura quadro a quadro, e o ffmpeg monta o MP4 com a narração da ElevenLabs. Ele veio do vídeo 03 e fez o vídeo 04 inteiro. Quem conduz é a skill `/novo-video` (`.claude/skills/novo-video/SKILL.md`).

## Um vídeo = uma pasta

```
social/NN-slug/
  plano.md            decisões e roteiro legível
  legendas.md         texto do post (Instagram e TikTok)
  _fonte/
    roteiro.json      fonte única: fala, tela, pausas, capítulos, marcas, prévia, capa
    cena.html         só o desenho próprio do vídeo; o resto vem do kit
    fundo.png         (opcional) imagem 9:16 gerada por IA para o gancho
    fundo.mp4         (opcional) clipe 9:16 gerado por IA; vira fundo-quadros/ (gerado; não editar)
    creditos.md       cada chamada à ElevenLabs e o custo
    audio/            takes, transcrições, narracao.wav, alinhamento.json
    dados.js, legenda.js, legenda.json   gerados; não editar
  video/              MP4 final, capa.png e capa-3x4.png
```

`social/_motor/modelo/` tem o ponto de partida: o `roteiro.json` e a `cena-exemplo-04.html` (cópias do vídeo 04).

## roteiro.json

- `linhas[].fala`: o texto que vai para a voz.
  - `[firm]` e outras marcações de tom do `eleven_v4` não são faladas.
  - `{0.6}` depois de uma frase pede 0,6 s de silêncio antes da próxima. Sem ele, fica a pausa da própria take.
  - `{+0.5}` depois de uma palavra, no meio da frase, põe 0,5 s a mais ali, para dar ênfase.
- `linhas[].tela`: a legenda, em blocos de até ~20 letras separados por `|`. `{4|quatro}` mostra "4" e casa com "quatro" na voz. Sem `tela`, a legenda é dividida sozinha.
- `capitulos`: `[{ nome, linha }]`. A barra de capítulos acende no início da linha.
- `marcas`: `"nome": "linha:palavra[#n][:fim]"`. A cena usa as marcas como `k.m.nome`. Também existem as automáticas `L1..Ln`, `L1fim..`, `cap1..`, `siga`, `fimFala` e `fim`.
- `previa`: `[{ nome, t: "marca+0.3" }]`, os quadros da prévia. `capa`: `{ t, desce, titulo }`.

## Comandos (rodar em `social/`)

| Passo | Comando | O que faz |
|---|---|---|
| texto da voz | `node _motor/voz.mjs 04` | confere tela × fala, mostra o texto exato para a ElevenLabs e o custo |
| dados | `node _motor/dados.mjs 04` | mapa, logo e ícones da landing → `dados.js` |
| legenda estimada | `node _motor/legenda.mjs 04 --plano` | tempos estimados, para montar a cena antes da voz |
| narração | `node _motor/narracao.mjs 04 a` | take + transcrição → `narracao.wav` com as pausas do roteiro |
| tempo das palavras, sem ElevenLabs | `python _motor/alinhar.py 04 a` | para voz sem transcrição (Gemini, gravação própria): take MP3 → `narracao-take-a.palavras.json`. Rode antes do `narracao.mjs` |
| legenda real | `node _motor/legenda.mjs 04` | tempos reais por palavra |
| prévia | `node _motor/quadros.mjs 04` | um PNG por item da prévia, a checagem de movimento, a folha com a zona segura e a varredura de todos os quadros a 30 fps. Falha se algum texto sair da zona em qualquer quadro, e grava o pior quadro de cada caso em `previa/_fora/N.png`. Também falha se o quadro de 0 s e o de 0,5 s forem iguais (regra do T1: algo se mexe desde o primeiro quadro), e avisa sem barrar se menos de 1% dos pixels mudou. Os dois quadros ficam em `previa/_movimento/`. Com `--sem-varredura`, só a prévia e o movimento |
| rascunho rápido | `node _motor/rascunho.mjs 04 [de] [ate] --som` | MP4 de prévia capturado em partes paralelas (`--partes 3`), com a narração se pedir `--som`. Volume e qualidade são de prévia; o final sai do `renderizar.mjs` |
| folha | `node _motor/quadros.mjs 04 --folha 1.5` | um quadro a cada 1,5 s, para conferir o movimento |
| quadros soltos | `node _motor/quadros.mjs 04 nada+0.2 12.5 --zona` | |
| vídeo | `node _motor/renderizar.mjs 04 --sem-previa` | MP4 com CRF 19, -14 LUFS, BT.709. No fim, avisa (sem barrar) se algum texto saiu da zona segura em algum quadro |
| capa | `node _motor/capa.mjs 04` | `capa.png` e o recorte 3:4, com a checagem do título |

## A cena (kit)

`cena.html` carrega `kit.css`, o GSAP, `dados.js`, `legenda.js` e `kit.js`, e chama `Kit.iniciar({ fundo?, fundoVideo?, nomesDosCapitulos?, montar(k), desenhar?(t, k) })`.

Fundo em vídeo (desde o vídeo 05): ponha o clipe em `_fonte/fundo.mp4` e use `fundoVideo: true` (ou `{ ini, velocidade }`). O `palco.mjs` extrai os quadros para `_fonte/fundo-quadros/` quando o MP4 muda, e o kit troca o quadro em cada `__ir`, então o render continua determinístico. Na cena, `#fundo .foto` é o próprio clipe: dá para animar escala, desfoque e opacidade como na foto.

O `k` traz:
- `tl` (a linha do tempo) e `m` (as marcas);
- os helpers `svg`, `html`, `icone`, `chip(pai, st, texto, nota, grande)` e `etiqueta(texto, [x,y], de, ate).mostra(t).some(t)`, além de `entra`, `sai` e `caminho`;
- `capitulos.sai(t)`;
- o mapa: `mapa.enquadrar`, `posto`, `abre`, `troca`, `mostrar` e `avancar`;
- o fecho: `fecho.acende(posto, t)` e `fecho.logo(t)`.

Sozinho, o kit cuida do título, da barra de capítulos, da legenda palavra por palavra (a última linha vira a chamada sob o logo), do ponto aceso que voa até o logo e do contrato com o motor (`data-pronto`, `__ir` e `__marcas`).

Mundo 3D em linha (desde o vídeo 10): rode `npm --prefix _motor install` e carregue `kit/three.js` e `kit/mundo3d.js`. O `three.js` é gerado com `npm --prefix _motor run tres`.
- `Mundo3D({ canvas, fov, neblina })` cria a cena, com `solido`, `linhas`, `fio` e `brilho` para os traços e as luzes.
- `camera([{ t, pos, alvo, parado }])` recebe as chaves em ordem de tempo; a câmera não passa do ponto de uma chave. `parado: true` chega e sai com velocidade zero.
- No `desenhar(t)`, chame `posiciona(t)` e `desenha()`. `projeta(p)` converte um ponto do mundo em pixels do palco, para prender uma etiqueta a um objeto.
- Exemplo completo: `10-quebrado-na-estrada/_fonte/cena.html`.

Câmera com profundidade (desde o vídeo 09): carregue também `kit/camera.js`. O mundo é um único `<svg>` com camadas `<g data-prof="p">`: 1 é o plano da ação, menos de 1 fica atrás e mais de 1 fica na frente.
- `Camera({ ancora, inicio: { x, y, s } })` cria a câmera.
- `vai(t, duracao, { x, y, s }, ease)` move. Os movimentos entram em ordem; se um começar antes de o anterior acabar, dá erro.
- `treme(t, amplitude)` dá um tranco curto, como numa batida.
- `aplica(t, camadas)` vai dentro do `desenhar(t)`, e `projeta(t, [x, y], p)` converte um ponto do mundo em pixels do palco.
- No close, apague o que está em volta (roda, prédios), senão o traço cresce junto e disputa a atenção. Exemplo: `09-nao-carrega-nesse/_fonte/cena.html`.

Regras que o kit já segue: status sempre com ícone e texto, texto essencial dentro da zona segura (`ZONA` em `palco.mjs`) e nada de chama, fumaça ou fogo.

## Armadilhas conhecidas

- Clipe por IA costuma trazer placa e tela com rabiscos. Trate antes de salvar `fundo.mp4`: o vídeo 05 desfoca a placa com uma caixa de borda suave que anda com o carro (comando em `05-quem-vem-depois/plano.md`) e cobre a tela do carregador com um elemento da cena.
- Com clipe de fundo, o MP4 final passa de 7 MB. Para o Drive, gere uma cópia mais leve.

- No GSAP, `x` num `<g>` de SVG sobrescreve o `transform` do atributo. Para posicionar, use um `<g transform>` externo e anime o grupo de dentro.
- Na ElevenLabs, escrever "vertical 9:16" no prompt de imagem não muda o formato. É preciso pôr `aspect_ratio: 9:16` no nó (`creative_update_node`) antes de rodar.
- A ElevenLabs entrega a fala corrida. As pausas sempre entram depois, no `narracao.mjs`, sem gastar crédito.
- `alinhar.py` precisa do Windows com a voz "Microsoft Maria Desktop" (pt-BR) e de Python com numpy e scipy. Ele supõe que cada pausa da take cai em ponto, interrogação, exclamação ou dois-pontos. Entre todas as pausas da take, ele escolhe as que melhor casam com a duração esperada de cada trecho, e imprime a razão entre as duas (`x1.04`). Trecho fora de x0.6 a x1.6 sai com CONFIRA: ajuste `--pausa` ou ouça ali. Use `--saida` para testar sem sobrescrever. Ele também não confere se a voz disse o texto certo.
- O `narracao.mjs` só acrescenta silêncio. Se a pausa da take já é maior que o `{n}`, fica a da take.
- O VS Code não toca AAC. Para ouvir no editor, gere uma cópia com áudio MP3. No celular, o MP4 final toca normal.
