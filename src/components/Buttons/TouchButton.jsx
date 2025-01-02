import { Box, Button } from "@mui/material";
import React from "react";

const TouchButton = ({ text, onClick, error, warning, success,style,touchStyle,size }) => {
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
          size={size}
          sx={{
            backgroundImage: error
              ? " linear-gradient(315deg, #e42d34 0%, #d74e4e 74%)"
              : "linear-gradient(135deg, #e3c180, #c39f5b)",
            fontWeight: "600",
            fontFamily:'Garet',
            textTransform: "capitalize",
            "&:hover":{
              background:""
            },
            ...touchStyle,
          }}
        >
          {text}
        </Button>
      </Box>
    </div>
  );
};

export default TouchButton;
