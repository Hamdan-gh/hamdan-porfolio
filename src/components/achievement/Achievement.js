import React from "react";
import Fade from "../animations/Fade";
import "./Achievement.scss";
import { achievementSection } from "../../portfolio";

const Achievement = () => {
  if (!achievementSection.display) {
    return null;
  }

  return (
    <div className="achievement-main" id="achievements">
      <div className="container section">
        <Fade bottom duration={1000} distance="40px">
          <div className="achievement-header">
            <h1 className="section-title">{achievementSection.title}</h1>
            <p className="section-subtitle">{achievementSection.subtitle}</p>
          </div>
        </Fade>

        <div className="achievement-container">
          {achievementSection.achievementsCards.map((achievement, index) => (
            <Fade key={index} bottom duration={1000} distance="40px" delay={index * 100}>
              <div className="achievement-card">
                <div className="achievement-image">
                  <img
                    src={achievement.image}
                    alt={achievement.imageAlt || achievement.title}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/400x300/6c63ff/ffffff?text=${encodeURIComponent(
                        achievement.title
                      )}`;
                    }}
                  />
                </div>
                <div className="achievement-content">
                  <h3 className="achievement-title">{achievement.title}</h3>
                  <p className="achievement-subtitle">{achievement.subtitle}</p>
                  {achievement.footerLink && achievement.footerLink.length > 0 && (
                    <div className="achievement-footer">
                      {achievement.footerLink.map((link, linkIndex) => (
                        <a
                          key={linkIndex}
                          href={link.url}
                          className="achievement-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.name}
                          <i className="fas fa-external-link-alt"></i>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Achievement;
