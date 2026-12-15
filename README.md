# Site-Livro - Desvendando o Mundo da Analise de Dados

> ⚖️ **Cânon ativo (11/12/2026):** bios, anos de experiência, cargo e cronologia do autor são decididos em `Meus Projetos\03-Canon\BIO-CANONICA.md` (mapa do ecossistema: `Meus Projetos\LEIA-ME.md`). Leia-o antes de editar qualquer um desses temas.

Edicao digital interativa do livro de **Jose Cabral**, com a obra completa (Prefacio, Capitulos 1 a 11, Glossario e Sobre o Autor) e a identidade visual do portfolio profissional do autor.

## Rodar localmente

```bash
cd site-livro
npm install
npm run dev      # http://localhost:5173
```

Build de producao:

```bash
npm run build    # tsc -b && vite build  ->  dist/
npm run preview  # servir o build localmente
```

> O build gera **um unico `dist/index.html`** (JS + CSS inline, caminhos relativos) mais a pasta
> `dist/images/figuras/` com as 34 ilustracoes (30 SVGs + 4 PNGs 4K, referenciados via `import.meta.env.BASE_URL`).
> A copia pronta para duplo-clique esta na raiz do projeto: `ABRIR-O-LIVRO-AQUI.html`
> (mantenha a pasta `images/` ao lado do HTML — as ilustracoes sao carregadas por caminho relativo).
> Publicar: repositório `greeneyester-maker/desvendando-analise-de-dados` no GitHub, com
> GitHub Pages via GitHub Actions (deploy a cada push na `main`). Site:
> https://greeneyester-maker.github.io/desvendando-analise-de-dados/

## Stack

- **Vite 5** + **React 18** + **TypeScript** (strict)
- **Tailwind CSS v4** (`@tailwindcss/vite`) com tokens do design system do portfolio
- Componentes no padrao **shadcn/ui** (`cva` + `tailwind-merge` + `lucide-react`)
- Tipografia **Manrope** (Google Fonts), raio `0.5rem`, paleta verde executiva em `oklch`
- **vite-plugin-singlefile**: livro inteiro em um unico HTML

## Estrutura

```
src/
  data/
    bookData.ts        # obra completa (Prefacio, 11 capitulos, Glossario, Sobre o Autor)
    figures.ts         # mapa das 34 ilustracoes (caminhos via import.meta.env.BASE_URL)
    types.ts           # tipos do livro
  public/images/figuras/  # 34 ilustracoes oficiais: 30 SVGs + 4 PNGs 4K (servidos como arquivos)
  components/
    book/              # Header, Sidebar, ChapterView, HeroCover, GlossaryPage,
                      # SearchDialog, BoxCard, ChecklistBlock, BookFigure, PixModal...
    ui/               # primitivos (button, badge, card, input, checkbox, progress...)
  hooks/              # tema, fonte, rota hash, progresso de leitura, localStorage
  lib/               # parser de termos (*), indice de busca, utils, config Pix,
                    # focusMode (Modo Foco persistido em localStorage),
                    # aprendaMaisStore (anotacoes da secao Aprenda Mais)
  public/
    audios/          # 13 audios-resumo + 12 podcasts (M4A) + capa e encerramento,
                     # todos mapeados em ChapterAudioPlayer (EXTRA_AUDIO / CHAPTER_AUDIO)
    hero-bg.jpeg     # ilustracao de fundo da capa (camada decorativa + veu no CSS)
    images/figuras/  # 34 ilustracoes oficiais (30 SVGs + 4 PNGs 4K)
```

## Atualizar as ilustracoes

1. Coloque as novas ilustracoes (SVG ou PNG) em `imagens/imagens atualizadas/`
2. Copie para `public/images/figuras/`
3. Ajuste o mapa em `scripts/figures_map.py` (arquivo, capitulo, ancora no texto, legenda,
   explicacao pratica e pergunta de fixacao)
4. Rode `python scripts/build_book_data.py` e `npm run build`
5. Espelhe `dist/index.html` em `ABRIR-O-LIVRO-AQUI.html` e mantenha a pasta `images/` ao lado

## Recursos de leitura

