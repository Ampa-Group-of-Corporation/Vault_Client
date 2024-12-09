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
  noStyle,
  pswdIcon,
  prefix,
  number,
  helperText,
  onKeyPress,
  letter,
  maxLength,
  pan,
  smart
}) => {
  const [isvisible, setIsVisible] = useState(false);
  const [isTouched, setIsTouched] = useState(false);

  const handleFocus = () => setIsTouched(true);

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
      value = value?.charAt(0).toUpperCase() + value.slice(1);
    }
    if (number) {
      value = value.replace(/[^0-9]/g, "");
      if (maxLength) {
        value = value.slice(0, maxLength);
      }
    }
    if (letter) {
      value = value?.replace(/[^a-zA-Z\s\.\,\-\']/g, "");
    }
    if (pan) {
      value = value.replace(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "").toUpperCase().slice(0, maxLength);
    }
    if(smart){
      value = value.replace(/^[A-Z0-9]{10,12}$/)
    }
    onChange({ target: { name, value } });
  };

  return (
    <div
      style={{
        marginTop: noStyle ? "" : isLabel ? "3px" : "30px",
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
        onFocus={handleFocus}
        onChange={handleInputChange}
        multiline={multiline}
        disabled={disabled}
        onKeyPress={onKeyPress}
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
              fontWeight: 700,
              WebkitTextFillColor: "#e5e5e5",
            },
            "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
              borderColor: "transparent",
            },
          },
          input: { color: disabled ? "#b0b0b0" : "#e5e5e5" },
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
          "& .MuiInputBase-input.Mui-disabled": {
            WebkitTextFillColor: "#ffff",
          },
        }}
        InputProps={{
          style: { fontSize: 14, fontWeight: 600, fontFamily: "garet" },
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
                      {errorText}
                      {helperText && { helperText }}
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
              <div style={{ color: "white" }}>{prefix}</div>
            </InputAdornment>
          ),
          pattern: number ? "[0-9]*" : undefined,
        }}
        type={type === "password" && isvisible ? "text" : type}
        helperText={
          helperText ||
          (isTouched &&
            email &&
            !emailValidation.test(String(value).toLowerCase()) && (
              <span style={{ color: "#d32f2f", fontWeight: 600 }}>
                {errorText}
              </span>
            ))
        }
      />
    </div>
  );
};

export default InputComponent;
