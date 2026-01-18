import React from 'react';
import { motion } from 'framer-motion';


const skills = [
  { name: "React.js", level: 60 },
  { name: "JavaScript", level: 55 },
  { name: "CSS/Tailwind", level: 66 },
  { name: "Node.js", level: 40 },
];

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        
        {/* 1. Profile Photo Container */}
        <motion.div 
          className="profile-wrapper"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }}
        >
          <div className="circular-photo-container">
            <img 
              src="/pic1.jpg"
              alt="Profile of a Developer" 
              className="profile-image"
            />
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
            I am currently a 4th-year BS in Information Technology student. 
            I am a dedicated developer based in Dumaguete City, specializing in 
            building clean UI and efficient backend logic.
          </motion.p>
        </div>

        {/* 3. Progress Bars */}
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