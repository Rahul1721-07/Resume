import { portfolioData } from '../data/portfolio';

const Skills = ({ onSkillSelect }) => {
  const skillGroups = portfolioData.skills;

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">What I excel at</span>
          <h2 className="section-title">My Skills</h2>
          <div className="title-underline"></div>
        </div>

        {/* Skills Category Grid */}
        <div className="grid-3 skills-groups-grid">
          {skillGroups.map((group, groupIdx) => (
            <div key={groupIdx} className="glass-card skills-group-card">
              <h3 className="skills-group-title">{group.category}</h3>
              <div className="skills-list">
                {group.items.map((skill, skillIdx) => (
                  <div 
                    key={skillIdx} 
                    className="skill-item"
                    onClick={() => onSkillSelect && onSkillSelect(skill.name)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        onSkillSelect && onSkillSelect(skill.name);
                      }
                    }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div 
                        className={`skill-bar-fill fill-grad-${groupIdx}`} 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
