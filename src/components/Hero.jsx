import { useEffect, useState } from "react";
import { SITE_META } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import LiquidImage from "./LiquidImage";

const REVEAL_DELAY = 2500;

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const [armed, setArmed] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setArmed(true);
      return;
    }
    const raf = requestAnimationFrame(() => setArmed(true));
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  return (
    <section id="top" className="hero">
      <h1
        className="hero-name"
        aria-label={`${SITE_META.heroLines.join(" ")} — ${SITE_META.brandName}, Creative Developer`}
      >
        {SITE_META.heroLines.map((line, lineIdx) => (
          <span className="hero-name-line" key={line}>
            {Array.from(line).map((char, charIdx) => (
              <span className="char-mask" key={`${lineIdx}-${charIdx}`}>
                <span
                  className={`char-inner${armed ? " is-revealed" : ""}`}
                  style={{
                    transitionDelay: reducedMotion
                      ? "0ms"
                      : `${REVEAL_DELAY + lineIdx * 240 + charIdx * 52}ms`,
                  }}
                >
                  {char}
                </span>
              </span>
            ))}
          </span>
        ))}
      </h1>

      <div className="hero-top">
        <p className="hero-roles">
          {SITE_META.heroRoles.map((role, i) => (
            <span className="line-mask" key={role}>
              <span
                className={`line-inner${armed ? " is-revealed" : ""}`}
                style={{
                  transitionDelay: reducedMotion ? "0ms" : `${2700 + i * 80}ms`,
                }}
              >
                {role}
              </span>
            </span>
          ))}
        </p>

        <p
          className={`hero-desc${armed ? " is-revealed" : ""}`}
          style={{
            transitionDelay: reducedMotion ? "0ms" : "2900ms",
          }}
        >
          {SITE_META.heroDescription}
        </p>
      </div>

      <div className="hero-portrait-wrap">
        <LiquidImage
          bare
          disableHover
          src={SITE_META.heroImage}
          alt={`${SITE_META.brandName} portrait`}
          className="hero-portrait-figure"
        />
      </div>

      <div className="hero-gradient-base" aria-hidden="true" />

      <div
        className={`hero-scroll-cue${armed ? " is-revealed" : ""}`}
        style={{
          transitionDelay: reducedMotion ? "0ms" : "3400ms",
        }}
      >
        <span className="hero-scroll-rule" aria-hidden="true" />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
