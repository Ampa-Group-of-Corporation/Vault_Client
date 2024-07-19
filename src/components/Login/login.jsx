import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong as faArrowRightLongThin } from "@fortawesome/free-solid-svg-icons";
import "./login.css";
import LoginImg1 from "../assets/Images/login-img.png";
import LoginImg2 from "../assets/Images/login-img1.png";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import { useNavigate } from "react-router-dom";


const Login = () => {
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
    if (event.target.value) {
      setExclamation(false);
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
      setExclamation(true);
    } else if (userID.length >= 0) {
      setExclamation(false);
    }
    if (!password.length >= 0) {
      setExclamationPass(true);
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
      navigate("/main");
    }
  };

  return (
    <div className="container">
      <div className="img-container">
        <img src={LoginImg1} alt="login" className="login-img1" />
        <img src={LoginImg2} alt="login" className="login-img2" />
      </div>
      <div className="login-container">
        <p className="login-txt">Login</p>
        <div className="box1">
          {/* <img src={Logo} alt="logo" className="logo-img" /> */}
          <div
            className="wrapp"
            style={{ textAlign: "center", marginTop: "37px" }}
          >
            <br />
            <TextField
              id="standard-basic"
              label="User ID"
              variant="standard"
              color="success"
              className="txt1"
              sx={{
                width: "250px",
                '& .MuiInputBase-root': {
                  color: '#c99534', // Text color
                  fontFamily:'garet',
                  fontWeight:'600'
                  
                },
                '& .MuiInput-underline:before': {
                  borderBottomColor: '#c99534', // Default underline color
                },
                '& .MuiInput-underline:hover:before': {
                  borderBottomColor: '#c99534', // Hover underline color
                },
                '& .MuiInput-underline:after': {
                  borderBottomColor: '#c99534', // Focused underline color
                },
              }}
              InputLabelProps={{
                style: { color: '#c99534',fontFamily:'garet',fontWeight:'600' }, // Label color
              }}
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
                    {exclamation && <PriorityHighIcon color="error" fontSize="13px" />}
                  </InputAdornment>
                ),
              }}
            />
            <br />
            <br />
            <br />
            <TextField
              id="standard-basic"
              label="Password"
              variant="standard"
              color="success"
              className="txt2"
              sx={{
                width: "250px",
                '& .MuiInputBase-root': {
                  color: '#c99534', // Text color
                  fontFamily:'garet',
                  fontWeight:'600'
                },
                '& .MuiInput-underline:before': {
                  borderBottomColor: '#c99534', // Default underline color
                },
                '& .MuiInput-underline:hover:before': {
                  borderBottomColor: '#c99534', // Hover underline color
                },
                '& .MuiInput-underline:after': {
                  borderBottomColor: '#c99534', // Focused underline color
                },
              }}
              InputLabelProps={{
                style: { color: '#c99534',fontFamily:'garet',fontWeight:'600' }, // Label color
              }}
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
                      {showPassword ? <VisibilityOff sx={{ color: "#c99534" }}/> : <Visibility sx={{ color: "#c99534" }}/>}
                    </IconButton>
                    {passwordFocused && (
                      <IconButton
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setPassword("")}
                        sx={{color:"#c99534"}}
                      >
                        {/* <Clear /> */}
                      </IconButton>
                    )}
                    {exclamationPass && (
                      <PriorityHighIcon
                        color="error"
                        fontSize="13px"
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
};

export default Login;
