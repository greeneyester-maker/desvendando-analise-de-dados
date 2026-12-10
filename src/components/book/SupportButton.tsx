import { HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SupportButtonProps {
  onSupport: () => void;
  /**
   * Variante da barra superior: pílula alongada, rótulo sempre visível
   * (inclusive no mobile) e borda com degradê cônico girando devagar.
   * Fora do cabeçalho o botão segue o formato sólido de sempre.
   */
  glow?: boolean;
  className?: string;
}

/**
 * Botão de apoio ao autor — instância única reutilizada no cabeçalho,
 * no card de fim de capítulo e (via mesma ação) no modal Pix.
 *
 * `glow` (só no cabeçalho) troca o fundo sólido por uma borda fina de
 * degradê animado, com o interior escuro — o desenho completo está em
 * `.apoio-pill` no `src/index.css`.
 */
export function SupportButton({ onSupport, glow = false, className }: SupportButtonProps) {
  if (glow) {
    return (
      <button
        type="button"
        onClick={onSupport}
        title="Apoiar o autor (Pix)"
        aria-label="Apoie o Autor"
        className={cn("apoio-pill shrink-0", className)}
      >
        {/* camada do degradê: elemento real (não ::before) para a animação
            rodar igual em qualquer navegador e poder ser verificada */}
        <span className="apoio-pill-brilho" aria-hidden="true" />
        <span className="apoio-pill-interno">
          <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="whitespace-nowrap text-xs font-semibold max-[359px]:hidden">
            Apoie o Autor
          </span>
        </span>
      </button>
    );
  }

  return (
    <Button onClick={onSupport} className={cn("gap-2", className)} title="Apoiar o autor (Pix)" aria-label="Apoiar o autor">
      <HeartHandshake className="h-4 w-4" />
      Apoiar o autor
    </Button>
  );
}