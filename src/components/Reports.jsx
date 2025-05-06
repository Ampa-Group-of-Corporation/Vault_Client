import React, { useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import InputComponent from "./InputComponent";
import DateComponent from "./DateComponent";
import local from "../utills/LocalDatabase";
import TouchButton from "./Buttons/TouchButton";

const mainModule = [
  { id: 1, name: "Accounts" },
  { id: 2, name: "Chit" },
  { id: 3, name: "Statutory" },
];
const SubModule = [
  { id: 1, name: "Application" },
  { id: 2, name: "Development" },
  { id: 3, name: "Group" },
  { id: 4, name: "Ledger" },
  { id: 5, name: "Receipt" },
  { id: 6, name: "Account Transation" },
  { id: 7, name: "Forms" },
];
const ExportType = [
  { id: 1, name: "PDF" },
  { id: 2, name: "XLS" },
];

const Reports = () => {
  const [modules, setModules] = useState({
    subModules: "",
    mainModules: "",
    reportValue: "",
  });
  const [filteredReports, setFilteredReports] = useState([]);
  const [filteredSubModules, setFilteredSubModules] = useState(SubModule);

  const handleModuleChange = (e) => {
    const { name, value } = e.target;

    setModules((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "mainModules" && { subModules: "", reportValue: "" }),
      ...(name === "subModules" && { reportValue: "" }),
    }));

    if (name === "mainModules") {
      let filtered;

      switch (value) {
        case "Accounts":
          filtered = SubModule.filter(
            (item) => item.name === "Account Transation"
          );
          break;
        case "Statutory":
          filtered = SubModule.filter((item) => item.name === "Forms");
          break;
        default:
          filtered = SubModule.filter(
            (item) =>
              item.name !== "Forms" && item.name !== "Account Transation"
          );
      }

      setFilteredSubModules(filtered);
    }

    if (name === "subModules") {
      const matchedReport = local.Reports.find(
        (report) => report.category === value
      );
      setFilteredReports(matchedReport ? matchedReport.items : []);
    }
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
              <DropDown
                isLabel
                label="Teams"
                name="mainModules"
                data={mainModule}
                value={modules.mainModules}
                onChange={handleModuleChange}
              />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown
                isLabel
                label="Categories"
                name="subModules"
                data={filteredSubModules}
                value={modules.subModules}
                onChange={handleModuleChange}
              />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown
                isLabel
                label="Reports"
                name="reportValue"
                isSearch
                data={filteredReports}
                value={modules.reportValue}
                onChange={handleModuleChange}
              />
            </Grid>
            
            {modules?.reportValue === "Application List" && (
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
                    <TouchButton success text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <TouchButton error text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {modules?.reportValue === "Arrear Member List" && (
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
                    <TouchButton success text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <TouchButton error text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {modules?.reportValue === "Budget Report" && (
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
                    <TouchButton success text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <TouchButton error text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {modules?.reportValue === "Canvasser Report" && (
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
                    <TouchButton success text={"Export"} />
                  </Grid>
                  <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
                    <TouchButton error text={"Reset"} />
                  </Grid>
                </Grid>
              </>
            )}
            {modules?.reportValue === "Closed Group Summery" && (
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
            {modules?.reportValue === "Commenced Groups Summery" && (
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
            {modules?.reportValue === "Future Closed Group Summery" && (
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
            {modules?.reportValue === "Retention List" && (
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
            {modules?.reportValue === "Subscribers Address List" && (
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
            {modules?.reportValue === "Branchwise Subscriber Statement" && (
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
            {modules?.reportValue === "Group List" && (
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
            {modules?.reportValue === "Groupwise opening balance" && (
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
            {modules?.reportValue ===
              "Groupwise subscribers payments summary" && (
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
            {modules?.reportValue ===
              "Groupwise subscribers Receipts summary" && (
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
            {modules?.reportValue === "Main balance sheet" && (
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
            {modules?.reportValue === "Subscriber Details summary" && (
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
            {modules?.reportValue === "Subscription Statement" && (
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
            {modules?.reportValue === "Substitute and transfer" && (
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
            {modules?.reportValue === "Individual ledger" && (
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
            {modules?.reportValue === "Individual ledger v2" && (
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
            {modules?.reportValue === "Passbook report" && (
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
            {modules?.reportValue === "Ticketwise vital summary report" && (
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
            {modules?.reportValue === "Collection dashboard" && (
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
            {modules?.reportValue === "Collection due details" && (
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
                  <DropDown
                    isLabel
                    label={"Show Unadjusted"}
                    data={ExportType}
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
            {modules?.reportValue === "Collection paid details" && (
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
                  <DropDown
                    isLabel
                    label={"Show Unadjusted"}
                    data={ExportType}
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
            {modules?.reportValue === "Daily report" && (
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
