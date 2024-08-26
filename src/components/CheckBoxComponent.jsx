import { Box, Checkbox, Typography } from "@mui/material";
import React from "react";

const CheckBoxComponent = ({ data }) => {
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
        <Checkbox size="small" sx={{ color: "#e5e5e5" }} />
        <Typography>{data}</Typography>
      </Box>
    </div>
  );
};

export default CheckBoxComponent;
