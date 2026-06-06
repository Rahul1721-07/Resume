import { FaExternalLinkAlt, FaAward, FaCode } from 'react-icons/fa';
import { portfolioData } from '../data/portfolio';
import ImageWithSkeleton from './ImageWithSkeleton';

const DsaStats = ({ theme }) => {
  const { socials } = portfolioData;

  const languages = [
    { name: "C++ (OOP & DSA)", percent: 85 },
    { name: "JavaScript (Full-Stack)", percent: 90 },
    { name: "Python (Scripts)", percent: 75 },
    { name: "SQL (Databases)", percent: 80 }
  ];

  const certifications = [
    {
      title: "MERN Stack Bootcamp",
      issuer: "GeeksforGeeks",
      desc: "Intensive training covering MongoDB, Express.js, React, Node.js, and API development."
    },
    {
      title: "C & C++ Programming",
      issuer: "Spoken Tutorial, IIT Bombay",
      desc: "Certified in Object-Oriented paradigms and language basics."
    },
    {
      title: "Python 3 Programming",
      issuer: "Spoken Tutorial, IIT Bombay",
      desc: "Certified in Python logic, functions, and data structures."
    }
  ];

  // Dynamic colors for GitHub Readme Stats matching the active theme
  const titleColor = theme === 'light' ? '0f172a' : '3b82f6';
  const textColor = theme === 'light' ? '475569' : '94a3b8';
  const iconColor = theme === 'light' ? '7c3aed' : '8b5cf6';
  const borderColor = theme === 'light' ? 'cbd5e1' : '1e293b';

  const githubStatsUrl = `https://github-readme-stats.vercel.app/api?username=Rahul1721-07&show_icons=true&theme=transparent&title_color=${titleColor}&text_color=${textColor}&icon_color=${iconColor}&border_color=${borderColor}&hide_border=true`;
  const githubLangsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=Rahul1721-07&layout=compact&theme=transparent&title_color=${titleColor}&text_color=${textColor}&border_color=${borderColor}&hide_border=true`;

  return (
    <section id="dsa" className="dsa-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Coding Metrics & Achievements</span>
          <h2 className="section-title">DSA & Certifications</h2>
          <div className="title-underline"></div>
        </div>

        <div className="dsa-grid">
          {/* Left Column: LeetCode Stats Circular Card */}
          <div className="glass-card dsa-left-card">
            <div className="dsa-circle-wrapper">
              <svg className="dsa-svg-ring">
                <defs>
                  <linearGradient id="dsaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <circle className="dsa-circle-bg" cx="90" cy="90" r="80" />
                <circle className="dsa-circle-fill" cx="90" cy="90" r="80" />
              </svg>
              <div className="dsa-circle-text-container">
                <span className="dsa-circle-number">80+</span>
                <span className="dsa-circle-label">Solved</span>
              </div>
            </div>
            <h3>LeetCode & GFG</h3>
            <p>
              Actively solving algorithmic and data structure problems on LeetCode and GeeksforGeeks to strengthen problem-solving logic.
            </p>
            {socials.leetcode && (
              <a 
                href={socials.leetcode} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary dsa-btn-profile"
              >
                View LeetCode Profile <FaExternalLinkAlt size={12} />
              </a>
            )}
          </div>

          {/* Right Column: Language split, Certifications, and GitHub stats */}
          <div className="dsa-right-panel">
            {/* Language Proficiency Card */}
            <div className="glass-card dsa-panel-card">
              <h3 className="dsa-panel-card-title">Language Focus</h3>
              <div className="dsa-langs-list">
                {languages.map((lang, idx) => (
                  <div key={idx} className="dsa-lang-item">
                    <div className="dsa-lang-info">
                      <span className="dsa-lang-name">{lang.name}</span>
                      <span className="dsa-lang-percent">{lang.percent}%</span>
                    </div>
                    <div className="dsa-lang-bar-track">
                      <div 
                        className="dsa-lang-bar-fill"
                        style={{ width: `${lang.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Grid */}
            <div className="dsa-cert-grid">
              {certifications.map((cert, idx) => (
                <div key={idx} className="dsa-cert-card">
                  <div className="dsa-cert-icon-wrapper">
                    {idx === 0 ? <FaCode size={20} /> : <FaAward size={20} />}
                  </div>
                  <h4 className="dsa-cert-title">{cert.title}</h4>
                  <span className="dsa-cert-issuer">Issued by {cert.issuer}</span>
                </div>
              ))}
            </div>

            {/* GitHub Stats Card */}
            <div className="glass-card dsa-panel-card">
              <h3 className="dsa-panel-card-title">Live GitHub Metrics</h3>
              <div className="github-stats-container">
                <div className="github-stats-row">
                  <ImageWithSkeleton 
                    className="github-stat-img" 
                    src={githubStatsUrl} 
                    alt="Rahul's GitHub Stats" 
                  />
                  <ImageWithSkeleton 
                    className="github-stat-img" 
                    src={githubLangsUrl} 
                    alt="Rahul's Top Languages" 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DsaStats;
