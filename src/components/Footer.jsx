import React from 'react';
import '../App.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} - Built with React & Vite</p>
      <div className="socials">
        <a href="#">GitHub</a>
        <a href="#">LinkedIn</a>
      </div>
    </footer>
  );
};

export default Footer;