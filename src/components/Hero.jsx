import React from 'react';
import { motion } from 'framer-motion';
import '../App.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        {/* Masked Heading Reveal */}
        <div className="mask-container">
      <motion.h1 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Hi, I'm John Carlou Navas
      </motion.h1>
    </div>
    
    <div className="mask-container">
      <motion.h1 
        className="accent-text"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        an Aspiring Full Stack Developer
      </motion.h1>
    </div>

    <div className="mask-container">
      <motion.p 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        Currently building scalable and interactive web applications.
      </motion.p>
    </div>

    <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        >
        <div className="mouse">
            <motion.div 
            className="wheel"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
        </div>
        <span>Scroll Down</span>
    </motion.div>

      </div>
    </section>
  );
};

export default Hero;