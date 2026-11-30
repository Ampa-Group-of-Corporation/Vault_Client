import { Box } from "@mui/material";
import React, { useState } from "react";

const TextAreaComponent = ({
  textAreaLabel,
  size,
  labelStyle,
  error,
  name,
  value,
  onChange,
  style,
  disabled,
  errorTextColor,
}) => {
  return (
    <div>
      <label style={{ color: "#b1d0e0", fontSize: 14, ...labelStyle }}>
        {textAreaLabel}
      </label>
      <textarea
        rows="1"
        disabled={disabled}
        value={value}
        name={name}
        onChange={onChange}
        onFocus={(e) => (e.target.style.border = "none")}
        size={size}
        spellCheck="false"
        autoComplete="off"
        style={{
          ...style,
          width: "100%",
          display: "block",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "3px",
          padding: "8px",
          marginTop: "5.8px",
          fontSize: "14px",
          color: "#fff",
          border: "none",
          fontWeight: "600",
          fontFamily: "Garet",
          outline: "none",
          resize: "vertical",
        }}
      />
      {error && (
        <Box
          sx={{
            color: errorTextColor ? errorTextColor : "#f3de05",
            margin: 0,
            letterSpacing: 1.5,
            fontSize: 10,
            fontWeight: 600,
            fontFamily: "Garet",
            lineHeight: 1,
          }}
        >
          {error}
        </Box>
      )}
    </div>
  );
};

export default TextAreaComponent;
