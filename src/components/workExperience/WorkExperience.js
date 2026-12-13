import React from "react";
import Fade from "../animations/Fade";
import "./WorkExperience.scss";
import ExperienceCard from "./ExperienceCard";
import { workExperiences } from "../../portfolio";

const WorkExperience = () => {
  if (workExperiences.display) {
    return (
      <div className="experience-main" id="experience">
        <div className="container section">
          <Fade bottom duration={1000} distance="40px">
            <div className="experience-header">
              <h1 className="section-title">Work Experience</h1>
              <p className="section-subtitle">
                My professional journey and leadership roles
              </p>
            </div>
          </Fade>

          <div className="experience-container">
            {workExperiences.experience.map((exp, index) => (
              <Fade key={index} bottom duration={1000} distance="40px" delay={index * 100}>
                <ExperienceCard experience={exp} />
              </Fade>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default WorkExperience;
