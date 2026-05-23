import React, { memo } from "react";
import { Grid } from "@mui/material";
import { background_color } from "../../../utills/style";

const FormScrollContainer = React.forwardRef(({ children, sx }, ref) => (
  <Grid
    ref={ref}
    sx={{
      height: "68vh",
      overflow: "auto",
      "&::-webkit-scrollbar": {
        width: "1px",
      },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor: background_color,
        borderRadius: "10px",
      },
      "&::-webkit-scrollbar-thumb:hover": {
        backgroundColor: "#555",
      },
      "&::-webkit-scrollbar-track": {
        backgroundColor: "transparent",
      },
      ...sx,
    }}
  >
    {children}
  </Grid>
));

FormScrollContainer.displayName = "FormScrollContainer";

export default memo(FormScrollContainer);
