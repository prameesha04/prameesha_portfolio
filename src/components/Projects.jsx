import React from "react";
import * as Icon from "lucide-react";
import "./Projects.css";

export const Projects = () => {
  const projects = [
    {
      name: "RAG-Based Document Q&A Chatbot",
      description:
        "Intelligent AI chatbot leveraging Retrieval-Augmented Generation to provide accurate, context-aware answers from PDF documents using semantic search and advanced LLM integration",
      tech: ["Python", "LangChain", "FAISS", "Ollama", "Streamlit", "RAG"],
      category: "AI",
      year: "2026",
      github: "https://github.com/prameesha04",
    },
    {
      name: "SEASHIELD – Coastal Safety Alert",
      description:
        "Life-saving maritime application empowering fishermen with offline geo-fencing technology to prevent boundary violations, featuring real-time location alerts even in zero-network coastal zones",
      tech: ["React.js", "Node.js", "MongoDB", "Express.js", "Geo-fencing"],
      category: "Full Stack",
      year: "2026",
      github: "https://github.com/prameesha04",
    },
    {
      name: "FAMGUARD+ – Family Safety Tracker",
      description:
        "Comprehensive real-time family safety platform with live location tracking, instant SOS alerts, and secure messaging to ensure quick emergency response and peace of mind",
      tech: ["React.js", "Spring Boot", "PostgreSQL", "Real-time Tracking"],
      category: "Full Stack",
      year: "2026",
      github: "https://github.com/prameesha04",
    },
    {
      name: "ASTROQUEST – Space Explorer Galaxy",
      description:
        "Interactive educational gaming experience teaching children aged 6-12 about space through 10 engaging levels, combining fun gameplay with visual learning of solar system concepts",
      tech: ["React", "Node.js", "MongoDB", "Game Development"],
      category: "Web",
      year: "2025",
      github: "https://github.com/prameesha04",
    },
    {
      name: "BYTES-MERN – Learning Management System",
      description:
        "Feature-rich LMS platform demonstrating end-to-end MERN stack proficiency with responsive interfaces, robust backend APIs, and seamless frontend-backend integration",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      category: "Full Stack",
      year: "2025",
      github: "https://github.com/prameesha04",
    },
  ];

  const getCategoryColor = (category) => {
    const colors = {
      AI: "category-ai",
      "Full Stack": "category-fullstack",
      Web: "category-web",
      IoT: "category-iot",
    };
    return colors[category] || "category-default";
  };

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="section-header">
          <div className="section-badge">
            <Icon.FolderGit2 size={16} />
            <span>Projects</span>
          </div>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-description">
            Building innovative solutions that make a difference
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              <div className="project-header">
                <div className="project-category-wrapper">
                  <span
                    className={`project-category ${getCategoryColor(project.category)}`}
                  >
                    {project.category}
                  </span>
                  <span className="project-year">{project.year}</span>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  aria-label="View on GitHub"
                >
                  <Icon.GitBranch size={20} />
                </a>
              </div>

              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
