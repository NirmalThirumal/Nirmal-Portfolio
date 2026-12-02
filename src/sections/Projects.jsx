
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

import './Projects.css';

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeading
          label="MY WORK"
          title="Featured Projects"
        />

        <p className="projects-description">
          Projects that demonstrate my experience in software development, Artificial Intelligence, and Machine Learning through practical implementations.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
