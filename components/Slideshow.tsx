"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type Slide = {
  id: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  paragraph?: string;
  cite?: { label: string; url: string }[];
};

export default function Slideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const canPrev = index > 0;
  const canNext = index < total - 1;
  const current = slides[index];
  const containerRef = useRef<HTMLDivElement | null>(null);

  const goTo = useCallback((i: number) => {
    setIndex(Math.max(0, Math.min(total - 1, i)));
  }, [total]);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target && (e.target as HTMLElement).tagName === "INPUT") return;
      if (["ArrowRight", "Space", "Enter"].includes(e.code)) { e.preventDefault(); next(); }
      if (["ArrowLeft", "Backspace"].includes(e.code)) { e.preventDefault(); prev(); }
      if (e.code === "Home") { e.preventDefault(); goTo(0); }
      if (e.code === "End") { e.preventDefault(); goTo(total - 1); }
    };
    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, goTo, total]);

  const progressWidth = useMemo(() => `${((index + 1) / total) * 100}%`, [index, total]);

  useEffect(() => {
    containerRef.current?.focus();
  }, [index]);

  return (
    <div className="slide" role="region" aria-roledescription="slide" aria-label={`${index + 1} of ${total}`} tabIndex={0} ref={containerRef}>
      {current.kicker && <div className="kicker">{current.kicker}</div>}
      <h1>{current.title}</h1>
      {current.subtitle && <h2>{current.subtitle}</h2>}
      {current.paragraph && <p>{current.paragraph}</p>}
      {current.bullets && (
        <ul>
          {current.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
      {current.cite && current.cite.length > 0 && (
        <div className="cite" aria-label="References">
          {current.cite.map((c, i) => (
            <div key={i}>
              <a href={c.url} target="_blank" rel="noreferrer noopener">{c.label}</a>
            </div>
          ))}
        </div>
      )}

      <footer className="footer">
        <div className="controls">
          <button className="btn" onClick={() => goTo(0)} disabled={!canPrev} aria-label="First slide">??</button>
          <button className="btn" onClick={prev} disabled={!canPrev} aria-label="Previous slide">? Prev</button>
          <button className="btn" onClick={next} disabled={!canNext} aria-label="Next slide">Next ?</button>
          <button className="btn" onClick={() => goTo(total - 1)} disabled={!canNext} aria-label="Last slide">??</button>
        </div>
        <div className="progress" aria-label="Progress" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1}>
          <span style={{ ['--w' as any]: progressWidth }} />
        </div>
        <div className="meta">{index + 1} / {total}</div>
      </footer>
    </div>
  );
}
