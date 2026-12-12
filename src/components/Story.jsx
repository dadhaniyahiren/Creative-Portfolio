import { STORY_PRINCIPLES } from "../data/portfolioData";
import Eyebrow from "./Eyebrow";
import RevealBlock from "./RevealBlock";
import RevealLines from "./RevealLines";

export default function Story() {
  return (
    <section id="story" className="story">
      <div className="story-grid">
        <div className="story-left">
          <Eyebrow label="The Craft" />
          <RevealLines className="story-heading">
            Code is a visual medium.
          </RevealLines>
          <RevealBlock as="p" type="body" className="story-lead">
            For over six years I&apos;ve lived at the intersection of engineering
            and motion design. From raw GLSL shaders and custom spring engines
            to production React architectures serving millions, every pixel is
            built to feel alive — fast, tactile, and unmistakably intentional.
          </RevealBlock>
        </div>

        <div className="story-right">
          <ul>
            {STORY_PRINCIPLES.map((item, idx) => (
              <RevealBlock
                as="li"
                key={item.num}
                type="stagger"
                delay={idx * 90}
                className="principle-item"
              >
                <span className="principle-num">{item.num}</span>
                <div>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-copy">{item.copy}</p>
                </div>
              </RevealBlock>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
