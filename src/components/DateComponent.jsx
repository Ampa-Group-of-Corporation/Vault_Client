import React, { useState } from "react";
import { DatePicker, Space } from "antd";
import "./DateComponent.css";
import moment from "moment/moment";

const DateComponent = ({ label, name, onChange, DateStyle,picker,defaultValue }) => {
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
        name={name}
        onChange={onChange}
        placeholder={defaultValue}
        style={datePickerStyles}
        popupClassName="custom-popup"
        inputReadOnly={true}
        showToday={false}
        allowClear={false}
        picker={picker}
      />
    </Space>
  );
};

export default DateComponent;
