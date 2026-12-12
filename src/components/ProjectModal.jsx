import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "../hooks/useReducedMotion";
import Eyebrow from "./Eyebrow";

function isRectVisible(rect) {
  if (!rect || rect.width <= 0 || rect.height <= 0) return false;
  return (
    rect.bottom > -40 &&
    rect.top < window.innerHeight + 40 &&
    rect.right > -40 &&
    rect.left < window.innerWidth + 40
  );
}

export default function ProjectModal({ modalData, project: legacyProject, onClose }) {
  const project = modalData?.project || legacyProject || null;
  const sourceImgEl = modalData?.sourceImgEl || null;
  const initialScreenIdx = modalData?.initialScreenIdx || 0;

  const reducedMotion = useReducedMotion();

  const images =
    project?.gallery && project.gallery.length > 0
      ? project.gallery
      : project
        ? [project.image]
        : [];
  const [activeImgIdx, setActiveImgIdx] = useState(initialScreenIdx);

  const rootRef = useRef(null);
  const scrimRef = useRef(null);
  const bgRef = useRef(null);
  const flyRef = useRef(null);
  const scrollRef = useRef(null);
  const destMediaRef = useRef(null);
  const destImgRef = useRef(null);
  const isClosingRef = useRef(false);

  useEffect(() => {
    setActiveImgIdx(initialScreenIdx);
    isClosingRef.current = false;
  }, [project?.id, initialScreenIdx]);

  const handleClose = useCallback(() => {
    if (!project || isClosingRef.current) return;
    isClosingRef.current = true;

    if (reducedMotion) {
      if (sourceImgEl) sourceImgEl.style.opacity = "";
      onClose?.();
      return;
    }

    const rootEl = rootRef.current;
    const scrimEl = scrimRef.current;
    const bgEl = bgRef.current;
    const flyEl = flyRef.current;
    const scrollEl = scrollRef.current;
    const destMediaEl = destMediaRef.current;
    const destImgEl = destImgRef.current;

    if (!rootEl || !bgEl || !flyEl || !destMediaEl || !destImgEl) {
      if (sourceImgEl) sourceImgEl.style.opacity = "";
      onClose?.();
      return;
    }

    const imgRect = sourceImgEl?.getBoundingClientRect();
    const charEls = rootEl.querySelectorAll(".morph-char-inner");
    const fadeEls = rootEl.querySelectorAll("[data-morph-fade]");

    gsap.killTweensOf([rootEl, scrimEl, bgEl, flyEl, charEls, fadeEls]);

    if (isRectVisible(imgRect)) {
      const scrolledDown = (scrollEl?.scrollTop || 0) > 40;
      if (scrollEl && scrolledDown) {
        scrollEl.scrollTop = 0;
      }

      const destRect = destMediaEl.getBoundingClientRect();
      const endFlyX = imgRect.left - destRect.left;
      const endFlyY = imgRect.top - destRect.top;
      const endFlySX = imgRect.width / Math.max(destRect.width, 1);
      const endFlySY = imgRect.height / Math.max(destRect.height, 1);

      destMediaEl.style.visibility = "hidden";
      destImgEl.style.visibility = "hidden";
      gsap.set(flyEl, {
        display: "block",
        opacity: 1,
        left: destRect.left,
        top: destRect.top,
        width: destRect.width,
        height: destRect.height,
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        transformOrigin: "0 0",
        force3D: true,
      });

      const tl = gsap.timeline();

      // 1. Fade text, controls, and title letters out cleanly
      tl.to(
        fadeEls,
        {
          y: 12,
          opacity: 0,
          duration: 0.18,
          stagger: 0.012,
          ease: "power2.out",
          force3D: true,
        },
        0
      )
        .to(
          charEls,
          {
            y: "35%",
            opacity: 0,
            duration: 0.16,
            ease: "power2.out",
            force3D: true,
          },
          0
        )
        // 2. Fade backdrop & scrim smoothly without grid scaling moire
        .to(
          bgEl,
          {
            opacity: 0,
            scale: 0.96,
            transformOrigin: "50% 40%",
            duration: 0.36,
            ease: "power3.out",
            force3D: true,
          },
          0.08
        )
        .to(
          scrimEl,
          {
            opacity: 0,
            duration: 0.36,
            ease: "power2.out",
          },
          0.08
        )
        // 3. Glide flying image seamlessly right onto card slot
        .to(
          flyEl,
          {
            x: endFlyX,
            y: endFlyY,
            scaleX: endFlySX,
            scaleY: endFlySY,
            duration: 0.46,
            ease: "power3.inOut",
            force3D: true,
            onComplete: () => {
              // Reveal original card image underneath BEFORE crossfading flyEl away -> zero blink!
              if (sourceImgEl) sourceImgEl.style.opacity = "";
              gsap.to(flyEl, {
                opacity: 0,
                duration: 0.1,
                ease: "power1.out",
                onComplete: () => onClose?.(),
              });
            },
          },
          0.04
        );
    } else {
      gsap.to(rootEl, {
        opacity: 0,
        y: 12,
        duration: 0.24,
        ease: "power2.out",
        force3D: true,
        onComplete: () => {
          if (sourceImgEl) sourceImgEl.style.opacity = "";
          onClose?.();
        },
      });
    }
  }, [project, reducedMotion, sourceImgEl, onClose]);

  useEffect(() => {
    if (!project) return;
    function onKeyDown(e) {
      if (e.key === "Escape") handleClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [project, handleClose]);

  useLayoutEffect(() => {
    if (!project) return undefined;

    const rootEl = rootRef.current;
    const scrimEl = scrimRef.current;
    const bgEl = bgRef.current;
    const flyEl = flyRef.current;
    const destMediaEl = destMediaRef.current;
    const destImgEl = destImgRef.current;

    if (!rootEl || !bgEl || !flyEl || !destMediaEl || !destImgEl) return undefined;

    if (reducedMotion) {
      destMediaEl.style.visibility = "visible";
      destImgEl.style.visibility = "visible";
      gsap.set(flyEl, { display: "none" });
      gsap.set(bgEl, { opacity: 1, scale: 1 });
      if (scrimEl) gsap.set(scrimEl, { opacity: 1 });
      return undefined;
    }

    const imgRect = sourceImgEl?.getBoundingClientRect();
    const destRect = destMediaEl.getBoundingClientRect();

    const hasSource = isRectVisible(imgRect);
    if (sourceImgEl && hasSource) {
      sourceImgEl.style.opacity = "0";
    }

    const ctx = gsap.context(() => {
      const charEls = rootEl.querySelectorAll(".morph-char-inner");
      const fadeEls = rootEl.querySelectorAll("[data-morph-fade]");

      gsap.set(fadeEls, { opacity: 0, y: 20, force3D: true });
      gsap.set(charEls, { opacity: 0, y: "75%", force3D: true });

      if (hasSource) {
        const startFlyX = imgRect.left - destRect.left;
        const startFlyY = imgRect.top - destRect.top;
        const startFlySX = imgRect.width / Math.max(destRect.width, 1);
        const startFlySY = imgRect.height / Math.max(destRect.height, 1);

        destMediaEl.style.visibility = "hidden";
        destImgEl.style.visibility = "hidden";

        if (scrimEl) {
          gsap.set(scrimEl, { opacity: 0 });
        }

        gsap.set(bgEl, {
          opacity: 0,
          scale: 0.96,
          transformOrigin: "50% 40%",
          force3D: true,
        });

        gsap.set(flyEl, {
          display: "block",
          opacity: 1,
          left: destRect.left,
          top: destRect.top,
          width: destRect.width,
          height: destRect.height,
          x: startFlyX,
          y: startFlyY,
          scaleX: startFlySX,
          scaleY: startFlySY,
          transformOrigin: "0 0",
          force3D: true,
        });

        const tl = gsap.timeline({
          onComplete: () => {
            destMediaEl.style.visibility = "visible";
            destImgEl.style.visibility = "visible";
            gsap.set(flyEl, { display: "none" });
          },
        });

        if (scrimEl) {
          tl.to(scrimEl, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0);
        }

        tl.to(
          bgEl,
          {
            opacity: 1,
            scale: 1,
            duration: 0.42,
            ease: "power3.out",
            force3D: true,
          },
          0
        )
          .to(
            flyEl,
            {
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              duration: 0.56,
              ease: "expo.out",
              force3D: true,
            },
            0
          )
          .to(
            charEls,
            {
              y: "0%",
              opacity: 1,
              duration: 0.52,
              stagger: 0.015,
              ease: "expo.out",
              force3D: true,
            },
            0.16
          )
          .to(
            fadeEls,
            {
              y: 0,
              opacity: 1,
              duration: 0.52,
              stagger: 0.04,
              ease: "expo.out",
              force3D: true,
            },
            0.2
          );
      } else {
        destMediaEl.style.visibility = "visible";
        destImgEl.style.visibility = "visible";
        gsap.set(flyEl, { display: "none" });
        gsap.set(bgEl, { opacity: 0, scale: 0.98, force3D: true });
        if (scrimEl) gsap.set(scrimEl, { opacity: 0 });

        if (scrimEl) gsap.to(scrimEl, { opacity: 1, duration: 0.24 });
        gsap.to(bgEl, { opacity: 1, scale: 1, duration: 0.34, ease: "power3.out" });
        gsap.to(charEls, {
          y: "0%",
          opacity: 1,
          duration: 0.5,
          stagger: 0.014,
          ease: "expo.out",
          delay: 0.06,
          force3D: true,
        });
        gsap.to(fadeEls, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.035,
          ease: "expo.out",
          delay: 0.1,
          force3D: true,
        });
      }
    }, rootRef);

    return () => {
      ctx.revert();
      if (sourceImgEl) sourceImgEl.style.opacity = "";
    };
  }, [project, reducedMotion, sourceImgEl]);

  if (!project) return null;

  const currentImg = images[activeImgIdx] || project.image;

  return (
    <div
      ref={rootRef}
      className="morph-detail-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="morph-detail-title"
    >
      <div ref={scrimRef} className="morph-detail-scrim" aria-hidden="true" />
      <div ref={bgRef} className="morph-detail-bg" aria-hidden="true" />

      <img
        ref={flyRef}
        src={currentImg}
        alt=""
        className="morph-fly-img"
        aria-hidden="true"
      />

      <div ref={scrollRef} className="morph-detail-scroll" data-lenis-prevent>
        <div className="morph-detail-topbar" data-morph-fade="">
          <Eyebrow label={`${project.year} — ${project.category}`} />
          <button
            type="button"
            className="morph-detail-close"
            onClick={handleClose}
            aria-label="Close case study"
          >
            <span>Close</span>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div className="morph-detail-container">
          <div className="morph-detail-hero">
            <div ref={destMediaRef} className="morph-detail-media">
              <img ref={destImgRef} src={currentImg} alt={project.name} />
            </div>

            <h2 id="morph-detail-title" className="morph-detail-title" aria-label={project.name}>
              {project.name.split(" ").map((word, wIdx, arr) => (
                <span
                  key={`${project.id}-w-${wIdx}`}
                  style={{ display: "inline-flex", whiteSpace: "nowrap" }}
                >
                  {Array.from(word).map((char, cIdx) => (
                    <span className="morph-char-mask" key={`${project.id}-${wIdx}-${cIdx}`}>
                      <span className="morph-char-inner">{char}</span>
                    </span>
                  ))}
                  {wIdx < arr.length - 1 && (
                    <span className="morph-char-mask">
                      <span className="morph-char-inner">&nbsp;</span>
                    </span>
                  )}
                </span>
              ))}
            </h2>
          </div>

          {images.length > 1 && (
            <div
              className="project-modal-thumbs morph-thumbs"
              role="tablist"
              aria-label="Project screenshots"
              data-morph-fade=""
            >
              {images.map((imgSrc, idx) => (
                <button
                  key={imgSrc}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeImgIdx}
                  className={`project-modal-thumb${idx === activeImgIdx ? " is-active" : ""}`}
                  onClick={() => setActiveImgIdx(idx)}
                >
                  <img src={imgSrc} alt={`${project.name} screen ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}

          <div className="project-modal-body morph-body-grid">
            <div data-morph-fade="">
              <p className="project-modal-blurb">{project.blurb}</p>
              <ul className="project-modal-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>
                    <span className="project-modal-bullet" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-modal-meta-box" data-morph-fade="">
              <div>
                <p className="venture-year">Outcome</p>
                <p className="venture-outcome">{project.outcome}</p>
              </div>

              <div>
                <p className="venture-year">Architecture Stack</p>
                <div className="project-modal-stack">
                  {project.stack.map((tech) => (
                    <span className="project-stack-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-modal-actions">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="project-action-btn is-primary"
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
                    className="project-action-btn is-primary is-unavailable"
                  >
                    <span>Live Demo</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="project-action-btn"
                >
                  <span>Source Code</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
