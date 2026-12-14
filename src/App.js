import React, { useEffect, useState } from "react";
import "./App.scss";
import Main from "./containers/Main";
import { StyleProvider } from "./contexts/StyleContext";
import { splashScreen } from "./portfolio";

function App() {
  const [isShowingSplashScreen, setIsShowingSplashScreen] = useState(
    splashScreen.enabled
  );

  useEffect(() => {
    if (splashScreen.enabled) {
      const timer = setTimeout(() => {
        setIsShowingSplashScreen(false);
      }, splashScreen.duration);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <StyleProvider>
      <div className="App">
        {isShowingSplashScreen && splashScreen.enabled ? (
          <SplashScreen />
        ) : (
          <Main />
        )}
      </div>
    </StyleProvider>
  );
}

// Simple Splash Screen Component
function SplashScreen() {
  return (
    <div className="splash-screen">
      <div className="splash-content">
        <div className="splash-logo">
          <h1>Dr. HIGAN</h1>
          <p className="splash-tagline">Loading Portfolio...</p>
          <div className="splash-loader"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
