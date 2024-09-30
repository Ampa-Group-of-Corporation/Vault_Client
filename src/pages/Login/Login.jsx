import React, { useState } from "react";
import "./login.css";
import Bg from "../../components/assets/Images/01.jpg";
import LoginImg1 from "../../components/assets/vault_image.png";
import InputComponent from "../../components/InputComponent";
// import Coin from "../Coin/Coin";

const Login = () => {
  const [empId, setEmpId] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const handleLogin = (e) => {
    e.preventDefault();

    // Clear previous errors
    let validationErrors = { empId: "", password: "" };

    // Simple validation rules
    // if (empId.length) {
    //   validationErrors.empId = "Emp ID is required!";
    // } else if (!/^[a-zA-Z0-9]+$/.test(empId)) {
    //   validationErrors.empId = "Enter a valid Emp ID!";
    // }

    if (!password) {
      validationErrors.password = "Password is required!";
    } else if (password.length < 6) {
      validationErrors.password = "Password should be at least 6 characters!";
    }

    // Update state with errors
    setErrors(validationErrors);

    // Check if there are no errors, then submit the form
    if (!validationErrors.empId && !validationErrors.password) {
      console.log("Form submitted successfully!");
      // Handle the successful login logic here
    }
  };

  return (
    <div style={{ width: "100%", height: "100vh", position: "relative" }}>
      <div
        className="background"
        style={{
          backgroundImage: `url(${Bg})`, // Add background image here
          backgroundSize: "cover", // Cover the entire container
          backgroundPosition: "center", // Center the image
          position: "absolute", // Make it cover the full screen
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          zIndex: -1,
          opacity: " 25% ", // Send it behind the form
        }}
      ></div>
      <div style={{ zIndex: 1, position: "relative" }}></div>

      <div style={{ width: "350px" }}>
        <img src={LoginImg1} alt="login_image" style={{ width: "100%" }} />
      </div>

      <form onSubmit={handleLogin}>
        <h3>Login</h3>

        <InputComponent
          label={"Emp-ID"}
          placeholder={"Enter your Emp Id"}
          empId
          value={empId}
          onChange={setEmpId}
          errorText={errors.empId}
        />
        <InputComponent
          label={"Password"}
          placeholder={"Password"}
          type={"password"}
          errorText={errors.password}
          password
          onChange={setPassword}
          pswdIcon
        />

        <button className="login_btn">Log In</button>

        <div>
          <p>Forgot password?</p>
        </div>
      </form>
    </div>
  );
};

export default Login;
