import type { GlossaryEntry } from "@/data/types";
import { parseRichText } from "@/lib/richText";
import { GlossaryTerm } from "./GlossaryTerm";

interface RichTextProps {
  text: string;
  glossary: GlossaryEntry[];
  onOpenGlossary?: (term: string) => void;
}

/** Renderiza texto com termos de glossário interativos (marcas * do livro). */
export function RichText({ text, glossary, onOpenGlossary }: RichTextProps) {
  const parts = parseRichText(text, glossary);
  return (
    <>
      {parts.map((p, i) =>
        p.kind === "term" ? (
          <GlossaryTerm
            key={`${p.value}-${i}`}
            display={p.value}
            entry={p.entry}
            onOpenGlossary={onOpenGlossary}
          />
        ) : (
          <span key={i}>{p.value}</span>
        ),
      )}
    </>
  );
}