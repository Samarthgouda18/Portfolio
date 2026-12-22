import SKILL_GROUPS from '../data/skills';
import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-heading">Technology</h2>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <section className="skill-group" key={group.label}>
              <h3 className="skill-group-title">{group.label}</h3>
              <ul className="skill-list">
                {group.items.map((skill) => (
                  <li className="skill-item" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
