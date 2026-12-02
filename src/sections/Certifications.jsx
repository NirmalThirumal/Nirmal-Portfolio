
import { Award, ExternalLink } from 'lucide-react';

import SectionHeading from '../components/SectionHeading';
import { certifications } from '../data/certifications';

import './Certifications.css';

function Certifications() {
  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <SectionHeading
          label="LEARNING & ACHIEVEMENTS"
          title="Certifications"
        />

        <p className="certifications-description">
          Professional certifications and technical training
          that reflect my commitment to continuous learning
          and staying updated with emerging technologies.
        </p>

        <div className="certifications-grid">
          {certifications.map((certification, index) => (
            <article
              className="certification-card"
              key={certification.title}
              aria-labelledby={`certification-title-${index}`}
            >
              <div className="certification-preview">
                <img
                  src={certification.preview}
                  alt={`${certification.title} certificate`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="certification-content">
                <div className="certification-card-top">
                  <div className="certification-icon" aria-hidden="true">
                    <Award size={22} />
                  </div>

                  <span className="certification-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <span className="certification-category">
                  {certification.category}
                </span>

                <h3
                  className="certification-title"
                  id={`certification-title-${index}`}
                >
                  {certification.title}
                </h3>

                <p className="certification-organization">
                  {certification.organization}
                </p>

                <div className="certification-footer">
                  <time>{certification.date}</time>

                  {certification.verificationUrl && (
                    <a
                      href={certification.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certification-link"
                      aria-label={`Verify ${certification.title} credential (opens in a new tab)`}
                    >
                      View Credential
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;