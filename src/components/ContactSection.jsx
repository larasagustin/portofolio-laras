import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import GitHubIcon from './GitHubIcon';
import { GmailIcon, WhatsAppIcon } from './SocialIcons';
import Reveal from './Reveal';

export default function ContactSection({ content, lang }) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [customSubject, setCustomSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const buildComposedText = () => {
    const senderName = name.trim() || (lang === 'id' ? 'Perusahaan / Rekruter' : 'Company / Recruiter');
    const sender = company.trim() ? `${senderName} — ${company.trim()}` : senderName;
    const topic =
      selectedTopic === '__other__'
        ? customSubject.trim() || (lang === 'id' ? 'Peluang Kerja / Kolaborasi' : 'Job Opportunity / Collaboration')
        : selectedTopic || (lang === 'id' ? 'Peluang Kerja / Kolaborasi' : 'Job Opportunity / Collaboration');
    const body =
      message.trim() ||
      (lang === 'id'
        ? 'Halo Laras, kami tertarik berdiskusi lebih lanjut mengenai portofolio Anda.'
        : 'Hi Laras, we would like to discuss your portfolio and potential opportunities.');
    return { sender, topic, body };
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    const { sender, topic, body } = buildComposedText();
    const text = encodeURIComponent(
      `Halo Laras Agustin,\n\nDari: ${sender}\nTopik: ${topic}\n\n${body}`
    );
    window.open(`${PROFILE.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    const { sender, topic, body } = buildComposedText();
    const mailSubject = encodeURIComponent(`[Portfolio] ${topic} — ${sender}`);
    const mailBody = encodeURIComponent(`${body}\n\n--\n${sender}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${mailSubject}&body=${mailBody}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const gmailDirectUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}`;

  return (
    <section id="contact" className="section section-muted">
      <div className="container">
        <Reveal>
          <div className="eyebrow">{content.eyebrow}</div>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-subtitle">{content.subtitle}</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={70} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="contact-icon-grid">
              <a
                href={gmailDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-icon-tile contact-tile-gmail"
                title={PROFILE.email}
              >
                <div className="contact-tile-top">
                  <div className="contact-brand-badge badge-gmail">
                    <GmailIcon size={25} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ height: '32px', padding: '0 9px' }}
                      onClick={handleCopy}
                      title={lang === 'id' ? 'Salin alamat Gmail' : 'Copy Gmail address'}
                    >
                      {copied ? <Check size={14} style={{ color: '#10b981' }} /> : <Copy size={14} />}
                    </button>
                    <ArrowUpRight size={17} className="tile-arrow" />
                  </div>
                </div>
                <div className="contact-tile-label">Gmail</div>
                <div className="contact-tile-sub">{PROFILE.email}</div>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-icon-tile contact-tile-wa"
                title="WhatsApp"
              >
                <div className="contact-tile-top">
                  <div className="contact-brand-badge badge-wa">
                    <WhatsAppIcon size={25} color="#ffffff" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="tile-live-tag">
                      <span className="pulse-dot" style={{ width: '7px', height: '7px' }} />
                      <span>Fast</span>
                    </span>
                    <ArrowUpRight size={17} className="tile-arrow" />
                  </div>
                </div>
                <div className="contact-tile-label">WhatsApp</div>
                <div className="contact-tile-sub">{PROFILE.phoneDisplay}</div>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-icon-tile contact-tile-gh"
                title="GitHub"
              >
                <div className="contact-tile-top">
                  <div className="contact-brand-badge badge-gh">
                    <GitHubIcon size={24} />
                  </div>
                  <ArrowUpRight size={17} className="tile-arrow" />
                </div>
                <div className="contact-tile-label">GitHub</div>
                <div className="contact-tile-sub">@larasagustin</div>
              </a>

              <div className="contact-icon-tile contact-tile-loc">
                <div className="contact-tile-top">
                  <div className="contact-brand-badge badge-loc">
                    <MapPin size={23} />
                  </div>
                  <span className="tile-mode-tag">WFO • Remote</span>
                </div>
                <div className="contact-tile-label">{lang === 'id' ? 'Domisili' : 'Location'}</div>
                <div className="contact-tile-sub">{PROFILE.location}</div>
              </div>
            </div>

            <div className="contact-ready-banner">
              <div className="contact-ready-icon">
                <Sparkles size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.94rem', color: '#ffffff' }}>
                  {lang === 'id'
                    ? 'Siap Bergabung & Berkontribusi'
                    : 'Ready to Join & Contribute'}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  {lang === 'id'
                    ? 'Full-Time • Fullstack Web (PHP/Laravel/React) • Java • WebGIS'
                    : 'Full-Time • Fullstack Web (PHP/Laravel/React) • Java • WebGIS'}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140} style={{ height: '100%' }}>
            <form className="contact-form-card" onSubmit={handleSendWhatsApp}>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.35rem', fontWeight: 800 }}>
                {content.formTitle}
              </h3>
              <p style={{ margin: '0 0 22px', fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
                {content.formDesc}
              </p>

              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">
                    {content.fieldName}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder={content.fieldNamePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-company">
                    {content.fieldCompany}
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    className="form-input"
                    placeholder={content.fieldCompanyPlaceholder}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">
                  {content.fieldSubject}
                </label>
                <select
                  id="contact-subject"
                  className={`form-input form-select ${!selectedTopic ? 'form-select-placeholder' : ''}`}
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                >
                  <option value="">{content.fieldSubjectPlaceholder}</option>
                  {content.topicOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {selectedTopic === '__other__' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-custom-subject">
                    {content.customTopicLabel}
                  </label>
                  <input
                    id="contact-custom-subject"
                    type="text"
                    className="form-input"
                    placeholder={content.customTopicPlaceholder}
                    value={customSubject}
                    onChange={(e) => setCustomSubject(e.target.value)}
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  {content.fieldMessage}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className="form-input"
                  style={{ resize: 'vertical', minHeight: '124px' }}
                  placeholder={content.fieldMessagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="form-actions-grid">
                <button type="submit" className="btn btn-primary btn-lg-form">
                  <WhatsAppIcon size={18} color="#ffffff" />
                  <span>{content.sendWhatsapp}</span>
                </button>
                <button type="button" className="btn btn-secondary btn-lg-form" onClick={handleSendEmail}>
                  <GmailIcon size={18} />
                  <span>{lang === 'id' ? 'Kirim via Gmail' : 'Send via Gmail'}</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
