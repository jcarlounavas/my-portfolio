import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: "React.js", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "CSS/Tailwind", level: 95 },
  { name: "Node.js", level: 70 },
];

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        
        {/* 1. Middle Circular Photo */}
        <motion.div 
          className="profile-wrapper"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="circular-photo">
            <span>Your Photo</span>
          </div>
        </motion.div>

        {/* 2. Scrolling Text Details */}
        <div className="about-bio">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            About Me
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            I am a dedicated developer based in [Location]. I specialize in 
            building clean UI and efficient backend logic.
          </motion.p>
        </div>

        {/* 3. Progress Bars at Bottom */}
        <div className="skills-progress-container">
          {skills.map((skill, index) => (
            <div key={index} className="progress-item">
              <div className="skill-info">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="progress-bg">
                <motion.div 
                  className="progress-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, delay: 0.3 }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;