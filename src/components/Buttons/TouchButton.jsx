import { Box, Button } from "@mui/material";
import React from "react";

const TouchButton = ({ text, onClick, error, warning, success,style,touchStyle ,hoverGreen }) => {
  return (
    <div>
      <Box
        sx={{
          // marginTop: "23px",
          // display: "flex",
          // justifyContent: "flex-end",
          ...style,
        }}
      >
        {" "}
        <Button
          onClick={onClick}
          variant="contained"
         
          sx={{
            backgroundImage: error
              ? " linear-gradient(315deg, #ea2027 0%, #ee5a24 74%)"
              : "linear-gradient(135deg, #e3c180, #c39f5b)",
            fontWeight: "600",
          
            ...touchStyle,
            "&:hover": hoverGreen
              ? {
                  backgroundColor: "#1b5e20", // Green background on hover
                  backgroundImage: "none", // Disable gradient on hover
                }
              : {},
          }}
        >
          {text}
        </Button>
      </Box>
    </div>
  );
};

export default TouchButton;
