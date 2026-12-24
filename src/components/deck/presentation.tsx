import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  ScrollText,
  Timer,
} from "lucide-react";
import { NOTES, SLIDE_TITLES } from "@/lib/script";
import { Mark } from "@/components/deck/mark";
import { SlideView } from "@/components/deck/slides";

const TOTAL = 10;

function formatClock(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function Presentation() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [notesOpen, setNotesOpen] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const indexRef = useRef(0);
  const originX = useRef<number | null>(null);
  const notesBody = useRef<HTMLDivElement>(null);

  const go = useCallback((nextIndex: number) => {
    const next = Math.max(0, Math.min(TOTAL - 1, nextIndex));
    setDir(next >= indexRef.current ? 1 : -1);
    indexRef.current = next;
    setIndex(next);
  }, []);

  const next = useCallback(() => go(indexRef.current + 1), [go]);
  const prev = useCallback(() => go(indexRef.current - 1), [go]);

  const restart = useCallback(() => {
    setDir(-1);
    indexRef.current = 0;
    setIndex(0);
    setElapsed(0);
    setRunning(true);
    notesBody.current?.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    notesBody.current?.scrollTo({ top: 0 });
    document.title = `Loadshare 360 — ${String(index + 1).padStart(2, "0")} ${SLIDE_TITLES[index]}`;
  }, [index]);

  useEffect(() => {
    const onFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => document.removeEventListener("fullscreenchange", onFullscreen);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      return;
    }
    void document.documentElement.requestFullscreen().catch(() => {
      setFullscreen(false);
    });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("button, a, input, textarea")) {
        if (event.key === " ") return;
      }
      if (
        notesOpen &&
        target instanceof Node &&
        notesBody.current?.contains(target) &&
        (event.key === " " || event.key === "ArrowDown" || event.key === "ArrowUp")
      ) {
        return;
      }
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft" || event.key === "PageUp" || event.key === "Backspace") {
        event.preventDefault();
        prev();
      } else if (event.key === "Home") {
        event.preventDefault();
        go(0);
      } else if (event.key === "End") {
        event.preventDefault();
        go(TOTAL - 1);
      } else if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        toggleFullscreen();
      } else if (event.key === "r" || event.key === "R") {
        event.preventDefault();
        restart();
      } else if (event.key === "n" || event.key === "N") {
        event.preventDefault();
        setNotesOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, next, notesOpen, prev, restart, toggleFullscreen]);

  const note = NOTES[index];
  const longRun = elapsed >= 15 * 60;

  return (
    <main className="deck" aria-label="Loadshare 360 presentation">
      <div
        className="progress"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={TOTAL}
        aria-valuenow={index + 1}
        aria-label="Slide progress"
      >
        <span style={{ width: `${((index + 1) / TOTAL) * 100}%` }} />
      </div>

      <header className="topbar">
        <div className="brand">
          <Mark className="mark mark-sm" />
          <span>Loadshare 360</span>
        </div>
        <div className="top-meta">
          <button
            type="button"
            className={longRun ? "timer is-long" : "timer"}
            onClick={() => setRunning((value) => !value)}
            aria-pressed={running}
            aria-label={running ? "Pause presentation timer" : "Resume presentation timer"}
          >
            <Timer aria-hidden="true" />
            <span>{formatClock(elapsed)}</span>
          </button>
          <p className="count">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span className="count-slash">/ {String(TOTAL).padStart(2, "0")}</span>
          </p>
        </div>
      </header>

      <div
        className="stage"
        onPointerDown={(event) => {
          if (event.target instanceof HTMLElement && event.target.closest("button, a")) return;
          originX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (originX.current == null) return;
          const delta = event.clientX - originX.current;
          originX.current = null;
          if (delta > 64) prev();
          else if (delta < -64) next();
        }}
      >
        <p className="sr-only" aria-live="polite">
          Slide {index + 1} of {TOTAL}. {SLIDE_TITLES[index]}. {note.presenter}.
        </p>
        <SlideView key={index} index={index} dir={dir} />
      </div>

      <div className="controls">
        <button type="button" onClick={prev} disabled={index === 0} aria-label="Previous slide">
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" onClick={next} disabled={index === TOTAL - 1} aria-label="Next slide">
          <ChevronRight aria-hidden="true" />
        </button>
        <button type="button" onClick={restart} aria-label="Restart presentation">
          <RotateCcw aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setNotesOpen((open) => !open)}
          aria-pressed={notesOpen}
          aria-label={notesOpen ? "Hide speaker notes" : "Show speaker notes"}
        >
          <ScrollText aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={fullscreen ? "Exit full screen" : "Enter full screen"}
        >
          {fullscreen ? <Minimize2 aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}
        </button>
      </div>

      <aside className={notesOpen ? "notes open" : "notes"} aria-hidden={!notesOpen} inert={!notesOpen}>
        <header className="notes-head">
          <div>
            <p className="kicker">{note.presenter}</p>
            <h2>
              {String(index + 1).padStart(2, "0")} · {SLIDE_TITLES[index]}
            </h2>
          </div>
          <p className="notes-time">{note.minutes}</p>
        </header>
        <div className="notes-body" ref={notesBody} tabIndex={0}>
          {note.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {note.cue ? <p className="cue">{note.cue}</p> : null}
          <p className="quiet">
            About thirteen minutes together. Arrows or space move slides. N notes. F full screen. R
            restart. Tap the timer to pause it.
          </p>
        </div>
      </aside>
    </main>
  );
}
