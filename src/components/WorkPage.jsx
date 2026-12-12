import { useEffect, useMemo, useState } from "react";
import { PROJECTS } from "../data/portfolioData";
import Eyebrow from "./Eyebrow";
import ProjectModal from "./ProjectModal";
import RevealLines from "./RevealLines";
import RippleImage from "./RippleImage";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

function StackProjectCard({ project, index, onOpenModal }) {
  const images =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [project.image];
  const [imgIdx, setImgIdx] = useState(0);
  const currentImg = images[imgIdx] || project.image;

  function openCaseStudy(e) {
    const triggerEl = e.currentTarget;
    const cardEl = triggerEl.closest(".work-stack-card") || triggerEl;
    const imgEl = cardEl.querySelector(".liquid-figure") || triggerEl;
    onOpenModal({
      project,
      sourceCardEl: cardEl,
      sourceImgEl: imgEl,
      initialScreenIdx: imgIdx,
    });
  }

  return (
    <ScrollStackItem itemClassName="work-stack-card">
      <div className="stack-card-top-bar">
        <span className="stack-card-plate-num">
          PLATE {String(index + 1).padStart(2, "0")} // {project.name}
        </span>
        <span className="stack-card-meta-right">
          {project.category} · {project.year}
        </span>
      </div>

      <div className="stack-card-grid">
        <div className="stack-card-media-col">
          <div
            className="stack-media-hit"
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${project.name} case study`}
            onClick={openCaseStudy}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openCaseStudy(e);
              }
            }}
          >
            <RippleImage
              src={currentImg}
              alt={project.name}
              placeholder={project.name}
              className="stack-media-figure"
            />
          </div>

          {images.length > 1 && (
            <div
              className="plate-thumbs-row"
              role="tablist"
              aria-label={`${project.name} screenshots`}
            >
              {images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  role="tab"
                  aria-selected={idx === imgIdx}
                  className={`plate-thumb-btn${idx === imgIdx ? " is-active" : ""}`}
                  onClick={() => setImgIdx(idx)}
                >
                  <span className="plate-thumb-index">0{idx + 1}</span>
                  <span className="plate-thumb-label">Screen</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="stack-card-info-col">
          <div className="stack-card-badge-row">
            <span className="venture-outcome">{project.outcome}</span>
            <span className="venture-year">{project.year}</span>
          </div>

          <h2 className="stack-card-title">{project.name}</h2>
          <p className="stack-card-blurb">{project.blurb}</p>

          <ul className="stack-card-highlights">
            {project.highlights.slice(0, 2).map((item) => (
              <li key={item}>
                <span className="project-modal-bullet" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="stack-card-footer">
            <div className="stack-card-pills">
              {project.stack.slice(0, 4).map((tech) => (
                <span className="project-stack-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>

            <div className="stack-card-actions">
              <button
                type="button"
                className="project-action-btn is-primary"
                onClick={openCaseStudy}
              >
                <span>Open Case Study</span>
                <span aria-hidden="true">↗</span>
              </button>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="project-action-btn"
                >
                  <span>Live Demo</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Live demo not deployed yet"
                  className="project-action-btn is-unavailable"
                >
                  <span>Live Demo</span>
                  <span aria-hidden="true">↗</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </ScrollStackItem>
  );
}

export default function WorkPage({ onNavigate, onModalChange }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalData, setModalData] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    onModalChange?.(Boolean(modalData));
  }, [modalData, onModalChange]);

  return (
    <section
      className="work-showcase"
      aria-label="Selected exhibition and works"
    >
      <div className="showcase-masthead">
        <div className="showcase-topbar">
          <button
            type="button"
            className="work-back-link"
            onClick={() => onNavigate?.("/")}
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </button>

          <p className="showcase-telemetry">
            EDITION 2023—2026 // HIREN STUDIO
          </p>
        </div>

        <div className="showcase-title-row">
          <div>
            <Eyebrow label="Scroll Exhibition" />
            <h1 className="showcase-display-title">
              <span className="showcase-title-ink">Selected</span>{" "}
              <span className="showcase-title-accent">Works</span>
            </h1>
          </div>

          <div className="showcase-controls-right">
            <p className="ventures-count">
              {String(filteredProjects.length).padStart(2, "0")} /{" "}
              {String(PROJECTS.length).padStart(2, "0")} Stacked Plates
            </p>
            <p className="showcase-scroll-note">
              Scroll to stack &amp; inspect each build ↓
            </p>
          </div>
        </div>

        <RevealLines as="p" className="showcase-subtitle">
          Interactive systems, shader experiments &amp; production software
          crafted with tactile precision.
        </RevealLines>

        <div
          className="work-filter-bar"
          role="tablist"
          aria-label="Filter projects by discipline"
        >
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`work-filter-pill${isActive ? " is-active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                <span>{cat}</span>
                <span className="work-filter-count">
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="work-stack-wrap">
        <ScrollStack
          key={`${selectedCategory}-${isMobile ? "m" : "d"}`}
          useWindowScroll
          smoothScroll={false}
          stackPosition={isMobile ? "11%" : "14%"}
          itemDistance={isMobile ? 48 : 95}
          itemStackDistance={isMobile ? 14 : 26}
          itemScale={isMobile ? 0.03 : 0.045}
          baseScale={isMobile ? 0.9 : 0.82}
          dimAmount={0.14}
          tiltAmount={isMobile ? 0 : 1.5}
          holdDistance={isMobile ? 120 : 260}
          className="work-scroll-stack"
        >
          {filteredProjects.map((project, idx) => (
            <StackProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenModal={setModalData}
            />
          ))}
        </ScrollStack>
      </div>

      <ProjectModal
        modalData={modalData}
        onClose={() => setModalData(null)}
      />
    </section>
  );
}
