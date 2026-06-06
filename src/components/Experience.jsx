import { FaBriefcase } from 'react-icons/fa';
import { portfolioData } from '../data/portfolio';

const Experience = () => {
  const experiences = portfolioData.experience;

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">My professional journey</span>
          <h2 className="section-title">Work Experience</h2>
          <div className="title-underline"></div>
        </div>

        {/* Timeline Layout */}
        <div className="timeline-container">
          {/* Vertical timeline line */}
          <div className="timeline-line"></div>

          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              {/* Timeline Node Icon */}
              <div className="timeline-icon-node">
                <FaBriefcase size={14} />
              </div>

              {/* Experience Card */}
              <div className="glass-card timeline-card">
                <div className="timeline-card-header">
                  <div className="role-company">
                    <h3 className="timeline-role">{exp.role}</h3>
                    <span className="timeline-company">@ {exp.company}</span>
                  </div>
                  <span className="timeline-period">{exp.period}</span>
                </div>

                <p className="timeline-desc">{exp.description}</p>

                {/* Bullets List */}
                <ul className="timeline-bullets">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="timeline-bullet-item">
                      <span className="bullet-point-marker"></span>
                      <span className="bullet-text">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="timeline-tech-stack">
                  {exp.technologies.map((tech, techIdx) => (
                    <span key={techIdx} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
