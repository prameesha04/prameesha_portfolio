import React from "react";
import * as Icon from "lucide-react";
import "./Contact.css";

export const Contact = () => {
  const handleDownloadResume = () => {
    window.open(
      "D:\\prameesha_portfolio_app\\Prameesha_P_Resume.pdf",
      "_blank",
    );
  };

  const contactLinks = [
    {
      icon: <Icon.Mail size={24} />,
      label: "Email",
      value: "prameesha04@gmail.com",
      href: "mailto:prameesha04@gmail.com",
      color: "#8b5cf6",
    },
    {
      icon: <Icon.GitBranch size={24} />,
      label: "GitHub",
      value: "@prameesha04",
      href: "https://github.com/prameesha04",
      color: "#e4e4e7",
    },
    {
      icon: <Icon.Link size={24} />,
      label: "LinkedIn",
      value: "Prameesha P",
      href: "https://www.linkedin.com/in/prameesha-p-775606328/",
      color: "#3b82f6",
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="section-header">
          <div className="section-badge">
            <Icon.Send size={16} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-description">
            Open to full-stack development, AI engineering, and cloud computing
            opportunities
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-cards">
            {contactLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card glass-card"
              >
                <div className="contact-icon" style={{ color: link.color }}>
                  {link.icon}
                </div>
                <div className="contact-info">
                  <div className="contact-label">{link.label}</div>
                  <div className="contact-value">{link.value}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="contact-cta glass-card">
            <h3 className="cta-title">Ready to collaborate?</h3>
            <p className="cta-description">
              I'm always excited to work on innovative projects and contribute
              to cutting-edge technologies. Let's build something amazing
              together!
            </p>
            <button onClick={handleDownloadResume} className="cta-button">
              <Icon.Download size={20} />
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
