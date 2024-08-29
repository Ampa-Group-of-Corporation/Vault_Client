import React from "react";
import "./404.css";
import SubmitButton from "./Buttons/SubmitButton";
import { Link, useNavigate } from "react-router-dom";
import NotFound from "../components/assets/undraw_page_not_found_re_e9o6.svg";

const NotFoundPage = () => {
  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <div id="oopss">
      <div id="error-text">
        <img src={NotFound} style={{ width: "350px", height: "300px" }} />
        <Link
          to={"./Dashboard"}
          style={{ marginTop: 10, fontSize: 18 }}
          onClick={handleBackClick}
        >
          Back to previous page
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
