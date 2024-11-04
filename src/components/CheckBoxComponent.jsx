import { Box, Checkbox, FormControlLabel, Typography } from "@mui/material";
import React from "react";

const CheckBoxComponent = ({ name, checkLabel, checked, onChange, size ,onClick}) => {
  const handleCheckboxChange = () => {
    onChange({ target: { name, value: checkLabel === "Yes" ? "yes" : "no" } });
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FormControlLabel
        control={
          <Checkbox
            checked={checked}
            onChange={handleCheckboxChange}
            sx={{ color: "#b1d0e0" }}
            size={size}
            onClick={onClick}
          />
        }
        label={checkLabel}
        sx={{
          color: "#b1d0e0",
          fontSize: 1,
          "& .css-1aoddnl-MuiButtonBase-root-MuiCheckbox-root": {
            padding: 0,
          },"& .MuiFormControlLabel-label": {
            fontSize: "12px", 
            padding:"1px"
          }
          
        }}
      />
    </Box>
  );
};

export default CheckBoxComponent;
