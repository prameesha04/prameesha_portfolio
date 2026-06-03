import React from "react";
import { Heart, Code } from "lucide-react";
import "./Footer.css";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-name">Prameesha P</h3>
            <p className="footer-tagline">AI-Powered Full Stack Developer</p>
          </div>

          <div className="footer-links">
            <a href="#about" className="footer-link">
              About
            </a>
            <a href="#skills" className="footer-link">
              Skills
            </a>
            <a href="#projects" className="footer-link">
              Projects
            </a>
            <a href="#achievements" className="footer-link">
              Achievements
            </a>
            <a href="#contact" className="footer-link">
              Contact
            </a>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Prameesha P. All rights reserved.
          </p>
          <p className="footer-made-with">
            Built with <Heart size={14} className="heart-icon" /> and{" "}
            <Code size={14} /> by Prameesha
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
