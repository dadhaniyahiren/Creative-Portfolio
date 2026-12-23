import { useState } from "react";
import { FAQ_ITEMS } from "../data/portfolioData";
import Eyebrow from "./Eyebrow";
import RevealBlock from "./RevealBlock";
import RevealLines from "./RevealLines";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="story faq-section" aria-label="Frequently asked questions">
      <div className="story-grid">
        <div className="story-left">
          <Eyebrow label="FAQ" />
          <RevealLines className="story-heading">
            Questions before we build?
          </RevealLines>
          <RevealBlock as="p" type="body" className="story-lead">
            Straight answers on services, tech stack, timelines, and project
            pricing in INR for founders and studios.
          </RevealBlock>
        </div>

        <div className="story-right">
          <ul>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <RevealBlock
                  as="li"
                  key={item.question}
                  type="stagger"
                  delay={idx * 60}
                  className="principle-item faq-item"
                >
                  <span className="principle-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="faq-content">
                    <h3 className="principle-title faq-question-heading">
                      <button
                        id={btnId}
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      >
                        <span>{item.question}</span>
                        <span className="faq-toggle-icon" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      hidden={!isOpen}
                    >
                      <p className="principle-copy faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
