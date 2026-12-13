import React from "react";
import "./GithubRepoCard.scss";

const GithubRepoCard = ({ repo }) => {
  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: "#f1e05a",
      TypeScript: "#2b7489",
      Python: "#3572A5",
      Java: "#b07219",
      "C++": "#f34b7d",
      C: "#555555",
      HTML: "#e34c26",
      CSS: "#563d7c",
      PHP: "#4F5D95",
      Ruby: "#701516",
      Go: "#00ADD8",
      Rust: "#dea584",
      Kotlin: "#F18E33",
      Swift: "#ffac45",
      Solidity: "#AA6746",
      default: "#8b8b8b"
    };
    return colors[language] || colors.default;
  };

  return (
    <a
      href={repo.html_url}
      className="github-repo-card"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="repo-header">
        <div className="repo-icon">
          <i className="fas fa-folder"></i>
        </div>
        <div className="repo-links">
          <i className="fas fa-external-link-alt"></i>
        </div>
      </div>

      <div className="repo-content">
        <h3 className="repo-name">{repo.name}</h3>
        <p className="repo-description">
          {repo.description || "No description available"}
        </p>
      </div>

      <div className="repo-footer">
        <div className="repo-stats">
          {repo.language && (
            <div className="repo-language">
              <span
                className="language-dot"
                style={{ backgroundColor: getLanguageColor(repo.language) }}
              ></span>
              <span>{repo.language}</span>
            </div>
          )}
          <div className="repo-stat">
            <i className="fas fa-star"></i>
            <span>{repo.stargazers_count || 0}</span>
          </div>
          <div className="repo-stat">
            <i className="fas fa-code-branch"></i>
            <span>{repo.forks_count || 0}</span>
          </div>
        </div>
      </div>
    </a>
  );
};

export default GithubRepoCard;
