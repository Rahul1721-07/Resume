import { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaSun, FaMoon } from 'react-icons/fa';
import { portfolioData } from '../data/portfolio';

const Navbar = ({ activeSection, theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'DSA', target: 'dsa' },
    { label: 'Experience', target: 'experience' },
    { label: 'Projects', target: 'projects' },
    { label: 'Terminal', target: 'terminal' },
    { label: 'Education', target: 'education' },
    { label: 'Contact', target: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    const handleScrollProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleScrollProgress);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleScrollProgress);
    };
  }, []);

  const handleLinkClick = (target) => {
    setIsOpen(false);
    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed-nav ${scrolled ? 'nav-scrolled' : ''}`}>
      {/* Scroll Progress Bar */}
      <div 
        className="scroll-progress-bar" 
        style={{ width: `${scrollProgress}%` }}
      ></div>
      <div className="nav-container">
        {/* Logo */}
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>
          <span className="logo-symbol">&lt;</span>
          <span className="logo-text">{portfolioData.personal.name.charAt(0)}</span>
          <span className="logo-symbol"> /&gt;</span>
        </a>

        {/* Desktop Links */}
        <div className="nav-links-desktop">
          {navLinks.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              className={`nav-link ${activeSection === link.target ? 'active-nav-link' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-primary nav-cta"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
          >
            Hire Me
          </a>
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn" 
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FaSun size={15} /> : <FaMoon size={15} />}
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="nav-toggle-mobile"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Links Overlay */}
      <div className={`nav-overlay-mobile ${isOpen ? 'overlay-open' : ''}`}>
        <div className="mobile-menu-links">
          {navLinks.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              className={`mobile-nav-link ${activeSection === link.target ? 'mobile-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-primary mobile-cta"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
          >
            Hire Me
          </a>
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn mobile-cta" 
            aria-label="Toggle Theme"
            style={{ marginTop: '1.5rem' }}
          >
            {theme === 'dark' ? <FaSun size={18} /> : <FaMoon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
