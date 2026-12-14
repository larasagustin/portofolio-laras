import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Lock, X } from 'lucide-react';
import GitHubIcon from './GitHubIcon';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';

export default function Projects({ content, lang = 'id' }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeShotIdx, setActiveShotIdx] = useState(0);

  const primaryItems = content.items.filter((item) => item.category !== 'college');
  const collegeItems = content.items.filter((item) => item.category === 'college');

  const filteredPrimary =
    activeFilter === 'all'
      ? primaryItems
      : primaryItems.filter((item) => item.category === activeFilter);

  const filteredCollege =
    activeFilter === 'all' || activeFilter === 'college' ? collegeItems : [];

  const showFeaturedLayout = activeFilter === 'all' && filteredPrimary.length % 2 === 1;

  const openModal = (project) => {
    setActiveShotIdx(0);
    setSelectedProject(project);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const baseUrl = import.meta.env.BASE_URL;

  const renderCard = (project, idx, isFeatured = false) => {
    const thumb = project.screenshots?.[0];

    return (
      <Reveal
        key={project.id}
        delay={idx * 70}
        style={isFeatured ? { gridColumn: '1 / -1' } : undefined}
      >
        <article className={`project-card ${isFeatured ? 'project-card-featured' : ''}`}>
          <div
            className={`project-preview ${thumb ? 'project-preview-photo' : ''}`}
            onClick={() => openModal(project)}
            style={{ cursor: 'pointer' }}
          >
            {thumb ? (
              <div className="project-browser-frame">
                <div className="project-browser-bar" aria-hidden="true">
                  <span className="browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="browser-label">{thumb.label}</span>
                </div>
                <div className="project-browser-viewport">
                  <img
                    src={`${baseUrl}${thumb.src}`}
                    alt={`${project.title} — ${thumb.label}`}
                    className="project-thumb-img"
                    loading="lazy"
                  />
                </div>
              </div>
            ) : (
              <ProjectVisual type={project.previewType} />
            )}
          </div>

          <div className="project-body">
            <div className="project-top-meta">
              <span className="project-badge">{project.badge}</span>
              <span className="project-period">{project.period}</span>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-role">{project.role}</p>
            <p className="project-summary">{project.summary}</p>

            <div className="tech-stack-row">
              {project.tech.slice(0, 5).map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
              {project.tech.length > 5 && (
                <span className="tech-tag">+{project.tech.length - 5}</span>
              )}
            </div>

            <div className="project-footer">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => openModal(project)}
                >
                  <span>{content.viewDetails}</span>
                  <ArrowUpRight size={15} className="btn-arrow" />
                </button>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    <GitHubIcon size={15} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>

              {!project.repoUrl && (
                <span className="project-access-hint" title={project.accessNote}>
                  <Lock size={13} />
                  <span>{lang === 'id' ? 'Demo saat wawancara' : 'Demo on Request'}</span>
                </span>
              )}
            </div>
          </div>
        </article>
      </Reveal>
    );
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="eyebrow">{content.eyebrow}</div>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-subtitle">{content.subtitle}</p>
        </Reveal>

        <Reveal delay={70}>
          <div className="filter-bar" role="tablist" aria-label="Project categories">
            {content.filters.map((filter) => {
              const count =
                filter.id === 'all'
                  ? content.items.length
                  : content.items.filter((i) => i.category === filter.id).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  className={`filter-pill ${activeFilter === filter.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  <span>{filter.label}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {filteredPrimary.length > 0 && (
          <div className="projects-grid">
            {filteredPrimary.map((project, idx) =>
              renderCard(project, idx, showFeaturedLayout && idx === 0)
            )}
          </div>
        )}

        {filteredCollege.length > 0 && (
          <div style={{ marginTop: filteredPrimary.length > 0 ? '44px' : 0 }}>
            <Reveal>
              <h3 className="college-subhead">{content.collegeSectionTitle}</h3>
            </Reveal>
            <div className="projects-grid-three">
              {filteredCollege.map((project, idx) => renderCard(project, idx, false))}
            </div>
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="project-badge">{selectedProject.badge}</span>
                <h3
                  id="modal-project-title"
                  style={{ margin: '10px 0 4px', fontSize: '1.45rem', fontWeight: 800 }}
                >
                  {selectedProject.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.9rem' }}>
                  {content.roleLabel}: {selectedProject.role}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label={content.closeModal}
              >
                <X size={18} />
              </button>
            </div>

            {selectedProject.screenshots?.length ? (
              <div style={{ marginBottom: '16px' }}>
                <div className="modal-shot-frame">
                  <img
                    src={`${baseUrl}${selectedProject.screenshots[activeShotIdx]?.src}`}
                    alt={selectedProject.screenshots[activeShotIdx]?.label}
                    className="modal-shot-img"
                  />
                </div>
                {selectedProject.screenshots.length > 1 && (
                  <div className="modal-shot-tabs">
                    {selectedProject.screenshots.map((shot, sIdx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className={`filter-pill ${activeShotIdx === sIdx ? 'active' : ''}`}
                        style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                        onClick={() => setActiveShotIdx(sIdx)}
                      >
                        {shot.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div
                className="project-preview"
                style={{ borderRadius: '14px', border: '1px solid var(--border)', marginBottom: '16px' }}
              >
                <ProjectVisual type={selectedProject.previewType} />
              </div>
            )}

            {selectedProject.accessNote && (
              <div className="modal-access-banner">
                <Lock size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <span>
                  <strong>{content.accessLabel}:</strong> {selectedProject.accessNote}
                </span>
              </div>
            )}

            {selectedProject.flow && (
              <div className="modal-flow-strip">
                {selectedProject.flow.map((step, i) => (
                  <div key={step} className="modal-flow-item">
                    <span className="modal-flow-step">{step}</span>
                    {i < selectedProject.flow.length - 1 && (
                      <span className="modal-flow-arrow" aria-hidden="true">→</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)' }}>
              {selectedProject.summary}
            </p>

            <h4 style={{ margin: '0 0 8px', fontSize: '0.95rem', fontWeight: 800 }}>
              {content.highlightsLabel}
            </h4>
            <ul className="modal-list">
              {selectedProject.highlights.map((point, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <CheckCircle2
                    size={17}
                    style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '4px' }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <h4 style={{ margin: '22px 0 10px', fontSize: '0.95rem', fontWeight: 800 }}>
              {content.stackLabel}
            </h4>
            <div className="tech-stack-row" style={{ marginBottom: selectedProject.repoUrl ? '18px' : 0 }}>
              {selectedProject.tech.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            {selectedProject.repoUrl && (
              <div style={{ paddingTop: '14px', borderTop: '1px solid var(--border)' }}>
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <GitHubIcon size={15} />
                  <span>{lang === 'id' ? 'Lihat Repository GitHub' : 'View GitHub Repository'}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
