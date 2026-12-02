
import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { skills } from '../data/skills';

import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading
          label="MY TECHNICAL EXPERTISE"
          title="Skills & Technologies"
        />

        <p className="skills-description">
          Technical skills, technologies, and tools I use to develop
          applications, build intelligent solutions, and solve
          complex problems.
        </p>

        <div
          className="skills-grid"
          aria-label="Technical skills and technologies"
        >
          {skills.map((skill) => (
            <SkillCard
              key={skill.title}
              title={skill.title}
              icon={skill.icon}
              items={skill.items}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
