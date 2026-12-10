import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer({ content }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: 'var(--text)' }}>{PROFILE.name}</strong> — {content.note}
          </div>
          <a
            href="#top"
            className="btn btn-ghost btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span>{content.backToTop}</span>
            <ArrowUp size={14} />
          </a>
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
