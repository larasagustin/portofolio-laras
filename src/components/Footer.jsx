import { useEffect, useState } from 'react';
import { ArrowUp, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import GitHubIcon from './GitHubIcon';
import { GmailIcon, WhatsAppIcon } from './SocialIcons';

export default function Footer({ content, nav, lang }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}`;

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand-col">
              <a href="#top" className="brand" aria-label={PROFILE.name}>
                <span className="brand-mark">{PROFILE.initials}</span>
                <span>{PROFILE.name}</span>
              </a>
              <p className="footer-tagline">
                {lang === 'id'
                  ? 'Fullstack Web Developer • PHP, Laravel, React, Java & WebGIS'
                  : 'Fullstack Web Developer • PHP, Laravel, React, Java & WebGIS'}
              </p>
            </div>

            <nav className="footer-nav" aria-label="Footer navigation">
              {nav.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="footer-nav-link">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="footer-socials">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <WhatsAppIcon size={18} color="#25D366" />
              </a>
              <a
                href={gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="Gmail"
                title="Gmail"
              >
                <GmailIcon size={18} />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon size={18} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 {PROFILE.fullName} {content.note}</span>
            <span className="footer-location">
              <MapPin size={14} style={{ color: 'var(--accent)' }} />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </div>
      </footer>

      {showTop && (
        <a
          href="#top"
          className="floating-top-btn"
          aria-label={content.backToTop}
          title={content.backToTop}
        >
          <ArrowUp size={20} />
        </a>
      )}
    </>
  );
}
