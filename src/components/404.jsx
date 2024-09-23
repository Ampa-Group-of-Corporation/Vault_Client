import React from "react";
import "./404.css";
import SubmitButton from "./Buttons/SubmitButton";
import { Link, useNavigate } from "react-router-dom";
import NotFound from "../components/assets/404Img.svg";

const NotFoundPage = () => {
  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <div class="room">
      <div class="cuboid">
        <div class="side"></div>
        <div class="side"></div>
        <div class="side"></div>
      </div>
      <div class="oops">
        <h2>OOPS!</h2>
        <p>We can't find the page that you're looking for :(</p>
      </div>
      <div class="center-line">
        <div class="hole">
          <div class="ladder-shadow"></div>
          <div class="ladder"></div>
        </div>
        <div class="four">4</div>
        <div class="four">4</div>
        <div class="btn">
        <Link
          to={"./Dashboard"}
          style={{ marginTop: 10, fontSize: 18 }}
          onClick={handleBackClick}
        >
          Back to previous page
        </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
