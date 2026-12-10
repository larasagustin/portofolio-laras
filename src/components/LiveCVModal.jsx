import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CONTENT, PROFILE } from '../data/portfolioData';

export default function LiveCVModal({ isOpen, onClose, lang }) {
  const data = CONTENT[lang];

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('cv-print-mode');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('cv-print-mode');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isId = lang === 'id';

  return (
    <div
      className="modal-backdrop cv-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isId ? 'Pratinjau CV Otomatis' : 'Live CV Preview'}
      onClick={onClose}
    >
      <div className="cv-modal-shell" onClick={(e) => e.stopPropagation()}>
        <div className="cv-modal-toolbar">
          <div>
            <strong style={{ fontSize: '0.96rem' }}>
              {isId ? 'CV Otomatis (Tersinkron dengan Data Web)' : 'Live CV (Synced with Portfolio Data)'}
            </strong>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              {isId
                ? 'Pilih "Save as PDF" di dialog cetak untuk menyimpan file PDF terbaru.'
                : 'Choose "Save as PDF" in the print dialog to export the latest PDF.'}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} />
              <span>{isId ? 'Simpan / Cetak PDF' : 'Save / Print PDF'}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <article className="cv-paper" id="printable-cv">
          <header className="cv-paper-header">
            <img
              src={`${import.meta.env.BASE_URL}laras-photo.jpg?v=6`}
              alt={PROFILE.fullName}
              className="cv-paper-photo"
            />
            <div style={{ flex: 1 }}>
              <h1 className="cv-paper-name">{PROFILE.fullName}</h1>
              <p className="cv-paper-role">
                Fullstack Web Developer (PHP, Laravel, React &amp; Java) • Staff IT • WebGIS Specialist
              </p>
              <div className="cv-paper-contact">
                <span>{PROFILE.location}</span>
                <span>•</span>
                <span>{PROFILE.phoneDisplay}</span>
                <span>•</span>
                <span>{PROFILE.email}</span>
                <span>•</span>
                <span>{PROFILE.githubHandle}</span>
                <span>•</span>
                <span>larasagustin.github.io/portofolio-laras</span>
              </div>
            </div>
          </header>

          <section className="cv-paper-section">
            <h2 className="cv-paper-h2">{isId ? 'Ringkasan Profil' : 'Profile Summary'}</h2>
            <p className="cv-paper-text">{data.hero.subheadline}</p>
          </section>

          <section className="cv-paper-section">
            <h2 className="cv-paper-h2">{isId ? 'Pendidikan' : 'Education'}</h2>
            <div className="cv-paper-row">
              <strong>{data.experience.education.school}</strong>
              <span className="cv-paper-meta">
                {data.experience.education.location} | {data.experience.education.period}
              </span>
            </div>
            <div className="cv-paper-sub">
              {data.experience.education.degree} — {data.experience.education.gpa}
            </div>
          </section>

          <section className="cv-paper-section">
            <h2 className="cv-paper-h2">
              {isId ? 'Pengalaman Kerja & Magang' : 'Work & Internship Experience'}
            </h2>
            {data.experience.workItems.map((item) => (
              <div key={item.company} className="cv-paper-entry">
                <div className="cv-paper-row">
                  <strong>{item.company}</strong>
                  <span className="cv-paper-meta">{item.period}</span>
                </div>
                <div className="cv-paper-row">
                  <span className="cv-paper-sub">{item.role}</span>
                  <span className="cv-paper-meta" style={{ fontSize: '7.8pt' }}>
                    {item.location}
                  </span>
                </div>
                <ul className="cv-paper-ul">
                  {item.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-paper-section">
            <h2 className="cv-paper-h2">{isId ? 'Pengalaman Proyek' : 'Project Experience'}</h2>
            {data.projects.items.map((proj) => (
              <div key={proj.id} className="cv-paper-entry">
                <div className="cv-paper-row">
                  <strong>{proj.title}</strong>
                  <span className="cv-paper-meta">{proj.role}</span>
                </div>
                <div className="cv-paper-stack">Tech Stack: {proj.tech.join(', ')}</div>
                <ul className="cv-paper-ul">
                  {proj.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-paper-section">
            <h2 className="cv-paper-h2">
              {isId ? 'Organisasi & Public Speaking' : 'Leadership & Public Speaking'}
            </h2>
            {data.experience.leadershipItems.map((org) => (
              <div key={org.org} className="cv-paper-entry">
                <div className="cv-paper-row">
                  <strong>{org.org}</strong>
                  <span className="cv-paper-meta">{org.period}</span>
                </div>
                <div className="cv-paper-sub">{org.role}</div>
                <ul className="cv-paper-ul">
                  {org.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-paper-section">
            <h2 className="cv-paper-h2">{isId ? 'Keahlian' : 'Skills'}</h2>
            <div style={{ display: 'grid', gap: '3px' }}>
              {data.skills.groups.map((grp) => (
                <div key={grp.id} className="cv-paper-text">
                  <strong>{grp.title}:</strong> {grp.items.join(', ')}
                </div>
              ))}
            </div>
          </section>

          <section className="cv-paper-section">
            <h2 className="cv-paper-h2">
              {isId ? 'Penghargaan & Sertifikasi' : 'Honors & Certifications'}
            </h2>
            <ul className="cv-paper-ul">
              <li>
                <strong>{data.experience.achievement.title}</strong> — {data.experience.achievement.issuer}
              </li>
              {data.experience.certifications.map((cert) => (
                <li key={cert.title}>
                  <strong>{cert.title}</strong> — {cert.issuer}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
