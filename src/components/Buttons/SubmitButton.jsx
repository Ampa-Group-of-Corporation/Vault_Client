import React, { useRef } from "react";
import "./style.css";
import { Button } from "@mui/material";
import { font_family, side_bar_bg, text_color } from "../../utills/style";
import {notifySuccess} from '../NotificationService/Notification';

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
 
  const handleSave = () => {
    notifySuccess('Success! This notification will disappear in 3 seconds.', {
      autoClose: 3000,
    });
  };

  const handleClick = (e) => {
    animateButton(e);  // Trigger button animation
    handleSave();    // Trigger success notification
  };
  

  return (
    <div>
      <button ref={buttonRef} className="bubbly-button" onClick={handleClick}>
    {text}
      </button>
    </div>
  );
};

export default SubmitButton;
