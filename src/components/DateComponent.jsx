import React, { useState } from "react";
import { DatePicker, Space } from "antd";
import "./DateComponent.css";
import zIndex from "@mui/material/styles/zIndex";

const DateComponent = ({ label, DateStyle }) => {
  const [open, setOpen] = useState(false);

  const handleDateChange = (date, dateString) => {
    console.log(date, dateString);
    setOpen(false);
  };
  const toggleDatePicker = () => {
    setOpen((prev) => !prev);
  };
  const datePickerStyles = {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.07)",
    color: "#fff",
    fontSize: 18,
    fontWeight: 700,
    cursor: "pointer",
    border: "none",
    ...DateStyle,
    zIndex:5
  };

  return (
    <Space direction="vertical">
      <label
        style={{
          // margin: 1,
          color: "#b1d0e0",
          // fontSize: 16,
          // fontWeight: 700,
        }}
      >
        {label}
      </label>
      <DatePicker
        open={open}
        onChange={handleDateChange}
        placeholder={""}
        style={datePickerStyles}
        popupClassName="custom-popup"
        inputReadOnly={true}
        showToday={false}
        onClick={toggleDatePicker}
        allowClear={false}
            />
    </Space>
  );
};
export default DateComponent;
