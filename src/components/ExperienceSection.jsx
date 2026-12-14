import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  GraduationCap,
  MapPin,
  Mic,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import Reveal from './Reveal';

const TAB_ICONS = {
  work: Briefcase,
  education: GraduationCap,
  leadership: Users,
};

export default function ExperienceSection({ content }) {
  const [activeTab, setActiveTab] = useState('work');
  const [zoomPhoto, setZoomPhoto] = useState(null);
  const [zoomIdx, setZoomIdx] = useState(0);

  const openZoom = (act) => {
    setZoomIdx(0);
    setZoomPhoto(act);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="experience" className="section section-muted">
      <div className="container">
        <Reveal>
          <div className="eyebrow">{content.eyebrow}</div>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-subtitle">{content.subtitle}</p>
        </Reveal>

        <Reveal delay={70}>
          <div className="career-tabs" role="tablist" aria-label="Career and leadership tabs">
            {content.tabs.map((tab) => {
              const Icon = TAB_ICONS[tab.id] || Briefcase;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`career-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {activeTab === 'work' && (
          <div key="work" className="career-panel career-two-col">
            {content.workItems.map((item) => (
              <article
                key={item.company}
                className="timeline-card"
                style={
                  item.featured
                    ? { gridColumn: '1 / -1', borderColor: 'var(--accent-border)' }
                    : undefined
                }
              >
                <div className="timeline-top">
                  <h3 className="timeline-org">{item.company}</h3>
                  <span className={`timeline-period ${item.featured ? 'timeline-period-live' : ''}`}>
                    {item.featured && <span className="pulse-dot" style={{ width: '7px', height: '7px' }} />}
                    <span>{item.period}</span>
                  </span>
                </div>
                <div className="timeline-role">
                  {item.role} •{' '}
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 500 }}>
                    <MapPin size={13} />
                    {item.location}
                  </span>
                </div>
                <ul className="bullet-list">
                  {item.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
          <div key="education" className="career-panel career-two-col">
            <div style={{ display: 'grid', gap: '20px' }}>
              <article className="timeline-card">
                <div className="timeline-top">
                  <h3 className="timeline-org">{content.education.school}</h3>
                  <span className="timeline-period">{content.education.period}</span>
                </div>
                <div className="timeline-role">
                  {content.education.degree} • {content.education.location}
                </div>
                <div className="gpa-pill">
                  <Award size={15} />
                  <span>{content.education.gpa}</span>
                </div>
              </article>

              <article className="timeline-card" style={{ borderColor: 'var(--accent-border)' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '11px',
                      background: 'var(--highlight-soft)',
                      color: 'var(--highlight)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Trophy size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.98rem', marginBottom: '3px' }}>
                      {content.achievement.title}
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '6px' }}>
                      {content.achievement.issuer}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {content.achievement.desc}
                    </p>
                  </div>
                </div>
              </article>
            </div>

            <article className="timeline-card">
              <div className="cert-list">
                {content.certifications.map((cert) => (
                  <div key={cert.title} className="cert-item">
                    <ShieldCheck
                      size={18}
                      style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{cert.title}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {cert.issuer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        )}

        {activeTab === 'leadership' && (
          <div key="leadership" className="career-panel">
            <div className="career-two-col">
              {content.leadershipItems.map((item, idx) => (
                <article key={item.org} className="timeline-card">
                  <div className="timeline-top">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="skill-icon-box" style={{ width: '36px', height: '36px' }}>
                        {idx % 2 === 0 ? <Mic size={17} /> : <Users size={17} />}
                      </div>
                      <h3 className="timeline-org">{item.org}</h3>
                    </div>
                    <span className="timeline-period">{item.period}</span>
                  </div>

                  <div className="timeline-role" style={{ marginTop: '8px' }}>
                    {item.role}
                  </div>

                  <ul className="bullet-list">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        )}

        {content.activities && (
          <Reveal delay={100} style={{ marginTop: '36px' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '1.12rem', fontWeight: 800 }}>
              {content.galleryTitle}
            </h3>
            <div className="activity-gallery-grid">
              {content.activities.map((act) => (
                <figure
                  key={act.src}
                  className="activity-photo-card"
                  style={{ cursor: 'pointer' }}
                  onClick={() => openZoom(act)}
                >
                  <div className="activity-photo-frame">
                    <img
                      src={`${import.meta.env.BASE_URL}${act.src}?v=4`}
                      alt={act.title}
                      className="activity-photo-img"
                      loading="lazy"
                    />
                    <span className="activity-zoom-badge">Zoom</span>
                  </div>
                  <figcaption className="activity-photo-caption">
                    <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>{act.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{act.sub}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      {zoomPhoto && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomPhoto(null)}
        >
          <div className="modal-panel" style={{ maxWidth: '680px', padding: '20px' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{zoomPhoto.title}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{zoomPhoto.sub}</div>
              </div>
              <button type="button" className="icon-btn" onClick={() => setZoomPhoto(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div style={{ borderRadius: '12px', overflow: 'hidden', background: '#0f172a' }}>
              <img
                src={`${import.meta.env.BASE_URL}${
                  zoomPhoto.photos ? zoomPhoto.photos[zoomIdx]?.src : zoomPhoto.src
                }?v=4`}
                alt={zoomPhoto.title}
                style={{ width: '100%', maxHeight: '68vh', objectFit: 'contain', display: 'block' }}
              />
            </div>
            {zoomPhoto.photos && zoomPhoto.photos.length > 1 && (
              <div className="modal-shot-tabs" style={{ marginTop: '12px' }}>
                {zoomPhoto.photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    className={`filter-pill ${zoomIdx === i ? 'active' : ''}`}
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                    onClick={() => setZoomIdx(i)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
