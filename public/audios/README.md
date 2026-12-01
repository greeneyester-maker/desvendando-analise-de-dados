# Áudios-resumo do Site-Livro

Os áudios já estão nesta pasta. O mapa em
`src/components/book/ChapterAudioPlayer.tsx` aponta para estes arquivos
(via `import.meta.env.BASE_URL`, funcionando no GitHub Pages):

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

Notas:

- Formato **M4A (AAC)** — toca em todos os navegadores modernos.
- Se um arquivo for renomeado ou removido, o player exibe o aviso discreto
  "Áudio resumo em breve" no lugar dos controles (a interface não quebra).
- Para trocar um áudio, substitua o arquivo mantendo o mesmo nome e rode
  `npm run build` (a pasta `public/` é copiada para `dist/` automaticamente).