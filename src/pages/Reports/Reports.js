import React, { useState, useMemo } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../../utills/style";
import ReportForm from "./ReportForm";
import { REPORTS_DATA, getFilteredSubModules, getFilteredReports } from "./ReportsData";
import DropDown from "../../components/DropDown";

const Reports = () => {
  const [modules, setModules] = useState({
    subModules: "",
    mainModules: "",
    reportValue: "",
  });

  const filteredSubModules = useMemo(() => {
    return modules.mainModules ? getFilteredSubModules(modules.mainModules) : REPORTS_DATA.subModule;
  }, [modules.mainModules]);

  const filteredReports = useMemo(() => {
    return modules.subModules ? getFilteredReports(modules.subModules) : [];
  }, [modules.subModules]);

  const handleModuleChange = (e) => {
    const { name, value } = e.target;
    setModules((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "mainModules" && { subModules: "", reportValue: "" }),
      ...(name === "subModules" && { reportValue: "" }),
    }));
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
          <Grid container spacing={2}>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <DropDown
                isLabel
                label="Teams"
                name="mainModules"
                data={REPORTS_DATA.mainModule}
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
          </Grid>
        </Box>
      </Card>
      
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
        }}
      >
        <ReportForm modules={modules} />
      </div>
    </div>
  );
};

export default Reports;
