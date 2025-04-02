import React, { useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import InputComponent from "./InputComponent";
import DateComponent from "./DateComponent";
import local from "../utills/LocalDatabase"
import TouchButton from "./Buttons/TouchButton";

const Reports = () => {
  const [subModules, setSubModules] = useState();
  const [filteredReports, setFilteredReports] = useState([]);
  const [reportValue, setReportValue] = useState();

  const handleSubModuleChange = (e) => {
    const selectedSubModule = e.target.value;
    setSubModules(selectedSubModule);
    const filtered = local.Reports.find(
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
              <DropDown isLabel label={"Teams"} data={local.mainModule} onChange={handleSubModuleChange} />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Categories"}
                data={local.SubModule}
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                    <TouchButton
                      success
                      text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <TouchButton
                      error
                      text={"Reset"} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <TouchButton
                      success
                      text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <TouchButton
                      error
                      text={"Reset"} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <TouchButton
                      success
                      text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <TouchButton
                      error
                      text={"Reset"} />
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
                    data={local.ExportType}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Order By Topper"}
                    data={local.ExportType}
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <TouchButton
                      success
                      text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <TouchButton
                      error
                      text={"Reset"} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Duration Type"} data={local.ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Group Status"} data={local.ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Group Status"} data={local.ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Ticket Status"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Show Unadjusted"} data={local.ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Show Unadjusted"} data={local.ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
                  <DateComponent label={"From Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent label={"To Date"} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Mode Of Pay"} data={local.ExportType} />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown isLabel label={"Export Type"} data={local.ExportType} />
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
