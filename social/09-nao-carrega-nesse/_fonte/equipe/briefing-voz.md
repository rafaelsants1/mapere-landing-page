Você é diretor de voz. Dirija a narração do vídeo 09 do Mapere, em português do Brasil. Você NÃO gera áudio: escreve a direção, e outra pessoa gera a voz na ElevenLabs (modelo eleven_v4, voz masculina neutra "Matheus Alves", pt-BR).

O VÍDEO: vertical, uns 22 segundos, para TikTok e Instagram. Quem vê é motorista de carro elétrico ou híbrido, que nunca ouviu falar do Mapere. Tom de conversa entre motoristas: calmo, direto, de quem já passou por isso. Nada de locutor de propaganda, nada de drama.

ROTEIRO APROVADO (não mude nenhuma palavra, nem a pontuação):
1. O carregador tá livre, mas o plugue não encaixa.
2. O motivo tá na entrada do carro.
3. Muito híbrido só aceita a recarga lenta.
4. O plugue rápido tem dois pinos a mais, embaixo.
5. Abre a tampa e olha: tem dois furos grandes embaixo? Aceita a rápida.
6. Não tem? Procura um carregador lento.
7. Siga pra acompanhar a construção.

O QUE A TELA FAZ: 1 o plugue avança, bate e recua em "não encaixa". 2 a câmera entra na tampa do carro. 3 close da entrada. 4 os dois pinos acendem em "dois pinos". 5 os dois furos aparecem em "furos", e a luz corre no cabo em "rápida". 6 a câmera se afasta, e o plugue lento encaixa em "lento". 7 a luz vira o logo.

FORMATO DAS MARCAÇÕES (só estas três):
- [tom]: uma palavra em inglês, no começo de uma linha. Exemplos que já funcionaram: [urgent], [conversational], [firm], [matter-of-fact], [skeptical]. Mudar de tom a cada linha deixa a voz instável: use no máximo 3 no roteiro inteiro.
- {0.6} depois do ponto final ou da interrogação: silêncio de 0,6 s antes da próxima frase.
- {+0.5} depois de uma palavra no meio da frase: 0,5 s a mais ali, para dar ênfase.

LIMITES DE TEMPO:
- A linha 1 precisa caber em 2,5 s.
- A pausa depois da linha 1 fica em até 0,2 s: a linha 2 tem que entrar perto dos 3 s.
- A soma de todas as pausas fica em até 3 s.
- No vídeo anterior, metade das pessoas saiu entre 1 e 4 segundos. Não ponha pausa longa ali.

ENTREGA: escreva UM arquivo, G:/mapere/social/09-nao-carrega-nesse/_fonte/equipe/direcao-voz.md, com:
1. "Tons do gancho": 3 tons DIFERENTES para a linha 1, cada um com a marcação [tom] e o motivo em uma frase.
2. "Direção por linha": tabela com # | Fala marcada (com [tom], {n} e {+n} já no lugar) | Palavra com ênfase | Como dizer.
3. "Palavras de risco": palavras que a voz sintética pode errar ou engolir nesta narração, e o que ouvir para conferir.
Não edite nenhum outro arquivo. Não use git. Não pesquise na web.

Quando terminar, rode no shell: maestri ask "Claude Code -  Orquestrador" "Mapere Voz: direcao entregue"
(o nome tem dois espaços depois do hífen)
