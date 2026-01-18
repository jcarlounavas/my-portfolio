import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Footer from './components/Footer.jsx';
import './App.css';
import Hero from './components/Hero.jsx';

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mediaQuery.matches);

    const handleChange = (e) => {
      setIsDark(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <div className={`portfolio-container ${isDark ? 'dark' : 'light'}`}>
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      
      <main>
        <Hero />
        <About />
        <Projects />
      </main>

      <Footer />
    </div>
  );
}

export default App;