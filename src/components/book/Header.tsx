import { ExternalLink, Eye, EyeOff, Home, Menu, Moon, Search, Sun, Type } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import { SupportButton } from "@/components/book/SupportButton";
import { cn } from "@/lib/utils";
import { toggleFocusMode, useFocusMode } from "@/lib/focusMode";

const PORTFOLIO_URL = "https://jose-cabral-perfil-profissional.lovable.app/#perfil";

export type FontSize = "p" | "m" | "g";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  fontSize: FontSize;
  onFontSize: (s: FontSize) => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  progress: number;
  onHome: () => void;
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
  onHome,
  onOpenPix,
}: HeaderProps) {
  const focus = useFocusMode();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[var(--header-surface)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[100rem] items-center gap-2 px-4 lg:px-6">
        <Button
          variant="ghost"
          size="iconSm"
          className="lg:hidden"
          onClick={onOpenMenu}
          aria-label="Abrir sumário"
        >
          <Menu className="h-4 w-4" />
        </Button>

        <a href="#/" className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <span className="text-[11px] font-extrabold">DA</span>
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

        {/* Home · Apoiar o autor · Buscar — grupo alinhado, compacto no mobile */}
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="iconSm"
            onClick={onHome}
            aria-label="Página inicial"
            title="Página inicial (capa)"
          >
            <Home className="h-4 w-4" />
          </Button>
          <SupportButton compact onSupport={onOpenPix} />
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
            className="md:hidden"
            onClick={onOpenSearch}
            aria-label="Buscar no livro"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>

        <div
          className="hidden items-center gap-0.5 rounded-md border border-border p-0.5 sm:flex"
          role="group"
          aria-label="Tamanho da fonte"
        >
          <span className="px-1 text-muted-foreground">
            <Type className="h-3.5 w-3.5" />
          </span>
          {(["p", "m", "g"] as FontSize[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onFontSize(s)}
              className={cn(
                "inline-flex h-6 min-w-6 items-center justify-center rounded px-1.5 text-[11px] font-bold uppercase transition-colors",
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

        <Button
          variant="ghost"
          size="iconSm"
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
          className={focus ? "text-primary hover:bg-primary/10 hover:text-primary" : undefined}
        >
          {focus ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>

        <Button
          variant="ghost"
          size="iconSm"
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
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden lg:inline-flex")}
        >
          Portfólio
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <Progress value={progress} className="absolute bottom-0 left-0 h-0.5 rounded-none" />
    </header>
  );
}