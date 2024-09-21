import React, { useState } from "react";
import "./login.css";
import LoginImg1 from "../../components/assets/valut_image.png";
import InputComponent from "../../components/InputComponent";
// import Coin from "../Coin/Coin";

const Login = () => {
  const [test, setTest] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <div style={{ width: "350px" }}>
        <img src={LoginImg1} alt="login_image" style={{ width: "100%" }} />
      </div>
      <div>
        <div class="background">
          <div class="shape"></div>
          <div class="shape"></div>
        </div>
        <form>
          <h3>Login</h3>

          <InputComponent
            label={"User ID"}
            placeholder={"Enter your UserId"}
            email
            value={test}
            onChange={setTest}
            errorText={"your email format is invalid !"}
          />
          <InputComponent
            label={"Password"}
            placeholder={"Password"}
            type={"password"}
            password
          />

          <button className="login_btn">Log In</button>

          <div>
            <p>Forgot password?</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
