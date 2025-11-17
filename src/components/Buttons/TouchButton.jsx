import { Box, Button } from "@mui/material";
import React from "react";

const TouchButton = ({
  disable,
  text,
  onClick,
  error,
  warning,
  success,
  cancel,
  style,
  touchStyle,
  size,
}) => {
  return (
    <div>
      <Box
        sx={{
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
            backgroundImage: error
              ? "linear-gradient(180deg, #e42d34 0%,rgb(172, 6, 6) 50%)"
              : success
              ? "linear-gradient(180deg, #32a852 0%, #1e7a39 50%)"
              : warning
              ? "linear-gradient(180deg, #B2BEB5 0%,rgb(99, 98, 98) 50%)"
              : cancel
              ? "linear-gradient(180deg, #000a49, rgba(13, 30, 81, 1))"
              : "linear-gradient(180deg, rgb(243 178 53) 0%, #cd7e03 50%)",
            fontWeight: "500",
            fontFamily: "Garet",
            textTransform: "capitalize",
            "&:hover": {
              background: "",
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
