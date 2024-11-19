import React, { useEffect, useState } from "react";
import { DatePicker, Space } from "antd";
import "./DateComponent.css";
import { Box } from "@mui/material";

const DateComponent = ({
  label,
  name,
  onChange,
  DateStyle,
  picker,
  error,
  format,
  disbled,
  reset,
  setDate,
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
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    if (reset) {
      setDate(false);
      setSelectedDate(null);
    }
  }, [reset]);

  return (
    <Space direction="vertical">
      <label style={{ color: "#b1d0e0" }}>{label}</label>
      <DatePicker
        name={name}
        value={selectedDate}
        onChange={(date, dateString) => {
          setSelectedDate(date);
          onChange({ target: { name, value: dateString } });
        }}
        style={datePickerStyles}
        popupClassName="custom-popup"
        showToday={false}
        allowClear={false}
        picker={picker}
        format={format}
        disabled={disbled}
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
