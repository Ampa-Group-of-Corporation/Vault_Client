import { Box, Checkbox, FormControlLabel, Typography } from "@mui/material";
import React from "react";

const CheckBoxComponent = ({
  name,
  checkLabel,
  checked,
  onChange,
  size,
  onClick,
}) => {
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
            disableRipple
            onChange={handleCheckboxChange}
            sx={{
              color: "#ffff",
              "&.Mui-checked": {
                color: "#ffff",
              },

              padding: "0px !important",
              "& .MuiSvgIcon-root": {
                fontSize: "1.5rem", 
              },
            }}
            size={size}
            onClick={onClick}
          />
        }
        label={checkLabel}
        sx={{
          color: "#ffff",
          fontSize: 1,
          "& .css-1aoddnl-MuiButtonBase-root-MuiCheckbox-root": {
            padding: 0,
          },
          "& .MuiFormControlLabel-label": {
            fontSize: "16px",
            padding: "1px",
          },
        }}
      />
    </Box>
  );
};

export default CheckBoxComponent;
