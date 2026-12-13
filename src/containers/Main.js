import React from "react";
import Header from "../components/header/Header";
import Greeting from "../components/greeting/Greeting";
import Skills from "../components/skills/Skills";
import SkillProgress from "../components/skillProgress/SkillProgress";
import WorkExperience from "../components/workExperience/WorkExperience";
import Education from "../components/education/Education";
import StartupProjects from "../components/startupProjects/StartupProjects";
import Projects from "../components/projects/Projects";
import Achievement from "../components/achievement/Achievement";
import Blogs from "../components/blogs/Blogs";
import Talks from "../components/talks/Talks";
import Contact from "../components/contact/Contact";
import Profile from "../components/profile/Profile";
import Footer from "../components/footer/Footer";
import Top from "../components/topButton/Top";
import {
  greeting,
  skillsSection,
  techStack,
  workExperiences,
  educationInfo,
  bigProjects,
  openSource,
  achievementSection,
  blogSection,
  talkSection,
  contactInfo
} from "../portfolio";
import "./Main.scss";

const Main = () => {
  return (
    <div className="main">
      <Header />
      
      {greeting.displayGreeting && (
        <section id="greeting">
          <Greeting />
        </section>
      )}

      {skillsSection.display && (
        <section id="skills">
          <Skills />
        </section>
      )}

      {techStack.viewSkillBars && (
        <section id="proficiency">
          <SkillProgress />
        </section>
      )}

      {workExperiences.display && (
        <section id="experience">
          <WorkExperience />
        </section>
      )}

      {educationInfo.display && (
        <section id="education">
          <Education />
        </section>
      )}

      {bigProjects.display && (
        <section id="projects">
          <StartupProjects />
        </section>
      )}

      {openSource.display && (
        <section id="opensource">
          <Projects />
        </section>
      )}

      {achievementSection.display && (
        <section id="achievements">
          <Achievement />
        </section>
      )}

      {blogSection.display && (
        <section id="blogs">
          <Blogs />
        </section>
      )}

      {talkSection.display && (
        <section id="talks">
          <Talks />
        </section>
      )}

      <section id="contact">
        <Contact />
      </section>

      <Profile />
      
      <Footer />
      
      <Top />
    </div>
  );
};

export default Main;
