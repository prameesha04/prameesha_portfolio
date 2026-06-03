import React from "react";
import { Code, Sparkles } from "lucide-react";
import "./About.css";

export const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="section-header">
          <div className="section-badge">
            <Sparkles size={16} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">Building the Future with AI & Code</h2>
        </div>

        <div className="about-content">
          <div className="about-card glass-card">
            <div className="about-icon">
              <Code size={32} />
            </div>
            <p className="about-text">
              I'm a passionate{" "}
              <strong>Computer Science and Business Systems</strong> student at
              Sri Eshwar College of Engineering with a{" "}
              <strong>CGPA of 8.92</strong>. My expertise lies in building
              innovative full-stack applications powered by cutting-edge AI
              technologies.
            </p>
            <p className="about-text">
              Currently exploring{" "}
              <strong>
                Agentic AI systems, RAG architectures, and LangChain
              </strong>{" "}
              to create intelligent solutions that solve real-world problems.
              With a strong foundation in the MERN stack, Spring Boot, and cloud
              technologies, I specialize in developing scalable,
              production-ready applications.
            </p>
            <p className="about-text">
              As a{" "}
              <strong>
                Top 200 finalist in Flipkart's Girls Wanna Code 7.0
              </strong>{" "}
              and an active problem solver with <strong>360+ LeetCode</strong>{" "}
              and <strong>1050+ SkillRack</strong> solutions, I bring a
              competitive edge to every project. My work spans from coastal
              safety applications to AI-powered chatbots, always with a focus on
              innovation and impact.
            </p>
            <p className="about-text">
              I'm driven by the intersection of AI and software engineering,
              constantly learning and building projects that push technological
              boundaries. Open to exciting opportunities in full-stack
              development, AI engineering, and cloud computing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
