import React from 'react';
import '../App.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} - Built with React & Vite</p>
      <div className="socials">
        <a href="https://github.com/jcarlounavas" target='_blank'>GitHub</a>
      </div>
    </footer>
  );
};

export default Footer;