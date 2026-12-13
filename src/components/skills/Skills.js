import React from "react";
import Fade from "../animations/Fade";
import "./Skills.scss";
import { skillsSection } from "../../portfolio";
import SoftwareSkill from "../softwareSkill/SoftwareSkill";

const Skills = () => {
  if (!skillsSection.display) {
    return null;
  }

  return (
    <div className="skills-main" id="skills">
      <div className="container section">
        <Fade bottom duration={1000} distance="40px">
          <div className="skills-header">
            <h1 className="section-title">{skillsSection.title}</h1>
            <p className="section-subtitle">{skillsSection.subTitle}</p>
          </div>
        </Fade>

        <div className="skills-container">
          <Fade left duration={1000} distance="40px">
            <div className="skills-content">
              {skillsSection.skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <p>{skill}</p>
                </div>
              ))}
            </div>
          </Fade>

          <Fade right duration={1000} distance="40px">
            <div className="skills-image-div">
              <SoftwareSkill />
            </div>
          </Fade>
        </div>
      </div>
    </div>
  );
};

export default Skills;
