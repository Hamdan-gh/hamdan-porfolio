import React from "react";
import Fade from "../animations/Fade";
import "./Blogs.scss";
import { blogSection } from "../../portfolio";

const Blogs = () => {
  if (!blogSection.display) {
    return null;
  }

  return (
    <div className="blogs-main" id="blogs">
      <div className="container section">
        <Fade bottom duration={1000} distance="40px">
          <div className="blogs-header">
            <h1 className="section-title">{blogSection.title}</h1>
            <p className="section-subtitle">{blogSection.subtitle}</p>
          </div>
        </Fade>

        <div className="blogs-container">
          {blogSection.blogs.map((blog, index) => (
            <Fade key={index} bottom duration={1000} distance="40px" delay={index * 100}>
              <a
                href={blog.url}
                className="blog-card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="blog-icon">
                  <i className="fas fa-blog"></i>
                </div>
                <div className="blog-content">
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-description">{blog.description}</p>
                  <div className="blog-read-more">
                    Read Article
                    <i className="fas fa-arrow-right"></i>
                  </div>
                </div>
              </a>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
