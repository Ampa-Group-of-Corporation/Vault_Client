import { IconButton, InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
// import "./Login/login.css";

import { IoIosEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";

const InputComponent = ({
  label,
  name,
  value = "",
  onChange,
  error,
  required,
  placeholder,
  type,
  password,
  isLabel,
  size,
  adhar,
  capital,
  style,
  labelStyle,
}) => {
  const [isvisible, setIsVisible] = useState(false);

  const handleChange = (event) => {
    let inputValue = event.target.value;
    if (capital) {
      inputValue = inputValue.charAt(0).toUpperCase() + inputValue.slice(1);
    } else {
      {
        onChange();
      }
    }
  };
  return (
    <div
      style={{
        marginTop: isLabel ? "3px" : "30px",
        marginLeft: isLabel ? "1px" : "",
      }}
    >
      {isLabel && <label for="same" style={{color: "#b1d0e0",...labelStyle}}>{label}</label>}
      <TextField
        fullWidth
        placeholder={placeholder}
        value={value}
        size={size}
        sx={{
          ...style,
          display: "block",
          height: size === "small" ? "36px" : "50px",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "3px",
          padding: "0 10px",
          marginTop: "5.8px",
          fontSize: "14px",
          fontWeight: "300",
          fontFamily:'garet',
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
                  {error && "!"}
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
        onChange={(event) => {
          let formatedValues = event.target.value
            .replace(/[^0-9]/g, "")
            .slice(0, 12);
          if (adhar) {
            let part = [];
            for (let i = 0; i < formatedValues.length; i += 4) {
              part.push(formatedValues.substr(i, 4));
            }
            formatedValues = part.join(" ");
            onChange(formatedValues);
          }
        }}
      />
    </div>
  );
};

export default InputComponent;
