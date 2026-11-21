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
              <strong>CGPA of 9.12</strong> and Department Topper through the
              fourth semester. I focus on software engineering, full-stack
              development, and practical AI applications.
            </p>
            <p className="about-text">
              Currently exploring{" "}
              <strong>
                Agentic AI systems, RAG architectures, and LangChain
              </strong>{" "}
              alongside cloud technologies. I build applications with React,
              Spring Boot, and modern backend APIs, grounded in data structures,
              algorithms, and problem solving.
            </p>
            <p className="about-text">
              As a{" "}
              <strong>
                Top Scholar Mentee in Flipkart's Girls Wanna Code 7.0
              </strong>{" "}
              with <strong>500+ LeetCode</strong> problems solved, I bring a
              problem-solving mindset to projects ranging from coastal and
              family safety platforms to AI-powered applications.
            </p>
            <p className="about-text">
              My recent work includes AI and cloud internships focused on
              retrieval-augmented generation, multi-agent workflows, and
              full-stack software engineering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
