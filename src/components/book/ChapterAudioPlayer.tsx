import { useCallback, useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const SPEEDS = [1, 1.25, 1.5, 2] as const;

/**
 * Player do audio-resumo do capitulo.
 * Arquivos em public/audios; caminhos via import.meta.env.BASE_URL (GitHub Pages).
 * Sem arquivo (ou falha de carregamento): aviso discreto no lugar dos controles.
 */

const BASE = import.meta.env.BASE_URL;

export const CHAPTER_AUDIO: Record<string, string> = {
  prefacio: `${BASE}audios/Analise de Dados_00prefacio.m4a`,
  "capitulo-1": `${BASE}audios/Analise de Dados_cap01.m4a`,
  "capitulo-2": `${BASE}audios/Analise de Dados_cap02.m4a`,
  "capitulo-3": `${BASE}audios/Analise de Dados_cap03.m4a`,
  "capitulo-4": `${BASE}audios/Analise de Dados_cap04.m4a`,
  "capitulo-5": `${BASE}audios/Analise de Dados_cap05.m4a`,
  "capitulo-6": `${BASE}audios/Analise de Dados_cap06.m4a`,
  "capitulo-7": `${BASE}audios/Analise de Dados_cap07.m4a`,
  "capitulo-8": `${BASE}audios/Analise de Dados_cap08.m4a`,
  "capitulo-9": `${BASE}audios/Analise de Dados_cap09.m4a`,
  "capitulo-10": `${BASE}audios/Analise de Dados_cap10.m4a`,
  "capitulo-11": `${BASE}audios/Analise de Dados_cap11.m4a`,
};

/** Player ativo no momento: ao montar um novo, o anterior e pausado (sem sons sobrepostos). */
let activeAudio: HTMLAudioElement | null = null;

function pauseActiveAudio(): void {
  if (activeAudio && !activeAudio.paused) {
    activeAudio.pause();
  }
}

function fmt(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface ChapterAudioPlayerProps {
  chapterId: string;
}

export function ChapterAudioPlayer({ chapterId }: ChapterAudioPlayerProps) {
  const src = CHAPTER_AUDIO[chapterId];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [failed, setFailed] = useState(false);

  // Pausa ao desmontar (troca de capitulo / saida da pagina) e libera o registro.
  useEffect(() => {
    const el = audioRef.current;
    return () => {
      if (el) el.pause();
      if (activeAudio === el) activeAudio = null;
    };
  }, []);

  const fail = useCallback(() => {
    const el = audioRef.current;
    if (el) el.pause();
    setPlaying(false);
    setFailed(true);
  }, []);

  const toggle = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      pauseActiveAudio();
      activeAudio = el;
      el.play()
        .then(() => setPlaying(true))
        .catch(() => fail());
    } else {
      el.pause();
      setPlaying(false);
    }
  }, [fail]);

  const cycleSpeed = useCallback(() => {
    const el = audioRef.current;
    const next = SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length];
    setSpeed(next);
    if (el) el.playbackRate = next;
  }, [speed]);

  const seek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = audioRef.current;
      if (!el || !duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      el.currentTime = pct * duration;
      setCurrent(el.currentTime);
    },
    [duration],
  );

  if (!src || failed) {
    return (
      <div className="mt-6 flex items-center gap-2.5 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
        <Headphones className="h-4 w-4 shrink-0" />
        <span>Áudio resumo em breve</span>
      </div>
    );
  }

  const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

  return (
    <section className="mt-6 rounded-lg border border-border bg-card/60 px-4 py-3">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        <Headphones className="h-3.5 w-3.5" />
        {chapterId === "prefacio" ? "Ouça o resumo do prefácio" : "Ouça o resumo deste capítulo"}
      </div>
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pausar áudio resumo" : "Ouvir áudio resumo"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
        </button>
        <div className="min-w-0 flex-1">
          <div
            role="presentation"
            onClick={seek}
            className="group h-1.5 w-full cursor-pointer rounded-full bg-accent"
            aria-label="Progresso do áudio"
          >
            <div className="relative h-full rounded-full bg-primary" style={{ width: `${pct}%` }}>
              <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] tabular-nums text-muted-foreground">
            <span>{fmt(current)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={cycleSpeed}
          className="inline-flex h-7 min-w-11 items-center justify-center rounded-md border border-border px-2 text-[11px] font-bold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          aria-label={`Velocidade de reprodução: ${speed}x. Clique para alternar`}
          title="Velocidade de reprodução"
        >
          {speed}x
        </button>
      </div>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onError={fail}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          setFailed(false);
        }}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </section>
  );
}