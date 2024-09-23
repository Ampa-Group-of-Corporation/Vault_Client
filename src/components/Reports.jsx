import React from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import DropDown from "./DropDown";

const Reports = () => {
  const Teams = [
    { id: 1, name: "Development" },
    // { id: 2, name: "Accounts" },
    // { id: 3, name: "Individual" },
    // { id: 4, name: "Banking" },
  ];
  const Categories = [
    { id: 1, name: "Chits & Group" },
    { id: 2, name: "Application" },
    { id: 3, name: "Ledger" },
  ];
  const Reports = [
    { id: 1, name: "Arrear Member List" },
    { id: 2, name: "Budget Report" },
    { id: 3, name: "Canvasser Report" },
    { id: 4, name: "Closed Group Summery" },
    { id: 5, name: "Commenced Groups Summery" },
    { id: 6, name: "Future Closed Group Summery" },
    { id: 7, name: "Retention List" },
    { id: 8, name: "Subscribers Address List" },
  ];

  return (
    <div>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Box>
          <div>
            <h2
              style={{
                textAlign: "center",
                fontWeight: "600",
                fontSize: "20px",
                color: text_color,
                fontFamily: "cambria",
              }}
            >
              Reports
            </h2>
          </div>
          <Grid container spacing={2}>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown isLabel label={"Teams"} data={Teams} />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Categories"}
                data={Categories}
              />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown isLabel label={"Reports"} data={Reports} />
            </Grid>
          </Grid>
        </Box>
      </Card>
    </div>
  );
};

export default Reports;
