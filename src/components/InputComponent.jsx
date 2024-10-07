import { IconButton, InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
import { IoIosEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";
import { text_color } from "../utills/style";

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
<<<<<<< Updated upstream
<<<<<<< HEAD
<<<<<<< Updated upstream
=======
>>>>>>> Stashed changes
  test,
  pswdIcon,
  prefix
<<<<<<< Updated upstream
>>>>>>> Stashed changes
=======
  pswdIcon,
  prefix,
  number,
>>>>>>> ced3f761d1e5d8d86f2c51fa83d6a63f47a5d614
=======
>>>>>>> Stashed changes
}) => {
  const [isvisible, setIsVisible] = useState(false);

  const emailValidation =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  const handleInputChange = (event) => {
    if (typeof onChange !== "function") {
      console.error("onChange prop is not a function");
      return;
    }

    let { value } = event?.target || {};
    if (!event?.target) return;

    if (adhar) {
      value = value?.replace(/[^0-9]/g, "").slice(0, 12);
      let parts = [];
      for (let i = 0; i < value.length; i += 4) {
        parts.push(value.substr(i, 4));
      }
      value = parts.join(" ");
    } else if (capital) {
      value = value.charAt(0).toUpperCase() + value.slice(1);
    }
    if (number) {
      value = value.replace(/[^0-9]/g, "").slice(0,5);
      console.log(value);
      onChange({ target: { name, value } });
    }
    // console.log("input...",value)
    onChange({ target: { name, value } });
  };

<<<<<<< HEAD
  const isValidAadhaar = (value) => {
    const aadhaarValidation = /^[0-9]{12}$/;
    return aadhaarValidation.test(value?.replace(/\s+/g, "")); // Remove spaces before testing
  };
   // Employee ID validation (example regex, adjust as needed)
   const isValidEmpId = (value) => /^[a-zA-Z0-9]+$/.test(value);

  const getHelperText = () => {
    // if (email && !emailValidation.test(String(value).toLowerCase())) {
    //   return errorText || "Invalid email address";
    // }
    // if (!empId && !value) {
    //   return errorText || "Employee ID is required"; // Show error if the field is empty
    // }
    // if (empId && !isValidEmpId(String(value))) {
    //   return errorText || "Invalid Employee ID";
    // }

    // if (adhar && !isValidAadhaar(value)) {
    //   return "Aadhaar must be 12 digits long";
    // }

    // if (capital && value !== value.charAt(0).toUpperCase() + value.slice(1)) {
    //   return "First letter must be capitalized";
    // }

    return "";
  };
=======
 
>>>>>>> ced3f761d1e5d8d86f2c51fa83d6a63f47a5d614
  return (
    <div
      style={{
        marginTop: isLabel ? "3px" : "30px",
        marginLeft: isLabel ? "1px" : "",
      }}
    >
      {isLabel && (
        <label htmlFor={name} style={{ color: "#b1d0e0", ...labelStyle }}>
          {label}
        </label>
      )}
      <TextField
        fullWidth
        placeholder={placeholder}
        value={value}
        size={size}
        name={name}
        onChange={handleInputChange} 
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
          fontFamily: "Cambria",
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: disabled ? "rgba(0, 0, 0, 0.3)" : "transparent",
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
            "&.Mui-disabled": {
              color: text_color,
              fontSize: 18,
              fontWeight:700,
              WebkitTextFillColor: "#e5e5e5",
            },
            "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
              borderColor: "transparent",
            },
          },
          input: {color: disabled ? "#b0b0b0" : "#e5e5e5"  },
          "& .MuiFormHelperText-root": {
            color: "#f3de05",
            lineHeight: "1",
            margin: 0,
            letterSpacing: 1.5,
            fontSize: 12,
          },
          "& .css-1gejjct-MuiFormControl-root-MuiTextField-root": {
            height: "auto",
          },
          "& input:-webkit-autofill": {
            WebkitBoxShadow: "0 0 0 1000px transparent inset",
            WebkitTextFillColor: "#e5e5e5",
            transition: "background-color 5000s ease-in-out 0s",
          },
        }}
        InputProps={{
          startAdornment: (
            <>
              <InputAdornment position="start">
                <span style={{ color: "#e5e5e5" }}>{prefix}</span>
              </InputAdornment>
            </>
          ),
          endAdornment: (
            <>
              {" "}
              {pswdIcon && (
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
              )}
            </>
          ),
          startAdornment: (
            <InputAdornment position="start">
              <div style={{color:'white'}}>{prefix}</div>
            </InputAdornment>
          ),
        }}
        type={type === "password" && isvisible ? "text" : type}
        helperText={errorText}
      />
    </div>
  );
};

export default InputComponent;
