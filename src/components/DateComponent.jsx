import React from "react";
import { DatePicker, Space } from "antd";
import { CalendarOutlined } from "@ant-design/icons";

const DynamicDatePicker = ({
  placeholder,
  dateLabel,
  DateStyle,
  placement,
}) => {
  const onChange = (date, dateString) => {
    console.log(date, dateString);
  };
  const datePickerStyles = {
    width: "38vh",
    backgroundColor: "#406882",
    color: "#fff",
    fontSize: 18,
    fontWeight: 700,
    cursor: "pointer",
    border: "none",
    ...DateStyle,
  };

  return (
    <Space direction="vertical">
      <label
        style={{
          margin: 1,
          color: "rgb(228, 187, 109)",
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        {dateLabel}
      </label>
      <DatePicker
        onChange={onChange}
        needConfirm
        placeholder={placeholder}
        placement={placement}
        suffixIcon={<CalendarOutlined style={{ color: "#ffff" }} />}
        style={datePickerStyles}
        popupClassName="custom-popup"
        inputReadOnly={true}
      />
      <style jsx>{`
        .custom-popup .ant-picker-cell-inner {
          color: #fff;
        }
        .ant-picker-dropdown .ant-picker-header {
          display: flex;
          padding: 0 8px;
          color: rgb(255 255 255 / 88%);
          border-bottom: 1px solid rgba(5, 5, 5, 0.06);
        }
        .ant-picker-dropdown .ant-picker-header > button {
          min-width: 1.6em;
          font-size: 14px;
          color: #ffff;
        }
        .ant-picker-dropdown .ant-picker-date-panel .ant-picker-content th {
          box-sizing: border-box;
          padding: 0;
          color: rgb(227, 193, 128);
        }
        .ant-picker .ant-picker-input > input {
          color: #ffff;
          font-size: 14px;
          font-weight: 600;
        }
        .ant-picker-dropdown .ant-picker-ranges > li > a {
          color: rgb(227, 193, 128);
        }
        .ant-picker-dropdown .ant-picker-panel-container {
          position: relative;
          top: 14vh;
        }
      `}</style>
    </Space>
  );
};
export default DynamicDatePicker;
