import * as React from "react";
import dayjs from "dayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import moment from "moment";

const DateComponent = ({
  name,
  value,
  onChange,
  label,
  disabled,
  minDate,
  maxDate,
  views,
  format
}) => {  
  const parsedValue = value ? dayjs(value) : null;
  const datePickerStyles = {
    width: "100%",
    height: "37px",
    backgroundColor: "rgba(255,255,255,0.07)",
    color: "#fff",
    fontSize: 18,
    fontWeight: 700,
    cursor: "pointer",
    border: "white",
    borderRadius: "3px",
    overflow: "hidden",
    ".MuiSvgIcon-root": {
      color: "#e5e5e5",
    },
    ".MuiInputBase-root": {
      height: "37px",
      lineHeight: "37px",
      overflow: "hidden",
    },
    ".MuiInputBase-input": {
      color: "#ffffff !important",
      fontSize: "14px",
      fontWeight: "700",
      WebkitTextFillColor: "#ffffff !important",
    },
    ".MuiStack-root": {
      paddingTop: "2px",
    },
    ".MuiOutlinedInput-notchedOutline": {
      border: "none",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      border: "none",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      border: "none",
    },
  };

  const popperStyles = {
    "& .MuiPaper-root": {
      backgroundColor: "rgba(255, 255, 255, 0.13)",
      color: "#fff",
      borderRadius: "8px",
      padding: "10px",
      backdropFilter: "blur(10px)",
    },
    "& .MuiSvgIcon-root": {
      color: "#e5e5e5",
    },
    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel": {
      color: "rgb(228, 187, 109)",
    },
    "& .css-1wy8uaa-MuiButtonBase-root-MuiPickersDay-root": {
      color: "#e5e5e5",
      fontWeight: "600",
    },
    "& .MuiPickersDay-root.Mui-disabled": {
      color: "#ffffff",
      WebkitTextFillColor: "#ffffff",
    },
  };
  const handleChange = (date) => {
    const dateValue = date?.toISOString();
    onChange({
      target: { name, value: date ? moment(dateValue).format() : null },
    });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <label style={{ color: "#b1d0e0" }}>{label}</label>
      <DemoContainer components={["DatePicker", "DatePicker"]}>
        <DatePicker
          sx={datePickerStyles}
          disabled={disabled}
          name={name}
          format={format || "DD-MM-YYYY"}
          value={parsedValue}
          minDate={minDate}
          maxDate={maxDate}
          views={views}
          onChange={handleChange}
          slotProps={{
            popper: {
              sx: popperStyles,
            },
          }}
        />
      </DemoContainer>
    </LocalizationProvider>
  );
};

export default DateComponent;
