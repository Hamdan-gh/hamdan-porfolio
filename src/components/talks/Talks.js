import React from "react";
import Fade from "../animations/Fade";
import "./Talks.scss";
import { talkSection } from "../../portfolio";

const Talks = () => {
  if (!talkSection.display) {
    return null;
  }

  return (
    <div className="talks-main" id="talks">
      <div className="container section">
        <Fade bottom duration={1000} distance="40px">
          <div className="talks-header">
            <h1 className="section-title">{talkSection.title}</h1>
            <p className="section-subtitle">{talkSection.subtitle}</p>
          </div>
        </Fade>

        <div className="talks-container">
          {talkSection.talks.map((talk, index) => (
            <Fade key={index} bottom duration={1000} distance="40px" delay={index * 100}>
              <div className="talk-card">
                <div className="talk-icon">
                  <i className="fas fa-microphone-alt"></i>
                </div>
                <div className="talk-content">
                  <h3 className="talk-title">{talk.title}</h3>
                  <p className="talk-subtitle">{talk.subtitle}</p>
                  <div className="talk-links">
                    {talk.slides_url && talk.slides_url !== "#" && (
                      <a
                        href={talk.slides_url}
                        className="talk-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="fas fa-file-powerpoint"></i>
                        View Slides
                      </a>
                    )}
                    {talk.event_url && talk.event_url !== "#" && (
                      <a
                        href={talk.event_url}
                        className="talk-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="fas fa-link"></i>
                        Event Details
                      </a>
                    )}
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

export default Talks;
