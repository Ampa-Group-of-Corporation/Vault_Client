import { IconButton, InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
import "./Login/login.css";
import { IoIosEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";

const InputComponent = ({
  label,
  name,
  value="",
  onChange,
  error,
  required,
  placeholder,
  type,
  password,
}) => {
  const [isvisible, setIsVisible] = useState(false);
  return (
    <div>
      <label for="same">{label}</label>
      <TextField
        fullWidth
        placeholder={placeholder}
        // value={password?value.slice(0,10):value}
        sx={{
          display: "block",
          height: "50px",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "3px",
          padding: "0 10px",
          marginTop: "8px",
          fontSize: "14px",
          fontWeight: "300",
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "transparent",
            },
            "&:hover fieldset": {
              borderColor: "transparent",
            },
            "&.Mui-focused fieldset": {
              borderColor: "transparent",
            },
          },
          input: { color: "#e5e5e5" },
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              {!password ? (
                <IconButton
                  sx={{ color: "red", fontSize: "20px", cursor: "none" }}
                >
                {error&&  '!'}
                </IconButton>
              ) : (
                <IconButton onClick={() => setIsVisible(!isvisible)}>
                  {isvisible ? <IoIosEye /> : <FaEyeSlash />}
                </IconButton>
              )}
            </InputAdornment>
          ),
        }}
        type={type === "password" && isvisible ? "text" : type}
      />
    </div>
  );
};

export default InputComponent;
