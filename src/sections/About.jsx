
import { ArrowUpRight, GraduationCap, Code2, BrainCircuit } from 'lucide-react';

import SectionHeading from '../components/SectionHeading';
import './About.css';

function About() {
  const highlights = [
    {
      icon: <GraduationCap size={21} />,
      title: 'Education',
      description: 'B.Tech in Computer Science Engineering',
    },
    {
      icon: <Code2 size={21} />,
      title: 'Expertise',
      description: 'Software Development & Solution Design',
    },
    {
      icon: <BrainCircuit size={21} />,
      title: 'Interests',
      description: 'Artificial Intelligence & Machine Learning',
    },
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading
          label="GET TO KNOW ME"
          title="About Me"
        />

        <div className="about-grid">
          <div className="about-text">
            <h3>
              Turning ideas into practical solutions through code.
            </h3>

            <p>
              I'm a Computer Science Engineering graduate from
              Puducherry Technological University with a strong
              interest in software engineering and emerging
              technologies.
            </p>

            <p>
              My experience spans Artificial Intelligence and
              Machine Learning, Full-Stack Web Development, and
              Mobile Application Development. Through Internships
              and Projects, I've applied these skills to
              build intelligent solutions, develop scalable
              applications. These experiences have strengthened
              my understanding of software design, system
              integration, and practical problem-solving.
            </p>

            <p>
              I'm continuously exploring new technologies,
              strengthening my technical expertise, and seeking
              opportunities to contribute to impactful software
              solutions while growing as an engineer.
            </p>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="about-resume-link"
            >
              More about my background
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="about-highlights">
            {highlights.map((item) => (
              <div className="about-highlight-card" key={item.title}>
                <div className="about-highlight-icon">
                  {item.icon}
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
