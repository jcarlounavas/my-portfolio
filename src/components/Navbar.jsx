import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import '../App.css';

const Navbar = ({ isDark, setIsDark }) => {
  // 1. Track scroll progress (values from 0 to 1)
  const { scrollYProgress } = useScroll();
  
  // 2. Add a spring animation for smoothness
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <nav className="navbar">
      {/* 3. The Progress Bar Line */}
      <motion.div className="progress-bar" style={{ scaleX }} />

      <div className="logo">My Portfolio</div>

      <button className="toggle-btn" onClick={() => setIsDark(!isDark)}>
        {isDark ? '☀️' : '🌙'}
      </button>
    </nav>
  );
};

export default Navbar;