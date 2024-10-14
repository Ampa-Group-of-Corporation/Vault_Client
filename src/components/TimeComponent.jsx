import React from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { renderTimeViewClock } from "@mui/x-date-pickers/timeViewRenderers";
import { createTheme, ThemeProvider } from "@mui/material";
import "../pages/Dashboard/Dashboard.css";

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          color: "white",

          "&:hover": {
            backgroundColor: "none",
          },
        },
      },
    },
    MuiClockNumber: {
      styleOverrides: {
        root: {
          color: "white",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: "white",
        
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: "rgba(255, 255, 255, 0.13)",
          backdropFilter: "blur(10px)",
        },
      },
    },
  },
});

const TimeComponent = ({ timeLabel }) => {
  return (
    <ThemeProvider theme={theme}>
      <label style={{ color: "rgb(177, 208, 224)" }}>ghh</label>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DemoContainer components={["TimePicker"]}>
          <TimePicker
            // sx={{}}
            className="custom-time-picker"
            // label="With Time Clock"
            viewRenderers={{
              hours: renderTimeViewClock,
              minutes: renderTimeViewClock,
              seconds: renderTimeViewClock,
            }}
          />
        </DemoContainer>
      </LocalizationProvider>
    </ThemeProvider>
  );
};

export default TimeComponent;
