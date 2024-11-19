import React, { useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import InputComponent from "./InputComponent";
import DateComponent from "./DateComponent";

const Reports = () => {
  const [subModules, setSubModules] = useState();
  const [filteredReports, setFilteredReports] = useState([]);
  const [reportValue, setReportValue] = useState();

  const mainModule = [
    { id: 1, name: "Chit" },
    { id: 2, name: "Accounts" },
    { id: 3, name: "Statutory" },
    // { id: 4, name: "Banking" },
  ];
  const SubModule = [
    { id: 1, name: "Application" },
    { id: 2, name: "Development" },
    { id: 3, name: "Group" },
    { id: 4, name: "Ledger" },
    { id: 5, name: "Receipt" },
  ];
  const ExportType = [
    { id: 1, name: "PDF" },
    { id: 2, name: "XLS" },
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
              <DropDown isLabel label={"Teams"} data={mainModule} onChange={handleSubModuleChange}/>
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Categories"}
                data={SubModule}
                value={subModules}
                onChange={handleSubModuleChange}
              />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Reports"}
                isSearch
                data={filteredReports}
                value={reportValue}
                onChange={(e) => setReportValue(e?.target.value)}
                
              />
            </Grid>
            {reportValue === "Application List" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="chitid"
                    size={"small"}
                  />
                </Grid>

                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>

                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Arrear Member List" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12} >
                  <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="chitid"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Branch"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Canvasser"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Budget Report" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Branch"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Canvasser Report" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Financial Year"}
                    data={ExportType}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Order By Topper"}
                    data={ExportType}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Branch"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Canvasser"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Closed Group Summery" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Branch"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Commenced Groups Summery" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Branch"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Future Closed Group Summery" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Branch"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Retention List" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Branch"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Subscribers Address List" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
              {reportValue === "Branchwise Subscriber Statement" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="branch"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Group List" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DropDown isLabel label={"Duration Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DropDown isLabel label={"Group Status"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Groupwise opening balance" && (
              <>
                
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
              {reportValue === "Groupwise subscribers payments summary" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {reportValue === "Groupwise subscribers Receipts summary" && (
              <>
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DropDown isLabel label={"Group Status"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DropDown isLabel label={"Ticket Status"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Branch"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Main balance sheet" && (
              <>
             
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Auction Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Subscriber Details summary" && (
              <>
             
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Ticket Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Subscription Statement" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Auction Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
              {reportValue === "Substitute and transfer" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
              {reportValue === "Individual ledger" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Ticket Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Individual ledger v2" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Ticket Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
              {reportValue === "Passbook report" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Ticket Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
              {reportValue === "Ticketwise vital summary report" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Ticket Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Branch"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
              {reportValue === "Collection dashboard" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DateComponent label={"From Date"}/>
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DateComponent label={"To Date"}/>
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Collection due details" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Ticket Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Branch"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DateComponent label={"From Date"}/>
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DateComponent label={"To Date"}/>
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Show Unadjusted"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Collection paid details" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Chit ID"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Ticket Number"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Branch"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DateComponent label={"From Date"}/>
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DateComponent label={"To Date"}/>
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Show Unadjusted"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
             {reportValue === "Daily report" && (
              <>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <InputComponent
                    label={"Branch"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DateComponent label={"From Date"}/>
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DateComponent label={"To Date"}/>
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Mode Of Pay"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <InputComponent
                    label={"Receipt Nos To Change"}
                    isLabel
                    name="receipt"
                    size={"small"}
                  />
                </Grid>
                <Grid container spacing={2} mt={4} m={2}>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <SubmitButton text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
          </Grid>
        </Box>
      </Card>
    </div>
  );
};

export default Reports;
