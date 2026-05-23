import React, { useRef } from "react";
import "./style.css";

const SubmitButton = ({ text, onClick, buttonStyle,className ,disabled }) => {
  const buttonRef = useRef(null);

  const animateButton = (e) => {
    e.preventDefault();
    const button = e.target;
    button.classList.remove("animate");

    setTimeout(() => {
      button.classList.add("animate");
    }, 0);

    setTimeout(() => {
      button.classList.remove("animate");
    }, 700);
  };

  const handleClick = (e) => {
    animateButton(e);
    setTimeout(() => {
      if (onClick) {
        onClick();
      }
    }, 0);
  };

  return (
    <div>
      <button
        ref={buttonRef}
        className={className || "bubbly-button"}
        onClick={handleClick}
        style={{ ...buttonStyle }}
        disabled={disabled}
      >
        {text}
      </button>
    </div>
  );
};

export default SubmitButton;
