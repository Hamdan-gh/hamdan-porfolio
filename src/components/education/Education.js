import React from "react";
import Fade from "../animations/Fade";
import "./Education.scss";
import EducationCard from "./EducationCard";
import { educationInfo } from "../../portfolio";

const Education = () => {
  if (educationInfo.display) {
    return (
      <div className="education-main" id="education">
        <div className="container section">
          <Fade bottom duration={1000} distance="40px">
            <div className="education-header">
              <h1 className="section-title">Education</h1>
              <p className="section-subtitle">
                My academic journey and qualifications
              </p>
            </div>
          </Fade>

          <div className="education-container">
            {educationInfo.schools.map((school, index) => (
              <Fade key={index} bottom duration={1000} distance="40px" delay={index * 100}>
                <EducationCard school={school} />
              </Fade>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default Education;