- Capa digital com metricas da obra e navegacao rapida pelo sumario; botao `BookLogo` (SVG vetorial proprio, currentColor) no cabecalho, no lugar da antiga sigla DA
- **Ilustracao de fundo na capa** (`public/hero-bg.jpeg`, 1344x756): camada decorativa ancorada a direita, com veu graduado que funde a imagem no fundo da capa e protege o texto nos temas claro/escuro, no tablet e no mobile (regras `.hero-capa` em `src/index.css`)
- **Boas-vindas em audio na capa** e **encerramento em audio no fim do livro** (secao "Aprenda Mais", abaixo do titulo): faixa unica, sem abas Resumo/Podcast, com os mesmos controles do player dos capitulos (play/pause, barra clicavel, tempo e velocidade 1x/1.25x/1.5x/2x). Um audio por vez, pausa ao trocar de pagina, sem autoplay; sem arquivo, mostra "Audio em breve" — a tela nao quebra. Arquivos `capa_boas_vindas.m4a` e `encerramento.m4a` em `public/audios/`, mapeados em `EXTRA_AUDIO`
- Sumario fixo (desktop) / drawer (mobile) com capitulos lidos e progresso; atalho Inicio / Capa no topo da barra lateral (casinha + texto discreto, oculto abaixo de 480px)
- **Sumario recolhivel** (modo compacto com bolinhas + tooltips; preferencia salva)
- Barra de progresso de leitura + tempo estimado por capitulo
- Seletor de fonte **P / M / G** (persistido)
- Modo **Dark / Light** (persistido, respeita preferencia do sistema)
- **Glossario inteligente**: termos com `*` sao interativos (hover no desktop, toque no mobile)
- **Checklists** dos quadros "Desafio do Analista" com progresso salvo no navegador
- **Cor dos quadros**: todas as caixas (Caso ilustrativo, Da minha trajetória, IA em ação, Desafio do analista, Referências, Lições, Passo a passo, Portfólio, Plano 90 dias) usam o **verde do site** — os tokens `--cat-*` em `src/index.css` apontam todos para `var(--primary)`. Cada tipo continua com seu ícone e título; o que mudou foi só a cor (antes havia amarelo, vermelho, azul e cinza). Para voltar a diferenciar por cor, os valores antigos estão comentados ao lado dos tokens
- **Busca global** (`Ctrl+K`) em todos os capitulos e no glossario, com salto ao trecho
- Navegacao "Capitulo Anterior / Proximo Capitulo"
- **Player de audio** no Prefacio e em cada capitulo (abaixo do titulo, antes do texto),
  com seletor segmentado **Resumo / Podcast** (grid 1fr 1fr, area de toque de 36px) e
  linha de apoio discreta ("Sintese rapida do capitulo (< 2 min)" / "Conversa com exemplos
  e metaforas extras"). Troca de faixa pausa o audio anterior, zera o tempo e atualiza a
  duracao — sem autoplay. Controles: play/pause, barra clicavel, tempo atual/duracao e
  velocidade 1x/1.25x/1.5x/2x. Pausa sozinho ao trocar de capitulo; secao sem podcast
  mostra a pilula Podcast desabilitada; sem arquivo, mostra o aviso
  "Audio resumo em breve" / "Podcast em breve".
  Arquivos em `public/audios/` (ver o README da pasta). Para a capa e o "Aprenda Mais"
  vale o mesmo desenho, em faixa unica (`SimpleAudioPlayer`) — ver o item acima.
- **Capitulo Bonus — "A biblioteca do analista"** (entre o Capitulo 11 e a secao Aprenda
  Mais, `#/capitulo/capitulo-bonus`): 12 livros sobre visualizacao de dados em tres grupos
  (fundamento, pratica, inspiracao), cada um com o que e, por que entrou na lista e onde
  conversa com um capitulo do livro; fecha com a ordem de leitura sugerida. Lista-base
  adaptada do artigo "12 Great Books About Data Visualization" (Tableau/Salesforce, Andy
  Cotgreave) — o recorte e os comentarios sao do autor, com a fonte citada no proprio
  capitulo. O conteudo mora em `scripts/bonus_biblioteca.py` (como `aprenda_mais.py`): o
  capitulo e as mencões no Prefacio sao injetados por `build_book_data.py`, então
  regenerar o bookData.ts nao apaga o bonus
- **Secao "Aprenda Mais: Da Leitura a Pratica"** (`#/aprenda-mais`, entre o Capitulo 11 e o
  Glossario): 4 perguntas de reflexao com anotacoes salvas no navegador (localStorage),
  botoes de copiar/limpar, e os topicos de revisao, cenario e plano 30-60-90 dias
- **34 ilustracoes oficiais** (30 SVGs + 4 PNGs 4K) no ritmo editorial didatico: pergunta-chave em destaque,
  fundamentacao e ilustracao ao final do bloco, com **explicacao pratica** e
  **pergunta de fixacao** na legenda, quadro de fundo branco (mesmo no modo escuro)
  e lightbox de zoom (100/150/200%)
- **Badge PERGUNTA-CHAVE** nos subtitles em forma de pergunta (indicador de estudo discreto)
- **Modo Foco (ocultar imagens)**: botao no header, persistido em localStorage,
  com card compacto "Ver ilustracao" para revelar figura por figura
- **Apoiar o autor (Pix)**: botoes em verde 0B5D3B (hover 08472D) no card de fim de capitulo e na barra lateral; modal com QR Code gerado do codigo Copia e Cola
- **Botao "Apoie o Autor" da barra superior**: pilula alongada (`rounded-full`, `px-3.5 py-1.5`, icone + rotulo sempre visivel, inclusive no mobile) com borda fina de 1.5px em degradê conical girando em 4s (`@keyframes apoio-brilho`); cores em `--apoio-brilho-a/b` — ambar `#f59e0b → esmeralda #10b981` no claro (contraste forte) e esmeralda `#34d399 → dourado #fbbf24` no escuro — sobre interior escuro (`--ink`) e texto de alto contraste. O degradê fica num elemento proprio (`.apoio-pill-brilho`, nao em `::before`), Quadrado por `padding-bottom` e maior que a pilula: girar em torno do centro faz a luz varrer o contorno inteiro. Existe so no cabecalho; com `prefers-reduced-motion: reduce` o degradê fica parado (e completo, varrendo a pilula). A topbar mantem menu, livro, apoio, busca, P/M/G e tema em uma unica linha de 320px a 1280px (icones em `h-7` no celular, gaps de 4px; abaixo de 360px o rotulo da pilula se recolhe para icone). O Modo Foco sai da topbar no celular e passa para a barra do sumario (`MobileDrawer`)
- **Sobre o Autor**: bio do autor, botao "Ver o perfil profissional do autor" e botao
  "LinkedIn". Os endereços ficam centralizados em `src/lib/links.ts`
  (`PORTFOLIO_URL` = https://greeneyester-maker.github.io/jose-cabral e
  `LINKEDIN_URL` = https://www.linkedin.com/in/jos%C3%A9-cabral-81721a8a) e valem para o
  rótulo do cabeçalho e do rodapé, o "Conheça o autor" da capa e a página do autor.
  O ícone do LinkedIn é SVG próprio (`LinkedInIcon.tsx`), não o do lucide — os ícones de
  marca do lucide estão depreciados. No cabeçalho o LinkedIn é **só o "in" e sem borda
  no celular/tablet** (`variant: ghost` mesclado com `border-0 text-muted-foreground
  hover:text-primary`, igual ao do livro 2) e vira a pílula com rótulo e borda a partir
  do `lg`, ao lado de "Sobre o autor". Distribuição da barra no celular: vãos de 6px
  (`gap-1.5`, antes 4px) e **todos os controles com a mesma altura** — 28px (P/M/G em
  caixa `h-7`, pílula em 29px via `padding: 5px .875rem`) e 32px a partir do `sm`
  (`padding: 6px`). Medido de 320px a 1280px: overflow 0 em todas as larguras.
  No rodapé os dois links (com ícone e rótulo) aparecem em qualquer largura
- **Ficha de Direitos Autorais e Aviso Legal** ao final do Prefacio (texto integral do autor)
  e nota legal compacta no rodape do site
- **Progresso do leitor**: marcar/desmarcar capitulo como lido, resetar progresso (com confirmacao)
  e, na capa, "Continuar leitura" / "Recomecar do zero"
- Negrito automatico em subtitulos embutidos antes de dois-pontos

