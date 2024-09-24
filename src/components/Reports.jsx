import React, { useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import DropDown from "./DropDown";

const Reports = () => {
  // const [mainModules, setMainModule] = useState("");
  const [subModules, setSubModules] = useState();
  const[filteredReports,setFilteredReports]=useState([])
  const mainModule = [
    { id: 1, name: "chit" },
    // { id: 2, name: "Accounts" },
    // { id: 3, name: "Individual" },
    // { id: 4, name: "Banking" },
  ];
  const SubModule = [
    { id: 1, name: "Application" },
    { id: 2, name: "Development" },
    { id: 3, name: "Group" },
    { id: 4, name: "Ledger" },
    { id: 5, name: "Receipt" },
  ];
  const Reports = [
    {
      category: "Application",
      items: [{ id: 1, name: "Application List" }],
    },
    {
      category: "Development",
      items: [
        { id: 1, name: "Arrear Member List" },
        { id: 2, name: "Budget Report" },
        { id: 3, name: "Canvasser Report" },
        { id: 4, name: "Closed Group Summery" },
        { id: 5, name: "Commenced Groups Summery" },
        { id: 6, name: "Future Closed Group Summery" },
        { id: 7, name: "Retention List" },
        { id: 8, name: "Subscribers Address List" },
      ],
    },
    {
      category: "Group",
      items: [
        { id: 1, name: "Branchwise Subscriber Statement" },
        { id: 2, name: "Group List" },
        { id: 3, name: "Groupwise opening balance" },
        { id: 4, name: "Groupwise subscribers payments summary" },
        { id: 5, name: "Groupwise subscribers Receipts summary" },
        { id: 6, name: "Main balance sheet" },
        { id: 7, name: "Subscriber Details summary" },
        { id: 8, name: "Subscription Statement" },
        { id: 9, name: "Substitute and transfer" },
      ],
    },
    {
      category: "Ledger",
      items: [
        { id: 1, name: "Individual ledger" },
        { id: 2, name: "Individual ledger v2" },
        { id: 3, name: "Passbook report" },
        { id: 4, name: "Ticketwise vital summary report" },
      ],
    },
    {
      category: "Receipt",
      items: [
        { id: 1, name: "Collection dashboard" },
        { id: 2, name: "Collection due details" },
        { id: 3, name: "Collection paid details" },
        { id: 4, name: "Daily report" },
      ],
    },
  ];
const handleSubModuleChange = (e) => {
  const selectedSubModule = e.target.value;
  setSubModules(selectedSubModule);
  const filtered = Reports.find(
    (report) => report.category === selectedSubModule
  );
  setFilteredReports(filtered ? filtered.items : []);
};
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
              <DropDown isLabel label={"Main Module"} data={mainModule} />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown isLabel label={"Sub Module"} data={SubModule} value={subModules} onChange={handleSubModuleChange} />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown isLabel label={"Reports"} data={filteredReports} />
            </Grid>
          </Grid>
        </Box>
      </Card>
    </div>
  );
};

export default Reports;
