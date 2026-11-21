import { Code2, Database, Cloud, Cpu, Wrench, Brain } from "lucide-react";
import "./Skills.css";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 size={24} />,
      skills: ["Java", "Python", "C++", "JavaScript", "SQL", "C"],
    },
    {
      title: "Frameworks & Libraries",
      icon: <Cpu size={24} />,
      skills: [
        "Spring Boot",
        "Node.js",
        "Express.js",
        "FastAPI",
        "React.js",
        "React Native",
        "LangChain",
        "LangGraph",
      ],
    },
    {
      title: "Databases",
      icon: <Database size={24} />,
      skills: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "FAISS Vector DB",
        "ChromaDB",
      ],
    },
    {
      title: "AI & Machine Learning",
      icon: <Brain size={24} />,
      skills: [
        "Transformers",
        "RAG Systems",
        "Embeddings",
        "Prompt Engineering",
        "AI Agents",
        "LangGraph",
      ],
    },
    {
      title: "Tools & Platforms",
      icon: <Wrench size={24} />,
      skills: [
        "Git",
        "GitHub",
        "VSCode",
        "Jupyter Notebook",
        "Ollama",
        "Streamlit",
        "Gradio",
      ],
    },
    {
      title: "Core Concepts",
      icon: <Cloud size={24} />,
      skills: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "Full Stack Development",
      ],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <div className="section-header">
          <div className="section-badge">
            <Code2 size={16} />
            <span>Technical Skills</span>
          </div>
          <h2 className="section-title">My Tech Arsenal</h2>
          <p className="section-description">
            A comprehensive toolkit for building innovative solutions
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category glass-card">
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-title">{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-chip">
                    {skill}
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

export default Skills;
