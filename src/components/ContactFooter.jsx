import { RESUME_DATA, SITE_META, SOCIAL_LINKS } from "../data/portfolioData";
import Eyebrow from "./Eyebrow";
import RevealBlock from "./RevealBlock";
import RevealLines from "./RevealLines";

export default function ContactFooter({ minimal = false, onNavigate }) {
  return (
    <footer
      id="contact"
      className={`contact-footer${minimal ? " is-minimal" : ""}`}
    >
      {!minimal && (
        <>
          <Eyebrow label="Start A Project" />
          <RevealLines className="contact-heading">
            Have an ambitious product that deserves to be felt?
          </RevealLines>
          <RevealBlock as="p" type="body" className="contact-lead">
            Available for select freelance builds, creative frontend
            architecture, and interactive web collaborations.
          </RevealBlock>

          <div className="contact-email-wrap">
            <a href={`mailto:${SITE_META.email}`} className="contact-email">
              <span>{SITE_META.email}</span>
              <span className="contact-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <div className="contact-footer-cta-row">
              <a
                href="/contact"
                className="project-action-btn is-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("/contact");
                }}
              >
                <span>Open Project Inquiry Form</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="/resume"
                className="project-action-btn"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("/resume");
                }}
              >
                <span>View Resume</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={RESUME_DATA.pdfUrl}
                download={RESUME_DATA.pdfFileName}
                className="project-action-btn"
              >
                <span>Download CV</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </>
      )}

      <div className="footer-bar">
        <div className="footer-col-brand">
          <p className="footer-signature">{SITE_META.brandName}</p>
          <p className="footer-tagline">{SITE_META.tagline}</p>
        </div>

        <div className="footer-col-social">
          <nav aria-label="Social">
            <ul className="social-list">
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
          </nav>
        </div>

        <div className="footer-col-copy">
          <p className="footer-copyright">{SITE_META.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
