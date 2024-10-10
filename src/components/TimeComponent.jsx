import React from "react";
import { TimePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { text_color } from "../utills/style";
import "./TimeComponent.css";

const TimeComponent = ({ timeLabel, TimeStyle,defaultTimeValue,onChange,name }) => {
  dayjs.extend(customParseFormat);
 
  const timePickerStyles = {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.07)",
    color: "#fff",
    fontSize: 18,
    fontWeight: 700,
    cursor: "pointer",
    border: "none",
    ...TimeStyle,
  };
  return (
    <div>
      <label style={{ color: text_color, margin: 3 }}>{timeLabel}</label>
      <TimePicker
        onChange={onChange}
        name={name}
        defaultOpenValue={dayjs("00:00:00", "HH:mm:ss")}
        placeholder={defaultTimeValue}
        popupStyle={{ color: text_color,width:"100vh" }}
        style={timePickerStyles}
      />
    </div>
  );
};

export default TimeComponent;
