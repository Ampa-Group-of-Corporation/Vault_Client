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
       <div><Checkbox size="small" sx={{ color: "#e5e5e5",'& .MuiSvgIcon-root': { fontSize: 16 }}} /></div> 
      <div> <Typography>{data}</Typography></div> 
      </Box>
    </div>
  );
};

export default CheckBoxComponent;
