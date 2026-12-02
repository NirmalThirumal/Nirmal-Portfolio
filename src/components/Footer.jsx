import { ArrowUp, Heart } from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

import './Footer.css';

function Footer() {
  const currentYear = 2026;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-logo"
              aria-label="Nirmal T - Back to home"
            >
              NIRMAL T<span></span>
            </a>

            <p>
              Building software, exploring intelligence,
              and solving real-world problems.
            </p>
          </div>

          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/nirmalt2004/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={19} aria-hidden="true" />
            </a>

            <a
              href="mailto:nirmal.thirumal@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope size={19} aria-hidden="true" />
            </a>

            <a
              href="https://github.com/NirmalThirumal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} aria-hidden="true" />
            </a>

            <a
              href="#home"
              className="back-to-top"
            >
              Back to top
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Nirmal T. All rights reserved.
          </p>

          <p>
            Designed with <Heart size={13} aria-label="love" /> and React.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;