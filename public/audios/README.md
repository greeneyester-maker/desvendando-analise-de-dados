# Áudios do Site-Livro (resumo + podcast)

Os áudios já estão nesta pasta. O mapa em
`src/components/book/ChapterAudioPlayer.tsx` aponta para estes arquivos
(via `import.meta.env.BASE_URL`, funcionando no GitHub Pages):

## Faixa "Resumo" (síntese rápida, < 2 min)

| Seção do site | Arquivo |
|---|---|
| Prefácio | `Analise de Dados_00prefacio.m4a` |
| Capítulo 1 | `Analise de Dados_cap01.m4a` |
| Capítulo 2 | `Analise de Dados_cap02.m4a` |
| Capítulo 3 | `Analise de Dados_cap03.m4a` |
| Capítulo 4 | `Analise de Dados_cap04.m4a` |
| Capítulo 5 | `Analise de Dados_cap05.m4a` |
| Capítulo 6 | `Analise de Dados_cap06.m4a` |
| Capítulo 7 | `Analise de Dados_cap07.m4a` |
| Capítulo 8 | `Analise de Dados_cap08.m4a` |
| Capítulo 9 | `Analise de Dados_cap09.m4a` |
| Capítulo 10 | `Analise de Dados_cap10.m4a` |
| Capítulo 11 | `Analise de Dados_cap11.m4a` |

## Faixa "Podcast" (conversa com exemplos e metáforas extras)

| Seção do site | Arquivo |
|---|---|
| Capítulo 1 | `podcast_analise_dados_01.m4a` |
| Capítulo 2 | `podcast_analise_dados_02.m4a` |
| Capítulo 3 | `podcast_analise_dados_03.m4a` |
| Capítulo 4 | `podcast_analise_dados_04.m4a` |
| Capítulo 5 | `podcast_analise_dados_05.m4a` |
| Capítulo 6 | `podcast_analise_dados_06.m4a` |
| Capítulo 7 | `podcast_analise_dados_07.m4a` |
| Capítulo 8 | `podcast_analise_dados_08.m4a` |
| Capítulo 9 | `podcast_analise_dados_09.m4a` |

Faltam os podcasts dos capítulos 10 e 11 (e não há podcast do Prefácio).
Nesses casos o player mostra a pílula **Podcast** desabilitada, com o título
"Podcast deste capítulo em breve" — a interface não quebra.

### Como liberar os podcasts 10 e 11

1. Salve os arquivos nesta pasta com os nomes
   `podcast_analise_dados_10.m4a` e `podcast_analise_dados_11.m4a`.
2. Descomente a linha `podcast:` dos respectivos capítulos no mapa
   `CHAPTER_AUDIO` (em `src/components/book/ChapterAudioPlayer.tsx`).
3. Rode `npm run build`.

Notas:

- Formato **M4A (AAC)** — toca em todos os navegadores modernos.
- Se um arquivo for renomeado ou removido, o player exibe o aviso discreto
  "Áudio resumo em breve" (ou "Podcast em breve") no lugar dos controles.
- Para trocar um áudio, substitua o arquivo mantendo o mesmo nome e rode
  `npm run build` (a pasta `public/` é copiada para `dist/` automaticamente).
- Ao alternar entre Resumo e Podcast, o player pausa a faixa anterior, zera o
  tempo e atualiza a duração exibida — nunca dispara reprodução automática.