import React from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { renderTimeViewClock } from "@mui/x-date-pickers/timeViewRenderers";
import { createTheme, ThemeProvider } from "@mui/material";
import dayjs from "dayjs";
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
          color: "#ffff",
          fontSize: 14,
          fontFamily: "garet",
          fontWeight: 600,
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

const TimeComponent = ({ timeLabel, value, onChange, disabled }) => {
  const dayjsValue =
    typeof value === "string" ? dayjs(value, "hh:mm A") : value;

  return (
    <ThemeProvider theme={theme}>
      <label style={{ color: "rgb(177, 208, 224)" }}>{timeLabel}</label>
      <LocalizationProvider dateAdapter={AdapterDayjs} >
        <DemoContainer components={["TimePicker"]} >
          <TimePicker 
            className="custom-time-picker"
            value={dayjsValue}
            onChange={onChange}
            viewRenderers={{
              hours: renderTimeViewClock,
              minutes: renderTimeViewClock,
              seconds: renderTimeViewClock,
            }}
            disabled={disabled}
            sx={{
              fontSize: 15,
              fontWeight: 600,
              fontFamily: "garet",
              ".MuiInputBase-input": {
                color: "#ffffff !important",
                fontSize: "14px",
                fontWeight: "700",
                WebkitTextFillColor: "#ffffff !important",
              },
            }}
          />
        </DemoContainer>
      </LocalizationProvider>
    </ThemeProvider>
  );
};

export default TimeComponent;
