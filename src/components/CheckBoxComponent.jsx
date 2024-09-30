import {
  Box,
  Checkbox,
  FormControlLabel,
  Typography,
} from "@mui/material";
import React from "react";

const CheckBoxComponent = ({ name, checkLabel, checked, onChange }) => {
  const handleCheckboxChange = () => {
    onChange({ target: { name, value: checkLabel === "Yes" ? 'yes' : 'no' } });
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
          />
        }
        label={checkLabel}
        sx={{
          color: "#4caf50",
          fontSize: 18,
          fontFamily:'Garet',
          fontWeight:600
        }}
      />
    </Box>
  );
};

export default CheckBoxComponent;
