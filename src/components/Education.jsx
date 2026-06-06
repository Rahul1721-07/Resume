import { FaGraduationCap, FaAward } from 'react-icons/fa';
import { portfolioData } from '../data/portfolio';

const Education = () => {
  const educationList = portfolioData.education;

  return (
    <section id="education" className="education-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">My academic foundation</span>
          <h2 className="section-title">Education</h2>
          <div className="title-underline"></div>
        </div>

        {/* Education Grid */}
        <div className="grid-2 education-grid">
          {educationList.map((edu, idx) => (
            <div key={idx} className="glass-card education-card">
              {/* Card Icon */}
              <div className="edu-icon-badge">
                <FaGraduationCap size={20} />
              </div>

              {/* Card Header Info */}
              <span className="edu-period">{edu.period}</span>
              <h3 className="edu-degree">{edu.degree}</h3>
              <h4 className="edu-school">{edu.school}</h4>

              {/* GPA Highlight */}
              {edu.grade && (
                <div className="edu-gpa">
                  <FaAward className="gpa-icon" />
                  <span>{edu.grade}</span>
                </div>
              )}

              {/* Accomplishments Bullet Points */}
              <ul className="edu-bullets">
                {edu.accomplishments.map((item, itemIdx) => (
                  <li key={itemIdx} className="edu-bullet-item">
                    <span className="edu-bullet-dot"></span>
                    <span className="edu-bullet-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
