import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaRocket, FaUsers } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FaCode />, number: '10+', label: 'Projects Completed' },
    { icon: <FaLaptopCode />, number: '2+', label: 'Years Experience' },
    { icon: <FaRocket />, number: '5+', label: 'Technologies' },
    { icon: <FaUsers />, number: '100%', label: 'Client Satisfaction' }
  ];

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>
        
        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p>
              I'm a passionate Full Stack Developer with a strong foundation in modern web technologies. 
              My journey in software development began with a curiosity about how things work on the web, 
              and it has evolved into a deep love for creating innovative solutions that make a real impact.
            </p>
            <p>
              I specialize in building scalable web applications using the MERN stack, with experience 
              in both frontend and backend development. I'm always eager to learn new technologies and 
              take on challenging projects that push the boundaries of what's possible.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source 
              projects, or sharing my knowledge with the developer community. I believe in writing clean, 
              maintainable code and following best practices to deliver high-quality solutions.
            </p>
            
            <div className="about-highlights">
              <div className="highlight">
                <h4>🎯 Focus Areas</h4>
                <p>Full Stack Development, Web Applications, API Design</p>
              </div>
              <div className="highlight">
                <h4>💡 Interests</h4>
                <p>Modern JavaScript, Cloud Computing, Open Source</p>
              </div>
              <div className="highlight">
                <h4>🌱 Currently Learning</h4>
                <p>Advanced React Patterns, DevOps, System Design</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="about-stats"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;