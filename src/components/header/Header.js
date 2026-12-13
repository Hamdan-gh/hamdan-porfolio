import React, { useState, useContext, useEffect } from "react";
import { StyleContext } from "../../contexts/StyleContext";
import "./Header.scss";
import { greeting, workExperiences, skillsSection, openSource, bigProjects, achievementSection, blogSection, contactInfo } from "../../portfolio";

const Header = () => {
  const { isDark, changeTheme } = useContext(StyleContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const viewExperience = workExperiences.display;
  const viewOpenSource = openSource.display;
  const viewSkills = skillsSection.display;
  const viewAchievement = achievementSection.display;
  const viewBlog = blogSection.display;
  const viewProjects = bigProjects.display;

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="header-content">
          <a href="#greeting" className="logo" onClick={closeMenu}>
            <span className="logo-name">{greeting.username.split(" ")[0]}</span>
            <span className="logo-dot">.</span>
          </a>

          <nav className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
            <ul className="nav-list">
              {viewSkills && (
                <li>
                  <a href="#skills" onClick={closeMenu}>
                    Skills
                  </a>
                </li>
              )}
              {viewExperience && (
                <li>
                  <a href="#experience" onClick={closeMenu}>
                    Experience
                  </a>
                </li>
              )}
              {viewProjects && (
                <li>
                  <a href="#projects" onClick={closeMenu}>
                    Projects
                  </a>
                </li>
              )}
              {viewOpenSource && (
                <li>
                  <a href="#opensource" onClick={closeMenu}>
                    Open Source
                  </a>
                </li>
              )}
              {viewAchievement && (
                <li>
                  <a href="#achievements" onClick={closeMenu}>
                    Achievements
                  </a>
                </li>
              )}
              {viewBlog && (
                <li>
                  <a href="#blogs" onClick={closeMenu}>
                    Blog
                  </a>
                </li>
              )}
              <li>
                <a href="#contact" onClick={closeMenu}>
                  Contact
                </a>
              </li>
            </ul>

            <div className="theme-toggle" onClick={changeTheme}>
              <i className={isDark ? "fas fa-sun" : "fas fa-moon"}></i>
            </div>
          </nav>

          <div className="mobile-menu-toggle" onClick={toggleMenu}>
            <div className={`hamburger ${isMenuOpen ? "active" : ""}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
