import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function RevealLines({ as: Tag = "h2", className = "", children }) {
  const headingRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const text = String(children).trim().replace(/\s+/g, " ");
  const words = text.split(" ");

  const [lines, setLines] = useState(null);
  const [inView, setInView] = useState(reducedMotion);
  const [revealed, setRevealed] = useState(reducedMotion);

  // Observe intersection
  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      setRevealed(true);
      return;
    }

    const node = headingRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.unobserve(node);
            break;
          }
        }
      },
      { threshold: 0 }
    );

    io.observe(node);
    return () => io.disconnect();
  }, [reducedMotion]);

  // Measure word wrapping lines once fonts are ready
  useEffect(() => {
    let cancelled = false;
    const node = headingRef.current;
    if (!node || lines !== null) return;

    function measureLines() {
      if (cancelled || !headingRef.current) return;
      const spans = Array.from(headingRef.current.querySelectorAll("[data-word-probe]"));
      if (!spans.length) return;

      const computed = [];
      let currentTop = null;
      let currentLine = [];

      for (const span of spans) {
        const top = span.offsetTop;
        if (currentTop === null || Math.abs(top - currentTop) <= 4) {
          if (currentTop === null) currentTop = top;
          currentLine.push(span.textContent);
        } else {
          computed.push(currentLine.join("").trim());
          currentTop = top;
          currentLine = [span.textContent];
        }
      }
      if (currentLine.length) computed.push(currentLine.join("").trim());
      setLines(computed);
    }

    if (document.fonts && document.fonts.ready) {
      const fallbackTimer = setTimeout(measureLines, 800);
      document.fonts.ready.then(() => {
        clearTimeout(fallbackTimer);
        measureLines();
      });
      return () => {
        cancelled = true;
        clearTimeout(fallbackTimer);
      };
    }

    measureLines();
    return () => {
      cancelled = true;
    };
  }, [lines]);

  // Trigger reveal transition once both measured and scrolled into view
  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    if (lines !== null && inView && !revealed) {
      const raf1 = requestAnimationFrame(() => {
        const raf2 = requestAnimationFrame(() => setRevealed(true));
        return () => cancelAnimationFrame(raf2);
      });
      return () => cancelAnimationFrame(raf1);
    }
  }, [lines, inView, revealed, reducedMotion]);

  return (
    <Tag
      ref={headingRef}
      className={`${className}${revealed ? " is-revealed" : ""}`.trim()}
      data-reveal-lines=""
    >
      {lines === null
        ? words.map((word, idx) => (
            <span
              key={idx}
              data-word-probe=""
              style={{
                display: "inline-block",
                opacity: reducedMotion ? 1 : 0,
              }}
            >
              {idx < words.length - 1 ? `${word}\u00A0` : word}
            </span>
          ))
        : lines.map((lineText, idx) => (
            <span className="line-mask" key={`${idx}-${lineText}`}>
              <span
                className="line-inner"
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                {lineText}
              </span>
            </span>
          ))}
    </Tag>
  );
}
