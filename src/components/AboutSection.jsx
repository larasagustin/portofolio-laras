import { ArrowUpRight, Code2, Database, Layers } from 'lucide-react';
import Reveal from './Reveal';

const PILLAR_ICONS = {
  backend: Database,
  gis: Layers,
  ui: Code2,
};

export default function AboutSection({ content, lang }) {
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
            const indexLabel = String(idx + 1).padStart(2, '0');
            return (
              <Reveal key={pillar.id} delay={idx * 40}>
                <article className="pillar-card">
                  <div className="pillar-top">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="skill-icon-box">
                        <Icon size={19} />
                      </div>
                      <span className="pillar-index">{indexLabel}</span>
                    </div>
                    <span className="pillar-tag">{pillar.tag}</span>
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.desc}</p>
                  <div className="pillar-foot">
                    <a href="#projects" className="pillar-link">
                      <span>{lang === 'id' ? 'Lihat implementasi' : 'Explore work'}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
