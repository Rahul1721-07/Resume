import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaMedium, FaDribbble, FaDownload, FaArrowDown } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { portfolioData } from '../data/portfolio';
import ImageWithSkeleton from './ImageWithSkeleton';

const Hero = () => {
  const { name, roles, bioShort, resumeUrl, avatarUrl } = portfolioData.personal;
  const socials = portfolioData.socials;

  // Typing Effect
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        setTypingSpeed(100);

        if (displayedText === currentFullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        setTypingSpeed(50);

        if (displayedText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles, typingSpeed]);

  const handleScrollToProjects = () => {
    const projSection = document.getElementById('projects');
    if (projSection) {
      projSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Background Ambient Orbs */}
      <div className="ambient-orb orb-1"></div>
      <div className="ambient-orb orb-2"></div>

      <div className="container hero-grid">
        {/* Left Content */}
        <div className="hero-content anim-slide-up">
          <span className="hero-greeting">Hi there, I'm</span>
          <h1 className="hero-name">{name}</h1>
          <h2 className="hero-role">
            I am a <span className="typing-text">{displayedText}</span>
            <span className="typing-cursor">|</span>
          </h2>
          <p className="hero-bio">{bioShort}</p>

          {/* CTA Buttons */}
          <div className="hero-ctas">
            <button onClick={handleScrollToProjects} className="btn btn-primary">
              View My Work <FaArrowDown />
            </button>
            <a href={resumeUrl} download className="btn btn-secondary">
              Download Resume <FaDownload />
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-socials">
            {socials.github && (
              <a href={socials.github} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="GitHub">
                <FaGithub size={18} />
              </a>
            )}
            {socials.linkedin && (
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="LinkedIn">
                <FaLinkedin size={18} />
              </a>
            )}
            {socials.leetcode && (
              <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="LeetCode">
                <SiLeetcode size={18} />
              </a>
            )}
            {socials.twitter && (
              <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="Twitter">
                <FaTwitter size={18} />
              </a>
            )}
            {socials.medium && (
              <a href={socials.medium} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="Medium">
                <FaMedium size={18} />
              </a>
            )}
            {socials.dribbble && (
              <a href={socials.dribbble} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="Dribbble">
                <FaDribbble size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Right Visual Image */}
        <div className="hero-visual anim-fade">
          <div className="avatar-frame-glow"></div>
          <div className="avatar-wrapper anim-float">
            <ImageWithSkeleton src={avatarUrl} alt={name} className="hero-avatar" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
