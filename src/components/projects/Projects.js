import React, { useState, useEffect } from "react";
import Fade from "../animations/Fade";
import "./Projects.scss";
import GithubRepoCard from "./GithubRepoCard";
import { openSource } from "../../portfolio";

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const username = process.env.REACT_APP_GITHUB_USERNAME || "yourusername";
        const token = process.env.REACT_APP_GITHUB_TOKEN;

        const headers = token
          ? { Authorization: `token ${token}` }
          : {};

        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`,
          { headers }
        );

        if (response.ok) {
          const data = await response.json();
          setRepos(data);
        } else {
          // Fallback data if API fails
          setRepos(getFallbackRepos());
        }
      } catch (error) {
        console.error("Error fetching GitHub repos:", error);
        setRepos(getFallbackRepos());
      } finally {
        setIsLoading(false);
      }
    };

    if (openSource.display) {
      fetchRepos();
    }
  }, []);

  const getFallbackRepos = () => {
    return [
      {
        id: 1,
        name: "agrolink-platform",
        html_url: "https://github.com/yourusername/agrolink-platform",
        description: "Full-stack AgriTech platform connecting farmers with buyers",
        stargazers_count: 15,
        forks_count: 5,
        language: "JavaScript"
      },
      {
        id: 2,
        name: "sanitracker-iot",
        html_url: "https://github.com/yourusername/sanitracker-iot",
        description: "ESP32 IoT flood monitoring system with real-time alerts",
        stargazers_count: 12,
        forks_count: 3,
        language: "C++"
      },
      {
        id: 3,
        name: "ecogrow-blockchain",
        html_url: "https://github.com/yourusername/ecogrow-blockchain",
        description: "Blockchain-powered tree planting verification platform",
        stargazers_count: 20,
        forks_count: 7,
        language: "Solidity"
      }
    ];
  };

  if (!openSource.display) {
    return null;
  }

  return (
    <div className="projects-main" id="opensource">
      <div className="container section">
        <Fade bottom duration={1000} distance="40px">
          <div className="projects-header">
            <h1 className="section-title">Open Source Projects</h1>
            <p className="section-subtitle">
              Explore my GitHub repositories and contributions
            </p>
          </div>
        </Fade>

        {isLoading ? (
          <div className="projects-loading">
            <div className="loader"></div>
            <p>Loading repositories...</p>
          </div>
        ) : (
          <div className="repos-container">
            {repos.map((repo, index) => (
              <Fade key={repo.id} bottom duration={1000} distance="40px" delay={index * 50}>
                <GithubRepoCard repo={repo} />
              </Fade>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
