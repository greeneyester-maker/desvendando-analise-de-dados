import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BOOK } from "@/data/bookData";
import { useTheme } from "@/hooks/useTheme";
import { useLocalStorage, useLocalStorageString } from "@/hooks/useLocalStorage";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useReadTracker, useScrollProgress } from "@/hooks/useReadingProgress";
import { Header, type FontSize } from "@/components/book/Header";
import { Sidebar } from "@/components/book/Sidebar";
import { MobileDrawer } from "@/components/book/MobileDrawer";
import { SearchDialog } from "@/components/book/SearchDialog";
import { ChapterView } from "@/components/book/ChapterView";
import { HeroCover } from "@/components/book/HeroCover";
import { Footer } from "@/components/book/Footer";
import { PixModal } from "@/components/book/PixModal";

export default function App() {
  const { theme, toggle } = useTheme();
  const [fontSize, setFontSize] = useLocalStorageString<FontSize>("livro1:font-size", "m", "book-font-size");
  const [readIds, setReadIds] = useLocalStorage<string[]>("livro1:read", [], "book-read");
  const [checked, setChecked] = useLocalStorage<Record<string, boolean>>("livro1:checklists", {}, "book-checklists");
  const [collapsed, setCollapsed] = useLocalStorage<boolean>("livro1:sidebar-collapsed", false, "book-sidebar-collapsed");
  const [lastChapterId, setLastChapterId] = useLocalStorageString<string>("livro1:last-chapter", "", "book-last-chapter");
  const { route, navigate } = useHashRoute();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pixOpen, setPixOpen] = useState(false);
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);
  const pendingScrollRef = useRef<string | null>(null);
  const progress = useScrollProgress();

  const chapters = BOOK.chapters;
  const totalMinutes = chapters.reduce((a, c) => a + c.readingMinutes, 0);

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
  }, [fontSize]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const currentIndex = chapters.findIndex((c) => c.id === route.chapterId);
  const current = currentIndex >= 0 ? chapters[currentIndex] : null;
  const prev = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;
  // ultimo capitulo acessado; sem registro, usa o ultimo marcado como lido
  const lastReadChapter = useMemo(() => {
    for (let i = chapters.length - 1; i >= 0; i--) {
      if (readIds.includes(chapters[i].id)) return chapters[i];
    }
    return null;
  }, [chapters, readIds]);
  const lastChapter =
    chapters.find((c) => c.id === lastChapterId) ?? lastReadChapter ?? null;
  const hasProgress = readIds.length > 0;

  const markRead = useCallback(
    (id: string) => {
      setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [setReadIds],
  );

  const toggleRead = useCallback(
    (id: string) => {
      setReadIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      );
    },
    [setReadIds],
  );

  const resetProgress = useCallback(() => {
    setReadIds([]);
    setChecked({});
  }, [setReadIds, setChecked]);

  const restart = useCallback(() => {
    resetProgress();
    setLastChapterId("");
    // navega sem marcar o capítulo atual como lido (senão o reset é anulado)
    navigate("/capitulo/prefacio");
  }, [resetProgress, setLastChapterId, navigate]);

  useReadTracker(current?.id ?? "", () => {
    if (current) markRead(current.id);
  });

  // rolagem ao topo quando a rota muda (exceto quando há busca direcionada a um bloco)
  useEffect(() => {
    if (pendingScrollRef.current) return;
    window.scrollTo({ top: 0 });
  }, [route.chapterId, route.view]);

  // rolagem até o trecho selecionado na busca global
  useEffect(() => {
    if (!scrollTarget) return;
    let cancelled = false;
    let tries = 0;
    const target = scrollTarget;
    const attempt = () => {
      if (cancelled) return;
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        el.classList.add("rounded", "ring-2", "ring-primary/40");
        window.setTimeout(
          () => el.classList.remove("rounded", "ring-2", "ring-primary/40"),
          1800,
        );
        pendingScrollRef.current = null;
        setScrollTarget(null);
        return;
      }
      if (++tries < 15) {
        window.setTimeout(attempt, 60);
      } else {
        pendingScrollRef.current = null;
        setScrollTarget(null);
      }
    };
    const raf = requestAnimationFrame(attempt);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [scrollTarget, route.chapterId, route.view]);


  /** Monta a hash de destino de um capítulo ("" = capa). */
  const chapterIdOf = useCallback(
    (chapterId: string) =>
      chapterId === ""
        ? "/"
        : chapterId === "aprenda-mais"
          ? "/aprenda-mais"
          : `/capitulo/${chapterId}`,
    [],
  );

  /** Navega; se o destino for a página atual, força o scroll ao topo. */
  const goTo = useCallback(
    (chapterId: string) => {
      if (current) markRead(current.id);
      if (chapterId !== "") setLastChapterId(chapterId);
      const destino = chapterIdOf(chapterId);
      if (window.location.hash === `#${destino}` || window.location.hash === `#/${destino}`) {
        window.scrollTo({ top: 0 });
      }
      navigate(destino);
    },
    [current, markRead, navigate, setLastChapterId, chapterIdOf],
  );

  const goHome = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const goToGlossary = useCallback(
    (term?: string) => {
      navigate(term ? `/glossario?termo=${encodeURIComponent(term)}` : "/glossario");
    },
    [navigate],
  );

  const onToggleCheck = useCallback(
    (id: string, value: boolean) => {
      setChecked((prev) => ({ ...prev, [id]: value }));
    },
    [setChecked],
  );

  const onSelectSearch = useCallback(
    (chapterId: string, blockId: string) => {
      setSearchOpen(false);
      if (chapterId !== "") setLastChapterId(chapterId);
      pendingScrollRef.current = blockId;
      setScrollTarget(blockId);
      const destino = chapterIdOf(chapterId);
      navigate(destino);
    },
    [navigate, setLastChapterId, chapterIdOf],
  );

  let content: ReactNode;
  if (route.view === "cover") {
    content = (
      <HeroCover
        chapters={chapters}
        onStart={() => goTo("prefacio")}
        onNavigate={goTo}
        onGlossary={() => goToGlossary()}
        hasProgress={hasProgress}
        lastChapter={lastChapter}
        onContinue={() => lastChapter && goTo(lastChapter.id)}
        onRestart={restart}
      />
    );
  } else if (current) {
    content = (
      <ChapterView
        chapter={current}
        glossary={BOOK.glossary}
        checked={checked}
        onToggleCheck={onToggleCheck}
        onOpenGlossary={goToGlossary}
        prev={prev}
        next={next}
        onNavigate={goTo}
        focusTerm={route.term}
        isRead={readIds.includes(current.id)}
        onToggleRead={toggleRead}
      />
    );
  } else {
    content = (
      <div className="py-24 text-center">
        <p className="text-sm text-muted-foreground">Capítulo não encontrado.</p>
      </div>
    );
  }

  const isChapterView = route.view !== "cover";

  return (
    <div className="min-h-screen bg-background">
      <Header
        theme={theme}
        onToggleTheme={toggle}
        fontSize={fontSize as FontSize}
        onFontSize={(s) => setFontSize(s)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setDrawerOpen(true)}
        progress={progress}
        onOpenPix={() => setPixOpen(true)}
      />

      <div className="mx-auto flex max-w-[110rem]">
        <aside
          className={
            collapsed
              ? "sticky top-14 hidden h-[calc(100vh-3.5rem)] w-[76px] shrink-0 border-r border-border transition-[width] duration-200 lg:block"
              : "sticky top-14 hidden h-[calc(100vh-3.5rem)] w-72 shrink-0 border-r border-border transition-[width] duration-200 lg:block"
          }
        >
          <Sidebar
            chapters={chapters}
            currentId={route.chapterId || null}
            readIds={readIds}
            onNavigate={goTo}
            onHome={goHome}
            totalMinutes={totalMinutes}
            collapsed={collapsed}
            onToggleCollapsed={() => setCollapsed((v) => !v)}
            onResetProgress={resetProgress}
            onToggleRead={toggleRead}
            onOpenPix={() => setPixOpen(true)}
          />
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10">
          {isChapterView ? (
            <div className="mx-auto max-w-3xl">{content}</div>
          ) : (
            content
          )}
          <div className={isChapterView ? "mx-auto max-w-3xl" : ""}>
            <Footer />
          </div>
        </main>
      </div>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        chapters={chapters}
        currentId={route.chapterId || null}
        readIds={readIds}
        onNavigate={goTo}
        onHome={goHome}
        totalMinutes={totalMinutes}
        onResetProgress={resetProgress}
        onToggleRead={toggleRead}
        onOpenPix={() => {
          setDrawerOpen(false);
          setPixOpen(true);
        }}
      />

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={onSelectSearch}
      />

      <PixModal open={pixOpen} onClose={() => setPixOpen(false)} />
    </div>
  );
}