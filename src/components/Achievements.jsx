import React from "react";
import { Trophy, Award, Code, Users } from "lucide-react";
import "./Achievements.css";

export const Achievements = () => {
  const achievements = [
    {
      icon: <Trophy size={24} />,
      title: "Flipkart Girls Wanna Code 7.0",
      description:
        "Selected among Top 200 participants nationwide, completed intensive 1:1 mentorship program with DSA masterclasses",
      year: "2026",
      type: "Mentorship",
    },
    {
      icon: <Award size={24} />,
      title: "Second Place - Paper Presentation",
      description:
        "Secured runner-up position in technical paper presentation at KPR College of Engineering",
      year: "2025",
      type: "Competition",
    },
    {
      icon: <Trophy size={24} />,
      title: "ECO SPARK Challenge",
      description:
        "Shortlisted among top 60 teams from 300+ participants in national innovation challenge",
      year: "2025",
      type: "Hackathon",
    },
    {
      icon: <Award size={24} />,
      title: "Youth Astronomy & Space Science Congress",
      description:
        "Won at State Level competition, demonstrating excellence in space science research",
      year: "2025",
      type: "Competition",
    },
    {
      icon: <Trophy size={24} />,
      title: "Astro Game Development Event",
      description: "Winner in space-themed game development competition",
      year: "2025",
      type: "Competition",
    },
    {
      icon: <Users size={24} />,
      title: "PALS Student Coordinator",
      description:
        "Led planning and execution of Pan IIT Alumni Leadership Series technical sessions and workshops at SECE",
      year: "2025",
      type: "Leadership",
    },
  ];

  const certifications = [
    { name: "C and C++ Training", issuer: "IIT Bombay", year: "2024" },
    { name: "Problem Solving using C", issuer: "NPTEL", year: "2025" },
    { name: "Python for Beginners", issuer: "Simplilearn", year: "2025" },
    { name: "SQL for Beginners", issuer: "SoloLearn", year: "2025" },
    { name: "Java Oracle Certification", issuer: "Oracle", year: "2025" },
    { name: "LinguaSkills B1 Certificate", issuer: "Cambridge", year: "2024" },
  ];

  const codingStats = [
    {
      platform: "LeetCode",
      count: "360+",
      label: "Problems Solved",
      color: "#FFA116",
    },
    {
      platform: "SkillRack",
      count: "1050+",
      label: "Problems Solved",
      color: "#60a5fa",
    },
    {
      platform: "SkillRack",
      count: "275",
      label: "Bronze Badges",
      color: "#CD7F32",
    },
  ];

  return (
    <section id="achievements" className="achievements-section">
      <div className="achievements-container">
        <div className="section-header">
          <div className="section-badge">
            <Trophy size={16} />
            <span>Achievements</span>
          </div>
          <h2 className="section-title">Milestones & Recognition</h2>
          <p className="section-description">
            Celebrating excellence through competitions, leadership, and
            continuous learning
          </p>
        </div>

        {/* Coding Stats */}
        <div className="coding-stats">
          {codingStats.map((stat, index) => (
            <div key={index} className="stat-card glass-card">
              <div className="stat-count" style={{ color: stat.color }}>
                {stat.count}
              </div>
              <div className="stat-platform">{stat.platform}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Achievements Timeline */}
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card glass-card">
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-content">
                <div className="achievement-header">
                  <span className="achievement-type">{achievement.type}</span>
                  <span className="achievement-year">{achievement.year}</span>
                </div>
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="certifications-section">
          <h3 className="subsection-title">
            <Award size={20} />
            Certifications
          </h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card glass-card">
                <div className="cert-name">{cert.name}</div>
                <div className="cert-details">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-year">{cert.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
