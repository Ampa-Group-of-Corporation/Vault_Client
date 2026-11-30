import React from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { renderTimeViewClock } from "@mui/x-date-pickers/timeViewRenderers";

dayjs.extend(customParseFormat);

const TimePickerComponent = ({
  label = "Time",
  timeLabel,
  value,
  onChange,
  disabled = false,
  error = false,
  errorMessage = "",
  size = "small",
  sx = {},
  format = "hh:mm A",
  name,
  required = false,
}) => {
  const getPickerValue = () => {
    if (!value) {
      return null;
    }

    if (dayjs.isDayjs(value)) {
      return value;
    }

    if (typeof value === "string" && /^\d{1,2}:\d{2}\s?(AM|PM)$/i.test(value)) {
      const parsed = dayjs(value, ["hh:mm A", "h:mm A"], true);

      return parsed.isValid() ? parsed : null;
    }

    if (typeof value === "string" && /^\d{1,2}:\d{2}(:\d{2})?$/.test(value)) {
      const parsed = dayjs(value, ["HH:mm", "H:mm", "HH:mm:ss"], true);

      return parsed.isValid() ? parsed : null;
    }

    const parsedValue = dayjs(value);

    return parsedValue.isValid() ? parsedValue : null;
  };

  const handleTimeChange = (newValue) => {
    if (!onChange) return;

    const formattedValue = newValue ? newValue.format("hh:mm A") : "";

    onChange({
      target: {
        name,
        value: formattedValue,
      },
    });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div style={{ width: "100%" }}>
        {(timeLabel || label) && (
          <label
            style={{
              color: "rgb(177, 208, 224)",
              fontFamily: "Garet",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {timeLabel || label}
            {required && " *"}
          </label>
        )}

        <TimePicker
          value={getPickerValue()}
          onChange={handleTimeChange}
          disabled={disabled}
          format="hh:mm A"
          viewRenderers={{
            hours: renderTimeViewClock,
            minutes: renderTimeViewClock,
            seconds: renderTimeViewClock,
          }}
          slotProps={{
            textField: {
              fullWidth: true,
              size: size,
              error: error,
              helperText: errorMessage,
              sx: {
                display: "block",
                height: "38px",
                background: "rgba(255,255,255,0.07)",
                borderRadius: "3px",
                marginTop: "7.2px",
                fontSize: "14px",
                fontWeight: "300",
                fontFamily: "Garet",
                cursor: disabled ? "default" : "pointer",
                textAlign: "center",

                "& .MuiOutlinedInput-root": {
                  height: "38px",

                  "& fieldset": {
                    borderColor: disabled
                      ? "rgba(0, 0, 0, 0.3)"
                      : "transparent",
                  },

                  "&:hover fieldset": {
                    borderColor: "transparent",
                  },

                  "&.Mui-focused fieldset": {
                    borderColor: "transparent",
                  },

                  "&.Mui-disabled": {
                    color: "#e5e5e5",
                    fontSize: "18px",
                    fontWeight: 700,
                    WebkitTextFillColor: "#e5e5e5",
                  },

                  "& .MuiInputBase-input": {
                    fontSize: "14px",
                    fontFamily: "Garet",
                    fontWeight: "600",
                    color: disabled ? "#b0b0b0" : "#e5e5e5",
                    padding: "8px 12px",
                    textAlign: "left",
                  },

                  "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
                    borderColor: "transparent",
                  },
                },

                "& input": {
                  color: disabled ? "#b0b0b0" : "#e5e5e5",
                },

                "& .MuiFormHelperText-root": {
                  margin: 0,
                  marginTop: "4px",
                  letterSpacing: 1.5,
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: "Garet",
                  lineHeight: 1,
                },

                "& input:-webkit-autofill": {
                  WebkitBoxShadow: "0 0 0 1000px transparent inset",
                  WebkitTextFillColor: "#e5e5e5",
                  transition: "background-color 5000s ease-in-out 0s",
                },

                "& .MuiInputBase-input.Mui-disabled": {
                  WebkitTextFillColor: "#fff",
                },

                "& .MuiIconButton-root": {
                  color: disabled ? "#b0b0b0" : "rgb(177, 208, 224)",
                },

                ...sx,
              },
            },

            popper: {
              sx: {
                "& .MuiPaper-root": {
                  background: "#303d76",
                  color: "#e5e5e5",
                },

                "& .MuiClock-root": {
                  background: "#303d76",
                },

                "& .MuiClockNumber-root": {
                  color: "#e5e5e5",
                },

                // AM / PM buttons — unselected one should be white, same as AM
                "& .MuiClock-amButton, & .MuiClock-pmButton": {
                  color: "#ffffff",
                },

                // Both arrows white by default (enabled state)
                "& .MuiPickersArrowSwitcher-button": {
                  color: "#ffffff",
                },

                "& .MuiPickersArrowSwitcher-button.Mui-disabled": {
                  color: "rgba(255, 255, 255, 0.3)",
                  pointerEvents: "none",
                },

                // OK button
                "& .MuiPickersLayout-actionBar .MuiButton-root, & .MuiDialogActions-root .MuiButton-root":
                  {
                    color: "#ffffff",
                  },
              },
            },
          }}
        />
      </div>
    </LocalizationProvider>
  );
};

export default TimePickerComponent;
