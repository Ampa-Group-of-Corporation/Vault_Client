import React, { useState } from "react";
import "./login.css";
import LoginImg1 from "../assets/valut_image.png";

import InputComponent from "../InputComponent";

const Login = () => {
  return (
    <div>
      <img src={LoginImg1} style={{ width: "300px" }} />
      <div>
        <div class="background">
          <div class="shape"></div>
          <div class="shape"></div>
        </div>
        <form>
          <h3>Login</h3>

          <InputComponent label={"User ID"} placeholder={"Enter your UserId"} />
          <InputComponent label={"Password"} placeholder={"Password"} type={ "password"}  password/>

          <button>Log In</button>
          <div>
            <p>Forgot password?</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
