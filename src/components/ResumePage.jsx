import { RESUME_DATA, SOCIAL_LINKS } from "../data/portfolioData";
import Eyebrow from "./Eyebrow";
import RevealLines from "./RevealLines";

export default function ResumePage({ onNavigate }) {
  function handlePrint() {
    window.print();
  }

  return (
    <section className="resume-page" aria-label="Curriculum Vitae and Resume">
      <div className="showcase-masthead resume-no-print">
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
            CURRICULUM VITAE // {RESUME_DATA.role.toUpperCase()}
          </p>
        </div>

        <div className="showcase-title-row">
          <div>
            <Eyebrow label="Curriculum Vitae" />
            <h1 className="showcase-display-title">
              <span className="showcase-title-ink">Hiren</span>{" "}
              <span className="showcase-title-accent">Resume</span>
            </h1>
          </div>

          <div className="resume-actions-bar">
            <a
              href={RESUME_DATA.pdfUrl}
              download={RESUME_DATA.pdfFileName}
              className="project-action-btn is-primary"
            >
              <span>Download PDF</span>
              <span aria-hidden="true">↓</span>
            </a>

            <button
              type="button"
              className="project-action-btn"
              onClick={handlePrint}
            >
              <span>Print Sheet</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <RevealLines as="p" className="showcase-subtitle">
          {RESUME_DATA.summary}
        </RevealLines>
      </div>

      {/* Architectural Dossier Sheet */}
      <article className="resume-sheet-card">
        <span className="plate-crosshair is-tl resume-no-print" aria-hidden="true" />
        <span className="plate-crosshair is-tr resume-no-print" aria-hidden="true" />
        <span className="plate-crosshair is-bl resume-no-print" aria-hidden="true" />
        <span className="plate-crosshair is-br resume-no-print" aria-hidden="true" />

        <div className="plate-ruler">
          <span>CV // 01</span>
          <span>{RESUME_DATA.fullName}</span>
          <span>{RESUME_DATA.role}</span>
        </div>

        <header className="resume-sheet-header">
          <div>
            <h2 className="resume-sheet-name">{RESUME_DATA.fullName}</h2>
            <p className="resume-sheet-role">{RESUME_DATA.role}</p>
          </div>
          <div className="resume-sheet-contacts">
            <a href={`tel:${RESUME_DATA.phone.replace(/\s+/g, "")}`}>
              {RESUME_DATA.phone}
            </a>
            <a href={`mailto:${RESUME_DATA.resumeEmail}`}>
              {RESUME_DATA.resumeEmail}
            </a>
            <a
              href={RESUME_DATA.website}
              target="_blank"
              rel="noreferrer noopener"
            >
              {RESUME_DATA.websiteLabel} ↗
            </a>
          </div>
        </header>

        <div className="resume-sheet-grid">
          {/* Left Column: Skills, Education, Profiles */}
          <aside className="resume-left-col">
            <div className="resume-block">
              <p className="venture-year">Skills</p>
              <div className="resume-skill-groups">
                {RESUME_DATA.skills.map((group) => (
                  <div className="resume-skill-group" key={group.group}>
                    <h3 className="resume-group-title">{group.group}</h3>
                    <div className="resume-skill-pills">
                      {group.items.map((skill) => (
                        <span className="project-stack-pill" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-block">
              <p className="venture-year">Education</p>
              <div className="resume-edu-list">
                {RESUME_DATA.education.map((edu) => (
                  <div className="resume-edu-item" key={edu.degree}>
                    <h3 className="resume-edu-degree">{edu.degree}</h3>
                    <span className="venture-outcome">{edu.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-block resume-no-print">
              <p className="venture-year">Online Profiles</p>
              <ul className="resume-links-list">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="social-link"
                    >
                      <span className="social-rule" aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right Column: Work Experience & Projects */}
          <div className="resume-right-col">
            <div className="resume-block">
              <p className="venture-year">Work Experience</p>
              <div className="resume-exp-list">
                {RESUME_DATA.experience.map((exp) => (
                  <section
                    className="resume-exp-item"
                    key={`${exp.company}-${exp.period}`}
                  >
                    <div className="resume-exp-head">
                      <div>
                        <h3 className="resume-exp-role">{exp.role}</h3>
                        <p className="resume-exp-company">{exp.company}</p>
                      </div>
                      <span className="resume-exp-period">{exp.period}</span>
                    </div>

                    <ul className="resume-bullets">
                      {exp.bullets.map((b) => (
                        <li key={b}>
                          <span
                            className="project-modal-bullet"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>

            <div className="resume-block">
              <div className="resume-projects-head">
                <p className="venture-year">Projects</p>
                <button
                  type="button"
                  className="work-all-link resume-no-print"
                  onClick={() => onNavigate?.("/work")}
                >
                  <span>View Portfolio Works</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>

              <div className="resume-exp-list">
                {RESUME_DATA.projects.map((proj) => (
                  <section className="resume-exp-item" key={proj.name}>
                    <div className="resume-exp-head">
                      <div>
                        <h3 className="resume-project-name">{proj.name}</h3>
                        <p className="resume-project-stack">
                          {proj.stack.join(" · ")}
                        </p>
                      </div>
                      <div className="resume-proj-links resume-no-print">
                        {proj.liveUrl ? (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="work-all-link"
                          >
                            Live Demo ↗
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            aria-disabled="true"
                            title="Live demo not deployed yet"
                            className="work-all-link is-unavailable"
                          >
                            Live Demo ↗
                          </button>
                        )}
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="work-all-link"
                        >
                          GitHub ↗
                        </a>
                      </div>
                    </div>

                    <ul className="resume-bullets">
                      {proj.bullets.map((b) => (
                        <li key={b}>
                          <span
                            className="project-modal-bullet"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className="resume-bottom-cta resume-no-print">
        <a
          href={RESUME_DATA.pdfUrl}
          download={RESUME_DATA.pdfFileName}
          className="project-action-btn is-primary"
        >
          <span>Download Resume PDF</span>
          <span aria-hidden="true">↓</span>
        </a>
        <button
          type="button"
          className="project-action-btn"
          onClick={() => onNavigate?.("/contact")}
        >
          <span>Start A Project Inquiry</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  );
}
