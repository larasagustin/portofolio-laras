import { useEffect, useState } from 'react';
import { CONTENT } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Projects from './components/Projects';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('id');
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('laras-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('laras-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const content = CONTENT[lang];

  return (
    <>
      <Navbar
        content={content}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'id' ? 'en' : 'id'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main>
        <Hero content={content.hero} metrics={content.metrics} lang={lang} theme={theme} />
        <AboutSection content={content.about} lang={lang} />
        <Projects content={content.projects} lang={lang} />
        <ExperienceSection content={content.experience} />
        <SkillsSection content={content.skills} />
        <ContactSection content={content.contact} lang={lang} />
      </main>

      <Footer content={content.footer} nav={content.nav} lang={lang} />
    </>
  );
}
