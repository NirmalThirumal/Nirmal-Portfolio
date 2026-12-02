import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
} from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa';

import SectionHeading from '../components/SectionHeading';
import './Contact.css';

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    const mailtoLink = `mailto:nirmal.thirumal@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Hello Nirmal T,

${message}

Regards,
${name}
${email}`
    )}`;

    window.location.href = mailtoLink;
  };

  const contactDetails = [
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'Connect with me',
      link: 'https://www.linkedin.com/in/nirmalt2004/',
      external: true,
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'nirmal.thirumal@gmail.com',
      link: 'mailto:nirmal.thirumal@gmail.com',
      external: false,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 8903679672',
      link: 'tel:+918903679672',
      external: false,
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'Explore my repositories',
      link: 'https://github.com/NirmalThirumal',
      external: true,
    },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionHeading
          label="GET IN TOUCH"
          title="Let's Connect"
        />

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Have an opportunity or a project in mind?</h3>

            <p className="contact-intro">
              I'm open to entry-level opportunities in software
              development, AI-related fields, and full-stack
              development. Feel free to reach out. I'd be happy
              to connect and discuss how I can contribute.
            </p>

            <div className="contact-details">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.link}
                    key={item.label}
                    target={item.external ? '_blank' : undefined}
                    rel={
                      item.external
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="contact-detail"
                    aria-label={`${item.label}: ${item.value}`}
                  >
                    <div className="contact-detail-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>

                    <div>
                      <span>{item.label}</span>
                      <p>{item.value}</p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="contact-detail-arrow"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <div className="contact-location">
              <MapPin size={17} aria-hidden="true" />
              <span>Puducherry, India</span>
            </div>
          </div>

          <div className="contact-form-container">
            <h3>Send me a message</h3>

            <p>Fill in the details below to get in touch.</p>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What is this regarding?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Message
                <Send size={16} aria-hidden="true" />
              </button>
            </form>

            <p className="contact-form-note">
              Your email application will open with the message prepared.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;