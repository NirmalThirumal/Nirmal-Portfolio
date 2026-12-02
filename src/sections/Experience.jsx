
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
          {experience.map((item, index) => (
            <article
              className="experience-item"
              key={`${item.company}-${item.role}`}
              aria-labelledby={`experience-role-${index}`}
            >
              <div className="experience-marker" aria-hidden="true">
                <BriefcaseBusiness size={18} />
              </div>

              <div className="experience-card">
                {/* Internship Header */}
                <div className="experience-card-header">
                  <div>
                    <span className="experience-type">
                      {item.type}
                    </span>

                    <h3
                      className="experience-role"
                      id={`experience-role-${index}`}
                    >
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

                {/* Internship Experience */}
                <div className="experience-content-section">
                  <h4 className="experience-subheading">
                    Internship Experience
                  </h4>

                  <p className="experience-description">
                    {item.experienceSummary}
                  </p>
                </div>

                {/* Project Contributions */}
                <div className="experience-content-section">
                  <h4 className="experience-subheading">
                    Project Contributions
                  </h4>

                  <ul className="experience-responsibilities">
                    {item.projectContributions.map((contribution) => (
                      <li key={contribution}>
                        {contribution}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div
                  className="experience-technologies"
                  aria-label="Technologies used"
                >
                  {item.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Application Screenshots */}
                {item.screenshots?.length > 0 && (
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
                          rel="noopener noreferrer"
                          key={screenshot.alt}
                          aria-label={`View full image: ${screenshot.alt}`}
                        >
                          <img
                            src={screenshot.src}
                            alt={screenshot.alt}
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* GitHub Repository */}
                {item.githubUrl && (
                  <div className="experience-card-footer">
                    <a
                      className="experience-github-link"
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${item.company} internship project on GitHub (opens in a new tab)`}
                    >
                      <FaGithub size={18} aria-hidden="true" />
                      View GitHub Repository
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
