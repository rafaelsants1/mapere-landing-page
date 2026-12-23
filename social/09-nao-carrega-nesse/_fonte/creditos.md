# Créditos ElevenLabs: vídeo 09

Teto da narração: 2.000 créditos. Sem cena por IA (a cena é só código).

Flow: `pJBIYNyguU0t0w27S0S1` ("Vídeo 09 - narração"). Voz Matheus Alves (`wSbRKUhF0tUmkj9exCud`), modelo `eleven_v4`.

| # | Data | Chamada | O quê | Preço informado | Situação |
|---|---|---|---|---|---|
| 1 | 2026-12-23 | `creative_generate_speech`, 3 × 2 takes | gancho em [matter-of-fact] (nó `o6SqCaBrdxEP5sAQdu7L`), [skeptical] (nó `9i4LA7ZS0jDdvquHcTXf`) e [conversational] (nó `1zwU5aE3RdNaMBjxQPlT`) | 190 | **falhou nas 6**: `charging_failed`, "Your subscription has a failed or incomplete payment". Nenhum áudio saiu. Conferir no painel se algo foi cobrado |

## Troca para o Gemini (23/12, pedido do Rafael)

A assinatura da ElevenLabs não será regularizada agora. A Higgsfield tem 1 crédito e ficou fora. A voz passa a ser do Gemini (MCP `gemini-speak`), paga por uso na API; o servidor não informa o preço.

| # | Data | Chamada | O quê | Situação |
|---|---|---|---|---|
| 2 a 7 | 2026-12-23 | `gemini-speak`, 6 chamadas | gancho em 3 tons (direto, desconfiado, conversa) × 2 vozes (Charon, Iapetus) | ok, em `audio/gancho/` |
| 8 e 9 | 2026-12-23 | `gemini-speak`, 2 chamadas | narração inteira, voz Charon, tom direto (takes A e B) | ok, em `audio/gemini-take-a.wav` e `gemini-take-b.wav`; usada a A |
| 10 | 2026-12-23 | ElevenLabs `creative_transcribe_audio`, take A | tempo por palavra | **falhou**: `charging_failed`; preço informado 113 créditos (não é 0). Trocada por `_motor/alinhar.py`, local e sem custo |
