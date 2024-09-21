import { IconButton, InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
// import "./Login/login.css";

import { IoIosEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";

const InputComponent = ({
  label,
  name,
  value,
  onChange,
  error,
  required,
  placeholder,
  type,
  password,
  isLabel,
  size,
  adhar,
  edit,
  capital,
  email,
  errorText,
  style,
  labelStyle,
  multiline,
  disabled,
}) => {
  const [isvisible, setIsVisible] = useState(false);
  const emailValidation =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const fullNameValidation = /^[a-zA-Z]+ [a-zA-Z]+$/;

  return (
    <div
      style={{
        marginTop: isLabel ? "3px" : "30px",
        marginLeft: isLabel ? "1px" : "",
      }}
    >
      {isLabel && (
        <label for="same" style={{ color: "#b1d0e0", ...labelStyle }}>
          {label}
        </label>
      )}
      <TextField
        fullWidth
        placeholder={placeholder}
        value={value}
        size={size}
        name={name}
        multiline={multiline}
        disabled={disabled}
        rows={4}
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
          fontFamily: "garet",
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
            "&.css-154xyx0-MuiInputBase-root-MuiOutlinedInput-root.Mui-disabled .MuiOutlinedInput-notchedOutline":
              {
                borderColor: "transparent",
              },
          },
          input: { color: "#e5e5e5" },
          "& .MuiFormHelperText-root": {
            color: "red",
            lineHeight: "1",
            margin: 0,
          },
          "& .css-1gejjct-MuiFormControl-root-MuiTextField-root": {
            height: "auto",
          },
          "& .css-1ld1flx-MuiFormControl-root-MuiTextField-root": {
            height: "60px",
          },
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              {!password ? (
                <IconButton
                  sx={{ color: "red", fontSize: "20px", cursor: "none" }}
                >
                  {email &&
                    !emailValidation.test(String(value).toLowerCase()) &&
                    error &&
                    "!"}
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
          // console.log("event",event)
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
          } else if (edit) {
            onChange({ target: { name, value: event.target.value } });
          } else if (capital) {
            let input = event.target.value;
            onChange(input.charAt(0).toUpperCase() + input.slice(1));
          } else {
            onChange(event.target.value);
          }
        }}
        // error={email && !emailValidation.test(String(value).toLowerCase())}

        helperText={
          email && !emailValidation.test(String(value).toLowerCase()) && (
            <span style={{ color: "#d32f2f" }}>{errorText}</span>
          )
        }
      />
    </div>
  );
};

export default InputComponent;
