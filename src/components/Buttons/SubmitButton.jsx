import React, { useRef } from "react";
import "./style.css";
import { Button } from "@mui/material";
import { font_family, side_bar_bg, text_color } from "../../utills/style";

const SubmitButton = ({ text, onClick, buttonStyle }) => {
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
       <button ref={buttonRef} className="bubbly-button" onClick={handleClick} style={{ ...buttonStyle }}>
        {text}
      </button>
    </div>
  );
};

export default SubmitButton;
