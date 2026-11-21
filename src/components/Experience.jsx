import { BriefcaseBusiness, GraduationCap, Users } from "lucide-react";
import "./Experience.css";

const experiences = [
  {
    role: "AI & Cloud Intern",
    organization: "IBM SkillsBuild (Edunet Foundation)",
    year: "2026",
    details: [
      "Developed InterviewX, a Flask-based AI interview platform with 11 REST API routes for candidate profiling, question generation, and answer evaluation, integrating IBM Granite through watsonx.ai.",
      "Implemented RAG with LangChain and ChromaDB for role-specific question generation.",
      "Developed three module-level test scripts covering retrieval, LLM output parsing, and answer evaluation.",
    ],
  },
  {
    role: "Agentic AI Intern",
    organization: "Algo Tutor Academy",
    year: "2026",
    details: [
      "Designed a multi-agent maritime intelligence platform using RAG, LLMs, and semantic search for real-time information retrieval and AI-powered decision support.",
      "Applied vector databases, prompt engineering, and LangChain/LangGraph to orchestrate agent workflows.",
      "Integrated multiple third-party AI services into one platform.",
    ],
  },
];

const education = [
  {
    qualification: "B.Tech, Computer Science & Business Systems",
    institution: "Sri Eshwar College of Engineering",
    period: "2024–2028",
    detail: "CGPA 9.12 · Department Topper through 4th semester",
  },
  {
    qualification: "Higher Secondary Education",
    institution: "Government Higher Secondary School Othakkalmandapam",
    period: "2021–2024",
    detail: "10th: 89.20% · 12th: 88.17%",
  },
];

const leadership = [
  {
    role: "President, CSBS Department",
    organization: "Sri Eshwar College of Engineering",
    period: "2026–2027",
  },
  {
    role: "Student Coordinator, PALS",
    organization:
      "Pan-IIT Alumni Leadership Series · Sri Eshwar College of Engineering",
    period: "2025–2027",
  },
];

export const Experience = () => (
  <section id="experience" className="experience-section">
    <div className="experience-container">
      <div className="section-header">
        <div className="section-badge">
          <BriefcaseBusiness size={16} />
          <span>Experience & Education</span>
        </div>
        <h2 className="section-title">Learning, Building & Leading</h2>
      </div>

      <div className="experience-group">
        <h3 className="experience-subtitle">
          <BriefcaseBusiness size={20} />
          Experience
        </h3>
        <div className="experience-grid">
          {experiences.map((item) => (
            <article
              key={item.organization}
              className="experience-card glass-card"
            >
              <div className="experience-card-heading">
                <div>
                  <h4>{item.role}</h4>
                  <p className="experience-organization">{item.organization}</p>
                </div>
                <span className="experience-period">{item.year}</span>
              </div>
              <ul className="experience-details">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="experience-lower-grid">
        <div className="experience-group">
          <h3 className="experience-subtitle">
            <GraduationCap size={20} />
            Education
          </h3>
          <div className="experience-list">
            {education.map((item) => (
              <article
                key={item.qualification}
                className="experience-card glass-card"
              >
                <div className="experience-card-heading">
                  <div>
                    <h4>{item.qualification}</h4>
                    <p className="experience-organization">
                      {item.institution}
                    </p>
                  </div>
                  <span className="experience-period">{item.period}</span>
                </div>
                <p className="experience-summary">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="experience-group">
          <h3 className="experience-subtitle">
            <Users size={20} />
            Leadership
          </h3>
          <div className="experience-list">
            {leadership.map((item) => (
              <article
                key={item.role}
                className="experience-card glass-card"
              >
                <div className="experience-card-heading">
                  <div>
                    <h4>{item.role}</h4>
                    <p className="experience-organization">
                      {item.organization}
                    </p>
                  </div>
                  <span className="experience-period">{item.period}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
