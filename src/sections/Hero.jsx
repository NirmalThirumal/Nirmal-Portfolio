
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
} from 'lucide-react';

import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

import profileImage from "../assets/images/Profile.webp";

import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">

        <div className="hero-layout">

          {/* Introduction */}
          <div className="hero-content">
            <p className="hero-eyebrow">
              COMPUTER SCIENCE ENGINEERING GRADUATE
            </p>

            <h1 className="hero-title">
              Hello, I'm <span>Nirmal T</span>
            </h1>

            <h2 className="hero-subtitle">
              Building software. Exploring intelligence.
              <br />
              Solving real-world problems.
            </h2>

            <p className="hero-description">
              A Computer Science Engineering graduate specializing in Artificial Intelligence, Machine Learning, and Full-Stack Development. I am passionate about building practical software solutions and solving real-world problems through technology.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="hero-button hero-button-primary">
                Explore My Work
                <ArrowUpRight size={17} />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-button hero-button-secondary"
              >
                View Resume
                <FileText size={17} />
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/nirmalt2004/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={19} />
                LinkedIn
              </a>

              <a
                href="mailto:nirmal.thirumal@gmail.com"
                aria-label="Email"
              >
                <FaEnvelope size={19} />
                Email
              </a>

              <a
                href="https://github.com/NirmalThirumal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={19} />
                GitHub
              </a>
            </div>
          </div>

          {/* Profile Photograph */}
          <div className="hero-image-wrapper">
            <div className="hero-image-frame">
              <img
                src={profileImage}
                alt="Nirmal T, Computer Science Engineer specializing in AI, Machine Learning, and Full-Stack Development"
                className="hero-profile-image"
                fetchPriority="high"
              />
            </div>

            <div className="hero-image-accent"></div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <a href="#about" className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>

      </div>
    </section>
  );
}

export default Hero;
