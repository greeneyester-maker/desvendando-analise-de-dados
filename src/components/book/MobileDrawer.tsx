import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Eye, EyeOff, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "./Sidebar";
import { toggleFocusMode, useFocusMode } from "@/lib/focusMode";
import { cn } from "@/lib/utils";
import type { Chapter } from "@/data/types";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  chapters: Chapter[];
  currentId: string | null;
  readIds: string[];
  onNavigate: (chapterId: string) => void;
  onHome: () => void;
  totalMinutes: number;
  onResetProgress: () => void;
  onToggleRead: (chapterId: string) => void;
  onOpenPix: () => void;
}

export function MobileDrawer({
  open,
  onClose,
  chapters,
  currentId,
  readIds,
  onNavigate,
  onHome,
  totalMinutes,
  onResetProgress,
  onToggleRead,
  onOpenPix,
}: MobileDrawerProps) {
  // Modo Foco mora no cabeçalho a partir do `sm`; no celular ele aparece
  // aqui, nesta barra, para não ficar fora do alcance de quem lê no phone.
  const focus = useFocusMode();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="animate-fade-in absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* coluna: barra própria (altura própria) + lista que rola no resto */}
      <div className="animate-slide-up absolute inset-y-0 left-0 flex w-[19rem] max-w-[88vw] flex-col border-r border-border bg-background shadow-2xl">
        {/* barra de controle do sumário: só o Modo Foco (que no celular saiu
            da topbar) e o fechar — o rótulo "SUMÁRIO" é da própria lista */}
        <div className="flex items-center justify-end gap-0.5 border-b border-border px-2.5 py-1.5">
            <button
              type="button"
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
                  : "Modo Foco (ocultar ilustrações)"
              }
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                focus && "text-primary hover:bg-primary/10 hover:text-primary",
              )}
            >
              {focus ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <Button
              variant="ghost"
              size="iconSm"
              onClick={onClose}
              aria-label="Fechar sumário"
            >
              <X className="h-4 w-4" />
            </Button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto pt-2">
          <Sidebar
            chapters={chapters}
            currentId={currentId}
            readIds={readIds}
            onNavigate={(id) => {
              onNavigate(id);
              onClose();
            }}
            onHome={() => {
              onHome();
              onClose();
            }}
            totalMinutes={totalMinutes}
            collapsed={false}
            hideCollapseButton
            onToggleCollapsed={() => {}}
            onResetProgress={onResetProgress}
            onToggleRead={onToggleRead}
            onOpenPix={onOpenPix}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}