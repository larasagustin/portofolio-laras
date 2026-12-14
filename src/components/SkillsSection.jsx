import { Code2, Database, Sparkles, Wrench } from 'lucide-react';
import { TECH_TICKER } from '../data/portfolioData';
import Reveal from './Reveal';

const ICON_MAP = {
  web: Code2,
  gis: Database,
  tools: Wrench,
  soft: Sparkles,
};

export default function SkillsSection({ content }) {
  const tickerItems = [...TECH_TICKER, ...TECH_TICKER];

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <div className="eyebrow">{content.eyebrow}</div>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-subtitle">{content.subtitle}</p>
        </Reveal>

        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {tickerItems.map((tech, idx) => (
              <span key={`${tech}-${idx}`} className="marquee-chip">
                <span className="marquee-dot" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {content.groups.map((group, idx) => {
            const Icon = ICON_MAP[group.id] || Code2;
            return (
              <Reveal key={group.id} delay={idx * 70}>
                <article className="skill-card" style={{ height: '100%' }}>
                  <div className="skill-card-head">
                    <div className="skill-icon-box">
                      <Icon size={20} />
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, flex: 1 }}>
                      {group.title}
                    </h3>
                    <span className="skill-count-badge">
                      {String(group.items.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="skill-pills">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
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
