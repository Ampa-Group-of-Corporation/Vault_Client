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
  disablePreviousYears,
  minDate,
  maxDate,
  views,
  format,
  isRangeFilter = false,
  startDate,
  endDate,
  onRangeChange,
  startDateLabel = "Start Date",
  endDateLabel = "End Date",
  borderError,
}) => {
  // const parsedValue = value ? dayjs(value) : null;
  // const parsedStartDate = startDate ? dayjs(startDate) : null;
  // const parsedEndDate = endDate ? dayjs(endDate) : null;

  const parsedValue = value ? dayjs(value) : null;
  const parsedStartDate = startDate ? dayjs(startDate) : null;
  const parsedEndDate = endDate ? dayjs(endDate) : null;

  const parsedMinDate = minDate ? dayjs(minDate) : undefined;
  const parsedMaxDate = maxDate ? dayjs(maxDate) : undefined;

  const datePickerStyles = {
    width: "100%",
    height: "37px",
    backgroundColor: "rgba(255,255,255,0.07)",
    color: "#fff",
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
      fontSize: "12px",
      fontWeight: "700",
      fontFamily: "Cambria",
      WebkitTextFillColor: "#ffffff !important",
    },
    ".css-qa7bje-MuiButtonBase-root-MuiPickersDay-root": {
      color: "#e5e5e5",
      fontWeight: "500",
      fontFamily: "Cambria",
    },
    ".MuiStack-root": {
      paddingTop: "2px",
    },
    ".MuiOutlinedInput-notchedOutline": {
      border: borderError ? "2px solid red !important" : "none",
    },

    "&:hover .MuiOutlinedInput-notchedOutline": {
      border: borderError ? "2px solid red !important" : "none",
    },

    "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
      border: borderError ? "2px solid red !important" : "none",
    },
  };

  const popperStyles = {
    "& .MuiPaper-root": {
      backgroundColor: "rgba(255, 255, 255, 0.13)",
      color: "#fff",
      borderRadius: "1px",
      padding: "10px",
      backdropFilter: "blur(10px)",
      fontFamily: "Garet",
    },
    "& .MuiSvgIcon-root": {
      color: "#e5e5e5",
    },
    "& .MuiDayCalendar-weekDayLabel": {
      color: "rgb(228, 187, 109)",
      fontFamily: "Garet",
      fontWeight: "600",
    },
    "& .MuiPickersDay-root": {
      color: "#fff",
      fontWeight: 500,
      fontFamily: "Cambria",
    },
    "& .MuiPickersDay-root.Mui-selected": {
      backgroundColor: "rgb(228, 187, 109)",
      color: "#000",
    },
    "& .MuiPickersDay-root.Mui-disabled": {
      color: "#ffffff80",
      WebkitTextFillColor: "#ffffff80",
    },
    "& .MuiPickersCalendarHeader-label": {
      marginRight: 6,
      fontFamily: "Garet",
      color: "#fff",
    },
  };
  const handleChange = (date) => {
    if (!date) {
      onChange({ target: { name, value: null } });
      return;
    }

    if (date.isValid()) {
      onChange({
        target: {
          name,
          value: date.toISOString(),
        },
      });
    }
  };
  const handleStartDateChange = (date) => {
    const formatted =
      date && date.isValid()
        ? moment(date.toDate().toISOString()).format()
        : null;
    if (onRangeChange) onRangeChange({ startDate: formatted, endDate });
  };

  const handleEndDateChange = (date) => {
    const formatted =
      date && date.isValid()
        ? moment(date.toDate().toISOString()).format()
        : null;
    if (onRangeChange) onRangeChange({ startDate, endDate: formatted });
  };

  if (isRangeFilter) {
    return (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <div style={{ display: "flex", gap: "16px", width: "100%" }}>
          <div style={{ flex: 1 }}>
            <label
              style={{
                color: "#b1d0e0",
                display: "block",
                marginBottom: "4px",
              }}
            >
              {startDateLabel}
            </label>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                sx={datePickerStyles}
                disabled={disabled}
                shouldDisableYear={
                  disablePreviousYears
                    ? (year) => year.year() < dayjs().year()
                    : undefined
                }
                format={format || "DD-MM-YYYY"}
                value={parsedStartDate}
                // maxDate={parsedEndDate || maxDate}
                // minDate={minDate}
                minDate={parsedMinDate}
                maxDate={parsedMaxDate}
                views={views}
                onChange={handleStartDateChange}
                slotProps={{
                  popper: {
                    sx: popperStyles,
                  },
                }}
              />
            </DemoContainer>
          </div>

          <div style={{ flex: 1 }}>
            <label
              style={{
                color: "#b1d0e0",
                display: "block",
                marginBottom: "4px",
              }}
            >
              {endDateLabel}
            </label>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                sx={datePickerStyles}
                disabled={disabled}
                shouldDisableYear={
                  disablePreviousYears
                    ? (year) => year.year() < dayjs().year()
                    : undefined
                }
                format={format || "DD-MM-YYYY"}
                value={parsedEndDate}
                minDate={parsedStartDate || minDate}
                maxDate={maxDate}
                views={views}
                onChange={handleEndDateChange}
                slotProps={{
                  popper: {
                    sx: popperStyles,
                  },
                }}
              />
            </DemoContainer>
          </div>
        </div>
      </LocalizationProvider>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <label style={{ color: "#b1d0e0" }}>{label}</label>
      <DemoContainer components={["DatePicker", "DatePicker"]}>
        <DatePicker
          sx={datePickerStyles}
          disabled={disabled}
          shouldDisableYear={
            disablePreviousYears
              ? (year) => year.year() < dayjs().year()
              : undefined
          }
          name={name}
          format={format || "DD-MM-YYYY"}
          value={parsedValue}
          minDate={minDate}
          maxDate={maxDate}
          views={views}
          onChange={handleChange}
          slotProps={{
            textField: {
              inputProps: { readOnly: false },
            },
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
