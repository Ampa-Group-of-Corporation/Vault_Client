import React, { useState } from "react";
import { DatePicker, Space } from "antd";
import "./DateComponent.css";
import moment from "moment/moment";

const DateComponent = ({ label, name, value, onChange, DateStyle }) => {
  const [open, setOpen] = useState(false);

  const handleDateChange = (date, dateString) => {
    if (onChange) {
      onChange({ target: { name, value: dateString } }); // Pass formatted date back
    }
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
  };

  return (
    <Space direction="vertical">
      <label style={{ color: "#b1d0e0" }}>{label}</label>
      <DatePicker
        open={open}
        name={name}
        value={value ? moment(value) : null} // Set the date picker value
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
