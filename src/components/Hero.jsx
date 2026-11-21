import { Download, Sparkles } from "lucide-react";
import "./Hero.css";
import profilePic from "../assets/prameesha.JPG";

export const Hero = () => {
  const handleDownloadResume = () => {
    window.open("/Prameesha_P_Resume.pdf", "_blank");
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Available for opportunities</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Prameesha P</span>
          </h1>

          <h2 className="hero-subtitle">
            CSBS Student | Software & AI Developer
          </h2>

          <p className="hero-description">
            Software engineering • AI & cloud • Full-stack development
          </p>

          <h2 className="hero-subtitle">
            Top Scholar Mentee | Flipkart Girls Wanna Code 7.0
          </h2>
          <div className="hero-buttons">
            <button onClick={scrollToProjects} className="btn-primary">
              View Projects
            </button>
            <button onClick={handleDownloadResume} className="btn-secondary">
              <Download size={18} />
              Download Resume
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">LeetCode Problems</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">306</div>
              <div className="stat-label">ICPC AlgoQueen Rank</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">9.12</div>
              <div className="stat-label">CGPA</div>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-container">
            <img src={profilePic} alt="Prameesha P" className="hero-image" />
            <div className="image-glow"></div>
          </div>
        </div>
      </div>

      <div className="hero-gradient-orb orb-1"></div>
      <div className="hero-gradient-orb orb-2"></div>
    </section>
  );
};

export default Hero;
