import React, { useState } from "react";

const TextAreaComponent = ({ textAreaLabel, size, labelStyle }) => {
  const [textValue, setTextValue] = useState("");

  const handleValue = (event) => {
    setTextValue(event.target.value);
  };
  return (
    <div>
      <label style={{ color: "#b1d0e0", fontSize: 18, ...labelStyle }}>
        {textAreaLabel}
      </label>
      <textarea
        rows="2"
        value={textValue}
        onClick={handleValue}
        onChange={handleValue}
        onFocus={(e) => (e.target.style.border = "none")}
        size={size}
        style={{
          width: "100%",
          display: "block",
          height: size === "small" ? "36px" : "50px",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "3px",
          padding: "8px",
          marginTop: "5.8px",
          fontSize: "20px",
          color: "#fff",
          border: "none",
          fontWeight: "300",
          fontFamily: "garet",
          outline: "none",
        }}
      />
    </div>
  );
};

export default TextAreaComponent;
