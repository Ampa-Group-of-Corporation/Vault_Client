import React, { memo } from "react";
import { Box, Typography } from "@mui/material";
import Helpers from "../../../utills/Helpers";

const FormSectionHeader = ({ title, rightContent }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 2,
      px: 3,
      py: 1.5,
      borderBottom: "1px solid rgba(255,255,255,0.08)",
    }}
  >
    <Typography
      variant="h6"
      sx={{
        color: "#b1d0e0",
        fontWeight: 600,
        fontFamily: "Garet",
        textTransform: "capitalize",
      }}
    >
      {Helpers.transformString?.(title) || title}
    </Typography>

    {rightContent ? <Box>{rightContent}</Box> : null}
  </Box>
);

export default memo(FormSectionHeader);
