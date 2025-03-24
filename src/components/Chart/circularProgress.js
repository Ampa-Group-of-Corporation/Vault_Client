import React, { useEffect, useState } from "react";
import "./styles.css"

const CircularProgress = ({ amount}) => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; 
    const step = 10;
    const interval = setInterval(() => {
      start += step;
      setRotation(start);
      if (start >= 360) {
        clearInterval(interval);
      }
    }, duration / (360 / step));

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="circle-container">
      <div
        className="circle-border"
        style={{
          background: `linear-gradient(white, white) padding-box,
            conic-gradient(
              #9389FF 0deg ${Math.min(rotation, 135)}deg,
              #04195EFA ${Math.min(rotation, 188)}deg ${Math.min(
            rotation,
            285
          )}deg,
              #FBF9F9BF ${Math.min(rotation, 285)}deg 360deg
            ) border-box`,
          borderRadius: "50%",
          border: "16px solid transparent",
          transition: "background 1s ease",
        }}
      ></div>
      <div className="circle-content">
        <div className="circle-text">{amount}</div>
      </div>
    </div>
  );
};

export default CircularProgress;