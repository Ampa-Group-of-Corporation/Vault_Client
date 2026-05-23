import React, { memo } from "react";
import { Grid } from "@mui/material";

const FieldGrid = ({ children, spacing = 2, padding = 3, sx }) => (
  <Grid container spacing={spacing} p={padding} sx={sx}>
    {children}
  </Grid>
);

export const FieldGridItem = memo(
  ({ children, xl = 6, lg = 6, md = 6, sm = 12, xs = 12, sx }) => (
    <Grid item xl={xl} lg={lg} md={md} sm={sm} xs={xs} sx={sx}>
      {children}
    </Grid>
  ),
);

FieldGridItem.displayName = "FieldGridItem";

export default memo(FieldGrid);
