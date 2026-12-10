import { ExternalLink, Eye, EyeOff, Menu, Moon, Search, Sun, Type } from "lucide-react";
import { BookLogo } from "@/components/book/BookLogo";
import { Button, buttonVariants } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import { SupportButton } from "@/components/book/SupportButton";
import { LinkedInIcon } from "@/components/book/LinkedInIcon";
import { cn } from "@/lib/utils";
import { toggleFocusMode, useFocusMode } from "@/lib/focusMode";
import { LINKEDIN_URL, PORTFOLIO_URL } from "@/lib/links";

export type FontSize = "p" | "m" | "g";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  fontSize: FontSize;
  onFontSize: (s: FontSize) => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  progress: number;
  onOpenPix: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  fontSize,
  onFontSize,
  onOpenSearch,
  onOpenMenu,
  progress,
  onOpenPix,
}: HeaderProps) {
  const focus = useFocusMode();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[var(--header-surface)] backdrop-blur-md">
      {/* topbar: uma linha só, inclusive no mobile — ícones em h-7 no
          celular, gaps de 4px; a pílula "Apoie o Autor" cabe ao lado da
          busca, da fonte e do tema sem quebrar nem sobrepor */}
      {/* topbar: uma linha só, inclusive no mobile — vãos de 6px no celular
          (antes 4px) e todos os controles com a mesma altura (28px),
          para a distribuição ficar regular como a do livro 2 */}
      <div className="mx-auto flex h-14 max-w-[100rem] items-center gap-1.5 px-3 sm:gap-2 sm:px-4 lg:px-6">
        <Button
          variant="ghost"
          size="iconSm"
          className="h-7 w-7 sm:h-8 sm:w-8 lg:hidden"
          onClick={onOpenMenu}
          aria-label="Abrir sumário"
        >
          <Menu className="h-4 w-4" />
        </Button>

        <a href="#/" className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <BookLogo className="h-[18px] w-[18px]" />
          </span>
          <span className="hidden min-w-0 flex-col leading-none sm:flex">
            <span className="truncate text-[13px] font-extrabold tracking-tight">
              Desvendando o Mundo da Análise de Dados
            </span>
            <span className="truncate text-[10px] font-medium text-muted-foreground">
              José Cabral · edição digital
            </span>
          </span>
        </a>

        <div className="flex-1" />

        {/* Apoiar o autor · Buscar — grupo alinhado, compacto no mobile */}
        {/* (o atalho "Início / Capa" migrou para o topo da barra lateral) */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <SupportButton glow onSupport={onOpenPix} />
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden h-8 items-center gap-2 rounded-md border border-border bg-transparent px-2.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground md:inline-flex"
            aria-label="Buscar no livro"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Buscar no livro…</span>
            <Kbd>Ctrl K</Kbd>
          </button>
          <Button
            variant="ghost"
            size="iconSm"
            className="h-7 w-7 sm:h-8 sm:w-8 md:hidden"
            onClick={onOpenSearch}
            aria-label="Buscar no livro"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>

        <div
          className="flex h-7 shrink-0 items-center gap-0.5 rounded-md border border-border p-0.5 sm:h-8"
          role="group"
          aria-label="Tamanho da fonte"
        >
          <span className="hidden px-1 text-muted-foreground sm:block">
            <Type className="h-3.5 w-3.5" />
          </span>
          {(["p", "m", "g"] as FontSize[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onFontSize(s)}
              className={cn(
                "inline-flex h-6 min-w-4 items-center justify-center rounded px-1 text-[11px] font-bold uppercase transition-colors",
                fontSize === s
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
              aria-pressed={fontSize === s}
              title={`Fonte ${s.toUpperCase()}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Modo Foco: some da topbar no celular (lá ele mora no sumário,
              para a barra caber inteira em uma linha) */}
        <Button
          variant="ghost"
          size="iconSm"
          className={cn(
            "hidden h-7 w-7 sm:inline-flex sm:h-8 sm:w-8",
            focus && "text-primary hover:bg-primary/10 hover:text-primary",
          )}
          onClick={toggleFocusMode}
          aria-pressed={focus}
          aria-label={
            focus
              ? "Desativar Modo Foco (mostrar ilustrações)"
              : "Ativar Modo Foco (ocultar imagens)"
          }
          title={
            focus
              ? "Modo Foco ativo — clique para mostrar as ilustrações"
              : "Modo Foco (ocultar imagens)"
          }
        >
          {focus ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>

        <Button
          variant="ghost"
          size="iconSm"
          className="h-7 w-7 sm:h-8 sm:w-8"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          title={theme === "dark" ? "Modo claro" : "Modo escuro"}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden gap-1.5 lg:inline-flex")}
        >
          Sobre o autor
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noreferrer"
          title="LinkedIn de José Cabral"
          aria-label="LinkedIn de José Cabral"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            // celular: só o "in" e SEM borda (igual ao livro 2) — a borda
            // volta no lg, quando vira a pílula com rótulo ao lado de
            // "Sobre o autor"
            "h-7 w-7 shrink-0 justify-center gap-0 border-0 px-0 text-muted-foreground hover:bg-transparent hover:text-primary sm:h-8 sm:w-8",
            "lg:h-8 lg:w-auto lg:gap-1.5 lg:border lg:border-border lg:bg-transparent lg:px-3 lg:text-foreground lg:hover:bg-accent lg:hover:text-accent-foreground",
          )}
        >
          <LinkedInIcon className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">LinkedIn</span>
        </a>
      </div>
      <Progress value={progress} className="absolute bottom-0 left-0 h-0.5 rounded-none" />
    </header>
  );
}