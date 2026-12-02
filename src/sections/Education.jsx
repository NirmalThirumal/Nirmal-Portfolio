
import { GraduationCap } from 'lucide-react';

import SectionHeading from '../components/SectionHeading';
import { education } from '../data/education';

import './Education.css';

function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <SectionHeading
          label="MY ACADEMIC BACKGROUND"
          title="Education"
        />

        <div className="education-timeline">
          {education.map((item, index) => (
            <article
              className="education-item"
              key={item.qualification}
              aria-labelledby={`education-qualification-${index}`}
            >
              <div className="education-marker" aria-hidden="true">
                <GraduationCap size={19} />
              </div>

              <div className="education-card">
                <div className="education-card-top">
                  <span className="education-level">
                    {item.level}
                  </span>

                  <span className="education-period">
                    {item.period}
                  </span>
                </div>

                <h3
                  className="education-qualification"
                  id={`education-qualification-${index}`}
                >
                  {item.qualification}
                </h3>

                <h4 className="education-field">
                  {item.field}
                </h4>

                <p className="education-institution">
                  {item.institution}
                </p>

                <div className="education-result">
                  {item.result}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;