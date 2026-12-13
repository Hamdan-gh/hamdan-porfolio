import React, { useEffect, useRef, useState } from "react";
import "./Fade.scss";

const Fade = ({ children, bottom, left, right, duration = 1000, distance = "40px", delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      });
    });

    const { current } = domRef;
    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) {
        observer.unobserve(current);
      }
    };
  }, [delay]);

  const getClassName = () => {
    let className = "fade-wrapper";
    if (bottom) className += " fade-bottom";
    if (left) className += " fade-left";
    if (right) className += " fade-right";
    if (isVisible) className += " is-visible";
    return className;
  };

  return (
    <div
      ref={domRef}
      className={getClassName()}
      style={{
        transitionDuration: `${duration}ms`,
        "--distance": distance
      }}
    >
      {children}
    </div>
  );
};

export default Fade;
