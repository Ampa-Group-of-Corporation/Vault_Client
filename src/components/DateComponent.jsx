import React, { useState } from "react";
import { DatePicker, Space } from "antd";
import "./DateComponent.css";
import moment from "moment/moment";
import { Box } from "@mui/material";

const DateComponent = ({
  label,
  name,
  onChange,
  DateStyle,
  picker,
  defaultValue,
  error,
  value,
  format
}) => {
  const datePickerStyles = {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.07)",
    color: "#fff",
    fontSize: 18,
    fontWeight: 700,
    cursor: "pointer",
    border: "none",
    ...DateStyle,
  };
console.log("value in date component..",defaultValue)
  return (
    <Space direction="vertical">
      <label style={{ color: "#b1d0e0" }}>{label}</label>
      <DatePicker
        name={name}
        // defaultValue={defaultValue }
        onChange={(date, dateString) =>
          onChange({ target: { name, value: dateString } })
        }
        placeholder={defaultValue}
        style={datePickerStyles}
        popupClassName="custom-popup"
        inputReadOnly={true}
        showToday={false}
        allowClear={false}
        picker={picker}
        format={format}
        className="custom-date-picker"
      />
      {error && (
        <Box
          sx={{
            fontSize: "12px",
            marginTop: "4px",
            fontWeight: "500",
            color: "#f3de05",
            fontFamily: "Garet",
          }}
        >
          {error}
        </Box>
      )}
    </Space>
  );
};

export default DateComponent;
