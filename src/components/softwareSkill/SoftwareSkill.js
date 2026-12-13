import React from "react";
import "./SoftwareSkill.scss";
import { skillsSection } from "../../portfolio";

const SoftwareSkill = () => {
  return (
    <div className="software-skills-main-div">
      <ul className="dev-icons">
        {skillsSection.softwareSkills.map((skill, index) => (
          <li key={index} className="software-skill-inline" name={skill.skillName}>
            <i className={skill.fontAwesomeClassname}></i>
            <p>{skill.skillName}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SoftwareSkill;
