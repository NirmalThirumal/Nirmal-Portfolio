import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

function ProjectCard({ project, index }) {
  return (
    <article
      className="project-card"
      aria-labelledby={`project-title-${index}`}
    >
      {/* Project Header */}
      <div className="project-card-top">
        <span className="project-number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="project-category">
          {project.category}
        </span>
      </div>

      <h3
        className="project-title"
        id={`project-title-${index}`}
      >
        {project.title}
      </h3>

      {/* Project Description */}
      <p className="project-description">
        {project.description}
      </p>

      {/* Project Screenshots */}
      {project.screenshots?.length > 0 && (
        <div className="project-gallery-section">
          <h4 className="project-gallery-title">
            Project Screenshots
          </h4>

          <div
            className="project-gallery"
            aria-label={`${project.title} screenshots`}
          >
            {project.screenshots.map((screenshot, screenshotIndex) => (
              <a
                href={screenshot.src}
                target="_blank"
                rel="noopener noreferrer"
                className="project-screenshot"
                key={`${project.title}-screenshot-${screenshotIndex}`}
                aria-label={`View full-size screenshot: ${screenshot.alt}`}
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

      {/* Project Highlights */}
      {project.highlights?.length > 0 && (
        <div className="project-highlights">
          {project.highlights.map((highlight, highlightIndex) => (
            <div
              className="project-highlight"
              key={`${project.title}-highlight-${highlightIndex}`}
            >
              <span className="project-bullet" aria-hidden="true" />
              <p>{highlight}</p>
            </div>
          ))}
        </div>
      )}

      {/* Technologies Used */}
      {project.technologies?.length > 0 && (
        <div className="project-technologies" aria-label="Technologies used">
          {project.technologies.map((technology) => (
            <span className="project-tech-tag" key={technology}>
              {technology}
            </span>
          ))}
        </div>
      )}

      {/* GitHub Repository */}
      {project.githubUrl && (
        <div className="project-card-footer">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github-link"
            aria-label={`View ${project.title} GitHub repository (opens in a new tab)`}
          >
            <FaGithub size={18} aria-hidden="true" />
            View GitHub Repository
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  );
}

export default ProjectCard;