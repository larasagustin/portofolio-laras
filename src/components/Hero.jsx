import { useEffect, useState } from 'react';
import { ArrowRight, Check, Code2, Copy, FileText, Globe2, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import GitHubIcon from './GitHubIcon';
import { GmailIcon, WhatsAppIcon } from './SocialIcons';
import AnimatedCounter from './AnimatedCounter';
import HeroCanvas from './HeroCanvas';
import LiveCVModal from './LiveCVModal';

export default function Hero({ content, metrics, lang, theme }) {
  const [copied, setCopied] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % content.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [content.roles.length]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}`;

  return (
    <section id="top" className="hero">
      <HeroCanvas theme={theme} />
      <div className="hero-dot-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-grid">
          <div>
            <div className="availability-pill hero-stagger-1">
              <span className="pulse-dot" />
              <span>{content.availability}</span>
            </div>

            <h1 className="hero-title hero-stagger-2" style={{ marginBottom: '10px' }}>
              {PROFILE.fullName}
            </h1>

            <div className="role-rotator hero-stagger-2" aria-live="polite">
              <span key={`${lang}-${roleIndex}`} className="role-rotator-text hero-title-accent">
                {content.roles[roleIndex]}
              </span>
            </div>

            <p className="hero-subtitle hero-stagger-3">{content.subheadline}</p>

            <div className="hero-actions hero-stagger-4">
              <a href="#projects" className="btn btn-primary">
                <span>{content.primaryCta}</span>
                <ArrowRight size={17} className="btn-arrow" />
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setCvOpen(true)}
              >
                <FileText size={16} />
                <span>{lang === 'id' ? 'CV Otomatis (PDF)' : 'Live CV (PDF)'}</span>
              </button>

              <a href="#contact" className="btn btn-ghost">
                <Mail size={16} />
                <span>{content.secondaryCta}</span>
              </a>
            </div>

            <div className="hero-icon-dock hero-stagger-4">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-pill"
                title={`WhatsApp: ${PROFILE.phoneDisplay}`}
              >
                <WhatsAppIcon size={16} color="#25D366" />
                <span>WhatsApp</span>
              </a>

              <a
                href={gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-pill"
                title={`Gmail: ${PROFILE.email}`}
              >
                <GmailIcon size={15} />
                <span>Gmail</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-pill"
                title={PROFILE.githubHandle}
              >
                <GitHubIcon size={15} />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                className="social-icon-pill"
                onClick={handleCopyEmail}
                title={PROFILE.email}
              >
                {copied ? <Check size={14} style={{ color: 'var(--accent)' }} /> : <Copy size={14} />}
                <span>{copied ? content.copiedEmail : lang === 'id' ? 'Salin Email' : 'Copy Email'}</span>
              </button>

              <span className="hero-loc-badge" title={PROFILE.location}>
                <MapPin size={14} style={{ color: 'var(--accent)' }} />
                <span>Bandung</span>
              </span>
            </div>
          </div>

          <div className="hero-visual hero-stagger-3">
            <div className="portrait-stage portrait-seamless-stage">
              <div className="portrait-arch-ring" aria-hidden="true" />
              <div className="portrait-soft-glow" aria-hidden="true" />
              <img
                src={`${import.meta.env.BASE_URL}laras-photo.jpg?v=6`}
                alt="Laras Agustin — Fullstack Web Developer & WebGIS Specialist"
                className="hero-portrait-seamless"
              />

              <div className="orbit-pill orbit-pill-left" aria-hidden="true">
                <Code2 size={15} style={{ color: 'var(--accent)' }} />
                <span>PHP • React • Java</span>
              </div>

              <div className="orbit-pill orbit-pill-right" aria-hidden="true">
                <Globe2 size={15} style={{ color: 'var(--accent-2)' }} />
                <span>Laravel • WebGIS</span>
              </div>
            </div>
          </div>
        </div>

        <div className="metrics-strip hero-stagger-4">
          {metrics.map((item) => (
            <div key={item.label} className="metric-cell">
              <div className="metric-number">
                {item.type === 'counter' ? (
                  <AnimatedCounter
                    target={item.target}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    separator={lang === 'id' ? ',' : '.'}
                  />
                ) : (
                  item.value
                )}
              </div>
              <div className="metric-label">{item.label}</div>
              <div className="metric-sub">{item.sub}</div>
            </div>
          ))}
        </div>

        <a href="#about" className="scroll-cue" aria-label="Scroll down">
          <span className="scroll-mouse">
            <span className="scroll-wheel" />
          </span>
          <span>{lang === 'id' ? 'Gulir ke bawah' : 'Scroll to explore'}</span>
        </a>
      </div>

      <LiveCVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} lang={lang} />
    </section>
  );
}
