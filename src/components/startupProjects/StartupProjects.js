import React, { useState } from "react";
import Fade from "../animations/Fade";
import "./StartupProjects.scss";
import { bigProjects } from "../../portfolio";

const StartupProjects = () => {
  const [filter, setFilter] = useState("All");

  if (!bigProjects.display) {
    return null;
  }

  const filters = [
    "All",
    "AgriTech & Platforms",
    "IoT & Systems",
    "Blockchain & Web"
  ];

  const getProjectCategory = (projectName) => {
    const name = projectName.toLowerCase();
    if (name.includes("agrolink") || name.includes("higan") || name.includes("exsie")) {
      return "AgriTech & Platforms";
    } else if (name.includes("sani") || name.includes("assessment")) {
      return "IoT & Systems";
    } else if (name.includes("ecogrow")) {
      return "Blockchain & Web";
    }
    return "All";
  };

  const filteredProjects = filter === "All"
    ? bigProjects.projects
    : bigProjects.projects.filter(
        (project) => getProjectCategory(project.projectName) === filter
      );

  return (
    <div className="startup-projects-main" id="projects">
      <div className="container section">
        <Fade bottom duration={1000} distance="40px">
          <div className="projects-header">
            <h1 className="section-title">{bigProjects.title}</h1>
            <p className="section-subtitle">{bigProjects.subtitle}</p>
          </div>
        </Fade>

        <div className="projects-filter">
          {filters.map((filterOption, index) => (
            <button
              key={index}
              className={`filter-btn ${filter === filterOption ? "active" : ""}`}
              onClick={() => setFilter(filterOption)}
            >
              {filterOption}
            </button>
          ))}
        </div>

        <div className="projects-container">
          {filteredProjects.map((project, index) => (
            <Fade key={index} bottom duration={1000} distance="40px" delay={index * 100}>
              <div className="project-card">
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.projectName}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/600x400/6c63ff/ffffff?text=${encodeURIComponent(
                        project.projectName
                      )}`;
                    }}
                  />
                </div>
                <div className="project-content">
                  <h3 className="project-name">{project.projectName}</h3>
                  <p className="project-desc">{project.projectDesc}</p>
                  <div className="project-footer">
                    {project.footerLink &&
                      project.footerLink.map((link, linkIndex) => (
                        <a
                          key={linkIndex}
                          href={link.url}
                          className="project-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.name}
                          <i className="fas fa-arrow-right"></i>
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StartupProjects;
