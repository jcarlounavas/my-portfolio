import React from 'react';
import { motion } from 'framer-motion';
import '../App.css';

// This array holds your project data. 
// You can easily add more objects here later!
const projectData = [
  {
    id: 1,
    title: "------",
    tech: "------, ------, ------",
    description: "------",
    link: "#"
  },
  {
    id: 2,
    title: "------",
    tech: "------, ------, ------",
    description: "------",
    link: "#"
  },
  {
    title: "------",
    tech: "------, ------, ------",
    description: "------",
    link: "#"
  }
];

const Projects = () => {
  return (
    <section className="section" id="projects">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="section-title"
      >
        My Featured Work
      </motion.h2>

      <div className="project-grid">
        {projectData.map((project, index) => (
          <motion.div 
            key={project.id}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            whileHover={{ y: -10 }} // Subtle lift on hover
            viewport={{ once: true }}
          >
            <div className="project-info">
              <span className="tech-tag">{project.tech}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} className="project-link">
                View Project <span>→</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;