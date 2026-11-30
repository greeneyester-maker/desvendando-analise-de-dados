# Auditoria — Inserção das Ilustrações do Livro

**Obra:** Desvendando o Mundo da Análise de Dados — José Cabral  
**Escopo:** 27 ilustrações mapeadas · 25 disponíveis em disco · 2 ausentes

## 1. Status por figura

| # | Arquivo | Capítulo | Legenda | Status |
|---|---|---|---|---|
| 1 | `fig-01-01-ciclo-vida-analise-dados.svg` | id: "capitulo-1-fig-01" | Figura 1.1 | ✅ inserida |
| 2 | `fig-05-02-exploratorio-vs-explicativo.svg` | id: "capitulo-1-fig-05" | Figura 5.2 | ✅ inserida |
| 3 | `fig-08-01-tabela-executiva-sparklines.svg` | id: "capitulo-2-fig-08" | Figura 8.1 | ✅ inserida |
| 4 | `fig-02-01-cinco-tipos-graficos.svg` | id: "capitulo-2-fig-02" | Figura 2.1 | ✅ inserida |
| 5 | `fig-06-05-serie-temporal-anotada.svg` | id: "capitulo-2-fig-06" | Figura 6.5 | ✅ inserida |
| 6 | `fig-06-04-boxplot-distribuicao.svg` | id: "capitulo-2-fig-06" | Figura 6.4 | ✅ inserida |
| 7 | `fig-ap-01-arvore-escolha-grafico.svg` | id: "capitulo-2-fig-ap" | Figura A.1 | ✅ inserida |
| 8 | `fig-02-02-pizza-vs-barras.svg` | id: "capitulo-2-fig-02" | Figura 2.2 | ✅ inserida |
| 9 | `fig-07-02-densidade-dashboard.svg` | id: "capitulo-3-fig-07" | Figura 7.2 | ✅ inserida |
| 10 | `fig-03-01-razao-dados-tinta.svg` | id: "capitulo-3-fig-03" | Figura 3.1 | ✅ inserida |
| 11 | `fig-03-02-leis-gestalt.svg` | id: "capitulo-3-fig-03" | Figura 3.2 | ✅ inserida |
| 12 | `fig-04-01-uso-estrategico-cinza.svg` | id: "capitulo-4-fig-04" | Figura 4.1 | ✅ inserida |
| 13 | `fig-04-02-caso-regiao-sul.svg` | id: "capitulo-4-fig-04" | Figura 4.2 | ✅ inserida |
| 14 | `fig-07-01-dashboard-tela-unica.svg` | id: "capitulo-5-fig-07" | Figura 7.1 | ✅ inserida |
| 15 | `fig-06-01-anatomia-grafico.svg` | id: "capitulo-6-fig-06" | Figura 6.1 | ✅ inserida |
| 16 | `fig-08-02-grafico-declive-slopegraph.svg` | id: "capitulo-6-fig-08" | Figura 8.2 | ✅ inserida |
| 17 | `fig-06-03-dispersao-tendencia.svg` | id: "capitulo-6-fig-06" | Figura 6.3 | ✅ inserida |
| 18 | `fig-06-02-histograma-bins.svg` | id: "capitulo-6-fig-06" | Figura 6.2 | ✅ inserida |
| 19 | `fig-09-01-checklist-auditoria-visual.svg` | id: "capitulo-6-fig-09" | Figura 9.1 | ✅ inserida |
| 20 | `fig-09-02-armadilhas-correlacao-simpson.svg` | id: "capitulo-6-fig-09" | Figura 9.2 | ✅ inserida |
| 21 | `fig-05-01-storyboard-tres-atos.svg` | id: "capitulo-7-fig-05" | Figura 5.1 | ✅ inserida |
| 22 | `fig-04-03-sistema-grade-hierarquia.svg` | id: "capitulo-8-fig-04" | Figura 4.3 | ✅ inserida |
| 23 | `fig-ap-02-guia-paletas-acessiveis.svg` | id: "capitulo-8-fig-ap" | Figura B.1 | ✅ inserida |
| 24 | `fig-10-01-fluxo-decisao-data-driven.svg` | id: "capitulo-9-fig-10" | Figura 10.1 | ✅ inserida |
| 25 | `fig-01-02-maturidade-analitica.svg` | id: "capitulo-11-fig-01" | Figura 1.2 | ✅ inserida |

## 2. Figuras do mapa NÃO inseridas (arquivo ausente no disco)

