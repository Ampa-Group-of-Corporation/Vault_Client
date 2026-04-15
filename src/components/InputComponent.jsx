import {
  createTheme,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import React, { useState, useRef } from "react";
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
  style = {},
  labelStyle,
  multiline,
  disabled,
  noStyle,
  pswdIcon,
  prefix,
  prefixEnd,
  number,
  helperText,
  onKeyPress,
  letter,
  maxLength,
  minLength,
  percent,
  pan,
  inputProps,
  onClick,
  test_id,
  errorTextColor,
  errorMessage,
  numericspl,
  range,
  isSplLetter,
}) => {
  const [isvisible, setIsVisible] = useState(false);
  const [localError, setLocalError] = useState(null);
  const inputRef = useRef(null);

  const emailValidation =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  const passwordValidation = /^[a-zA-Z]{6}$/;

  const handleKeyDown = (event) => {
    const { key, target } = event;

    if ((adhar || number || pan) && maxLength) {
      const { value, selectionStart, selectionEnd } = target;
      const isNumberKey = /^[0-9]$/.test(key);
      const isLetterKey = /^[A-Za-z]$/.test(key);
      const isReplacing = selectionEnd > selectionStart;

      if (pan) {
        const cleanValue = value.replace(/[^A-Za-z0-9]/g, "");
        if (
          (isNumberKey || isLetterKey) &&
          !isReplacing &&
          cleanValue.length >= maxLength &&
          !event.ctrlKey &&
          !event.metaKey
        ) {
          event.preventDefault();
        }
      }
      if ((adhar || number) && !pan) {
        const digitsOnly = value.replace(/\D/g, "");
        if (
          isNumberKey &&
          !isReplacing &&
          digitsOnly.length >= maxLength &&
          !event.ctrlKey &&
          !event.metaKey
        ) {
          event.preventDefault();
        }
      }
    }

    if (onKeyPress) {
      onKeyPress(event);
    }
  };

  const handleInputChange = (event) => {
    if (typeof onChange !== "function") {
      return;
    }
    const input = event?.target;
    if (!input) return;

    let { value, selectionStart } = input;
    let newCursorPosition = selectionStart;
    let validationError = null;

    if (adhar) {
      const rawValue = value.replace(/\D/g, "").slice(0, 12);
      const formattedValue = rawValue.replace(/(\d{4})(?=\d)/g, "$1 ");
      const prevValue = input.value;
      const prevSpacesBefore = (
        prevValue.slice(0, selectionStart).match(/\s/g) || []
      ).length;
      const newSpacesBefore = (
        formattedValue.slice(0, selectionStart).match(/\s/g) || []
      ).length;
      const cursorOffset = newSpacesBefore - prevSpacesBefore;

      value = formattedValue;
      if (rawValue.length !== 12) {
        validationError = "Aadhaar must be 12 digits long";
      }
      requestAnimationFrame(() => {
        input.selectionStart = input.selectionEnd =
          selectionStart + cursorOffset;
      });
    }

    if (capital) {
      value = value?.charAt(0).toUpperCase() + value.slice(1);
    }

    if (numericspl) {
      value = value.replace(/[^0-9\/\\-]/g, "");
    }

    if (number) {
      value = value.replace(/[^0-9]/g, "");

      if (maxLength && value.length > maxLength) {
        value = value.slice(0, maxLength);
      }

      if (maxLength && value.length > 0 && value.length < maxLength) {
        validationError = `Number must be ${maxLength} digits long`;
      } else if (minLength && value.length > 0 && value.length < minLength) {
        validationError = `Number must be at least ${minLength} digits long`;
      } else {
        validationError = null;
      }
    }

    if (Array.isArray(range) && range.length === 2) {
      const [min, max] = range;
      const length = value?.length || 0;

      if (length < min || length > max) {
        validationError = `Value must be between ${min} and ${max} characters`;
      }
    }
    if (percent) {
      value = value.replace(/[^0-9.]/g, "");
      value = value.replace(/(\..*)\./g, "$1");
    }

    if (letter) {
      value = value?.replace(/[^a-zA-Z\s\.\,\-\']/g, "");
    }

    if (isSplLetter) {
      value = value?.replace(/[^a-zA-Z\s&]/g, "");
    }

    if (pan) {
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
      const beforeCursor = value.slice(0, selectionStart);
      const validCharsBeforeCursor = beforeCursor.replace(
        /[^A-Za-z0-9]/g,
        "",
      ).length;

      value = value
        .replace(/[^A-Za-z0-9]/g, "")
        .toUpperCase()
        .slice(0, 10);

      newCursorPosition = Math.min(validCharsBeforeCursor, value.length);

      if (value.length === 10) {
        if (!panRegex.test(value)) {
          validationError = "Invalid PAN format (e.g., AAAAA1234A)";
        }
      } else if (value.length > 0) {
        validationError = "PAN must be 10 characters long";
      }
      event.target.value = value;
      requestAnimationFrame(() => {
        if (event.target === document.activeElement) {
          event.target.setSelectionRange(newCursorPosition, newCursorPosition);
        }
      });
    }

    if (email && value.length > 0 && !emailValidation.test(value)) {
      validationError = errorText || "Invalid email format";
    }

    if (password) {
      if (!passwordValidation.test(value)) {
        if (value.length === 7) {
          validationError = "Password must be exactly 8 characters long";
        } else if (value.length < 8 && value.length > 0) {
          validationError = "Password must be at least 8 characters long";
        }
      }
    }
    setLocalError(validationError);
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
        inputProps={{
          "data-testid": test_id,
          ref: inputRef,
          autoComplete: "off",
        }}
        value={value === 0 ? "0" : value || ""}
        size={size}
        name={name}
        onChange={handleInputChange}
        onClick={onClick}
        multiline={multiline}
        disabled={disabled}
        onKeyDown={handleKeyDown}
        rows={4}
        sx={{
          ...style,
          display: "block",
          height: size === "small" ? "36px" : "50px",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "3px",
          marginTop: "5.8px",
          fontSize: "14px",
          fontWeight: "300",
          fontFamily: "Cambria",
          cursor: "pointer",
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
            color: errorTextColor ? errorTextColor : "#f3de05",
            margin: 0,
            letterSpacing: 1.5,
            fontSize: 10,
            fontWeight: 600,
            fontFamily: "Garet",
            lineHeight: 1,
            marginLeft: 0.5,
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
          startAdornment: prefix && (
            <InputAdornment position="start">
              <span style={{ color: "#e5e5e5" }}>{prefix}</span>
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {prefixEnd && (
                <span style={{ color: "#e5e5e5", marginRight: 210 }}>
                  {prefixEnd}
                </span>
              )}
              {pswdIcon &&
                (password ? (
                  <IconButton onClick={() => setIsVisible(!isvisible)}>
                    {isvisible ? <IoIosEye /> : <FaEyeSlash />}
                  </IconButton>
                ) : (
                  <IconButton
                    sx={{ color: "red", fontSize: "20px", cursor: "none" }}
                  >
                    {errorText}
                  </IconButton>
                ))}
            </InputAdornment>
          ),
          ...inputProps,
        }}
        type={type === "password" && isvisible ? "text" : type}
        error={!!localError}
        helperText={errorMessage || localError || helperText}
      />
    </div>
  );
};

export default InputComponent;
