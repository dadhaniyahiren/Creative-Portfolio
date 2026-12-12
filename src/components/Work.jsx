import { useEffect, useState } from "react";
import { FEATURED_PROJECTS, PROJECTS } from "../data/portfolioData";
import Eyebrow from "./Eyebrow";
import ProjectModal from "./ProjectModal";
import RevealBlock from "./RevealBlock";
import RevealLines from "./RevealLines";
import RippleImage from "./RippleImage";

export default function Work({ onModalChange, onNavigate }) {
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    onModalChange?.(Boolean(modalData));
  }, [modalData, onModalChange]);

  function openProject(e, project) {
    const triggerEl = e.currentTarget;
    const cardEl = triggerEl.closest("article") || triggerEl;
    const imgEl = triggerEl.querySelector(".liquid-figure") || triggerEl;
    setModalData({
      project,
      sourceCardEl: cardEl,
      sourceImgEl: imgEl,
      initialScreenIdx: 0,
    });
  }

  return (
    <section id="work" className="ventures">
      <div className="section-header">
        <div>
          <Eyebrow label="Selected Work" />
          <RevealLines className="ventures-heading">
            Interfaces engineered to move.
          </RevealLines>
        </div>
        <div className="ventures-header-right">
          <p className="ventures-count">
            {String(FEATURED_PROJECTS.length).padStart(2, "0")} / Featured Works
          </p>
          <a
            href="/work"
            className="work-all-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.("/work");
            }}
          >
            <span>
              View All Works ({String(PROJECTS.length).padStart(2, "0")})
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <ul className="ventures-grid">
        {FEATURED_PROJECTS.map((project, idx) => (
          <RevealBlock
            as="li"
            key={project.id}
            type="venture"
            delay={idx % 2 === 1 ? 120 : 0}
            className="venture-card-item"
          >
            <article className="group">
              <button
                type="button"
                className="project-trigger"
                onClick={(e) => openProject(e, project)}
                aria-label={`Inspect ${project.name} case study`}
              >
                <RippleImage
                  src={project.image}
                  alt={project.name}
                  placeholder={project.name}
                  className="venture-media"
                />

                <div className="venture-meta-row">
                  <div>
                    <h3 className="venture-name">{project.name}</h3>
                    <p className="venture-blurb">{project.blurb}</p>
                  </div>
                  <div className="venture-right-meta">
                    <p className="venture-year">{project.year}</p>
                    <p className="venture-outcome">{project.outcome}</p>
                  </div>
                </div>

                <div className="venture-category">
                  <span>{project.category}</span>
                  <span className="project-inspect-hint" aria-hidden="true">
                    Inspect Build ↗
                  </span>
                </div>
              </button>
            </article>
          </RevealBlock>
        ))}
      </ul>

      <div className="work-footer-cta">
        <a
          href="/work"
          className="work-all-btn"
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.("/work");
          }}
        >
          <span>
            Explore Complete Archive ({String(PROJECTS.length).padStart(2, "0")})
          </span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <ProjectModal
        modalData={modalData}
        onClose={() => setModalData(null)}
      />
    </section>
  );
}
