import { useState } from "react";
import { RESUME_DATA, SITE_META, SOCIAL_LINKS } from "../data/portfolioData";
import Eyebrow from "./Eyebrow";
import RevealLines from "./RevealLines";

const PROJECT_SCOPES = [
  "Interactive Website",
  "WebGL / 3D",
  "Design System",
  "Full-Stack App",
  "Motion Audit",
];

const BUDGET_RANGES = [
  "< ₹30K",
  "₹30K – ₹1L",
  "₹1L – ₹3L",
  "₹3L+",
  "Custom",
];

function sanitizeNameInput(value) {
  return String(value || "")
    .replace(/[^\p{L}\s.'-]/gu, "")
    .replace(/^\s+/, "")
    .replace(/\s{2,}/g, " ")
    .slice(0, 80);
}

function sanitizeCompanyInput(value) {
  return String(value || "")
    .replace(/[<>{}[\]$\\]/g, "")
    .slice(0, 100);
}

function sanitizeDigitsInput(value) {
  return String(value || "")
    .replace(/[^\d]/g, "")
    .slice(0, 9);
}

function formatBudgetValue(budget, customBudget) {
  if (budget !== "Custom") return budget;
  const digits = sanitizeDigitsInput(customBudget);
  if (!digits || Number(digits) <= 0) return "Custom (Not specified)";
  return `₹${Number(digits).toLocaleString("en-IN")}`;
}

export default function ContactPage({ onNavigate }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [selectedScopes, setSelectedScopes] = useState(["Interactive Website"]);
  const [budget, setBudget] = useState("₹30K – ₹1L");
  const [customBudget, setCustomBudget] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleScope(scope) {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((item) => item !== scope)
          : prev
        : [...prev, scope]
    );
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;
    setErrorMsg("");

    const cleanName = sanitizeNameInput(name).trim();
    const cleanEmail = email.trim();
    const cleanCompany = sanitizeCompanyInput(company).trim();
    const cleanMessage = message.trim();

    if (!/^[\p{L}\s.'-]{2,80}$/u.test(cleanName)) {
      setErrorMsg("Please enter a valid name using letters only (2–80 characters).");
      return;
    }

    if (
      cleanEmail.length > 120 ||
      !/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(
        cleanEmail
      )
    ) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (budget === "Custom") {
      const digits = sanitizeDigitsInput(customBudget);
      if (!digits || Number(digits) <= 0) {
        setErrorMsg("Please enter a valid numeric INR estimate (digits only).");
        return;
      }
    }

    if (cleanMessage.length < 10) {
      setErrorMsg("Please include at least 10 characters in your project brief.");
      return;
    }

    if (!agreedToTerms) {
      setErrorMsg(
        "Please check the confirmation box above to agree before submitting your details."
      );
      return;
    }

    setSending(true);

    const resolvedBudget = formatBudgetValue(budget, customBudget);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany,
          scopes: selectedScopes,
          budget: resolvedBudget,
          message: cleanMessage,
          agreedToTerms: true,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to send your message right now.");
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || "Unable to send your message right now.");
    } finally {
      setSending(false);
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setCompany("");
    setMessage("");
    setSelectedScopes(["Interactive Website"]);
    setBudget("₹30K – ₹1L");
    setCustomBudget("");
    setAgreedToTerms(false);
    setErrorMsg("");
    setSubmitted(false);
  }

  return (
    <section className="contact-page" aria-label="Contact and project inquiry">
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

          <p className="contact-availability">
            <span className="availability-pulse" aria-hidden="true" />
            <span>AVAILABLE FOR SELECT BUILDS // GLOBAL REMOTE</span>
          </p>
        </div>

        <div className="showcase-title-row">
          <div>
            <Eyebrow label="Start A Conversation" />
            <h1 className="showcase-display-title">
              <span className="showcase-title-ink">Let&apos;s</span>{" "}
              <span className="showcase-title-accent">Build</span>
            </h1>
          </div>

          <div className="contact-direct-badge">
            <p className="venture-year">Direct Line</p>
            <a href={`mailto:${SITE_META.email}`} className="contact-inline-mail">
              {SITE_META.email} ↗
            </a>
          </div>
        </div>

        <RevealLines as="p" className="showcase-subtitle">
          Bring the ambitious idea, rough Figma file, or performance bottleneck. I partner with founders and studios to craft memorable web software.
        </RevealLines>
      </div>

      <div className="contact-grid">
        {/* Left Column: Direct Studio Ledger */}
        <aside className="contact-channels-col">
          <div className="contact-ledger-block">
            <p className="venture-year">01 // Direct Email</p>
            <div className="contact-copy-row">
              <a href={`mailto:${SITE_META.email}`} className="contact-ledger-email">
                {SITE_META.email}
              </a>
              <button
                type="button"
                className={`copy-email-btn${copied ? " is-copied" : ""}`}
                onClick={handleCopyEmail}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>

          <div className="contact-ledger-block">
            <p className="venture-year">02 // Studio Telemetry</p>
            <dl className="contact-telemetry-list">
              <div>
                <dt>Response Time</dt>
                <dd>Within 24 Hours</dd>
              </div>
              <div>
                <dt>Base &amp; Hours</dt>
                <dd>IST (UTC+5:30) · Global Sync</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>React · Motion · WebGL · Full-Stack</dd>
              </div>
            </dl>
          </div>

          <div className="contact-ledger-block">
            <p className="venture-year">03 // Curriculum Vitae</p>
            <div className="contact-copy-row">
              <a
                href="/resume"
                className="social-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("/resume");
                }}
              >
                <span className="social-rule" aria-hidden="true" />
                <span>View Resume ↗</span>
              </a>
              <a
                href={RESUME_DATA.pdfUrl}
                download={RESUME_DATA.pdfFileName}
                className="copy-email-btn"
              >
                Download PDF ↓
              </a>
            </div>
          </div>

          <div className="contact-ledger-block">
            <p className="venture-year">04 // Elsewhere</p>
            <ul className="contact-social-grid">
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

        {/* Right Column: Drafting Plate Project Brief */}
        <div className="contact-form-col">
          <div className="contact-plate-card">
            <span className="plate-crosshair is-tl" aria-hidden="true" />
            <span className="plate-crosshair is-tr" aria-hidden="true" />
            <span className="plate-crosshair is-bl" aria-hidden="true" />
            <span className="plate-crosshair is-br" aria-hidden="true" />

            <div className="plate-ruler">
              <span>BRIEF SHEET // 01</span>
              <span>NEW INQUIRY</span>
              <span>2026</span>
            </div>

            {submitted ? (
              <div className="contact-success-state" role="status">
                <Eyebrow label="Brief Delivered" />
                <h2 className="contact-success-title">
                  Your message has been sent.
                </h2>
                <p className="contact-success-copy">
                  Thanks{name ? `, ${name}` : ""}. Your inquiry for{" "}
                  <strong>{selectedScopes.join(", ")}</strong> (
                  {formatBudgetValue(budget, customBudget)}) was delivered
                  straight to <strong>{SITE_META.email}</strong>. I&apos;ll
                  reply to <strong>{email}</strong> shortly.
                </p>

                <div className="contact-success-summary">
                  <div>
                    <span className="venture-year">Reply To</span>
                    <p>{email}</p>
                  </div>
                  {company && (
                    <div>
                      <span className="venture-year">Studio / Company</span>
                      <p>{company}</p>
                    </div>
                  )}
                </div>

                <div className="contact-success-actions">
                  <button
                    type="button"
                    className="project-action-btn is-primary"
                    onClick={handleReset}
                  >
                    <span>Send Another Inquiry</span>
                  </button>
                  <button
                    type="button"
                    className="project-action-btn"
                    onClick={() => onNavigate?.("/work")}
                  >
                    <span>Explore Works</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" method="post" onSubmit={handleSubmit}>
                <div className="form-section">
                  <label className="form-label">What are we building?</label>
                  <div className="form-pills">
                    {PROJECT_SCOPES.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          aria-pressed={active}
                          className={`work-filter-pill${active ? " is-active" : ""}`}
                          onClick={() => toggleScope(scope)}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-two-col">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Alex Mercer"
                      value={name}
                      onChange={(e) => setName(sanitizeNameInput(e.target.value))}
                      className="form-input"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      placeholder="alex@studio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-company" className="form-label">
                    Company / Studio (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    maxLength={100}
                    autoComplete="organization"
                    placeholder="Meridian Labs"
                    value={company}
                    onChange={(e) => setCompany(sanitizeCompanyInput(e.target.value))}
                    className="form-input"
                  />
                </div>

                <div className="form-section">
                  <label className="form-label">Estimated Budget (INR)</label>
                  <div className="form-pills">
                    {BUDGET_RANGES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={budget === item}
                        className={`work-filter-pill${budget === item ? " is-active" : ""}`}
                        onClick={() => setBudget(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  {budget === "Custom" && (
                    <div className="custom-budget-input-wrap">
                      <label htmlFor="contact-custom-budget" className="form-label">
                        Enter Your Specific Estimate (Numbers Only · INR) *
                      </label>
                      <div className="budget-number-field">
                        <span className="budget-prefix" aria-hidden="true">
                          ₹
                        </span>
                        <input
                          id="contact-custom-budget"
                          type="text"
                          inputMode="numeric"
                          pattern="\d*"
                          required
                          maxLength={9}
                          autoComplete="off"
                          placeholder="85000"
                          value={customBudget}
                          onChange={(e) =>
                            setCustomBudget(sanitizeDigitsInput(e.target.value))
                          }
                          className="form-input budget-number-input"
                        />
                      </div>
                      {customBudget && (
                        <span className="form-field-note">
                          Estimate: ₹{Number(customBudget).toLocaleString("en-IN")} INR
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Project Vision &amp; Goals *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    minLength={10}
                    maxLength={2000}
                    placeholder="Share your goals, reference links, or technical scope..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="form-input form-textarea"
                  />
                </div>

                <label className="form-consent-box" htmlFor="contact-consent">
                  <input
                    id="contact-consent"
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    required
                    className="form-consent-checkbox"
                  />
                  <span className="form-consent-copy">
                    <span className="form-consent-title">
                      Declaration &amp; Voluntary Consent *
                    </span>
                    <span className="form-consent-desc">
                      I confirm that the details provided above are accurate and voluntarily consent to Hiren Studio reviewing and using this information solely to respond to my inquiry.
                    </span>
                  </span>
                </label>

                {errorMsg && (
                  <p className="form-error-banner" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div className="form-submit-row">
                  <button
                    type="submit"
                    disabled={sending}
                    className="project-action-btn is-primary"
                  >
                    <span>
                      {sending ? "Sending Brief..." : "Submit Project Brief"}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </button>
                  <span className="form-hint">
                    Delivered directly to {SITE_META.email}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
