import React from "react";
import Fade from "../animations/Fade";
import "./SkillProgress.scss";
import { techStack } from "../../portfolio";

const SkillProgress = () => {
  if (techStack.viewSkillBars) {
    return (
      <div className="skill-progress-main" id="proficiency">
        <div className="container section">
          <Fade bottom duration={1000} distance="40px">
            <div className="skill-progress-header">
              <h1 className="section-title">Proficiency</h1>
            </div>
          </Fade>

          <div className="skill-progress-container">
            {techStack.experience.map((exp, index) => (
              <Fade key={index} bottom duration={1000} distance="20px" delay={index * 100}>
                <div className="skill-bar-wrapper">
                  <div className="skill-bar-info">
                    <p className="skill-name">{exp.Stack}</p>
                    <p className="skill-percentage">{exp.progressPercentage}</p>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-bar-fill"
                      style={{ width: exp.progressPercentage }}
                    ></div>
                  </div>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default SkillProgress;
