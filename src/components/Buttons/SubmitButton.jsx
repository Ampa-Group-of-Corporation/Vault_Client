import React, { useRef } from "react";
import "./style.css";

const SubmitButton = ({ text, onClick }) => {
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

  return (
    <div>
      <button
        ref={buttonRef}
        className="bubbly-button"
        onClick={() => {
          animateButton();
          onClick();
        }}
      >
        {text}
      </button>
    </div>
  );
};

export default SubmitButton;
