import React, { useState } from "react";
import { DatePicker, Space } from "antd";
import "./DateComponent.css";
import moment from "moment/moment";
import { Box } from "@mui/material";

const DateComponent = ({ label, name, onChange, DateStyle, picker, defaultValue, error, value }) => {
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
  const handleDateChange = (date) => {
    const formattedDate = date
      ? picker === "year"
        ? date.format("YYYY")
        : date.format("YYYY-MM-DD")
      : null;

    onChange({ target: { name, value: formattedDate } });
  };
  return (
    <Space direction="vertical">
      <label style={{ color: "#b1d0e0" }}>{label}</label>
      <DatePicker
        name={name}
        defaultValue={value ? moment(value, picker === "year" ? "YYYY" : "YYYY-MM-DD") : null}
        onChange={handleDateChange}
        placeholder={defaultValue}
        style={datePickerStyles}
        popupClassName="custom-popup"
        inputReadOnly={true}
        showToday={false}
        allowClear={false}
        picker={picker}
         className="custom-date-picker"
      /> 
     

      {error && (
        <Box
          sx={{
            fontSize: '12px',
            marginTop: '4px',
            fontWeight: "500",
            color: "#f3de05",
            fontFamily: 'Garet',
          }}
        >
          {error}
        </Box>
      )}
    </Space>
  );
};

export default DateComponent;

