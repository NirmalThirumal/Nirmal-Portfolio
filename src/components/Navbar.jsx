import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Brand */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="Nirmal T - Home"
        >
          NIRMAL T<span></span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Social Links */}
        <div className="navbar-socials">
          <a
            href="https://www.linkedin.com/in/nirmalt2004/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} aria-hidden="true" />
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
            <FaGithub size={20} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="mobile-nav-link"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            {link.name}
          </a>
        ))}

        <div className="mobile-socials">
          <a
            href="https://www.linkedin.com/in/nirmalt2004/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            tabIndex={menuOpen ? 0 : -1}
          >
            <FaLinkedin size={21} aria-hidden="true" />
          </a>

          <a
            href="mailto:nirmal.thirumal@gmail.com"
            aria-label="Email"
            tabIndex={menuOpen ? 0 : -1}
          >
            <FaEnvelope size={20} aria-hidden="true" />
          </a>

          <a
            href="https://github.com/NirmalThirumal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            tabIndex={menuOpen ? 0 : -1}
          >
            <FaGithub size={21} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;