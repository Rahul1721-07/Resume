import { FaGithub, FaLinkedin, FaTwitter, FaMedium, FaDribbble, FaArrowUp } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { portfolioData } from '../data/portfolio';

const Footer = () => {
  const { name } = portfolioData.personal;
  const socials = portfolioData.socials;

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (target) => {
    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Experience', target: 'experience' },
    { label: 'Projects', target: 'projects' },
    { label: 'Education', target: 'education' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Top Section */}
        <div className="footer-top">
          {/* Logo/Name */}
          <div className="footer-brand">
            <span className="logo-symbol">&lt;</span>
            <span className="logo-text">{name}</span>
            <span className="logo-symbol"> /&gt;</span>
          </div>

          {/* Quick links */}
          <div className="footer-links">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-divider"></div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {name}. All rights reserved. Built with React &amp; Vanilla CSS.
          </p>

          {/* Social Row */}
          <div className="footer-socials">
            {socials.github && (
              <a href={socials.github} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="GitHub">
                <FaGithub size={16} />
              </a>
            )}
            {socials.linkedin && (
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="LinkedIn">
                <FaLinkedin size={16} />
              </a>
            )}
            {socials.leetcode && (
              <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="LeetCode">
                <SiLeetcode size={16} />
              </a>
            )}
            {socials.twitter && (
              <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Twitter">
                <FaTwitter size={16} />
              </a>
            )}
            {socials.medium && (
              <a href={socials.medium} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Medium">
                <FaMedium size={16} />
              </a>
            )}
            {socials.dribbble && (
              <a href={socials.dribbble} target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Dribbble">
                <FaDribbble size={16} />
              </a>
            )}
          </div>

          {/* Scroll to top button */}
          <button
            onClick={handleScrollToTop}
            className="btn btn-secondary back-to-top-btn"
            aria-label="Back to Top"
          >
            Back to Top <FaArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
