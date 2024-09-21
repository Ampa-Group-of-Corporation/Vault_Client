import {
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  InputLabel,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

const CheckBoxComponent = ({ data, checkLabel, checked }) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = () => {
    setIsChecked(checked);
  };

  return (
    <div>
      {" "}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div>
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
              color: "#b1d0e0",
              fontSize: 18,
              paddingLeft:1
            }}
          />
        </div>
        <div>
          {" "}
          <Typography>{data}</Typography>
        </div>
      </Box>
    </div>
  );
};

export default CheckBoxComponent;
