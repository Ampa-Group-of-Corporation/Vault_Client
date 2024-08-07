import React, { useRef } from "react";
import "./style.css";
import { Button } from "@mui/material";
import { font_family, side_bar_bg, text_color } from "../../utills/style";

const Loader=()=>{
    return<div className="loader">

    </div>
}
const SubmitButton = ({text}) => {
  const buttonRef = useRef(null);

  const animateButton = (e) => {
    e.preventDefault();
    const button = e.target;
    button.classList.remove('animate');

    setTimeout(() => {
      button.classList.add('animate');
    }, 0);

    setTimeout(() => {
      button.classList.remove('animate');
    }, 700);
  };

  return <div >

<button
      ref={buttonRef}
      className="bubbly-button"
      onClick={animateButton}
    >
      Click Me!
    </button>
  </div>;
};

export default SubmitButton;
