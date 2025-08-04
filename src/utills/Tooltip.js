import * as React from "react";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

const TooltipHover = ({ title, icon }) => {
  return (
    <Tooltip
      title={title}
      placement="right-start"
      componentsProps={{
        tooltip: {
          arrow: {
            color: "#555",
          },
          sx: {
            backgroundColor: "#2e3565",
            color: "#fff",
            fontSize: "10px",
            fontFamily: "cambria",
            fontWeight: "500",
            padding: "5px 10px",
            borderRadius: "4px",
            boxShadow: "0 2px 10px rgba(255, 255, 255, 0.52)",
            letterSpacing: "1px",
          },
          "& .MuiTooltip-arrow": {
            color: "#555",
          },
        },
      }}
    >
      <IconButton
        sx={{
          color: "#ffff",
        }}
      >
        {icon}
      </IconButton>
    </Tooltip>
  );
};

export default TooltipHover;
