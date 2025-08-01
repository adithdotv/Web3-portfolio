import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaCertificate, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { experience, education, certifications } from '../../data/portfolioData';
import './Experience.css';

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Experience & Education
        </motion.h2>

        <div className="experience-content">
          {/* Work Experience */}
          <motion.div 
            className="experience-section"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="section-header">
              <FaBriefcase className="section-icon" />
              <h3>Work Experience</h3>
            </div>
            
            <div className="timeline">
              {experience.map((exp, index) => (
                <motion.div 
                  key={exp.id}
                  className="timeline-item"
                  variants={itemVariants}
                >
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4 className="timeline-title">{exp.title}</h4>
                      <div className="timeline-meta">
                        <span className="company">{exp.company}</span>
                        <span className="period">
                          <FaCalendarAlt />
                          {exp.period}
                        </span>
                      </div>
                    </div>
                    <ul className="timeline-description">
                      {exp.description.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div 
            className="experience-section"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="section-header">
              <FaGraduationCap className="section-icon" />
              <h3>Education</h3>
            </div>
            
            <div className="timeline">
              {education.map((edu, index) => (
                <motion.div 
                  key={edu.id}
                  className="timeline-item"
                  variants={itemVariants}
                >
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4 className="timeline-title">{edu.degree}</h4>
                      <div className="timeline-meta">
                        <span className="company">{edu.institution}</span>
                        <span className="period">
                          <FaCalendarAlt />
                          {edu.period}
                        </span>
                      </div>
                    </div>
                    <p className="timeline-single-description">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div 
            className="experience-section"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="section-header">
              <FaCertificate className="section-icon" />
              <h3>Certifications</h3>
            </div>
            
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <motion.div 
                  key={cert.id}
                  className="certification-card"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.2 }
                  }}
                >
                  <div className="cert-icon">
                    <FaCertificate />
                  </div>
                  <div className="cert-content">
                    <h4 className="cert-name">{cert.name}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="cert-date">{cert.date}</p>
                    {cert.link && (
                      <a 
                        href={cert.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="cert-link"
                      >
                        View Certificate
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;