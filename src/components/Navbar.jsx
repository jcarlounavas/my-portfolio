import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import '../App.css';

const Navbar = ({ isDark, setIsDark }) => {
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <nav className="navbar">
      {/* The Progress Bar Line */}
      <motion.div className="progress-bar" style={{ scaleX }} />

      <div className="logo"></div>

      <button className="toggle-btn" onClick={() => setIsDark(!isDark)}>
        {isDark ? '☀️' : '🌙'}
      </button>
    </nav>
  );
};

export default Navbar;