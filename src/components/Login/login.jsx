import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong as faArrowRightLongThin } from "@fortawesome/free-solid-svg-icons";
import "./Login.css";
import Logo from "./Image/logo1.png";
import LoginImg from "./Image/login-img.png";
import { TextField, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff, Clear } from '@mui/icons-material';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import { useNavigate } from "react-router-dom";

function Login() {
  const [userID, setUserID] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [userIDError, setUserIDError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [userIDFocused, setUserIDFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const navigate = useNavigate();

  const handleUserIDChange = (event) => {
    setUserID(event.target.value);
    setUserIDError('');
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    setPasswordError('');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [testing,setTesting]=useState(false)
  const handleLoginClick = () => {
    if(userID){
setUserID(userID)
    }
    let valid = true;

    // Clear previous errors
    setUserIDError("");
    setPasswordError("");

    // Validate User ID
    if (userID === "") {
        setUserIDError("User ID is required");
        valid = false;
      } else if (userID !== "admin") {
        setUserIDError("Invalid User ID");
        valid = false;
      }

    // Validate Password
    if (password === "") {
        setPasswordError("Password is required");
        valid = false;
      } else if (password !== "admin") {
        setPasswordError("Invalid Password");
        valid = false;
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
            {/* <label className="txt1">User ID</label> */}
            <br />
            {/* <input type="text" className="input1"/> */}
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
              placeholder={userIDFocused ? 'enter user id...' : 'input here'}
              error={!!userIDError}
              helperText={userIDError}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    {userIDFocused && (
                      <IconButton
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setUserID('')}
                      >
                        <Clear />
                      </IconButton>
                    )}
                    {userID!=="" && (
                      <PriorityHighIcon color="error" />
                    )}
                  </InputAdornment>
                ),
              }}
            />
            <br />
            {/* <label className="txt2">Password</label> */}
            <br />
            {/* <input type="password" className="input2"/> */}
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
              placeholder={passwordFocused ? 'enter password...' : 'input here'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePasswordVisibility}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                    {passwordFocused && (
                      <IconButton
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setPassword('')}
                      >
                        <Clear />
                      </IconButton>
                    )}
                    {password === '' && !passwordFocused && (
                      <PriorityHighIcon color="error" style={{ marginLeft: 8 }} />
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
