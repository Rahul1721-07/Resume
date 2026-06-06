import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import DsaStats from './components/DsaStats';
import Experience from './components/Experience';
import Projects from './components/Projects';
import TerminalPlayground from './components/TerminalPlayground';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeCustomizer from './components/ThemeCustomizer';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedTag, setSelectedTag] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      return next;
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  // Initial load of custom accent preset from LocalStorage
  useEffect(() => {
    const savedPreset = localStorage.getItem('theme-accent-preset') || 'blue';
    const presets = {
      blue: { primary: '#3b82f6', secondary: '#8b5cf6' },
      green: { primary: '#10b981', secondary: '#06b6d4' },
      amber: { primary: '#f59e0b', secondary: '#ef4444' },
      pink: { primary: '#ec4899', secondary: '#8b5cf6' }
    };
    const preset = presets[savedPreset];
    if (preset) {
      document.documentElement.style.setProperty('--accent-blue', preset.primary);
      document.documentElement.style.setProperty('--accent-purple', preset.secondary);
    }
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'dsa', 'experience', 'projects', 'terminal', 'education', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -45% 0px', // Adjusted to trigger reveal slightly earlier
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          entry.target.classList.add('section-visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <>
      {/* Sticky Navbar */}
      <Navbar activeSection={activeSection} theme={theme} toggleTheme={toggleTheme} />

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Skills onSkillSelect={(tag) => {
          setSelectedTag(tag);
          const projEl = document.getElementById('projects');
          if (projEl) {
            projEl.scrollIntoView({ behavior: 'smooth' });
          }
        }} />
        <DsaStats theme={theme} />
        <Experience />
        <Projects selectedTag={selectedTag} setSelectedTag={setSelectedTag} />
        <TerminalPlayground />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Accent Color Panel */}
      <ThemeCustomizer />
    </>
  );
}

export default App;
