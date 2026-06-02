import React from "react";
import TouchButton from "../Buttons/TouchButton";
 
const DividendProvided = ({ onSubmit }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TouchButton
        success
        variant="contained"
        text={"Provide Dividend"}
        onClick={onSubmit}
        size="small"
        touchStyle={{ padding: "6px 16px" }}
      />
    </div>
  );
};
 
export default DividendProvided;
