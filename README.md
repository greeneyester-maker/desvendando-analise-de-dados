# Site-Livro — Desvendando o Mundo da Análise de Dados

Edição digital interativa do livro de **José Cabral**, com a obra completa (Prefácio, Capítulos 1 a 11, Glossário e Sobre o Autor) e a identidade visual do portfólio profissional do autor.

## Rodar localmente

```bash
cd site-livro
npm install      # dependências já instaladas neste ambiente
npm run dev      # http://localhost:5173
```

Build de produção:

```bash
npm run build    # tsc -b && vite build  →  dist/ (arquivo único autocontido)
npm run preview  # servir o build localmente
```

> O build gera **um único `dist/index.html`** (JS + CSS inline, caminhos relativos).
> Por isso ele também funciona **por duplo-clique** (`file://`), sem servidor.
> Uma cópia pronta para duplo-clique está na raiz do projeto:
> `Desvendando_o_Mundo_da_Analise_de_Dados.html`
>
> Ao publicar em hospedagem (Vercel/Netlify/GitHub Pages), basta enviar a pasta `dist/`
> ou o próprio `index.html`.
>
> Observação: a fonte Manrope vem do Google Fonts (requer internet). Sem internet,
> o site usa automaticamente a fonte do sistema, sem quebrar.

## Stack

- **Vite 5** + **React 18** + **TypeScript** (strict)
- **Tailwind CSS v4** (`@tailwindcss/vite`) com tokens do design system do portfólio
- Componentes no padrão **shadcn/ui** (`cva` + `tailwind-merge` + `lucide-react`)
- Tipografia **Manrope** (Google Fonts), raio `0.5rem`, paleta verde executiva em `oklch`

## Estrutura

```
src/
  data/
    bookData.ts      # obra completa gerada do .docx (19.097 palavras, 610 blocos)
    types.ts         # tipos do livro
  components/
    book/            # Header, Sidebar, ChapterView, HeroCover, GlossaryPage,
                     # SearchDialog, BoxCard, ChecklistBlock, GlossaryTerm…
    ui/              # primitivos (button, badge, card, input, checkbox, progress…)
  hooks/             # tema, fonte, rota hash, progresso de leitura, localStorage
  lib/               # parser de termos (*), índice de busca, utils
scripts/ (na raiz do projeto)
  extract_docx.py           # extração integral via python-docx
  build_book_data.py        # gera bookData.ts aplicando correções editoriais
```

Para regenerar os dados após alterações no manuscrito:

```bash
python scripts/extract_docx.py
python scripts/build_book_data.py
```

## Recursos de leitura

- Capa digital com métricas da obra e navegação rápida pelo sumário
- Sumário fixo (desktop) / drawer (mobile) com capítulos lidos e progresso
- Sumário recolhível (modo compacto com bolinhas P, 1a11, G, A + tooltips; preferência salva)
- Barra de progresso de leitura + tempo estimado por capítulo
- Seletor de fonte **P / M / G** (persistido)
- Modo **Dark / Light** (persistido, respeita preferência do sistema)
- **Glossário inteligente**: termos com `*` são interativos (hover no desktop, toque no mobile)
- **Checklists** dos quadros "Desafio do Analista" com progresso salvo no navegador
- **Busca global** (`Ctrl+K`) em todos os capítulos e no glossário, com salto ao trecho
- Navegação "Capítulo Anterior / Próximo Capítulo"
- Progresso do leitor: marcar/desmarcar capítulo como lido, resetar progresso (com confirmacao) e, na capa, Continuar leitura / Recomecar do zero
- Apoiar o autor (Pix): modal com QR Code gerado do codigo Copia e Cola, botao de copiar com feedback e card ao final de cada capitulo (src/lib/pix.ts, PAID_MODE=false)


## Publicação

`npm run build` gera `dist/` estático — publicável em qualquer hospedagem (Vercel, Netlify, GitHub Pages, Lovable).