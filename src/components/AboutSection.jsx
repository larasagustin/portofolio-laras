/*  */import { Code2, Database, Layers } from 'lucide-react';
import Reveal from './Reveal';

const PILLAR_ICONS = {
  backend: Database,
  gis: Layers,
  ui: Code2,
};

export default function AboutSection({ content }) {
  return (
    <section id="about" className="section section-muted">
      <div className="container">
        <Reveal>
          <div className="eyebrow">{content.eyebrow}</div>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-subtitle">{content.lead}</p>
        </Reveal>

        <div className="pillars-grid">
          {content.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id] || Code2;
            return (
              <Reveal key={pillar.id} delay={idx * 80}>
                <article className="pillar-card">
                  <div className="pillar-top">
                    <div className="skill-icon-box">
                      <Icon size={20} />
                    </div>
                    <span className="pillar-tag">{pillar.tag}</span>
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
