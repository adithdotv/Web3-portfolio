import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaArrowUp } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolioData';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <FaGithub />,
      url: personalInfo.github,
      label: 'GitHub'
    },
    {
      icon: <FaLinkedin />,
      url: personalInfo.linkedin,
      label: 'LinkedIn'
    },
    {
      icon: <FaEnvelope />,
      url: `mailto:${personalInfo.email}`,
      label: 'Email'
    }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-main">
            <motion.div 
              className="footer-section footer-brand"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="footer-logo">
                <span className="gradient-text">{personalInfo.name}</span>
              </h3>
              <p className="footer-description">
                Full Stack Developer passionate about creating innovative web solutions 
                and building scalable applications with modern technologies.
              </p>
              <div className="footer-social">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={link.label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="footer-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="footer-link"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              className="footer-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="footer-title">Get In Touch</h4>
              <div className="footer-contact">
                <p>
                  <strong>Email:</strong>
                  <a href={`mailto:${personalInfo.email}`} className="contact-link">
                    {personalInfo.email}
                  </a>
                </p>
                <p>
                  <strong>Location:</strong>
                  <span>{personalInfo.location}</span>
                </p>
                <p className="availability">
                  🟢 Available for new opportunities
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="footer-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="footer-title">Let's Connect</h4>
              <p className="footer-cta-text">
                Have a project in mind? Let's discuss how we can work together 
                to bring your ideas to life.
              </p>
              <a 
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contact');
                }}
                className="btn btn-primary footer-cta-btn"
              >
                Start a Conversation
              </a>
            </motion.div>
          </div>

          <motion.div 
            className="footer-bottom"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="footer-bottom-content">
              <p className="copyright">
                © {currentYear} {personalInfo.name}. Made with{' '}
                <FaHeart className="heart-icon" /> using React.js
              </p>
              <div className="footer-bottom-links">
                <span className="footer-version">v2.0</span>
                <button 
                  className="scroll-to-top"
                  onClick={scrollToTop}
                  aria-label="Scroll to top"
                >
                  <FaArrowUp />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;