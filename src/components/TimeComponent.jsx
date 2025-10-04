import React, { useEffect, useState } from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { renderTimeViewClock } from "@mui/x-date-pickers/timeViewRenderers";
import dayjs from "dayjs";
import { Popover, TextField, Box, Button } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material";
import "../pages/Dashboard/Dashboard.css";
import { text_color } from "../utills/style";

const TimeComponent = ({ value, onChange, timeLabel, size, disabled }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [timeString, setTimeString] = useState("");

  useEffect(() => {
    if (value) {
      setTimeString(value);
    }
  }, [value]);

  const toDayjs = (val) =>
    val ? (typeof val === "string" ? dayjs(val, "hh:mm A") : val) : null;

  useEffect(() => {
    if (value) {
      setStartTime(toDayjs(value.start));
      setEndTime(toDayjs(value.end));
    }
  }, [value]);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  // const handleTimeChange = (type, newValue) => {
  //   const updated = {
  //     start: type === "start" ? newValue : startTime,
  //     end: type === "end" ? newValue : endTime,
  //   };

  //   setStartTime(updated.start);
  //   setEndTime(updated.end);

  //   if (updated.start && updated.end) {
  //     if (updated.end.isBefore(updated.start)) {
  //       // alert("End time must be later than start time ⏰");
  //       return;
  //     }

  //     const formatted = `${updated.start.format(
  //       "hh:mm A"
  //     )} - ${updated.end.format("hh:mm A")}`;
  //     setTimeString(formatted);
  //     if (onChange) onChange(formatted);
  //   }
  // };

  // new function
const handleDone = () => {
  if (startTime && endTime) {
    if (endTime.isBefore(startTime)) {
      alert("End time must be later than start time ⏰");
      return;
    }

    const formatted = `${startTime.format("hh:mm A")} - ${endTime.format("hh:mm A")}`;
    setTimeString(formatted);

    if (onChange) {
      onChange(formatted); 
    }
  }
  handleClose();
};
useEffect(() => {
  if (value) {
    if (typeof value === "string") {
      setTimeString(value); 
    } else if (value.start && value.end) {
      const start = toDayjs(value.start);
      const end = toDayjs(value.end);
      setStartTime(start);
      setEndTime(end);
      setTimeString(`${start.format("hh:mm A")} - ${end.format("hh:mm A")}`);
    }
  }
}, [value]);


  const open = Boolean(anchorEl);

  const theme = createTheme({
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            color: "white",
            "&:hover": { backgroundColor: "none" },
          },
        },
      },
      MuiClockNumber: {
        styleOverrides: {
          root: {
            color: "#fff",
            fontSize: 14,
            fontFamily: "garet",
            fontWeight: 600,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: { color: "white" },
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

  return (
    <ThemeProvider theme={theme}>
      <label style={{ color: "rgb(177, 208, 224)" }}>{timeLabel}</label>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <TextField
          value={timeString}
          onClick={handleOpen}
          placeholder="Select Auction Time"
          disabled={disabled}
          fullWidth
          InputProps={{
            readOnly: true,
            style: { color: "#fff", fontWeight: 600, cursor: "pointer" },
          }}
          sx={{
            display: "block",
            // height: size === "small" ? "36px" : "50px",
            height: "38px",
            background: "rgba(255,255,255,0.07)",
            borderRadius: "3px",
            marginTop: "7.2px",
            fontSize: "14px",
            fontWeight: "300",
            fontFamily: "garet",
            cursor: "pointer",
            textAlign: "center",
            // borderColor:style?.borderColor,
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: disabled ? "rgba(0, 0, 0, 0.3)" : "transparent",
                // borderColor:disabled? "rgba(0, 0, 0, 0.3)": style?style:"transparent"
              },
              "&:hover fieldset": {
                borderColor: "transparent",
              },
              "&.Mui-focused fieldset": {
                borderColor: "transparent",
              },
              "&.css-154xyx0-MuiInputBase-root-MuiOutlinedInput-root.Mui-disabled .MuiOutlinedInput-notchedOutline":
                {
                  borderColor: "transparent",
                },
              "&.Mui-disabled": {
                color: text_color,
                fontSize: 18,
                fontWeight: 700,
                WebkitTextFillColor: "#e5e5e5",
              },
              "& .MuiInputBase-input": {
                fontSize: "12px",
                fontFamily: "Garet",
                color: disabled ? "#b0b0b0" : "#e5e5e5",
                marginTop: "-5px",
              },
              "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
                borderColor: "transparent",
              },
            },
            input: { color: disabled ? "#b0b0b0" : "#e5e5e5" },
            "& .MuiFormHelperText-root": {
              // color: errorTextColor ? errorTextColor : "#f3de05",
              margin: 0,
              letterSpacing: 1.5,
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "Garet",
              lineHeight: 1,
            },
            "& .css-1gejjct-MuiFormControl-root-MuiTextField-root": {
              height: "auto",
            },
            "& input:-webkit-autofill": {
              WebkitBoxShadow: "0 0 0 1000px transparent inset",
              WebkitTextFillColor: "#e5e5e5",
              transition: "background-color 5000s ease-in-out 0s",
            },
            "& .MuiInputBase-input.Mui-disabled": {
              WebkitTextFillColor: "#ffff",
            },
          }}
        />
        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <Box sx={{ p: 2, display: "flex", gap: 2 }}>
            <TimePicker
              label="Start"
              value={startTime}
              onChange={(val) => setStartTime(val)}
              viewRenderers={{
                hours: renderTimeViewClock,
                minutes: renderTimeViewClock,
                seconds: renderTimeViewClock,
              }}
              sx={{
                ".MuiInputBase-input": {
                  color: "#fff !important",
                  fontSize: "14px",
                  fontWeight: "700",
                  WebkitTextFillColor: "#fff !important",
                },
                ".MuiInputLabel-root": {
                  color: "#fff",
                },
                ".MuiInputLabel-root.Mui-focused": {
                  color: "#fff",
                },
              }}
            />
            <TimePicker
              label="End"
              value={endTime}
              onChange={(val) => setEndTime(val)}
              viewRenderers={{
                hours: renderTimeViewClock,
                minutes: renderTimeViewClock,
                seconds: renderTimeViewClock,
              }}
              sx={{
                ".MuiInputBase-input": {
                  color: "#fff !important",
                  fontSize: "14px",
                  fontWeight: "700",
                  WebkitTextFillColor: "#fff !important",
                },
                ".MuiInputLabel-root": {
                  color: "#fff",
                },
                ".MuiInputLabel-root.Mui-focused": {
                  color: "#fff",
                },
              }}
            />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
            <Button onClick={handleDone}>Done</Button>
          </Box>
        </Popover>
      </LocalizationProvider>
    </ThemeProvider>
  );
};

export default TimeComponent;
