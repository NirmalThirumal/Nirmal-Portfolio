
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
            <article className="certification-card" key={certification.title}>

              {/* Certificate Preview */}
            <div className="certification-preview">
            <img
                src={certification.preview}
                alt={`${certification.title} certificate`}
                loading="lazy"
            />
            </div>

              {/* Certificate Details */}
              <div className="certification-content">
                <div className="certification-card-top">
                  <div className="certification-icon">
                    <Award size={22} />
                  </div>

                  <span className="certification-number">
                    0{index + 1}
                  </span>
                </div>

                <span className="certification-category">
                  {certification.category}
                </span>

                <h3 className="certification-title">
                  {certification.title}
                </h3>

                <p className="certification-organization">
                  {certification.organization}
                </p>

                <div className="certification-footer">
                  <span>{certification.date}</span>

                  {certification.verificationUrl && (
                    <a
                      href={certification.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certification-link"
                    >
                      View Credential
                      <ExternalLink size={15} />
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
