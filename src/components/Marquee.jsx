import { MARQUEE_ITEMS } from "../data/portfolioData";

export default function Marquee() {
  return (
    <section className="marquee-section" aria-label="Creative principles">
      <div className="marquee-track">
        {[0, 1].map((dupIdx) => (
          <div
            className="marquee-group"
            key={dupIdx}
            aria-hidden={dupIdx === 1 ? "true" : undefined}
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dupIdx}-${item}`}
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <span className="marquee-word">{item}</span>
                <span className="marquee-dot" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
