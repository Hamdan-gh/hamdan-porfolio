import React, { createContext, useState, useEffect } from "react";

export const StyleContext = createContext();

export const StyleProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme === "dark";
    }
    // Default to system preference
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    // Save preference to localStorage
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const changeTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <StyleContext.Provider value={{ isDark, changeTheme }}>
      {children}
    </StyleContext.Provider>
  );
};
