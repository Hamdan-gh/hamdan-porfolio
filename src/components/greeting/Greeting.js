import React, { useContext } from "react";
import Fade from "../animations/Fade";
import { StyleContext } from "../../contexts/StyleContext";
import "./Greeting.scss";
import SocialMedia from "../socialMedia/SocialMedia";
import { greeting, illustration } from "../../portfolio";

const Greeting = () => {
  const { isDark } = useContext(StyleContext);

  return (
    <div className="greet-main" id="greeting">
      <div className="container">
        <div className="greeting-container">
          <Fade bottom duration={1000} distance="40px">
            <div className="greeting-content">
              <h1 className="greeting-text">
                {greeting.title}
                <span className="wave-emoji">👋</span>
              </h1>
              <p className="greeting-nickname">
                ( {greeting.username} )
              </p>
              <h2 className="greeting-subtitle">
                {greeting.subTitle}
              </h2>
              <SocialMedia />
              <div className="greeting-buttons">
                <a href="#contact" className="btn btn-primary">
                  <i className="fas fa-envelope"></i>
                  Contact Me
                </a>
                {greeting.resumeLink && (
                  <a
                    href={greeting.resumeLink}
                    className="btn btn-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-file-pdf"></i>
                    View Resume
                  </a>
                )}
              </div>
            </div>
          </Fade>
          <Fade right duration={1000} distance="40px">
            <div className="greeting-image">
              <img
                src={require("../../assets/images/hamdan_profile.jpg")}
                alt="Hamdan - Software Developer"
              />
            </div>
          </Fade>
        </div>
      </div>
    </div>
  );
};

export default Greeting;