| # | Arquivo esperado | Motivo |
|---|---|---|
| 24 | `fig-10-02-ia-aplicada-fluxo-valor` | não encontrada em `site-livro/imagens/` (nenhum pacote) |
| 27 | `fig-ap-03-trajetoria-sbd` | não encontrada em `site-livro/imagens/` (nenhum pacote) |

> Ambas exigem novo envio dos arquivos. A inserção é automatizada: basta colocar o SVG/PNG
> em `site-livro/imagens/` e rodar `python scripts/build_book_data.py` + `npm run build`.

## 3. Verificações automatizadas

- [PASS] Total de figuras inseridas — 25/25
- [PASS] Arquivos de imagem existentes no disco — 25/25
- [PASS] Ausência de duplicatas — 25 arquivos únicos
- [PASS] Preservação: parágrafos — 343 → 343
- [PASS] Preservação: boxes — 46 → 46
- [PASS] Preservação: headings — 122 → 122
- [PASS] Preservação: listas — 35 → 35
- [PASS] Preservação: citações — 3 → 3
- [PASS] Preservação: checklists — 11 → 11
- [PASS] Preservação: notas de rodapé — 8 → 8
- [PASS] Glossário intacto (55 termos) — 55 → 55
- [PASS] Toda figura tem legenda e alt — 25/25 com caption+alt
- [PASS] figures.ts cobre todos os arquivos — 25 entradas
- [PASS] Arquivos de distribuição idênticos — {'index.html': 3047, 'ABRIR-O-LIVRO-AQUI.html': 3047, 'Desvendando_o_Mundo_da_Analise_de_Dados.html': 3047}
- [PASS] Componente FigureCard.tsx
- [PASS] Componente SupportButton.tsx
- [PASS] Nenhuma figura entre título e primeiro parágrafo — 0

## 4. Decisões editoriais de ancoragem

O mapa manteve referências a seções que não existem no manuscrito real (Apêndices A/B/C, seções de grid no Cap. 4, três atos no Cap. 5 etc.). Cada figura foi ancorada no ponto do texto real que trata do mesmo conceito:

| Figura | Capítulo real | Âncora no texto |
|---|---|---|
| 1.1 ciclo de vida | 1 | abertura (caso do dashboard) |
| 1.2 maturidade analítica | 11 | análise preditiva/prescritiva |
| 2.1 cinco tipos | 2 | após a lista de 5 propósitos |
| 2.2 pizza vs barras | 2 | após o quadro do caso da pizza |
| 3.1 dados-tinta | 3 | após o parágrafo do chartjunk |
| 3.2 Gestalt | 3 | após o 1º parágrafo da seção |
| 4.1 cinza | 4 | após o exemplo das 12 barras |
| 4.2 Região Sul | 4 | após o quadro do caso |
| 4.3 grid | 8 | seção Sistemas de grade |
| 5.1 três atos | 7 | seção A estrutura de três atos |
| 5.2 exploratório vs explicativo | 1 | seção Exploratória vs. explicativa |
| 6.1 anatomia | 6 | fim da Seção I |
| 6.2 histograma | 6 | após o quadro dos dealers |
| 6.3 dispersão | 6 | seção Gráficos de dispersão |
| 6.4 boxplot | 2 | seção Distribuição |
| 6.5 série temporal | 2 | seção Tendência |
| 7.1 dashboard tela única | 5 | seção Exibição em tela única |
| 7.2 densidade | 3 | seção Carga cognitiva |
| 8.1 tabela executiva | 2 | seção Tabelas de resumo vs. detalhadas |
| 8.2 slopegraph | 6 | seção Gráficos de linha |
| 9.1 checklist auditoria | 6 | após o Desafio do Analista |
| 9.2 Paradoxo de Simpson | 6 | fim da Seção II |
| 10.1 fluxo de decisão | 9 | seção A regra do insight único |
| A.1 árvore de escolha | 2 | fim da seção de escolha |
| B.1 paletas acessíveis | 8 | seção Acessibilidade para todos |

## 5. Build e validação em navegador

- `npm run build` (tsc + vite): **zero erros**
- 25/25 imagens com decode validado via `new Image()` em todos os capítulos
- Dark mode: card `oklch(0.24)`, legenda `oklch(0.73)`, sem overflow horizontal
- Responsivo: imagem fluida (708px no desktop, `width: 100%`)
- Posicionamento: nenhuma figura entre título e primeiro parágrafo; nenhuma cortando lista
