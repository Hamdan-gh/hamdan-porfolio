import React from "react";
import "./EducationCard.scss";

const EducationCard = ({ school }) => {
  const getDefaultLogo = (schoolName) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(schoolName)}&background=6c63ff&color=fff&size=100&bold=true`;
  };

  return (
    <div className="education-card">
      <div className="education-card-header">
        <div className="education-card-logo">
          <img
            src={school.logo}
            alt={school.schoolName}
            onError={(e) => {
              e.target.src = getDefaultLogo(school.schoolName);
            }}
          />
        </div>
        <div className="education-card-info">
          <h3 className="education-card-school">{school.schoolName}</h3>
          <p className="education-card-degree">{school.subHeader}</p>
          <p className="education-card-duration">{school.duration}</p>
        </div>
      </div>

      <div className="education-card-body">
        <p className="education-card-desc">{school.desc}</p>
        {school.descBullets && (
          <ul className="education-card-bullets">
            {school.descBullets.map((bullet, index) => (
              <li key={index}>{bullet}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default EducationCard;
