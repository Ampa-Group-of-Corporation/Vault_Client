import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong as faArrowRightLongThin } from "@fortawesome/free-solid-svg-icons";
import "./Login.css";
import Logo from "./Image/logo1.png";
import LoginImg from "./Image/login-img.png";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff, Clear } from "@mui/icons-material";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import { useNavigate } from "react-router-dom";

function Login() {
  const [userID, setUserID] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [userIDError, setUserIDError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [userIDFocused, setUserIDFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [exclamation, setExclamation] = useState(false);
  const [exclamationPass, setExclamationPass] = useState(false);
  const navigate = useNavigate();

  const handleUserIDChange = (event) => {
    if(event.target.value){
      setExclamation(false)
    }
    setUserID(event.target.value);
    setUserIDError("");
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    setPasswordError("");
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLoginClick = () => {
    if (!userID.length >= 0) {
      setExclamation(true)
    }else if(userID.length>=0){
      setExclamation(false)
    }
    if (!password.length >= 0) {
      setExclamationPass(true)
    }
    let valid = true; 

    // Clear previous errors
    setUserIDError("");
    setPasswordError("");

    if (userID === "") {
      setExclamation(true);
      valid = false;
    } else {
      setExclamation(false);
    }

    if (password === "") {
      setExclamationPass(true);
      valid = false;
    } else {
      setExclamationPass(false);
    }

    // If both User ID and Password are valid, navigate to dashboard
    if (valid) {
      navigate("/Dashboard");
    }
  };

  return (
    <div className="container">
      <div className="img-container">
        <img src={LoginImg} alt="login" className="login-img" />
      </div>
      <div className="login-container">
        <p className="login-txt">Login</p>
        <div className="box1">
          <img src={Logo} alt="logo" className="logo-img" />
          <div
            className="wrapp"
            style={{ textAlign: "center", marginTop: "-15px" }}
          >
            <br />
            <TextField
              id="standard-basic"
              label="User ID"
              variant="standard"
              color="success"
              className="txt1"
              sx={{ width: "250px" }}
              value={userID}
              onChange={handleUserIDChange}
              onFocus={() => setUserIDFocused(true)}
              onBlur={() => setUserIDFocused(false)}
              placeholder={userIDFocused}
              error={!!userIDError}
              helperText={userIDError}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    {userIDFocused && (
                      <IconButton
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setUserID("")}
                      >
                        {/* <Clear /> */}
                      </IconButton>
                    )}
                    {exclamation && (
                      <PriorityHighIcon color="error" />
                    )}
                  </InputAdornment>
                ),
              }}
            />
            <br />
            <br />
            <TextField
              id="standard-basic"
              label="Password"
              variant="standard"
              color="success"
              className="txt2"
              sx={{ width: "250px" }}
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={handlePasswordChange}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              placeholder={passwordFocused}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePasswordVisibility}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                    {passwordFocused && (
                      <IconButton
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setPassword("")}
                      >
                        {/* <Clear /> */}
                      </IconButton>
                    )}
                    {exclamationPass && (
                      <PriorityHighIcon
                        color="error"
                        style={{ marginLeft: 8 }}
                      />
                    )}
                  </InputAdornment>
                ),
              }}
              error={!!passwordError}
              helperText={passwordError}
            />
          </div>
        </div>
        <div className="forget-container">
          <p className="forgot-txt">Forgot Password?</p>
          <FontAwesomeIcon
            icon={faArrowRightLongThin}
            className="right-arrow"
            onClick={handleLoginClick}
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
