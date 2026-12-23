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
            Hiren Dadhaniya (Hiren Studio) is a Creative Developer and Front-End
            Architect based in India, holding a BCA and pursuing an M.Sc. in IT.
            After shipping production interfaces at Orionik Technologies, I
            build responsive React 19 apps, GSAP motion sequences, and real-time
            Three.js/WebGL experiences that stay crisp and fast on every screen.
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
