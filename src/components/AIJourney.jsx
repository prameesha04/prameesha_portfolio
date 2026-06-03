import React from "react";
import {
  Brain,
  Network,
  Sparkles,
  Database,
  Zap,
  GitBranch,
} from "lucide-react";
import "./AIJourney.css";

export const AIJourney = () => {
  const journeySteps = [
    {
      icon: <Brain size={28} />,
      title: "Large Language Models",
      description:
        "Exploring transformer architectures, attention mechanisms, and state-of-the-art language models",
      technologies: ["Transformers", "Attention Mechanisms", "Fine-tuning"],
    },
    {
      icon: <Database size={28} />,
      title: "Vector Databases & Embeddings",
      description:
        "Implementing semantic search and similarity matching using vector representations",
      technologies: ["FAISS", "Embeddings", "Semantic Search"],
    },
    {
      icon: <Network size={28} />,
      title: "RAG Systems",
      description:
        "Building Retrieval-Augmented Generation systems for context-aware AI responses",
      technologies: [
        "RAG Architecture",
        "Document Chunking",
        "Context Retrieval",
      ],
    },
    {
      icon: <GitBranch size={28} />,
      title: "LangChain & LangGraph",
      description:
        "Orchestrating complex AI workflows and building multi-step reasoning chains",
      technologies: ["LangChain", "LangGraph", "Chain Composition"],
    },
    {
      icon: <Sparkles size={28} />,
      title: "Prompt Engineering",
      description:
        "Crafting effective prompts to optimize AI model performance and accuracy",
      technologies: ["Prompt Design", "Few-shot Learning", "Chain-of-Thought"],
    },
    {
      icon: <Zap size={28} />,
      title: "Agentic AI Systems",
      description:
        "Developing autonomous AI agents capable of complex task execution and decision-making",
      technologies: ["AI Agents", "Tool Integration", "Agent Reasoning"],
    },
  ];

  return (
    <section id="ai-journey" className="ai-journey-section">
      <div className="ai-journey-container">
        <div className="section-header">
          <div className="section-badge">
            <Brain size={16} />
            <span>AI Journey</span>
          </div>
          <h2 className="section-title">Exploring the AI Frontier</h2>
          <p className="section-description">
            My path through cutting-edge artificial intelligence and machine
            learning
          </p>
        </div>

        <div className="journey-roadmap">
          {journeySteps.map((step, index) => (
            <div key={index} className="journey-step">
              <div className="journey-card glass-card">
                <div className="journey-icon">{step.icon}</div>
                <div className="journey-content">
                  <h3 className="journey-title">{step.title}</h3>
                  <p className="journey-description">{step.description}</p>
                  <div className="journey-technologies">
                    {step.technologies.map((tech, idx) => (
                      <span key={idx} className="journey-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              {index < journeySteps.length - 1 && (
                <div className="journey-connector"></div>
              )}
            </div>
          ))}
        </div>

        <div className="ai-highlight glass-card">
          <h3 className="highlight-title">Current Focus</h3>
          <p className="highlight-text">
            Building production-ready AI applications that combine RAG systems,
            vector databases, and agentic workflows to solve real-world
            problems. Passionate about pushing the boundaries of what's possible
            with LLMs and exploring how autonomous agents can transform user
            experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AIJourney;
