import React from "react";
import "./Footer.scss";
import { greeting } from "../../portfolio";
import SocialMedia from "../socialMedia/SocialMedia";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">
              {greeting.username.split(" ")[0]}
              <span className="footer-dot">.</span>
            </h3>
            <p className="footer-tagline">
              Building innovative solutions for a better tomorrow
            </p>
            <SocialMedia />
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Projects</h4>
            <ul className="footer-links">
              <li>
                <a href="https://agrolinkgh.com" target="_blank" rel="noopener noreferrer">
                  AgroLink
                </a>
              </li>
              <li>
                <a href="#projects">HIGAN TECHNOLOGIES</a>
              </li>
              <li>
                <a href="#projects">EcoGrow</a>
              </li>
              <li>
                <a href="#opensource">Open Source</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Get In Touch</h4>
            <p className="footer-text">
              Available for freelance projects, collaborations, and opportunities.
            </p>
            <a href="#contact" className="btn btn-primary footer-btn">
              Contact Me
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} {greeting.username}. All rights reserved.
          </p>
          <p className="footer-made-with">
            Made with <i className="fas fa-heart"></i> using React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
