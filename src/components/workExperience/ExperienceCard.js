import React from "react";
import "./ExperienceCard.scss";

const ExperienceCard = ({ experience }) => {
  const getDefaultLogo = (company) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(company)}&background=6c63ff&color=fff&size=80&bold=true`;
  };

  return (
    <div className="experience-card">
      <div className="experience-card-header">
        <div className="experience-card-logo">
          <img
            src={experience.companylogo}
            alt={experience.company}
            onError={(e) => {
              e.target.src = getDefaultLogo(experience.company);
            }}
          />
        </div>
        <div className="experience-card-info">
          <h3 className="experience-card-role">{experience.role}</h3>
          <p className="experience-card-company">{experience.company}</p>
          <p className="experience-card-date">{experience.date}</p>
        </div>
      </div>

      <div className="experience-card-body">
        <p className="experience-card-desc">{experience.desc}</p>
        {experience.descBullets && (
          <ul className="experience-card-bullets">
            {experience.descBullets.map((bullet, index) => (
              <li key={index}>{bullet}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ExperienceCard;
