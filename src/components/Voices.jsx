import { useState } from "react";
import { VOICES } from "../data/portfolioData";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";
import Eyebrow from "./Eyebrow";
import LiquidImage from "./LiquidImage";
import RevealBlock from "./RevealBlock";
import RevealLines from "./RevealLines";

export default function Voices() {
  const reducedMotion = useReducedMotion();
  const [sectionRef, inView] = useInView(reducedMotion);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const activeVoice = VOICES[activeIndex];
  const shouldAnimateWords = !reducedMotion && (inView || hasInteracted);
  const words = `“${activeVoice.quote}”`.split(" ");

  function handleSelect(idx) {
    setHasInteracted(true);
    setActiveIndex(idx);
  }

  return (
    <section id="voices" ref={sectionRef} className="voices">
      <div className="section-header">
        <div>
          <Eyebrow label="Collaborators" />
          <RevealLines className="voices-heading">What they say.</RevealLines>
        </div>
      </div>

      <div className="voices-body">
        <div className="voices-selectors">
          <ul className="voices-list">
            {VOICES.map((voice, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={voice.name}>
                  <button
                    type="button"
                    className={`voice-btn${isActive ? " is-active" : ""}`}
                    aria-pressed={isActive}
                    onClick={() => handleSelect(idx)}
                    onMouseEnter={() => handleSelect(idx)}
                    onFocus={() => handleSelect(idx)}
                  >
                    <span className="voice-index">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="voice-meta">
                      <span className="voice-name">{voice.name}</span>
                      <span className="voice-role">{voice.role}</span>
                    </span>
                    <span className="voice-rule" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="voices-panel">
          <blockquote className="voice-quote-block">
            <p
              key={`${activeIndex}-${shouldAnimateWords ? "play" : "wait"}`}
              className="voice-quote-text"
            >
              {words.map((word, i) => (
                <span key={`${activeIndex}-${i}`}>
                  <span className="word-mask">
                    <span
                      className="word-inner"
                      style={
                        reducedMotion
                          ? { opacity: 1, transform: "none" }
                          : shouldAnimateWords
                            ? {
                                animation: `wordRise 520ms var(--ease-out-quart) ${i * 22}ms both`,
                              }
                            : undefined
                      }
                    >
                      {word}
                    </span>
                  </span>
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
            <footer className="voice-quote-footer">
              {activeVoice.name} — {activeVoice.role}
            </footer>
          </blockquote>

          <RevealBlock type="portrait" className="voice-portrait-slot">
            <LiquidImage
              src={activeVoice.image}
              alt={activeVoice.name}
              placeholder={activeVoice.name}
              maxScale={22}
              className="voice-portrait-figure"
            />
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
