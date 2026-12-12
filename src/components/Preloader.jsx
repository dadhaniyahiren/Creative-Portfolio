import { useEffect, useState } from "react";
import { SITE_META } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Preloader({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState(reducedMotion ? "done" : "counting");

  useEffect(() => {
    if (reducedMotion) {
      setPhase("done");
      onComplete?.();
      return;
    }

    window.scrollTo(0, 0);

    const COUNT_DURATION = 2000;
    const startTime = performance.now();
    let rafId = 0;
    let fadeTimer = 0;
    let wipeTimer = 0;

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / COUNT_DURATION, 1);
      setCount(Math.round(progress * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("fading");
        fadeTimer = window.setTimeout(() => {
          setPhase("wiping");
          wipeTimer = window.setTimeout(() => {
            setPhase("done");
            onComplete?.();
          }, 650);
        }, 500);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(fadeTimer);
      clearTimeout(wipeTimer);
    };
  }, [reducedMotion, onComplete]);

  const classNames = [
    "preloader",
    phase === "fading" || phase === "wiping" || phase === "done" ? "is-fading" : "",
    phase === "wiping" || phase === "done" ? "is-wiping" : "",
    phase === "done" ? "is-done" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classNames}
      aria-label="Loading"
      aria-hidden={phase === "done" ? "true" : undefined}
    >
      <div className="preloader-bg" aria-hidden="true" />
      <p className="preloader-brand">{SITE_META.brandName}</p>
      <p className="preloader-counter" aria-live="polite">
        <span>{count}</span>
        <span className="preloader-percent">%</span>
      </p>
    </div>
  );
}
