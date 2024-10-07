import { IconButton, InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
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
  test,
  pswdIcon,
  prefix,
  number,
  helperText

}) => {
  const [isvisible, setIsVisible] = useState(false);

  // Email validation regex pattern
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
          "& .css-1gpwtpb-MuiFormControl-root-MuiTextField-root": {
            marginTop: "2.8px",
          },
          input: { color: "#e5e5e5" },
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
                        {helperText && (
                          {helperText}
                        )}
                        {errorText && (
                          {errorText}
                        )}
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
        helperText={helperText}
      />
    </div>
  );
};

export default InputComponent;
