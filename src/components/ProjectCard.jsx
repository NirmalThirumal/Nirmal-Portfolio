
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number">
          0{index + 1}
        </span>

        <span className="project-category">
          {project.category}
        </span>
      </div>

      <h3 className="project-title">{project.title}</h3>

      <p className="project-description">
        {project.description}
      </p>

      {/* Project screenshots */}
      {project.screenshots && project.screenshots.length > 0 && (
        <div className="project-gallery-section">
          <h4 className="project-gallery-title">
            Project Screenshots
          </h4>

          <div className="project-gallery">
            {project.screenshots.map((screenshot) => (
              <a
                href={screenshot.src}
                target="_blank"
                rel="noopener noreferrer"
                className="project-screenshot"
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
      )}

      <div className="project-highlights">
        {project.highlights.map((highlight) => (
          <div className="project-highlight" key={highlight}>
            <span className="project-bullet" />
            <p>{highlight}</p>
          </div>
        ))}
      </div>

      <div className="project-technologies">
        {project.technologies.map((technology) => (
          <span className="project-tech-tag" key={technology}>
            {technology}
          </span>
        ))}
      </div>

      {project.githubUrl && (
        <div className="project-card-footer">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github-link"
          >
            <FaGithub size={18} />
            View GitHub Repository
            <ExternalLink size={15} />
          </a>
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
