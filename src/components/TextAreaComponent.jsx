import { Box } from "@mui/material";
import React, { useState } from "react";

const TextAreaComponent = ({ textAreaLabel, size, labelStyle, error, name, value, onChange, style }) => {
  return (
    <div>
      <label style={{ color: "#b1d0e0", fontSize: 14, ...labelStyle }}>
        {textAreaLabel}
      </label>
      <textarea
        rows="1"
        value={value}  
        name={name} 
        onChange={onChange}  
        onFocus={(e) => (e.target.style.border = "none")}
        size={size}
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
            fontSize: '12px',
            marginTop: '4px',
            fontWeight: "500",
            color: "#f3de05",
            fontFamily: 'Garet',
          }}
        >
          {error}
        </Box>
      )}
    </div>
  );
};

export default TextAreaComponent;
