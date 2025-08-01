import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython, FaGitAlt, FaAws, FaDocker, FaEthereum } from 'react-icons/fa';
import { SiJavascript, SiMongodb, SiExpress, SiFirebase, SiTypescript, SiTailwindcss, SiSolidity, SiWeb3Dotjs } from 'react-icons/si';
import { skills } from '../../data/portfolioData';
import './Skills.css';

const Skills = () => {
  const skillIcons = {
    // Blockchain & Web3
    'Solidity': <SiSolidity />,
    'Smart Contracts': <FaEthereum />,
    'Web3.js': <SiWeb3Dotjs />,
    'Ethers.js': <FaEthereum />,
    'DApp Development': <span>🔗</span>,
    'Ethereum': <FaEthereum />,
    'Chiliz Chain': <span>⚽</span>,
    'Somnia Testnet': <span>🎮</span>,
    'NFT Development': <span>🎨</span>,
    'Hardhat': <span>⚒️</span>,
    'Truffle': <span>🍫</span>,
    'MetaMask Integration': <span>🦊</span>,
    // Frontend
    'React.js': <FaReact />,
    'JavaScript (ES6+)': <SiJavascript />,
    'TypeScript': <SiTypescript />,
    'Next.js': <span>▲</span>,
    'HTML5': <span>🌐</span>,
    'CSS3': <span>🎨</span>,
    'Redux': <span>🔄</span>,
    'Tailwind CSS': <SiTailwindcss />,
    'Web3 UI/UX': <span>🎯</span>,
    // Backend
    'Node.js': <FaNodeJs />,
    'Express.js': <SiExpress />,
    'Python': <FaPython />,
    'MongoDB': <SiMongodb />,
    'MySQL': <span>🗄️</span>,
    'PostgreSQL': <span>🐘</span>,
    'REST APIs': <span>🔌</span>,
    'GraphQL': <span>📊</span>,
    'Blockchain APIs': <span>⛓️</span>,
    // Tools
    'Git & GitHub': <FaGitAlt />,
    'Docker': <FaDocker />,
    'AWS': <FaAws />,
    'Firebase': <SiFirebase />,
    'Vercel': <span>▲</span>,
    'Postman': <span>📮</span>,
    'VS Code': <span>💻</span>,
    'Linux': <span>🐧</span>,
    'Remix IDE': <span>🎵</span>,
    'Ganache': <span>🍫</span>
  };

  const skillCategories = [
    { title: 'Blockchain & Web3', skills: skills.blockchain, color: '#667eea' },
    { title: 'Frontend', skills: skills.frontend, color: '#764ba2' },
    { title: 'Backend', skills: skills.backend, color: '#f093fb' },
    { title: 'Tools & DevOps', skills: skills.tools, color: '#4facfe' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Skills & Technologies
        </motion.h2>
        
        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={category.title}
              className="skill-category"
              variants={itemVariants}
            >
              <h3 className="category-title" style={{ color: category.color }}>
                {category.title}
              </h3>
              <div className="skill-items">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skill}
                    className="skill-item"
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                      duration: 0.4 
                    }}
                    viewport={{ once: true }}
                  >
                    <div className="skill-icon">
                      {skillIcons[skill] || <span>💻</span>}
                    </div>
                    <span className="skill-name">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="skills-summary"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3>What I Bring to the Table</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <h4>🔗 Blockchain Expertise</h4>
              <p>Smart contract development, DApp creation, and Web3 integration across multiple networks</p>
            </div>
            <div className="summary-item">
              <h4>⚡ Cutting-Edge Tech</h4>
              <p>Proficient in latest blockchain technologies, DeFi protocols, and Web3 frameworks</p>
            </div>
            <div className="summary-item">
              <h4>🎯 Security-First Approach</h4>
              <p>Strong focus on smart contract security, gas optimization, and best practices</p>
            </div>
            <div className="summary-item">
              <h4>🚀 Innovation & Hackathons</h4>
              <p>Active participant in blockchain hackathons with proven track record of building innovative DApps</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;