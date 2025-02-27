import { Box, Button } from "@mui/material";
import React from "react";

const TouchButton = ({ disable, text, onClick, error, warning, success,style,touchStyle,size }) => {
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
        disabled={disable}
          onClick={onClick}
          variant="contained"
          size={size}
          sx={{
            backgroundImage: 
            error? " linear-gradient(315deg, #e42d34 0%, #d74e4e 74%)":
            success?"linear-gradient(180deg, #32a852 0%, #1e7a39 50%)":warning?'linear-gradient(90deg, #B2BEB5 0%, #8E998E 100%)':
             "linear-gradient(180deg, #32a852 0%, #1e7a39 50%)",
            fontWeight: "500",
            fontFamily:"Garet",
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
