
import { BriefcaseBusiness, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/experience';

import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <SectionHeading
          label="MY PROFESSIONAL JOURNEY"
          title="Experience"
        />

        <div className="experience-timeline">
          {experience.map((item) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-marker">
                <BriefcaseBusiness size={18} />
              </div>

              <div className="experience-card">
                <div className="experience-card-header">
                  <div>
                    <span className="experience-type">
                      {item.type}
                    </span>

                    <h3 className="experience-role">
                      {item.role}
                    </h3>

                    <h4 className="experience-company">
                      {item.company}
                    </h4>
                  </div>

                  <span className="experience-period">
                    {item.period}
                  </span>
                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                <ul className="experience-responsibilities">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>
                      {responsibility}
                    </li>
                  ))}
                </ul>

                <div className="experience-technologies">
                  {item.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="experience-gallery-section">
                  <h4 className="experience-gallery-title">
                    Application Screenshots
                  </h4>

                  <div
                    className={`experience-gallery experience-gallery-${item.galleryType}`}
                  >
                    {item.screenshots.map((screenshot) => (
                      <a
                        className="experience-screenshot"
                        href={screenshot.src}
                        target="_blank"
                        rel="noreferrer"
                        key={screenshot.alt}
                        aria-label={`View full image: ${screenshot.alt}`}
                      >
                        <img
                          src={screenshot.src}
                          alt={screenshot.alt}
                          loading="lazy"
                        />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="experience-card-footer">
                  <a
                    className="experience-github-link"
                    href={item.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub size={18} />
                    View GitHub Repository
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
